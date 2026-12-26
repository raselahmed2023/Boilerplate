type Brand<T, Name extends string> = T & { readonly __brand: Name };
type UserId = Brand<string, "UserId">;
type OrderId = Brand<string, "OrderId">;

// Only these two functions turn a text into an id
function toUserId(text: string): UserId {
  if (!/^USR-\d+$/.test(text)) throw new Error(`Not a user id: ${text}`);
  return text as UserId;
}
function toOrderId(text: string): OrderId {
  if (!/^ORD-\d+$/.test(text)) throw new Error(`Not an order id: ${text}`);
  return text as OrderId;
}

function cancelOrder(order: OrderId, user: UserId): string {
  return `${user} cancelled ${order}`;
}

const user = toUserId("USR-7");
const order = toOrderId("ORD-42");
console.log(cancelOrder(order, user));

// @ts-expect-error The two ids are in the wrong order
console.log(cancelOrder(user, order));

// @ts-expect-error A plain text isn't an order id
console.log(cancelOrder("ORD-42", user));

// The brand exists only for TypeScript. At run time, an id is a normal text.
console.log(typeof order, order.length);

try {
  toOrderId("42");
} catch (error) {
  console.log(error instanceof Error ? error.message : error);
}
