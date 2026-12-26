/*
 * Rust can't be compiled in a browser, so this sends the code to the official
 * Rust Playground, like the Rust Book does, and shows its answer.
 */
const LIMIT = 40_000;

onmessage = async ({ data }) => {
  const send = (stream, text) => { if (text?.trim()) postMessage({ type: "text", stream, text: text.trimEnd() }); };
  let result;
  try {
    const response = await fetch("https://play.rust-lang.org/execute", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ channel: "stable", mode: "debug", edition: "2024", crateType: "bin", tests: false, backtrace: false, code: data.code }),
      signal: AbortSignal.timeout(LIMIT),
    });
    if (!response.ok) throw new Error(String(response.status));
    result = await response.json();
  } catch {
    return postMessage({ type: "unavailable" });
  }
  // Leaves out what Cargo says about its own work.
  const messages = (result.stderr ?? "").split("\n").filter((line) => !/^\s*(Compiling|Finished|Running) /.test(line)).join("\n");
  send("out", result.stdout);
  send(result.success ? "note" : "error", messages);
  postMessage({ type: "done" });
};
