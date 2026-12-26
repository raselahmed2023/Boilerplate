// Adds a computed field and a method of our own to the Prisma client.
import type { Database } from "../src/database.ts";
import { Prisma } from "../src/generated/client.ts";

export function withShopExtras(db: Database) {
  return db.$extends({
    result: {
      product: {
        label: {
          needs: { name: true, price: true },
          compute: ({ name, price }) => `${name}: ৳${price}`,
        },
      },
    },
    model: {
      product: {
        async isAvailable(slug: string, quantity: number) {
          const products = Prisma.getExtensionContext(this);
          return (await products.count({ where: { slug, stock: { gte: quantity } } })) === 1;
        },
      },
    },
  });
}
