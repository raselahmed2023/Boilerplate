import assert from "node:assert/strict";
import { test } from "node:test";
import { readConfig } from "../src/config/env.js";
import { errorHandler } from "../src/middlewares/error-handler.js";
import { asyncHandler } from "../src/utils/async-handler.js";

test("the settings are checked before the server starts", () => {
  const good = { PORT: "5000", API_KEY: "0123456789abcdef", ALLOWED_ORIGIN: "http://localhost:5173" };

  assert.equal(readConfig(good).port, 5000);
  assert.equal(readConfig({ ...good, PORT: "" }).port, 4000);
  assert.throws(() => readConfig({ ...good, PORT: "web" }), /PORT must be/);
  assert.throws(() => readConfig({}), /API_KEY[\s\S]*ALLOWED_ORIGIN/);
});

test("asyncHandler passes a rejected promise to next", async () => {
  const problem = new Error("The database did not answer.");
  let received;
  await asyncHandler(async () => { throw problem; })({}, {}, (error) => { received = error; });
  assert.equal(received, problem);
});

test("unexpected errors reveal nothing to the client", (t) => {
  const log = t.mock.method(console, "error", () => {});
  let answer;
  const res = { status: (status) => ({ json: (body) => { answer = { status, body }; } }) };

  errorHandler(new Error("password=secret"), {}, res, () => {});

  assert.equal(answer.status, 500);
  assert.doesNotMatch(JSON.stringify(answer.body), /secret/);
  assert.equal(log.mock.callCount(), 1);
});
