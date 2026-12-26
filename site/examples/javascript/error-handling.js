class CartError extends Error {}

function addToCart(quantity, stock) {
  if (quantity > stock) throw new CartError(`Only ${stock} in stock.`);
  return `${quantity} added`;
}

for (const quantity of [2, 9]) {
  try {
    console.log(addToCart(quantity, 3));
  } catch (error) {
    // An expected problem gets a message. A real bug goes on.
    if (!(error instanceof CartError)) throw error;
    console.log("Sorry:", error.message);
  } finally {
    console.log("Checked", quantity);
  }
}
