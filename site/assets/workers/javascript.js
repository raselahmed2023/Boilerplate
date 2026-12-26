importScripts("console.js");
const send = (message) => postMessage(message);
captureConsole(send);
captureErrors(send);

onmessage = async ({ data }) => {
  send({ type: "start" });
  await runModule(data.code, send);
  send({ type: "done" });
};
