type Payment =
  | { method: "cash" }
  | { method: "card"; lastFourDigits: string }
  | { method: "mobile"; transactionId: string };

function describe(payment: Payment): string {
  switch (payment.method) {
    case "cash":
      return "Cash on delivery";
    case "card":
      return `Card ending in ${payment.lastFourDigits}`;
    case "mobile":
      return `Mobile payment ${payment.transactionId}`;
  }
}

console.log(describe({ method: "card", lastFourDigits: "4242" }));
console.log(describe({ method: "cash" }));

// Try it: add { method: "bank" } to Payment and read the error
