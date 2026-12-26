/*
 * Go isn't compiled in the browser. This sends the code to the official Go
 * Playground, as the Go website does, and shows its answer.
 */
const LIMIT = 30_000;

onmessage = async ({ data }) => {
  const send = (stream, text) => { if (text?.trim()) postMessage({ type: "text", stream, text: text.trimEnd() }); };
  let result;
  try {
    const response = await fetch("https://play.golang.org/compile", {
      method: "POST",
      body: new URLSearchParams({ version: "2", withVet: "true", body: data.code }),
      signal: AbortSignal.timeout(LIMIT),
    });
    if (!response.ok) throw new Error(String(response.status));
    result = await response.json();
  } catch {
    return postMessage({ type: "unavailable" });
  }
  send("error", result.Errors);
  send("note", result.VetErrors);
  // The Playground sends pieces, because a program can also wait between them.
  for (const { Kind, Message } of result.Events ?? []) send(Kind === "stderr" ? "error" : "out", Message);
  if (!result.Errors && result.Status > 0) send("error", `exit status ${result.Status}`);
  postMessage({ type: "done" });
};
