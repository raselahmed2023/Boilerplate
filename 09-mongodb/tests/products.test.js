import assert from "node:assert/strict";
import { test } from "node:test";

import { Product } from "../src/models/product.js";
import { seedProducts } from "../src/seed.js";
import {
  changePrice,
  createProduct,
  deleteProduct,
  explainSearch,
  getProduct,
  listProducts,
} from "../src/services/products.js";
import { useTestDatabase } from "./database.js";

useTestDatabase();

const wallHanging = { slug: "wall-hanging", name: "Wall Hanging", category: "home", price: 900 };

test("seeding again adds nothing", async () => {
  assert.equal(await seedProducts(), 0);
  assert.equal(await Product.countDocuments(), 6);
});

test("a product can be created, read, changed and deleted", async () => {
  await createProduct({ ...wallHanging, details: { colour: "natural" } });
  const saved = await getProduct("wall-hanging");
  assert.equal(saved.stock, 0);
  assert.equal(saved.details.colour, "natural");

  assert.equal((await changePrice("wall-hanging", 950)).price, 950);
  assert.equal(await deleteProduct("wall-hanging"), true);
  await assert.rejects(getProduct("wall-hanging"), { code: "NOT_FOUND" });
});

test("invalid products are refused", async () => {
  const bad = [
    { ...wallHanging, price: -5 },
    { ...wallHanging, price: 99.5 },
    { ...wallHanging, category: "toys" },
    { ...wallHanging, slug: "Wall Hanging" },
    { ...wallHanging, name: undefined },
  ];
  for (const input of bad) {
    await assert.rejects(createProduct(input), { name: "ValidationError" });
  }
  await assert.rejects(changePrice("tote-bag", -1), { name: "ValidationError" });
  assert.equal((await getProduct("tote-bag")).price, 850);
});

test("two products can't share a slug", async () => {
  await assert.rejects(createProduct({ ...wallHanging, slug: "tote-bag" }), { code: "SLUG_TAKEN" });
});

test("products can be filtered, sorted and split into pages", async () => {
  const home = await listProducts({ category: "home", inStock: true });
  assert.deepEqual(home.products.map((product) => product.slug), ["storage-basket", "floor-rug"]);

  const cheap = await listProducts({ maxPrice: 480 });
  assert.equal(cheap.total, 3);

  const second = await listProducts({ page: 2, limit: 4 });
  assert.deepEqual(second.products.map((product) => product.price), [850, 2400]);
  assert.equal(second.pages, 2);

  assert.equal((await listProducts({ page: -3, limit: "many" })).page, 1);
});

test("an operator sent as a category finds nothing", async () => {
  assert.equal((await listProducts({ category: { $ne: null } })).total, 0);
});

test("a search by category uses the index, and a search by name doesn't", async () => {
  assert.deepEqual(await explainSearch({ category: "bags" }), {
    usesIndex: true,
    documentsRead: 1,
    documentsFound: 1,
  });
  assert.deepEqual(await explainSearch({ name: "Jute Tote Bag" }), {
    usesIndex: false,
    documentsRead: 6,
    documentsFound: 1,
  });
});
