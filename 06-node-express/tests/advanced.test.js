// Proves what the advanced lessons say about the files in advanced/.
import assert from "node:assert/strict";
import { once as nextEvent } from "node:events";
import { request } from "node:http";
import { test } from "node:test";
import { setTimeout as sleep } from "node:timers/promises";
import express from "express";
import { findRoute } from "../advanced/delivery-route.js";
import { cachedList, createVersion } from "../advanced/http-caching.js";
import { createOnce, createOrderOnce } from "../advanced/idempotency-key.js";
import { exportOrders } from "../advanced/order-export.js";
import { log, requestContext } from "../advanced/request-context.js";
import { products } from "../src/data/products.js";
import { errorHandler } from "../src/middlewares/error-handler.js";
import { validate } from "../src/middlewares/validate.js";
import { OrderService } from "../src/services/order-service.js";
import { ProductService } from "../src/services/product-service.js";
import { checkNewOrder } from "../src/utils/validators.js";

// Starts a small app for one test and stops it afterwards.
async function start(t, addRoutes) {
  const app = express();
  app.use(express.json());
  addRoutes(app);
  app.use(errorHandler);

  const server = app.listen(0, "127.0.0.1");
  await nextEvent(server, "listening");
  t.after(() => {
    server.close();
    server.closeAllConnections();
  });
  return `http://127.0.0.1:${server.address().port}`;
}

// Waits until the value has stopped changing, and gives it back.
async function settled(read) {
  let before;
  do {
    before = read();
    await sleep(200);
  } while (read() !== before);
  return before;
}

test("streams: a slow download holds the export back, and a closed one stops it", { timeout: 60_000 }, async (t) => {
  let made = 0;
  let closed = false;
  async function* endlessOrders() {
    try {
      while (true) yield { id: `order-${(made += 1)}`, area: "inside-dhaka", total: 850 };
    } finally {
      closed = true;
    }
  }
  const problems = t.mock.method(console, "error", () => {});
  const address = await start(t, (app) => app.get("/export", exportOrders(endlessOrders)));

  const download = request(`${address}/export`).end();
  const [answer] = await nextEvent(download, "response"); // Nobody reads the answer yet.
  assert.match(answer.headers["content-disposition"], /filename=.?orders\.csv/);
  const waiting = await settled(() => made);
  assert.ok(waiting > 0);

  // As soon as somebody reads, the export goes on.
  let received = "";
  answer.setEncoding("utf8").on("data", (text) => { received += text; });
  while (made < waiting * 2) await sleep(10);
  assert.ok(received.startsWith("id,area,total\norder-1,inside-dhaka,850\norder-2,"));

  download.destroy();
  while (!closed) await sleep(10);
  const last = made;
  await sleep(100);
  assert.equal(made, last);
  assert.equal(problems.mock.callCount(), 0);
});

test("streams: an export that fails breaks off, instead of looking complete", async (t) => {
  async function* brokenOrders() {
    yield { id: "order-1", area: "inside-dhaka", total: 850 };
    throw new Error("The database did not answer.");
  }
  t.mock.method(console, "error", () => {});
  const address = await start(t, (app) => app.get("/export", exportOrders(brokenOrders)));
  await assert.rejects(async () => (await fetch(`${address}/export`)).text());
});

// What a browser sends when its copy is too old. Without our own Cache-Control, fetch would ask for a full answer.
const askAgain = (etag) => ({ "If-None-Match": etag, "Cache-Control": "max-age=0" });

test("caching: the list is loaded again only after a change", async (t) => {
  const service = new ProductService(products);
  const version = createVersion();
  let loads = 0;
  let broken = false;
  const address = await start(t, (app) => {
    app.get("/products", cachedList(version, () => {
      loads += 1;
      if (broken) throw new Error("The database did not answer.");
      return service.list();
    }));
  });
  const get = (etag) => fetch(`${address}/products`, { headers: etag ? askAgain(etag) : {} });

  const first = await get();
  assert.equal(first.status, 200);
  assert.equal(first.headers.get("Cache-Control"), "public, max-age=60");
  assert.equal((await first.json()).data.length, 6);

  const second = await get(first.headers.get("ETag"));
  assert.equal(second.status, 304);
  assert.equal(await second.text(), "");
  assert.equal(loads, 1);

  version.change();
  const third = await get(first.headers.get("ETag"));
  assert.equal(third.status, 200);
  assert.notEqual(third.headers.get("ETag"), first.headers.get("ETag"));
  assert.equal(loads, 2);

  // Nobody may keep an error for a minute.
  broken = true;
  t.mock.method(console, "error", () => {});
  const failed = await get();
  assert.equal(failed.status, 500);
  assert.equal(failed.headers.get("Cache-Control"), null);
});

test("caching: Express makes an ETag by itself, but only after loading everything", async (t) => {
  let loads = 0;
  const address = await start(t, (app) => app.get("/products", (req, res) => {
    loads += 1;
    res.json({ data: products });
  }));
  const first = await fetch(`${address}/products`);
  const second = await fetch(`${address}/products`, { headers: askAgain(first.headers.get("ETag")) });
  assert.deepEqual([first.status, second.status, loads], [200, 304, 2]);
});

const order = (quantity) => ({
  customer: { name: "Nusrat Jahan", phone: "01712345678" },
  area: "inside-dhaka",
  items: [{ productId: "floor-rug", quantity }],
});

test("idempotency: an order that is sent five times is created once", async (t) => {
  const productService = new ProductService(products);
  const orderService = new OrderService(productService);
  const address = await start(t, (app) => {
    app.post("/orders", validate("body", checkNewOrder), createOrderOnce(createOnce(), orderService));
  });
  const send = async (key, body) => {
    const headers = { "Content-Type": "application/json", ...(key && { "Idempotency-Key": key }) };
    const response = await fetch(`${address}/orders`, { method: "POST", headers, body: JSON.stringify(body) });
    return { status: response.status, body: await response.json() };
  };
  const stock = async () => (await productService.get("floor-rug")).stock;

  const answers = await Promise.all([1, 2, 3, 4, 5].map(() => send("key-1", order(1))));
  assert.deepEqual(answers.map(({ status }) => status), [201, 201, 201, 201, 201]);
  assert.equal(new Set(answers.map(({ body }) => body.id)).size, 1);
  assert.equal(await stock(), 2);

  assert.equal((await send("key-1", order(2))).body.error.code, "key_reused");
  assert.equal((await send(undefined, order(1))).status, 400);
  assert.notEqual((await send("key-2", order(1))).body.id, answers[0].body.id);
  assert.equal(await stock(), 1);

  // An order that failed may be sent again with the same key.
  assert.equal((await send("key-3", order(2))).status, 409);
  await productService.returnToStock([{ productId: "floor-rug", quantity: 1 }]);
  assert.equal((await send("key-3", order(2))).status, 201);
  assert.equal(await stock(), 0);
});

test("idempotency: a key is forgotten after some time", async () => {
  const once = createOnce({ keepFor: 20 });
  let runs = 0;
  const work = async () => (runs += 1);
  assert.deepEqual([await once("key", {}, work), await once("key", {}, work)], [1, 1]);
  while ((await once("key", {}, work)) === 1) await sleep(10);
  assert.equal(runs, 2);
});

test("request context: twenty requests at once never mix up their ids", async (t) => {
  const lines = [];
  t.mock.method(console, "log", (line) => lines.push(JSON.parse(line)));

  // These functions don't receive an id.
  const takeFromStock = async (product) => {
    await sleep(Math.random() * 20);
    log("stock reduced", { product });
  };
  const address = await start(t, (app) => {
    app.use(requestContext);
    app.post("/orders", async (req, res) => {
      log("order received", { product: req.body.product });
      await takeFromStock(req.body.product);
      res.json({});
    });
  });

  const ids = await Promise.all(Array.from({ length: 20 }, async (_, i) => {
    const body = JSON.stringify({ product: `product-${i}` });
    const answer = await fetch(`${address}/orders`, { method: "POST", headers: { "Content-Type": "application/json" }, body });
    return answer.headers.get("X-Request-Id");
  }));
  assert.equal(new Set(ids).size, 20);
  ids.forEach((id, i) => {
    const mine = lines.filter(({ requestId }) => requestId === id);
    assert.deepEqual(mine.map(({ message, product }) => [message, product]), [
      ["order received", `product-${i}`],
      ["stock reduced", `product-${i}`],
    ]);
  });

  log("server started");
  assert.deepEqual(lines.at(-1), { message: "server started" });
});

test("worker threads: the server answers other requests during the calculation", async (t) => {
  const shop = { name: "Shop", x: 0, y: 0 };
  // Nine stops on one road. The best route visits them one after the other.
  const stops = [5, 2, 9, 1, 7, 4, 8, 3, 6].map((x) => ({ name: `Stop ${x}`, x, y: 0 }));
  const address = await start(t, (app) => {
    app.get("/health", (req, res) => res.json({ status: "ok" }));
    app.post("/route", async (req, res) => res.json(await findRoute(shop, req.body)));
  });

  let finished = false;
  const route = (list) => fetch(`${address}/route`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(list),
  });
  const calculation = route(stops).then((response) => response.json()).finally(() => { finished = true; });

  let answered = 0;
  while (!finished) {
    assert.equal((await fetch(`${address}/health`)).status, 200);
    if (!finished) answered += 1;
  }
  const best = await calculation;
  assert.equal(best.km, 9);
  assert.deepEqual(best.names, [1, 2, 3, 4, 5, 6, 7, 8, 9].map((x) => `Stop ${x}`));
  assert.ok(answered >= 5, `only ${answered} other answers`);

  assert.equal((await route([...stops, stops[0]])).status, 422);
});

test("worker threads: an error in the worker reaches the request", async () => {
  await assert.rejects(findRoute(null, [{ name: "Stop", x: 1, y: 1 }]), TypeError);
});
