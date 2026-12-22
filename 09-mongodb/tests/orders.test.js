import assert from "node:assert/strict";
import { test } from "node:test";

import { Order } from "../src/models/order.js";
import { cancelOrder, getOrderWithProducts, placeOrder } from "../src/services/orders.js";
import { changePrice, getProduct } from "../src/services/products.js";
import { bestSellers, salesByDay } from "../src/services/reports.js";
import { customer, useTestDatabase } from "./database.js";

useTestDatabase();

const stockOf = async (slug) => (await getProduct(slug)).stock;

test("an order saves its lines and takes the stock", async () => {
  const order = await placeOrder({
    customer,
    items: [
      { slug: "tote-bag", quantity: 2 },
      { slug: "coasters", quantity: 1 },
    ],
  });
  assert.equal(order.total, 2020);
  assert.equal(order.status, "pending");
  assert.equal(await stockOf("tote-bag"), 22);
  assert.equal(await stockOf("coasters"), 39);
});

test("if one line fails, nothing is saved", async () => {
  const items = [
    { slug: "tote-bag", quantity: 1 },
    { slug: "plant-pot-cover", quantity: 1 },
  ];
  await assert.rejects(placeOrder({ customer, items }), { code: "NOT_AVAILABLE" });
  assert.equal(await stockOf("tote-bag"), 24);
  assert.equal(await Order.countDocuments(), 0);
});

test("an invalid customer also undoes the stock change", async () => {
  const items = [{ slug: "tote-bag", quantity: 1 }];
  await assert.rejects(placeOrder({ customer: { ...customer, phone: "123" }, items }), {
    name: "ValidationError",
  });
  assert.equal(await stockOf("tote-bag"), 24);
});

test("empty orders and impossible quantities are refused", async () => {
  await assert.rejects(placeOrder({ customer, items: [] }), { name: "ValidationError" });
  for (const quantity of [0, -2, 1.5, "2"]) {
    await assert.rejects(placeOrder({ customer, items: [{ slug: "tote-bag", quantity }] }), {
      code: "BAD_QUANTITY",
    });
  }
});

test("customers who order at the same moment can't buy more than the stock", async () => {
  const buy = () => placeOrder({ customer, items: [{ slug: "floor-rug", quantity: 2 }] });
  const results = await Promise.allSettled([buy(), buy(), buy(), buy(), buy()]);
  assert.equal(results.filter((result) => result.status === "fulfilled").length, 3);
  assert.equal(await stockOf("floor-rug"), 0);
});

test("cancelling returns the stock, but only once", async () => {
  const order = await placeOrder({ customer, items: [{ slug: "tote-bag", quantity: 3 }] });
  assert.equal((await cancelOrder(order._id)).status, "cancelled");
  assert.equal(await stockOf("tote-bag"), 24);
  await assert.rejects(cancelOrder(order._id), { code: "CANNOT_CANCEL" });
  assert.equal(await stockOf("tote-bag"), 24);
});

test("an old order keeps its price when the product's price changes", async () => {
  const { _id } = await placeOrder({ customer, items: [{ slug: "tote-bag", quantity: 1 }] });
  await changePrice("tote-bag", 990);
  const [item] = (await getOrderWithProducts(_id)).items;
  assert.equal(item.price, 850);
  assert.equal(item.product.price, 990);
});

test("reports leave out cancelled orders", async () => {
  await placeOrder({ customer, items: [{ slug: "coasters", quantity: 4 }] });
  await placeOrder({ customer, items: [{ slug: "tote-bag", quantity: 2 }] });
  const cancelled = await placeOrder({ customer, items: [{ slug: "floor-rug", quantity: 1 }] });
  await cancelOrder(cancelled._id);

  assert.deepEqual(await bestSellers(), [
    { name: "Jute Tote Bag", sold: 2, revenue: 1700 },
    { name: "Coasters, Set of 6", sold: 4, revenue: 1280 },
  ]);
});

test("sales are grouped by the day in Dhaka", async () => {
  const { _id } = await placeOrder({ customer, items: [{ slug: "coasters", quantity: 1 }] });
  // 19:00 UTC on the 21st is already 01:00 on the 22nd in Dhaka.
  await Order.collection.updateOne({ _id }, { $set: { createdAt: new Date("2026-12-21T19:00:00Z") } });
  assert.deepEqual(await salesByDay(), [{ day: "2026-12-22", orders: 1, revenue: 320 }]);
});
