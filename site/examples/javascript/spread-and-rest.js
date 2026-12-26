// Spread unpacks a list or an object
const items = ["Tote bag", "Coasters"];
const more = [...items, "Floor rug"];
console.log(items.length, more.length);

const product = { name: "Tote bag", price: 850 };
const onSale = { ...product, price: 700 };
console.log(product.price, onSale.price);

// Rest collects the arguments into a list
const addAll = (...prices) => prices.reduce((sum, price) => sum + price, 0);
console.log(addAll(850, 320, 650));
