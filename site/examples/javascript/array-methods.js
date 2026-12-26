const cart = [
  { name: "Tote bag", price: 850, quantity: 2 },
  { name: "Coasters", price: 320, quantity: 1 },
  { name: "Floor rug", price: 2400, quantity: 1 },
];

console.log(cart.map((item) => item.name));
console.log(cart.filter((item) => item.price < 1000));
console.log(cart.find((item) => item.name === "Coasters"));
console.log(cart.some((item) => item.price > 2000));

const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
console.log("Total:", total);
