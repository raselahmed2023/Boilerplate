interface Entity {
  id: number;
}

// T is a blank. It is filled in when you call the function.
function findById<T extends Entity>(items: T[], id: number): T | undefined {
  return items.find((item) => item.id === id);
}

const products = [{ id: 1, name: "Tote bag" }, { id: 2, name: "Rug" }];
const orders = [{ id: 7, total: 1770 }];

// TypeScript still knows which kind of thing comes back
console.log(findById(products, 2)?.name);
console.log(findById(orders, 7)?.total);
