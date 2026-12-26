interface Product {
  name: string;
  price: number;
}

// key can only be "name" or "price"
function getValue<K extends keyof Product>(product: Product, key: K): Product[K] {
  return product[key];
}

const rug: Product = { name: "Floor rug", price: 2400 };
console.log(getValue(rug, "name").toUpperCase());
console.log(getValue(rug, "price") * 2);

// Try it: ask for "prise" and read the error
