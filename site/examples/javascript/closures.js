function createCart() {
  const items = []; // Nobody outside can reach this list

  return {
    add: (name) => items.push(name),
    count: () => items.length,
  };
}

const cart = createCart();
cart.add("Tote bag");
cart.add("Coasters");
console.log(cart.count());
console.log(cart.items);

// Every cart has its own list
console.log(createCart().count());
