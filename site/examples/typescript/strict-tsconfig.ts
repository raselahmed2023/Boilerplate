// This editor uses "strict": true, so TypeScript warns about missing values.
const products = [{ name: "Tote bag", price: 850 }];

const rug = products.find((product) => product.name === "Floor rug");

// Remove the ?. to see the error: rug may be undefined
console.log(rug?.price ?? "Not found");
