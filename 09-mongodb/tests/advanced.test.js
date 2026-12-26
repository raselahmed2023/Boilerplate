import assert from "node:assert/strict";
import { once } from "node:events";
import { after, before, beforeEach, test } from "node:test";
import { setTimeout as sleep } from "node:timers/promises";
import { MongoMemoryReplSet } from "mongodb-memory-server-core";
import mongoose from "mongoose";

import { watchSoldOut } from "../advanced/change-streams.js";
import { explainQuery, LARGE_ORDERS_INDEX, largeOrders } from "../advanced/compound-indexes.js";
import { shipOrder, shippedOrders } from "../advanced/concerns.js";
import { salesReport } from "../advanced/sales-report.js";
import { judgeShardKey } from "../advanced/shard-key.js";
import { connect, disconnect } from "../src/connection.js";
import { Order, STATUSES } from "../src/models/order.js";
import { Product } from "../src/models/product.js";
import { seedProducts } from "../src/seed.js";
import { placeOrder } from "../src/services/orders.js";

const customer = { name: "Nusrat Jahan", phone: "01712345678", address: "Mirpur, Dhaka" };
let servers;

// Three servers with the same data, so that one of them can fail.
before(async () => {
  servers = await MongoMemoryReplSet.create({ replSet: { count: 3 } });
  await connect(servers.getUri("shop-advanced-test"));
});
beforeEach(async () => {
  await Promise.all([Product.deleteMany(), Order.deleteMany()]);
  await seedProducts();
});
after(async () => {
  await disconnect();
  await servers?.stop();
});

// 1,000 orders of 200 customers, one each minute, with 200 orders of each status.
async function addManyOrders() {
  const product = (await Product.findOne().lean())._id;
  const start = Date.parse("2026-12-01T00:00:00Z");
  await Order.insertMany(Array.from({ length: 1000 }, (_, i) => ({
    customer: { ...customer, phone: `017${String((i * 77) % 200).padStart(8, "0")}` },
    items: [{ product, name: "Jute Tote Bag", price: 850, quantity: 1 }],
    total: 100 + ((i * 37) % 5000),
    status: STATUSES[i % STATUSES.length],
    createdAt: new Date(start + i * 60_000),
  })));
}

const primaryPort = async () => {
  const { primary } = await mongoose.connection.db.admin().command({ hello: 1 });
  return Number(primary?.split(":")[1]);
};

async function until(check) {
  for (let i = 0; i < 200; i += 1) {
    if (await check()) return;
    await sleep(100);
  }
  assert.fail("waited for 20 seconds");
}

test("an index in the order equality, sort, range needs no sorting and no documents", async () => {
  await addManyOrders();
  const query = () => largeOrders("shipped", 4000);
  const found = (await query()).length;

  // The index { status, createdAt } from the model sorts, but doesn't know the total.
  assert.deepEqual(await explainQuery(query()), { sortsInMemory: false, documentsRead: 200, documentsFound: found });

  const rangeFirst = await Order.collection.createIndex({ status: 1, total: 1, createdAt: -1 });
  assert.equal((await explainQuery(query().hint(rangeFirst))).sortsInMemory, true);
  await Order.collection.dropIndex(rangeFirst);

  const index = await Order.collection.createIndex(LARGE_ORDERS_INDEX);
  assert.deepEqual(await explainQuery(query()), { sortsInMemory: false, documentsRead: 0, documentsFound: found });
  assert.equal((await explainQuery(query().select("customer").hint(index))).documentsRead, found);
  await Order.collection.dropIndex(index);
});

test("one report adds up the days and finds the stock of each product", async () => {
  await placeOrder({ customer, items: [{ slug: "tote-bag", quantity: 2 }, { slug: "coasters", quantity: 1 }] });
  const earlier = await placeOrder({ customer, items: [{ slug: "coasters", quantity: 3 }] });
  await Order.collection.updateOne({ _id: earlier._id }, { $set: { createdAt: new Date("2026-12-01T10:00:00Z") } });

  const { byDay, byProduct } = await salesReport();
  assert.deepEqual(byDay.map(({ revenue, soFar }) => [revenue, soFar]), [[960, 960], [2020, 2980]]);
  // The day starts at midnight in Dhaka.
  assert.equal(byDay[0]._id.toISOString(), "2026-11-30T18:00:00.000Z");
  assert.deepEqual(byProduct.map(({ sold, left }) => [sold, left]), [[4, 36], [2, 22]]);
});

test("a change stream reports sold out products, also those from while it was off", async () => {
  const seen = [];
  let token;
  const notify = (product, newToken) => {
    seen.push(product.slug);
    token = newToken;
  };
  const buy = (slug, quantity) => placeOrder({ customer, items: [{ slug, quantity }] });

  const stream = watchSoldOut(notify);
  await once(stream, "ready");
  await buy("tote-bag", 1);
  await buy("floor-rug", 6);
  await until(() => seen.length > 0);
  assert.deepEqual(seen, ["floor-rug"]);
  await stream.close();

  await buy("storage-basket", 15);
  const resumed = watchSoldOut(notify, token);
  await until(() => seen.length > 1);
  assert.deepEqual(seen, ["floor-rug", "storage-basket"]);
  await resumed.close();
});

test("shard keys differ in their values, their largest group and their growth", async () => {
  await addManyOrders();
  const phone = { "customer.phone": 1, _id: 1 };
  // The command can't use an index with a field that runs downwards.
  await Order.collection.dropIndex({ status: 1, createdAt: -1 });
  await Promise.all([{ status: 1 }, { createdAt: 1 }, phone].map((key) => Order.collection.createIndex(key)));

  const status = await judgeShardKey({ status: 1 });
  assert.deepEqual([status.values, status.largestGroup], [5, 200]);
  assert.deepEqual(await judgeShardKey({ createdAt: 1 }), { values: 1000, largestGroup: 1, growth: "monotonic" });
  assert.deepEqual(await judgeShardKey(phone), { values: 1000, largestGroup: 1, growth: "not monotonic" });
});

test("a majority write survives the loss of the primary, and a timeout doesn't undo a write", async () => {
  const { _id } = await placeOrder({ customer, items: [{ slug: "tote-bag", quantity: 1 }] });
  const pack = () => Order.updateOne({ _id }, { $set: { status: "packed" } });
  await pack();
  assert.equal(await shipOrder(_id), true);

  const before = await primaryPort();
  const { serverInfo } = await shippedOrders().explain();
  assert.notEqual(serverInfo.port, before);

  await servers.servers.find((server) => server.instanceInfo.port === before).stop({ doCleanup: false });
  await until(async () => {
    const now = await primaryPort().catch(() => NaN);
    return now && now !== before;
  });
  assert.equal((await Order.findById(_id).lean()).status, "shipped");

  // Only two servers are left, so a third can't confirm. The change is saved all the same.
  await pack();
  await assert.rejects(shipOrder(_id, 3), { name: "MongoWriteConcernError" });
  assert.equal((await Order.findById(_id).lean()).status, "shipped");
});
