const product = { name: "Floor rug", price: 2400, stock: 5 };

const { name, price } = product;
console.log(name, price);

const [first, second] = ["Dhaka", "Sylhet", "Khulna"];
console.log(first, second);

// In a function's parameters, with a default value
const describe = ({ name, colour = "natural" }) => `${name} (${colour})`;
console.log(describe(product));

// Safe when the object may be missing
const missing = undefined;
const { stock = 0 } = missing ?? {};
console.log(stock);
