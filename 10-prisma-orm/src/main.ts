// A complete example: uses each part once and prints the results.
import { createDatabase, getDatabaseUrl } from "./database.ts";
import { cancelOrder, placeOrder } from "./orders.ts";
import { listProducts } from "./products.ts";
import { seed } from "./seed-data.ts";
import { getUserPage } from "./users.ts";

const db = createDatabase(getDatabaseUrl());

try {
  await seed(db);

  const { products, total } = await listProducts(db, { category: "gifts", inStock: true });
  console.log(`Gifts in stock: ${total}`);
  console.table(products.map(({ name, price, stock }) => ({ name, price, stock })));

  const user = await db.user.findUniqueOrThrow({ where: { email: "nusrat@example.com" } });
  const order = await placeOrder(db, user.id, [
    { slug: "tote-bag", quantity: 2 },
    { slug: "coasters", quantity: 1 },
  ]);
  console.log(`Order placed: ${order.total} taka, ${order.status}`);
  for (const { product, quantity, unitPrice } of order.items) {
    console.log(`  ${quantity} × ${product.name} at ${unitPrice} taka`);
  }

  try {
    await placeOrder(db, user.id, [{ slug: "floor-rug", quantity: 20 }]);
  } catch (error) {
    console.log(`Order refused: ${(error as Error).message}`);
  }

  console.log("\nThe customer's page:");
  console.dir(await getUserPage(db, "nusrat@example.com"), { depth: null });

  const cancelled = await cancelOrder(db, order.id);
  console.log(`\nOrder ${cancelled.status}, and the stock is back.`);
} finally {
  await db.$disconnect();
}
