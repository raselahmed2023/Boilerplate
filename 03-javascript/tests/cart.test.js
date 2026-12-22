import assert from "node:assert/strict";
import { test } from "node:test";
import { CartError, createCart, fitToStock } from "../src/cart/cart.js";

const basket = { id: "storage-basket", name: "Storage basket", stock: 3 };
const rug = { id: "floor-rug", name: "Floor rug", stock: 5 };

test("adding the same product twice raises its quantity", () => {
  const cart = createCart();
  cart.add(basket);
  cart.add(rug);
  cart.add(basket);

  assert.deepEqual(cart.getItems(), [
    { productId: "storage-basket", quantity: 2 },
    { productId: "floor-rug", quantity: 1 },
  ]);
});

test("a customer can't add more than the stock", () => {
  const cart = createCart([{ productId: "storage-basket", quantity: 3 }]);

  assert.throws(() => cart.add(basket), CartError);
  assert.equal(cart.getQuantity("storage-basket"), 3);
});

test("a quantity of zero removes the product", () => {
  const cart = createCart([{ productId: "floor-rug", quantity: 1 }]);
  cart.setQuantity(rug, 0);
  assert.deepEqual(cart.getItems(), []);
});

test("changing the returned items does not change the cart", () => {
  const cart = createCart([{ productId: "floor-rug", quantity: 1 }]);
  cart.getItems()[0].quantity = 99;
  assert.equal(cart.getQuantity("floor-rug"), 1);
});

test("listeners run after every change", () => {
  const cart = createCart();
  const quantities = [];
  cart.onChange(() => quantities.push(cart.getQuantity("floor-rug")));
  cart.add(rug);
  cart.add(rug);
  assert.deepEqual(quantities, [1, 2]);
});

test("an old cart is reduced to what is still in stock", () => {
  const saved = [
    { productId: "storage-basket", quantity: 8 },
    { productId: "plant-pot-cover", quantity: 1 },
    { productId: "discontinued-lamp", quantity: 1 },
  ];
  const products = [basket, { id: "plant-pot-cover", stock: 0 }];
  assert.deepEqual(fitToStock(saved, products), [{ productId: "storage-basket", quantity: 3 }]);
});
