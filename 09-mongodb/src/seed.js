// The sample products, and the code that adds them.
import { pathToFileURL } from "node:url";

import { getDatabaseUri } from "./config.js";
import { withDatabase } from "./connection.js";
import { Product } from "./models/product.js";

export const PRODUCTS = [
  { slug: "tote-bag", name: "Jute Tote Bag", category: "bags", price: 850, stock: 24, details: { size: "38 × 40 cm" } },
  { slug: "storage-basket", name: "Storage Basket", category: "home", price: 650, stock: 15, details: { height: "30 cm" } },
  { slug: "coasters", name: "Coasters, Set of 6", category: "kitchen", price: 320, stock: 40, details: { shape: "round" } },
  { slug: "table-runner", name: "Table Runner", category: "kitchen", price: 480, stock: 18, details: { length: "180 cm" } },
  { slug: "floor-rug", name: "Braided Floor Rug", category: "home", price: 2400, stock: 6, details: { size: "120 × 180 cm" } },
  { slug: "plant-pot-cover", name: "Plant Pot Cover", category: "home", price: 380, stock: 0, details: { fits: "20 cm pots" } },
];

// Adds only the products that are missing, so it is safe to run again.
export async function seedProducts() {
  const result = await Product.bulkWrite(
    PRODUCTS.map((product) => ({
      updateOne: {
        filter: { slug: product.slug },
        update: { $setOnInsert: product },
        upsert: true,
      },
    })),
  );
  return result.upsertedCount;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  await withDatabase(getDatabaseUri(), async () => {
    console.log(`Products added: ${await seedProducts()}`);
  });
}
