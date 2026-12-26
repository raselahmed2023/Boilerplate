const PROVIDERS = ["bkash", "nagad", "rocket"] as const;
type Provider = (typeof PROVIDERS)[number]; // "bkash" | "nagad" | "rocket"

const isProvider = (value: string): value is Provider =>
  PROVIDERS.some((provider) => provider === value);

// The same list fills a menu and checks the input
console.log(PROVIDERS.join(", "));
console.log(isProvider("nagad"), isProvider("nogod"));

enum OrderStatus {
  Pending = "pending",
  Paid = "paid",
}
console.log(OrderStatus.Paid);
