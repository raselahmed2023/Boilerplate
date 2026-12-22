import assert from "node:assert/strict";
import { test } from "node:test";
import { calculateTotals, CouponError, findCoupon, getCartLines } from "../src/cart/pricing.js";
import { formatPrice } from "../src/utils/format-price.js";

const products = [
  { id: "tote-bag", price: 850 },
  { id: "coasters", price: 325 },
];

test("totals include the discount and delivery", () => {
  const lines = getCartLines([{ productId: "tote-bag", quantity: 2 }], products);
  const totals = calculateTotals(lines, { coupon: findCoupon("JUTE10"), deliveryCost: 60 });
  assert.deepEqual(totals, { subtotal: 1700, discount: 170, delivery: 60, total: 1590 });
});

test("the coupon needs a minimum order", () => {
  const lines = getCartLines([{ productId: "tote-bag", quantity: 1 }], products);
  assert.equal(calculateTotals(lines, { coupon: findCoupon("JUTE10") }).discount, 0);
});

test("discounts are rounded to whole taka", () => {
  const items = [{ productId: "tote-bag", quantity: 1 }, { productId: "coasters", quantity: 1 }];
  const totals = calculateTotals(getCartLines(items, products), { coupon: findCoupon("JUTE10") });
  assert.equal(totals.discount, 118); // 10% of 1175 is 117.5
});

test("an empty cart costs nothing, even with a delivery area", () => {
  assert.equal(calculateTotals([], { deliveryCost: 120 }).total, 0);
});

test("coupon codes ignore spaces and letter case", () => {
  assert.equal(findCoupon("  jute10 ").percent, 10);
  assert.throws(() => findCoupon("EID50"), CouponError);
});

test("prices use Bangladeshi digit groups", () => {
  assert.equal(formatPrice(850), "৳850");
  assert.equal(formatPrice(125000), "৳1,25,000");
});
