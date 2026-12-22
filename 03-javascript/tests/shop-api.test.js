import assert from "node:assert/strict";
import { test } from "node:test";
import { ApiError, fetchShopData } from "../src/api/shop.js";

test("products and delivery areas arrive together", async (t) => {
  t.mock.method(globalThis, "fetch", async (url) =>
    Response.json(url.pathname.endsWith("products.json") ? [{ id: "tote-bag" }] : [{ id: "inside-dhaka" }]));

  assert.deepEqual(await fetchShopData(), {
    products: [{ id: "tote-bag" }],
    deliveryAreas: [{ id: "inside-dhaka" }],
  });
});

test("an error page becomes a clear message", async (t) => {
  t.mock.method(globalThis, "fetch", async () => new Response("Down for repairs", { status: 503 }));
  await assert.rejects(fetchShopData(), (error) => error instanceof ApiError && error.message.includes("503"));
});

test("a lost connection keeps the original error as the cause", async (t) => {
  const offline = new TypeError("Failed to fetch");
  t.mock.method(globalThis, "fetch", async () => { throw offline; });
  await assert.rejects(fetchShopData(), (error) => error instanceof ApiError && error.cause === offline);
});
