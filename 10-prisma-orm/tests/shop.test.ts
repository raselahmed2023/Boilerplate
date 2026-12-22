import assert from "node:assert/strict";
import { mkdtemp, readdir, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, beforeEach, test } from "node:test";

import Sqlite from "better-sqlite3";

import { createDatabase, type Database } from "../src/database.ts";
import { cancelOrder, placeOrder } from "../src/orders.ts";
import { addProduct, changePrice, deleteProduct, listProducts } from "../src/products.ts";
import { seed } from "../src/seed-data.ts";
import { getUserPage, registerUser } from "../src/users.ts";

let folder: string;
let db: Database;
let userId: number;

// A temporary database, built from the real migrations.
before(async () => {
  folder = await mkdtemp(path.join(tmpdir(), "prisma-shop-"));
  const file = path.join(folder, "test.db");
  const migrations = new URL("../prisma/migrations/", import.meta.url);
  const sqlite = new Sqlite(file);
  for (const entry of (await readdir(migrations, { withFileTypes: true })).filter((item) => item.isDirectory())) {
    sqlite.exec(await readFile(new URL(`${entry.name}/migration.sql`, migrations), "utf8"));
  }
  sqlite.close();
  db = createDatabase(`file:${file}`);
});

after(async () => {
  await db.$disconnect();
  await rm(folder, { recursive: true, force: true });
});

beforeEach(async () => {
  await db.order.deleteMany();
  await db.product.deleteMany();
  await db.category.deleteMany();
  await db.user.deleteMany();
  await seed(db);
  userId = (await db.user.findFirstOrThrow()).id;
});

const stockOf = async (slug: string) =>
  (await db.product.findUniqueOrThrow({ where: { slug } })).stock;

test("seeding again adds nothing", async () => {
  await seed(db);
  assert.equal(await db.product.count(), 6);
  assert.equal(await db.category.count(), 4);
  assert.equal(await db.user.count(), 1);
});

test("a user is saved together with a profile", async () => {
  const input = { name: "Tanvir Hasan", email: "tanvir@example.com", phone: "01812345678", address: "Sylhet" };
  const user = await registerUser(db, input);
  assert.equal(user.profile?.address, "Sylhet");

  await assert.rejects(registerUser(db, input), { code: "P2002" });
  assert.equal(await db.profile.count(), 2);

  await db.user.delete({ where: { id: user.id } });
  assert.equal(await db.profile.count(), 1);
});

test("products can be searched, sorted and split into pages", async () => {
  const gifts = await listProducts(db, { category: "gifts" });
  assert.deepEqual(gifts.products.map((product) => product.slug), ["coasters", "tote-bag"]);
  assert.deepEqual(gifts.products[1]?.categories.map((category) => category.name).sort(), ["Bags", "Gifts"]);

  assert.equal((await listProducts(db, { maxPrice: 480 })).total, 3);
  assert.equal((await listProducts(db, { category: "home", inStock: true })).total, 2);
  assert.equal((await listProducts(db, { text: "bas" })).total, 1);

  const second = await listProducts(db, { page: 2, limit: 4 });
  assert.deepEqual(second.products.map((product) => product.price), [850, 2400]);
  assert.equal(second.total, 6);
});

test("a product can be added, changed and deleted", async () => {
  const wallHanging = {
    slug: "wall-hanging",
    name: "Wall Hanging",
    price: 900,
    stock: 3,
    categories: [{ slug: "home", name: "Home" }],
  };
  await addProduct(db, wallHanging);
  await assert.rejects(addProduct(db, wallHanging), { code: "SLUG_TAKEN" });
  assert.equal((await changePrice(db, "wall-hanging", 950)).price, 950);
  assert.equal(await db.category.count(), 4);
  assert.equal(await deleteProduct(db, "wall-hanging"), true);
  assert.equal(await deleteProduct(db, "wall-hanging"), false);
});

test("an order takes the stock and keeps its price", async () => {
  const order = await placeOrder(db, userId, [
    { slug: "tote-bag", quantity: 2 },
    { slug: "coasters", quantity: 1 },
  ]);
  assert.equal(order.total, 2020);
  assert.equal(await stockOf("tote-bag"), 22);

  await changePrice(db, "tote-bag", 990);
  const saved = await db.orderItem.findFirstOrThrow({ where: { orderId: order.id, quantity: 2 } });
  assert.equal(saved.unitPrice, 850);

  const page = await getUserPage(db, "nusrat@example.com");
  assert.deepEqual(page?.orders, [{ id: order.id, status: "PENDING", total: 2020 }]);
});

test("if one product is missing, nothing is saved", async () => {
  const cart = [
    { slug: "tote-bag", quantity: 1 },
    { slug: "plant-pot-cover", quantity: 1 },
  ];
  await assert.rejects(placeOrder(db, userId, cart), { code: "NOT_AVAILABLE" });
  await assert.rejects(placeOrder(db, 999_999, [cart[0]!]), { code: "P2003" });
  assert.equal(await stockOf("tote-bag"), 24);
  assert.equal(await db.order.count(), 0);
});

test("empty carts and impossible quantities are refused", async () => {
  await assert.rejects(placeOrder(db, userId, []), { code: "EMPTY_ORDER" });
  for (const quantity of [0, -1, 1.5]) {
    await assert.rejects(placeOrder(db, userId, [{ slug: "tote-bag", quantity }]), {
      code: "BAD_QUANTITY",
    });
  }
});

test("customers who order at the same moment can't buy more than the stock", async () => {
  const buy = () => placeOrder(db, userId, [{ slug: "floor-rug", quantity: 2 }]);
  const results = await Promise.allSettled([buy(), buy(), buy(), buy()]);
  assert.equal(results.filter((result) => result.status === "fulfilled").length, 3);
  assert.equal(await stockOf("floor-rug"), 0);
});

test("cancelling returns the stock, but only once", async () => {
  const order = await placeOrder(db, userId, [{ slug: "tote-bag", quantity: 3 }]);
  assert.equal((await cancelOrder(db, order.id)).status, "CANCELLED");
  await assert.rejects(cancelOrder(db, order.id), { code: "CANNOT_CANCEL" });
  assert.equal(await stockOf("tote-bag"), 24);
});
