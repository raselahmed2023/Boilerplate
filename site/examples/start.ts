interface Product {
  name: string;
  price: number;
}

const products: Product[] = [
  { name: "Tote bag", price: 850 },
  { name: "Floor rug", price: 2400 },
];

const getTotal = (items: Product[]): number =>
  items.reduce((sum, item) => sum + item.price, 0);

console.log(`Total: ৳${getTotal(products)}`);
