// A complete example: registers a customer, reads an order from a file and moves it along.
import { readFile } from "node:fs/promises";
import { calculateTotal, describePayment, OrderService } from "./services/order-service.ts";
import { UserService } from "./services/user-service.ts";
import { STATUS_LABELS, type Order } from "./types/order.ts";
import type { Result } from "./types/result.ts";
import type { User } from "./types/user.ts";
import { formatPrice } from "./utils/format-price.ts";
import { parseOrderDetails } from "./utils/parse-order.ts";
import { Repository } from "./utils/repository.ts";

function getValue<T>(result: Result<T>): T {
  if (!result.ok) throw new Error(result.error);
  return result.value;
}

const users = new UserService(new Repository<User>());
const orders = new OrderService(new Repository<Order>(), users);

const customer = getValue(
  await users.register({ name: "Nusrat Jahan", email: "nusrat@example.com", role: "customer" }),
);

const file = await readFile(new URL("../data/new-order.json", import.meta.url), "utf8");
const input: unknown = JSON.parse(file);
const order = getValue(await orders.place(customer.id, getValue(parseOrderDetails(input))));

console.log(`Order for ${order.customer.name}`);
for (const { name, quantity, unitPrice } of order.items) {
  console.log(`  ${quantity} x ${name}: ${formatPrice(quantity * unitPrice)}`);
}
console.log(`Total: ${formatPrice(calculateTotal(order.items))}`);
console.log(`Payment: ${describePayment(order.payment)}`);

const packed = getValue(await orders.changeStatus(order.id, "packed"));
console.log(`Status: ${STATUS_LABELS[packed.status]}`);

const skipped = await orders.changeStatus(order.id, "delivered");
if (!skipped.ok) console.log(`Not allowed: ${skipped.error}`);
