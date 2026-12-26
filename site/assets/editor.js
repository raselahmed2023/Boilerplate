/*
 * The "Try it yourself" editor. HTML runs in a sandboxed frame. JavaScript,
 * TypeScript, Python and SQL each run in a worker, so that a loop without an
 * end can be stopped and never freezes the page.
 */
import { highlight } from "./highlight.js";

const LIMIT = 10_000;
const COLORS = { html: "html", javascript: "js", typescript: "ts", python: "python", sql: "sql", graphql: "js", go: "go", rust: "rust" };
const MODULES = new Set(["python", "sql"]);

export function startEditor(root, strings) {
  const { kind } = root.dataset;
  const field = root.querySelector("textarea");
  const box = root.querySelector(".code-input");
  const colors = box.querySelector("code");
  const output = root.querySelector(".output");
  const [runButton, resetButton] = root.querySelectorAll("button");
  const original = field.value;

  /* Typing ---------------------------------------------------------------- */

  const paint = () => { colors.innerHTML = `${highlight(field.value, COLORS[kind])}\n`; };
  const follow = () => { colors.style.transform = `translate(${-field.scrollLeft}px, ${-field.scrollTop}px)`; };
  let leaving = false;

  field.addEventListener("input", paint);
  field.addEventListener("scroll", follow);
  field.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      run();
    } else if (event.key === "Tab" && !event.shiftKey && !leaving && !root.hasAttribute("data-auto")) {
      event.preventDefault();
      // This keeps the browser's own undo working, unlike a change of `value`.
      const space = { python: "    ", go: "\t" }[kind] ?? "  ";
      if (!document.execCommand("insertText", false, space)) field.setRangeText(space, field.selectionStart, field.selectionEnd, "end");
      paint();
    }
    leaving = event.key === "Escape" || (leaving && event.key === "Shift");
  });
  paint();
  box.classList.add("colored");

  /* Showing results -------------------------------------------------------- */

  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const counted = ([one, many], count) => (count === 1 ? one : many).replace("{n}", count.toLocaleString(strings.lang === "bn" ? "bn-BD" : "en"));

  function show(place, message) {
    if (message.type === "text") place.append(element("pre", message.stream, message.text));
    if (message.type === "table") {
      const table = element("table");
      const head = table.createTHead().insertRow();
      for (const name of message.columns) head.append(Object.assign(element("th", "", name), { scope: "col" }));
      const body = table.createTBody();
      for (const row of message.rows) {
        const line = body.insertRow();
        for (const value of row) line.append(value === null ? element("td", "empty", "NULL") : element("td", "", value));
      }
      place.append(table);
      if (message.count !== undefined) place.append(element("p", "info", counted(strings.rows, message.count)));
    }
    if (message.type === "changed") place.append(element("p", "info", counted(strings.changed, message.count)));
    // Very long output would make the page slow.
    while (place.childNodes.length > 1000) place.firstChild.remove();
  }

  /* HTML -------------------------------------------------------------------- */

  let frame = null;
  let consoleBox = null;
  let scrolling;

  function runPage() {
    frame = document.createElement("iframe");
    frame.title = strings.output;
    frame.setAttribute("sandbox", "allow-scripts allow-modals allow-forms allow-popups");
    frame.src = `${strings.assets}/runner`;
    consoleBox = null;
    output.replaceChildren(frame);
  }

  addEventListener("message", ({ source, data }) => {
    if (!frame || source !== frame.contentWindow || !data) return;
    if (data.type === "ready") return frame.contentWindow.postMessage({ type: "run", code: field.value }, "*");
    const messages = (data.type === "many" ? data.messages : [data]).filter(({ type }) => type === "text" || type === "table");
    if (messages.length === 0) return;
    if (!consoleBox) output.append(consoleBox = element("div", "console"));
    for (const message of messages) show(consoleBox, message);
    // Once per picture is enough, because the browser has to measure everything for it.
    const place = consoleBox;
    cancelAnimationFrame(scrolling);
    scrolling = requestAnimationFrame(() => { place.scrollTop = place.scrollHeight; });
  });

  /* The other languages ------------------------------------------------------- */

  let worker = null;
  let running = false;
  let timer;
  let hint = null; // A line that goes away when the program prints something.

  const showHint = (text) => { hint?.remove(); output.append(hint = element("p", "info", text)); };
  const hideHint = () => { hint?.remove(); hint = null; };

  function finish(note) {
    clearTimeout(timer);
    running = false;
    runButton.textContent = strings.run;
    hideHint();
    if (note) output.append(element("p", "info", note));
    else if (!output.hasChildNodes()) showHint(kind === "sql" ? strings.noOutputSql : strings.noOutput);
  }

  function discard() {
    if (worker) worker.onmessage = null; // Some messages may still be on their way.
    worker?.terminate();
    worker = null;
  }

  function stop(note) {
    discard();
    finish(note);
  }

  function receive(data) {
    if (data.type === "many") {
      data.messages.forEach(receive);
    } else if (data.type === "start") {
      if (hint) hint.textContent = strings.running;
      clearTimeout(timer);
      timer = setTimeout(() => stop(strings.tooLong), LIMIT);
    } else if (data.type === "done") {
      if (running) finish();
    } else if (data.type === "unavailable") {
      stop(strings.playgroundFailed[kind] ?? strings.loadFailed);
    } else {
      hideHint();
      show(output, data);
    }
  }

  function runProgram() {
    running = true;
    runButton.textContent = strings.stop;
    output.replaceChildren();
    showHint(worker ? strings.running : strings.loading[kind]);

    // JavaScript starts quickly, so each run gets a new worker without old timers.
    if (kind === "javascript" || kind === "graphql") discard();
    // TypeScript keeps its worker. A timer of the last run may be busy in it forever.
    if (worker && kind === "typescript") timer = setTimeout(() => stop(strings.tooLong), LIMIT);
    if (!worker) {
      worker = new Worker(`${strings.assets}/workers/${kind}.js`, MODULES.has(kind) ? { type: "module" } : {});
      worker.onmessage = ({ data }) => receive(data);
      worker.onerror = (event) => { event.preventDefault(); if (running) stop(strings.loadFailed); };
    }
    worker.postMessage({ code: field.value });
  }

  function run() {
    if (kind === "html") return runPage();
    if (running) return stop(strings.stopped);
    runProgram();
  }

  runButton.addEventListener("click", run);
  resetButton.addEventListener("click", () => {
    field.value = original;
    paint();
    follow();
    if (running) stop(strings.stopped);
    run();
  });
  runButton.disabled = resetButton.disabled = false;

  if (root.hasAttribute("data-auto")) {
    let typing;
    field.addEventListener("input", () => { clearTimeout(typing); typing = setTimeout(run, 400); });
  }
  // The larger languages wait for a click, because they load several megabytes.
  if (kind === "html" || kind === "javascript") run();

  return { field, write(code) { field.value = code; paint(); field.scrollTop = field.scrollHeight; follow(); }, run };
}
