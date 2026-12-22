import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { loadItems, saveItems } from "../src/cart/storage.js";

const KEY = "golden-fibre-cart";
let saved;

// Node.js has no browser storage, so the tests use a small stand-in.
beforeEach(() => {
  saved = new Map();
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: (key) => saved.get(key) ?? null,
      setItem: (key, value) => saved.set(key, value),
    },
  });
});

test("a saved cart comes back unchanged", () => {
  const items = [{ productId: "tote-bag", quantity: 2 }];
  saveItems(items);
  assert.deepEqual(loadItems(), items);
});

test("a first visit starts with an empty cart", () => {
  assert.deepEqual(loadItems(), []);
});

test("damaged data is ignored", (t) => {
  t.mock.method(console, "warn", () => {});
  saved.set(KEY, "{not json");
  assert.deepEqual(loadItems(), []);

  saved.set(KEY, '[{"productId":"tote-bag","quantity":-4},{"productId":"coasters","quantity":1},null]');
  assert.deepEqual(loadItems(), [{ productId: "coasters", quantity: 1 }]);
});

test("blocked storage does not break the shop", (t) => {
  t.mock.method(console, "warn", () => {});
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    get: () => { throw new Error("Access denied"); },
  });
  assert.deepEqual(loadItems(), []);
  assert.doesNotThrow(() => saveItems([]));
});
