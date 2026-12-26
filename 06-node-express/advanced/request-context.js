// Writes the id of the current request into every log line, without passing it from function to function.
import { AsyncLocalStorage } from "node:async_hooks";
import { randomUUID } from "node:crypto";

const context = new AsyncLocalStorage();

// Everything that starts inside next() can read this store, also after an await.
export function requestContext(req, res, next) {
  const requestId = randomUUID();
  res.set("X-Request-Id", requestId);
  context.run({ requestId }, next);
}

export function log(message, details = {}) {
  const { requestId } = context.getStore() ?? {}; // There is no store outside a request.
  console.log(JSON.stringify({ requestId, message, ...details }));
}
