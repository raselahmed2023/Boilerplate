// A complete example: uses every service once and prints the results.
import { getDatabaseUri } from "./config.js";
import { withDatabase } from "./connection.js";
import { seedProducts } from "./seed.js";
import { cancelOrder, placeOrder } from "./services/orders.js";
import { explainSearch, getProduct, listProducts } from "./services/products.js";
import { bestSellers, salesByDay } from "./services/reports.js";

const customer = { name: "Nusrat Jahan", phone: "01712345678", address: "Mirpur, Dhaka" };

await withDatabase(getDatabaseUri(), async () => {
  await seedProducts();

  const { products, total } = await listProducts({ category: "home", inStock: true });
  console.log(`\nHome products in stock: ${total}`);
  console.table(products.map(({ name, price, stock }) => ({ name, price, stock })));

  const order = await placeOrder({
    customer,
    items: [
      { slug: "tote-bag", quantity: 2 },
      { slug: "coasters", quantity: 1 },
    ],
  });
  console.log(`Order placed: ${order.total} taka, ${order.status}`);
  console.log(`Bags left: ${(await getProduct("tote-bag")).stock}`);

  try {
    await placeOrder({
      customer,
      items: [
        { slug: "tote-bag", quantity: 1 },
        { slug: "floor-rug", quantity: 20 },
      ],
    });
  } catch (error) {
    console.log(`Order refused: ${error.message}`);
  }
  console.log(`Bags left: ${(await getProduct("tote-bag")).stock}`);

  console.log("\nBest sellers");
  console.table(await bestSellers());
  console.log("Sales by day");
  console.table(await salesByDay());

  console.log("Search by category:", await explainSearch({ category: "bags" }));
  console.log("Search by name:", await explainSearch({ name: "Jute Tote Bag" }));

  await cancelOrder(order._id);
  console.log(`\nOrder cancelled. Bags left: ${(await getProduct("tote-bag")).stock}`);
});
