/* Python, compiled for the browser by the Pyodide project. */
import { loadPyodide } from "{{pyodide}}/pyodide.mjs";

const send = (message) => postMessage(message);
let ready = null;

async function load() {
  const python = await loadPyodide({ indexURL: "{{pyodide}}/", stdLibURL: "{{pyodide}}/python_stdlib.dat" });
  const stream = (name) => ({ batched: (text) => send({ type: "text", stream: name, text }) });
  python.setStdout(stream("out"));
  python.setStderr(stream("error"));
  return python;
}

// Leaves out the lines about Pyodide itself.
export function shorten(message) {
  const start = message.indexOf('  File "main.py"');
  return (start === -1 ? message : `Traceback (most recent call last):\n${message.slice(start)}`).trimEnd();
}

onmessage = async ({ data }) => {
  let python;
  try {
    python = await (ready ??= load());
  } catch {
    ready = null;
    return send({ type: "unavailable" });
  }
  send({ type: "start" });
  // A new set of names for every run, as if the file started again.
  const globals = python.toPy({ __name__: "__main__" });
  try {
    await python.runPythonAsync(data.code, { globals, filename: "main.py" });
  } catch (error) {
    send({ type: "text", stream: "error", text: shorten(error.message) });
  } finally {
    globals.destroy();
  }
  send({ type: "done" });
};
