const products = [
  { name: "Tote bag", price: 850 },
  { name: "Floor rug", price: 2400 },
];

const total = products.reduce((sum, product) => sum + product.price, 0);
console.log(`Total: ৳${total}`);
console.table(products);
