/* Turns console.log and its friends into messages for the page. Used by the workers and by runner.html. */
(() => {
  const name = (value) => (/^[A-Za-z_$][\w$]*$/.test(value) ? value : JSON.stringify(value));

  function describe(value, depth = 0, parents = []) {
    if (typeof value === "string") return depth === 0 ? value : JSON.stringify(value);
    if (typeof value === "bigint") return `${value}n`;
    if (typeof value === "symbol") return value.toString();
    if (typeof value === "function") return /^class\b/.test(Function.prototype.toString.call(value)) ? `[class ${value.name || "(anonymous)"}]` : `[Function: ${value.name || "(anonymous)"}]`;
    if (value === null || typeof value !== "object") return Object.is(value, -0) ? "-0" : String(value);
    if (value instanceof Error) return `${value.name}: ${value.message}`;
    if (value instanceof Date) return Number.isNaN(value.getTime()) ? "Invalid Date" : value.toISOString();
    if (value instanceof RegExp) return String(value);
    if (value instanceof Promise) return "Promise";
    if (parents.includes(value)) return "[Circular]";

    const type = Object.getPrototypeOf(value)?.constructor?.name;
    if (typeof Node !== "undefined" && value instanceof Node) return value.outerHTML ?? value.textContent;
    if (depth > 3) return Array.isArray(value) ? "[Array]" : "[Object]";

    const inner = (item) => describe(item, depth + 1, [...parents, value]);
    let items;
    let [open, close] = ["{", "}"];
    if (Array.isArray(value)) {
      items = Array.from(value.slice(0, 100), inner);
      if (value.length > 100) items.push(`… ${value.length - 100} more`);
      [open, close] = ["[", "]"];
    } else if (value instanceof Map) {
      items = [...value].map(([key, item]) => `${inner(key)} => ${inner(item)}`);
      open = `Map(${value.size}) {`;
    } else if (value instanceof Set) {
      items = [...value].map(inner);
      open = `Set(${value.size}) {`;
    } else {
      items = Object.entries(value).map(([key, item]) => `${name(key)}: ${inner(item)}`);
      if (type && type !== "Object") open = `${type} {`;
    }
    if (items.length === 0) return open + close;
    const line = `${open} ${items.join(", ")} ${close}`;
    if (line.length <= 72 && !line.includes("\n")) return line;
    const space = "  ".repeat(depth + 1);
    return `${open}\n${space}${items.join(`,\n${space}`)}\n${"  ".repeat(depth)}${close}`;
  }

  function captureConsole(send) {
    const write = (stream) => (...values) => send({ type: "text", stream, text: values.map((value) => describe(value)).join(" ") });
    for (const method of ["log", "info", "debug"]) console[method] = write("out");
    for (const method of ["warn", "error"]) console[method] = write("error");
    console.table = (data) => {
      if (data === null || typeof data !== "object") return console.log(data);
      const rows = Object.entries(data);
      const simple = rows.every(([, row]) => row === null || typeof row !== "object");
      const columns = simple ? ["Value"] : [...new Set(rows.flatMap(([, row]) => Object.keys(row ?? {})))];
      const cell = (value) => (value === undefined ? "" : describe(value));
      send({ type: "table", columns: ["", ...columns], rows: rows.map(([key, row]) => [key, ...(simple ? [cell(row)] : columns.map((column) => cell(row?.[column])))]) });
    };
  }

  // A loop can print faster than the page can show. After many messages in a
  // row they travel in groups, and only the newest of a group arrive.
  function bundle(post) {
    let count = 0;
    let messages = [];
    let last = 0;
    let timer;
    const flush = () => {
      clearTimeout(timer);
      timer = undefined;
      last = performance.now();
      if (messages.length > 0) post({ type: "many", messages: messages.slice(-1000) });
      messages = [];
    };
    return (message) => {
      if (message.type !== "text" && message.type !== "table") {
        flush();
        count = 0;
      }
      count += 1;
      if (count <= 500) return post(message);
      messages.push(message);
      if (messages.length > 5000) messages = messages.slice(-1000);
      if (performance.now() - last > 100) flush();
      else timer ??= setTimeout(flush, 100);
    };
  }

  // Runs code as a module, so that `await` works at the top level.
  async function runModule(code, send) {
    const url = URL.createObjectURL(new Blob([code], { type: "text/javascript" }));
    try {
      await import(url);
    } catch (error) {
      send({ type: "text", stream: "error", text: `Uncaught ${describe(error)}` });
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  function captureErrors(send) {
    addEventListener("error", (event) => { event.preventDefault(); send({ type: "text", stream: "error", text: event.message }); });
    addEventListener("unhandledrejection", (event) => { event.preventDefault(); send({ type: "text", stream: "error", text: `Uncaught (in promise) ${describe(event.reason)}` }); });
  }

  Object.assign(globalThis, { describe, bundle, captureConsole, captureErrors, runModule });
})();
