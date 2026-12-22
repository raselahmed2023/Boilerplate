// The cart itself: what is in it, and how many. It knows nothing about the page.

export class CartError extends Error {
  name = "CartError";
}

export function createCart(savedItems = []) {
  let items = [...savedItems];
  const listeners = [];

  function replaceItems(nextItems) {
    items = nextItems;
    listeners.forEach((listener) => listener());
  }

  function getQuantity(productId) {
    return items.find((item) => item.productId === productId)?.quantity ?? 0;
  }

  function setQuantity({ id, name, stock }, quantity) {
    if (quantity > stock) {
      throw new CartError(`${name}: only ${stock} in stock.`);
    }

    if (quantity < 1) {
      replaceItems(items.filter((item) => item.productId !== id));
    } else if (getQuantity(id) > 0) {
      replaceItems(items.map((item) => (item.productId === id ? { ...item, quantity } : item)));
    } else {
      replaceItems([...items, { productId: id, quantity }]);
    }
  }

  return {
    // Copies, so other code can't change the cart by accident.
    getItems: () => items.map((item) => ({ ...item })),
    getQuantity,
    setQuantity,
    add: (product) => setQuantity(product, getQuantity(product.id) + 1),
    onChange: (listener) => listeners.push(listener),
  };
}

// A saved cart can be days old, so drop or reduce what is no longer in stock.
export function fitToStock(items, products) {
  return items.flatMap(({ productId, quantity }) => {
    const stock = products.find((product) => product.id === productId)?.stock ?? 0;
    return stock > 0 ? [{ productId, quantity: Math.min(quantity, stock) }] : [];
  });
}
