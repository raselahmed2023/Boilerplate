import assert from "node:assert/strict";
import { test } from "node:test";
import { parseOrderDetails } from "../src/utils/parse-order.ts";

const item = { productId: "floor-rug", name: "Floor rug", unitPrice: 2400, quantity: 1 };

test("a complete order is accepted", () => {
  const input: unknown = { items: [item], payment: { method: "card", lastFourDigits: "4242" } };
  assert.equal(parseOrderDetails(input).ok, true);
});

const badOrders: Record<string, unknown> = {
  "nothing at all": null,
  "no items": { items: [], payment: { method: "cash" } },
  "a quantity of zero": { items: [{ ...item, quantity: 0 }], payment: { method: "cash" } },
  "a price written as text": { items: [{ ...item, unitPrice: "2400" }], payment: { method: "cash" } },
  "an unknown payment method": { items: [item], payment: { method: "cheque" } },
  "an unknown mobile provider": {
    items: [item],
    payment: { method: "mobile", provider: "PayFast", transactionId: "71QF" },
  },
};

for (const [name, input] of Object.entries(badOrders)) {
  test(`rejected: ${name}`, () => assert.equal(parseOrderDetails(input).ok, false));
}
