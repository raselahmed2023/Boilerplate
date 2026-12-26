interface Person {
  name: string;
}
interface Customer extends Person {
  phone: string;
}

// Only a type can name a union or a tuple
type Payment = "cash" | "card";
type Line = [product: string, quantity: number];

const customer: Customer = { name: "Rafi", phone: "01700000000" };
const payment: Payment = "cash";
const line: Line = ["Tote bag", 2];

console.log(customer.name, payment, line);
