import assert from "node:assert/strict";
import { mkdtemp, readdir, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, test } from "node:test";

import Sqlite from "better-sqlite3";

import { withShopExtras } from "../advanced/client-extensions.ts";
import { createLoggedDatabase, listOrders, listOrdersSlowly } from "../advanced/n-plus-one.ts";
import { sellUpTo } from "../advanced/optimistic-concurrency.ts";
import { revenueByProduct } from "../advanced/raw-queries.ts";
import { CONTRACT, EXPAND, fillPricePaisa } from "../advanced/safe-migrations.ts";
import type { Database } from "../src/database.ts";
import { placeOrder } from "../src/orders.ts";
import { addProduct, listProducts } from "../src/products.ts";
import { seed } from "../src/seed-data.ts";
import { registerUser } from "../src/users.ts";

let folder: string;
let db: Database;
let userId: number;
let queries: string[] = [];

// Each test gets its own temporary database, because one of them changes the tables.
beforeEach(async () => {
  folder = await mkdtemp(path.join(tmpdir(), "prisma-advanced-"));
  const file = path.join(folder, "test.db");
  const migrations = new URL("../prisma/migrations/", import.meta.url);
  const sqlite = new Sqlite(file);
  for (const entry of (await readdir(migrations, { withFileTypes: true })).filter((item) => item.isDirectory())) {
    sqlite.exec(await readFile(new URL(`${entry.name}/migration.sql`, migrations), "utf8"));
  }
  sqlite.close();
  db = createLoggedDatabase(`file:${file}`, (sql) => queries.push(sql));
  await seed(db);
  userId = (await db.user.findFirstOrThrow()).id;
});

afterEach(async () => {
  await db.$disconnect();
  await rm(folder, { recursive: true, force: true });
});

const stockOf = async (slug: string) =>
  (await db.product.findUniqueOrThrow({ where: { slug } })).stock;

async function queriesOf(work: () => Promise<unknown>): Promise<string[]> {
  queries = [];
  await work();
  return queries;
}

test("an extension adds a computed field and a method", async () => {
  const shop = withShopExtras(db);
  const bag = await shop.product.findUniqueOrThrow({ where: { slug: "tote-bag" }, select: { label: true } });
  assert.equal(bag.label, "Jute Tote Bag: ৳850");
  assert.equal(await shop.product.isAvailable("tote-bag", 24), true);
  assert.equal(await shop.product.isAvailable("tote-bag", 25), false);

  // The original client stays as it was.
  assert.equal("label" in (await db.product.findFirstOrThrow()), false);
  assert.equal("isAvailable" in db.product, false);
});

test("a raw query adds up the revenue of each product", async () => {
  await placeOrder(db, userId, [{ slug: "tote-bag", quantity: 2 }, { slug: "coasters", quantity: 1 }]);
  await placeOrder(db, userId, [{ slug: "tote-bag", quantity: 1 }]);
  assert.deepEqual(await revenueByProduct(db, ""), [
    { name: "Jute Tote Bag", revenue: 2550 },
    { name: "Coasters, Set of 6", revenue: 320 },
  ]);
  assert.deepEqual(await revenueByProduct(db, "", 1000), [{ name: "Jute Tote Bag", revenue: 2550 }]);
});

test("$queryRaw treats an attack as text, and $queryRawUnsafe runs it", async () => {
  await placeOrder(db, userId, [{ slug: "tote-bag", quantity: 1 }]);
  const attack = "' UNION SELECT phone, address FROM Profile --";
  assert.deepEqual(await revenueByProduct(db, attack), []);
  assert.deepEqual(await db.$queryRaw`SELECT name, slug FROM Product WHERE name = ${attack}`, []);
  assert.deepEqual(await db.$queryRawUnsafe(`SELECT name, slug FROM Product WHERE name = '${attack}'`), [
    { name: "01712345678", slug: "Mirpur, Dhaka" },
  ]);
});

test("a column name in ${…} doesn't sort", async () => {
  const names = async (rows: Promise<{ name: string }[]>) => (await rows).map(({ name }) => name);
  const sorted = await names(db.$queryRaw`SELECT name FROM Product ORDER BY price`);
  const asValue = await names(db.$queryRaw`SELECT name FROM Product ORDER BY ${"price"}`);
  assert.equal(sorted[0], "Coasters, Set of 6");
  assert.equal(asValue[0], "Jute Tote Bag");
});

test("a query in a loop runs once for each order, and select needs two in all", async () => {
  const tanvir = await registerUser(db, {
    name: "Tanvir Hasan", email: "tanvir@example.com", phone: "01812345678", address: "Sylhet",
  });
  for (let i = 0; i < 10; i += 1) {
    await placeOrder(db, i % 2 ? userId : tanvir.id, [{ slug: "tote-bag", quantity: 1 }]);
  }

  assert.equal((await queriesOf(() => listOrdersSlowly(db))).length, 11);
  const [, second, ...more] = await queriesOf(() => listOrders(db));
  assert.match(second ?? "", / IN \(/);
  assert.equal(more.length, 0);
  assert.deepEqual(await listOrders(db), await listOrdersSlowly(db));
  assert.deepEqual((await listOrders(db)).slice(0, 2).map(({ user }) => user.name), ["Nusrat Jahan", "Tanvir Hasan"]);

  // Starting the queries together doesn't make them fewer. Only findUnique calls are combined.
  const parallel = await queriesOf(async () => {
    const orders = await db.order.findMany();
    await Promise.all(orders.map((order) => db.orderItem.findMany({ where: { orderId: order.id } })));
  });
  assert.equal(parallel.length, 11);
  const together = await queriesOf(async () => {
    const orders = await db.order.findMany();
    await Promise.all(orders.map((order) => db.user.findUnique({ where: { id: order.userId } })));
  });
  assert.equal(together.length, 2);
});

test("sales at the same moment never take the same piece", async () => {
  const sold = await Promise.all([1, 2, 3].map(() => sellUpTo(db, "floor-rug", 4)));
  assert.deepEqual(sold.sort(), [0, 2, 4]);
  assert.equal(await stockOf("floor-rug"), 0);
  await assert.rejects(sellUpTo(db, "tote-bag", -5), { code: "BAD_QUANTITY" });
});

test("a change that is based on an old stock is refused", async () => {
  const { stock } = await db.product.findUniqueOrThrow({ where: { slug: "floor-rug" } });
  assert.equal(await sellUpTo(db, "floor-rug", 1), 1);

  const late = await db.product.updateMany({ where: { slug: "floor-rug", stock }, data: { stock: stock - 1 } });
  assert.equal(late.count, 0);
  assert.equal(await stockOf("floor-rug"), 5);
});

test("old code works after the first step of a migration, but not after the last", async () => {
  const pot = { name: "Clay Pot", price: 250, stock: 5, categories: [] };
  const paisa = () => db.$queryRaw<{ slug: string; pricePaisa: number | null }[]>`
    SELECT slug, pricePaisa FROM Product ORDER BY id DESC`;

  await db.$executeRawUnsafe(EXPAND);
  await addProduct(db, { ...pot, slug: "clay-pot" });
  assert.equal((await listProducts(db)).total, 7);

  assert.equal(await fillPricePaisa(db, 3), 7);
  assert.equal(await fillPricePaisa(db, 3), 0);
  assert.deepEqual((await paisa())[0], { slug: "clay-pot", pricePaisa: 25_000 });

  // Code that doesn't write both columns leaves a gap behind.
  await addProduct(db, { ...pot, slug: "small-clay-pot" });
  assert.equal((await paisa())[0]?.pricePaisa, null);
  assert.equal(await fillPricePaisa(db), 1);

  for (const sql of CONTRACT) await db.$executeRawUnsafe(sql);
  await assert.rejects(listProducts(db), { code: "P2022" });
});
