import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { calculateTotal, describePayment, OrderService } from "../src/services/order-service.ts";
import { UserService } from "../src/services/user-service.ts";
import type { Order, OrderDetails } from "../src/types/order.ts";
import type { User } from "../src/types/user.ts";
import { Repository } from "../src/utils/repository.ts";

const details: OrderDetails = {
  items: [
    { productId: "tote-bag", name: "Jute tote bag", unitPrice: 850, quantity: 2 },
    { productId: "coasters", name: "Coasters", unitPrice: 320, quantity: 1 },
  ],
  payment: { method: "cash" },
};

let orders: OrderService;
let customerId: string;

beforeEach(async () => {
  const users = new UserService(new Repository<User>());
  orders = new OrderService(new Repository<Order>(), users);
  const customer = await users.register({ name: "Nusrat Jahan", email: "nusrat@example.com", role: "customer" });
  assert.ok(customer.ok);
  customerId = customer.value.id;
});

test("the total multiplies price by quantity", () => {
  assert.equal(calculateTotal(details.items), 2020);
});

test("a new order is pending and shows only public customer details", async () => {
  const placed = await orders.place(customerId, details);
  assert.ok(placed.ok);
  assert.equal(placed.value.status, "pending");
  assert.deepEqual(placed.value.customer, { id: customerId, name: "Nusrat Jahan" });
});

test("an unknown customer can't place an order", async () => {
  assert.equal((await orders.place("nobody", details)).ok, false);
});

test("an order moves one step at a time", async () => {
  const placed = await orders.place(customerId, details);
  assert.ok(placed.ok);
  const { id } = placed.value;

  assert.equal((await orders.changeStatus(id, "delivered")).ok, false);
  for (const status of ["packed", "shipped", "delivered"] as const) {
    assert.equal((await orders.changeStatus(id, status)).ok, true);
  }
  assert.equal((await orders.changeStatus(id, "cancelled")).ok, false);
});

test("each payment method has its own description", () => {
  assert.equal(describePayment({ method: "cash" }), "Cash on delivery");
  assert.equal(describePayment({ method: "card", lastFourDigits: "4242" }), "Card ending in 4242");
  assert.equal(
    describePayment({ method: "mobile", provider: "Nagad", transactionId: "71QF" }),
    "Nagad, transaction 71QF",
  );
});
