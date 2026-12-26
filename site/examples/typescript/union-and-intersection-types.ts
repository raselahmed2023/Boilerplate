// One of these
type Status = "pending" | "paid" | "sent";
// All of these together
type Saved = { id: number };
type Order = Saved & { customer: string; status: Status };

const order: Order = { id: 42, customer: "Mim", status: "paid" };

function formatId(id: string | number): string {
  // Check first, then use what belongs to that type
  return typeof id === "string" ? id.toUpperCase() : `#${id}`;
}

console.log(formatId(order.id), formatId("ab-7"), order.status);

// Try it: write "payed" instead of "paid"
