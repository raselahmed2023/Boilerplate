/* GraphQL.js, the original program for GraphQL. An example is a JavaScript module that imports it. */
importScripts("console.js");
const send = bundle((message) => postMessage(message));
captureConsole(send);
captureErrors(send);

onmessage = async ({ data }) => {
  send({ type: "start" });
  await runModule(data.code.replace(/(\bfrom\s*)(["'])graphql\2/g, `$1"${location.origin}{{graphql}}"`), send);
  send({ type: "done" });
};
