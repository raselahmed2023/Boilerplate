/*
 * The "Try it yourself" editor. HTML runs in a sandboxed frame. JavaScript,
 * TypeScript, Python and SQL each run in a worker, so that a loop without an
 * end can be stopped and never freezes the page.
 */
import { highlight } from "./highlight.js";

const LIMIT = 10_000;
const ColorS = { html: "html", javascript: "js", typescript: "ts", python: "python", sql: "sql", rust: "rust" };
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

  const paint = () => { colors.innerHTML = `${highlight(field.value, ColorS[kind])}\n`; };
  const follow = () => { colors.style.transform = `translate(${-field.scrollLeft}px, ${-field.scrollTop}px)`; };
  let leaving = false;

  field.addEventListener("input", paint);
  field.addEventListener("scroll", follow);
  field.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      run();
    } else if (event.key === "Tab" && !event.shiftKey && !leaving) {
      event.preventDefault();
      // This keeps the browser's own undo working, unlike a change of `value`.
      const space = kind === "python" ? "    " : "  ";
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
    if (data.type !== "text" && data.type !== "table") return;
    if (!consoleBox) output.append(consoleBox = element("div", "console"));
    show(consoleBox, data);
    consoleBox.scrollTop = consoleBox.scrollHeight;
  });

  /* The other languages ------------------------------------------------------- */

  let worker = null;
  let running = false;
  let timer;

  function finish(note) {
    clearTimeout(timer);
    running = false;
    runButton.textContent = strings.run;
    output.querySelector(".waiting")?.remove();
    if (note) output.append(element("p", "info", note));
    else if (!output.hasChildNodes()) output.append(element("p", "info", kind === "sql" ? strings.noOutputSql : strings.noOutput));
  }

  function stop(note) {
    worker?.terminate();
    worker = null;
    finish(note);
  }

  function runProgram() {
    running = true;
    runButton.textContent = strings.stop;
    output.replaceChildren(element("p", "info waiting", worker ? strings.running : strings.loading[kind]));

    // JavaScript starts quickly, so each run gets a new worker without old timers.
    if (kind === "javascript") {
      worker?.terminate();
      worker = null;
    }
    if (!worker) {
      worker = new Worker(`${strings.assets}/workers/${kind}.js`, MODULES.has(kind) ? { type: "module" } : {});
      worker.onmessage = ({ data }) => {
        if (data.type === "start") {
          const waiting = output.querySelector(".waiting");
          if (waiting) waiting.textContent = strings.running;
          clearTimeout(timer);
          timer = setTimeout(() => stop(strings.tooLong), LIMIT);
        } else if (data.type === "done") {
          if (running) finish();
        } else if (data.type === "unavailable") {
          stop(kind === "rust" ? strings.rustFailed : strings.loadFailed);
        } else {
          output.querySelector(".waiting")?.remove();
          show(output, data);
        }
      };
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
}
