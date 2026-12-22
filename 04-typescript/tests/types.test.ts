// These checks run in the compiler. Each @ts-expect-error line must contain a
// mistake that TypeScript catches; if it stops catching one, `tsc` fails.
import { test } from "node:test";
import type { Order, OrderStatus, Payment } from "../src/types/order.ts";
import type { NewUser, PublicUser } from "../src/types/user.ts";
import { sortBy } from "../src/utils/sort-by.ts";

test("the compiler rejects common mistakes", () => {
  // @ts-expect-error "sent" is not a status
  const status: OrderStatus = "sent";

  // @ts-expect-error a card payment needs the last four digits
  const payment: Payment = { method: "card" };

  // @ts-expect-error the server chooses the id
  const user: NewUser = { id: "42", name: "Imran", email: "imran@example.com", role: "customer" };

  // @ts-expect-error a public profile has no email address
  const readEmail = (profile: PublicUser) => profile.email;

  // @ts-expect-error orders have no "price" to sort by
  const sortOrders = (orders: Order[]) => sortBy(orders, "price");

  void [status, payment, user, readEmail, sortOrders];
});
