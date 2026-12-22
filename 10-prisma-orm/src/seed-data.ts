// The sample user and products, and the code that adds them.
import type { Database } from "./database.ts";
import type { NewProduct } from "./products.ts";

const BAGS = { slug: "bags", name: "Bags" };
const HOME = { slug: "home", name: "Home" };
const KITCHEN = { slug: "kitchen", name: "Kitchen" };
const GIFTS = { slug: "gifts", name: "Gifts" };

const PRODUCTS: NewProduct[] = [
  { slug: "tote-bag", name: "Jute Tote Bag", price: 850, stock: 24, categories: [BAGS, GIFTS] },
  { slug: "storage-basket", name: "Storage Basket", price: 650, stock: 15, categories: [HOME] },
  { slug: "coasters", name: "Coasters, Set of 6", price: 320, stock: 40, categories: [KITCHEN, GIFTS] },
  { slug: "table-runner", name: "Table Runner", price: 480, stock: 18, categories: [KITCHEN] },
  { slug: "floor-rug", name: "Braided Floor Rug", price: 2400, stock: 6, categories: [HOME] },
  { slug: "plant-pot-cover", name: "Plant Pot Cover", price: 380, stock: 0, categories: [HOME] },
];

// upsert adds what is missing and leaves the rest alone, so it is safe to run again.
export async function seed(db: Database): Promise<void> {
  await db.user.upsert({
    where: { email: "nusrat@example.com" },
    update: {},
    create: {
      name: "Nusrat Jahan",
      email: "nusrat@example.com",
      profile: { create: { phone: "01712345678", address: "Mirpur, Dhaka" } },
    },
  });

  for (const { categories, ...product } of PRODUCTS) {
    await db.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: {
        ...product,
        categories: {
          connectOrCreate: categories.map((category) => ({
            where: { slug: category.slug },
            create: category,
          })),
        },
      },
    });
  }
}
