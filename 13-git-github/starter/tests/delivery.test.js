import assert from "node:assert/strict";
import { test } from "node:test";

import { deliveryCharge } from "../src/delivery.js";

test("the charge depends on the area", () => {
  assert.equal(deliveryCharge("inside-dhaka", 850), 60);
  assert.equal(deliveryCharge("outside-dhaka", 850), 120);
});

test("delivery is free from 3000 taka", () => {
  assert.equal(deliveryCharge("outside-dhaka", 2999), 120);
  assert.equal(deliveryCharge("outside-dhaka", 3000), 0);
});

test("an unknown area is an error", () => {
  assert.throws(() => deliveryCharge("moon", 850), /Unknown delivery area/);
});
