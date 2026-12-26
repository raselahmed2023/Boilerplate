async function loadProducts(address) {
  const response = await fetch(address);
  // A 404 page also counts as a reply, so check the status
  if (!response.ok) throw new Error(`Status ${response.status}`);
  return response.json();
}

const products = await loadProducts("/samples/products.json");
console.log(products.map((product) => product.name));

try {
  await loadProducts("/samples/nothing-here.json");
} catch (error) {
  console.log("Failed:", error.message);
}
