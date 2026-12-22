// Shows a price the way Bangladesh writes it, such as ৳1,25,000.

export function formatPrice(amount: number): string {
  return `৳${amount.toLocaleString("en-IN")}`;
}
