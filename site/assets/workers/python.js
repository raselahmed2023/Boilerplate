/*
 * Python, compiled for the browser by the Pyodide project. NumPy and pandas
 * come from the project's own server when a program imports them, and Pyodide
 * checks that nobody has changed them.
 */
import "./console.js";
import { loadPyodide } from "{{pyodide}}/pyodide.mjs";

const send = bundle((message) => postMessage(message));
let ready = null;

async function load() {
  const python = await loadPyodide({ indexURL: "{{pyodide}}/", stdLibURL: "{{pyodide}}/python_stdlib.dat", packageBaseUrl: "{{packages}}/" });
  const stream = (name) => ({ batched: (text) => send({ type: "text", stream: name, text }) });
  python.setStdin({ error: true });
  python.setStdout(stream("out"));
  python.setStderr(stream("error"));
  return python;
}

// Leaves out the lines about Pyodide itself, and explains why input() fails.
function shorten(message) {
  const start = message.indexOf('  File "main.py"');
  return (start === -1 ? message : `Traceback (most recent call last):\n${message.slice(start)}`).trimEnd()
    .replace(/^OSError: \[Errno 29\] I\/O error$/m, "OSError: input() doesn't work in this editor. Write the value into the code instead.");
}

// Shows a last line that has no "\n" at its end. Otherwise it would wait for the next run.
function flush(python) {
  try {
    python.runPython("import os, sys\nsys.__stdout__.flush()\nsys.__stderr__.flush()\nos.fsync(1)\nos.fsync(2)");
  } catch { /* the program has closed its output */ }
}

onmessage = async ({ data }) => {
  let python;
  try {
    python = await (ready ??= load());
    let failed = false;
    await python.loadPackagesFromImports(data.code, { messageCallback() {}, errorCallback() { failed = true; } });
    if (failed) throw new Error("A package didn't load");
  } catch {
    ready = null;
    return send({ type: "unavailable" });
  }
  send({ type: "start" });
  // A new set of names for every run, as if the file started again.
  const globals = python.toPy({ __name__: "__main__" });
  try {
    await python.runPythonAsync(data.code, { globals, filename: "main.py" });
    flush(python);
  } catch (error) {
    flush(python);
    send({ type: "text", stream: "error", text: shorten(error.message) });
  } finally {
    globals.destroy();
  }
  send({ type: "done" });
};
