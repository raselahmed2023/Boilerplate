import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { createApp } from "../src/app.js";
import { products } from "../src/data/products.js";

const config = { apiKey: "a-key-used-only-in-tests", allowedOrigin: "http://localhost:5173" };
const STAFF = { Authorization: `Bearer ${config.apiKey}` };

const newOrder = (changes = {}) => ({
  customer: { name: "Nusrat Jahan", phone: "01712345678" },
  area: "inside-dhaka",
  items: [{ productId: "tote-bag", quantity: 2 }, { productId: "coasters", quantity: 1 }],
  ...changes,
});

let server;

// Every test gets a new app, so tests can't affect each other.
beforeEach((context, done) => {
  // Port 0 asks the system for any free port.
  server = createApp({ config, products, log: false }).listen(0, "127.0.0.1", done);
});
afterEach((context, done) => server.close(done));

async function send(method, path, { body, headers } = {}) {
  const response = await fetch(`http://127.0.0.1:${server.address().port}${path}`, {
    method,
    headers: { "Content-Type": "application/json", ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
  const text = await response.text();
  return { status: response.status, headers: response.headers, body: text && JSON.parse(text) };
}

const stockOf = async (id) => (await send("GET", `/api/products/${id}`)).body.stock;

test("products can be searched and filtered", async () => {
  const names = async (query) => (await send("GET", `/api/products?${query}`)).body.data.map(({ id }) => id);

  assert.deepEqual(await names("search=RUN"), ["table-runner"]);
  assert.deepEqual(await names("inStock=false"), ["plant-pot-cover"]);
  assert.equal((await names("")).length, 6);
  assert.equal((await send("GET", "/api/products?inStock=maybe")).status, 422);
});

test("an order uses the shop's own prices and reduces the stock", async () => {
  const items = [{ productId: "tote-bag", quantity: 2, unitPrice: 1 }, { productId: "coasters", quantity: 1 }];
  const { status, headers, body } = await send("POST", "/api/orders", { body: newOrder({ items, total: 1 }) });

  assert.equal(status, 201);
  assert.equal(headers.get("Location"), `/api/orders/${body.id}`);
  assert.deepEqual([body.subtotal, body.deliveryCharge, body.total], [2020, 60, 2080]);
  assert.equal(await stockOf("tote-bag"), 22);
});

test("an order that can't be filled takes nothing from the stock", async () => {
  const items = [{ productId: "tote-bag", quantity: 1 }, { productId: "floor-rug", quantity: 4 }];
  const { status, body } = await send("POST", "/api/orders", { body: newOrder({ items }) });

  assert.equal(status, 409);
  assert.equal(body.error.message, 'Only 3 of "Floor rug" left in stock.');
  assert.equal(await stockOf("tote-bag"), 24);
});

test("two orders can't both get the last items", async () => {
  const body = newOrder({ items: [{ productId: "floor-rug", quantity: 2 }] });
  const answers = await Promise.all([1, 2, 3].map(() => send("POST", "/api/orders", { body })));

  assert.deepEqual(answers.map(({ status }) => status).sort(), [201, 409, 409]);
  assert.equal(await stockOf("floor-rug"), 1);
});

test("validation names every wrong field", async () => {
  const { status, body } = await send("POST", "/api/orders", {
    body: { customer: { name: "N", phone: "12345" }, area: "moon", items: [{ productId: "tote-bag", quantity: 0 }] },
  });

  assert.equal(status, 422);
  assert.deepEqual(
    body.error.details.map(({ field }) => field),
    ["customer.name", "customer.phone", "area", "items.0.quantity"],
  );
});

test("values of the wrong type are rejected, not converted", async () => {
  const wrong = [
    { customer: null },
    { customer: { name: "Nusrat Jahan", phone: ["01712345678"] } },
    { area: ["inside-dhaka"] },
    { items: [null] },
    { items: [{ productId: "tote-bag", quantity: "2" }] },
    { items: [{ productId: "tote-bag", quantity: 1 }, { productId: "tote-bag", quantity: 1 }] },
  ];
  for (const change of wrong) {
    const { status } = await send("POST", "/api/orders", { body: newOrder(change) });
    assert.equal(status, 422, JSON.stringify(change));
  }
});

test("only staff can read and change orders", async () => {
  const { body: order } = await send("POST", "/api/orders", { body: newOrder() });

  const refused = await send("GET", `/api/orders/${order.id}`);
  assert.equal(refused.status, 401);
  assert.equal(refused.headers.get("WWW-Authenticate"), "Bearer");
  assert.equal((await send("GET", "/api/orders", { headers: { Authorization: "Bearer wrong" } })).status, 401);
  assert.equal((await send("GET", `/api/orders/${order.id}`, { headers: STAFF })).body.total, 2080);
});

test("orders come newest first, one page at a time", async () => {
  const ids = [];
  for (let i = 0; i < 3; i++) ids.push((await send("POST", "/api/orders", { body: newOrder() })).body.id);

  const { body } = await send("GET", "/api/orders?status=pending&page=2&limit=2", { headers: STAFF });
  assert.deepEqual(body.data.map(({ id }) => id), [ids[0]]);
  assert.deepEqual(body.pagination, { page: 2, limit: 2, total: 3 });
  assert.equal((await send("GET", "/api/orders?limit=500", { headers: STAFF })).status, 422);
});

test("cancelling returns the items, and a cancelled order can't be shipped", async () => {
  const { body: order } = await send("POST", "/api/orders", { body: newOrder() });
  const change = (status) => send("PATCH", `/api/orders/${order.id}/status`, { body: { status }, headers: STAFF });

  assert.equal((await change("packed")).body.status, "packed");
  assert.equal((await change("cancelled")).status, 200);
  assert.equal(await stockOf("tote-bag"), 24);
  assert.equal((await change("shipped")).status, 409);
  assert.equal((await change("lost")).status, 422);
});

test("every error has the same shape", async () => {
  const cases = [
    [404, "not_found", await send("GET", "/api/products/lamp")],
    [404, "not_found", await send("GET", "/api/unknown")],
    [400, "invalid_json", await send("POST", "/api/orders", { body: "{oops" })],
    [413, "bad_request", await send("POST", "/api/orders", { body: { note: "x".repeat(30_000) } })],
    [400, "bad_request", await send("GET", "/api/products/%E0%A4%A")],
  ];
  for (const [status, code, answer] of cases) {
    assert.equal(answer.status, status);
    assert.equal(answer.body.error.code, code);
    assert.deepEqual(Object.keys(answer.body.error), ["code", "message", "details"]);
  }
});

test("browsers may call the API only from the allowed website", async () => {
  const { headers } = await send("GET", "/health", { headers: { Origin: "https://example.com" } });
  assert.equal(headers.get("Access-Control-Allow-Origin"), config.allowedOrigin);

  const preflight = await send("OPTIONS", "/api/orders", {
    headers: { Origin: config.allowedOrigin, "Access-Control-Request-Method": "PATCH" },
  });
  assert.equal(preflight.status, 204);
});
