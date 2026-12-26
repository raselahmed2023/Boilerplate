// Sells what is left of a product. Nothing is locked, and no piece is sold twice.
import type { Database } from "../src/database.ts";
import { ShopError } from "../src/errors.ts";

export async function sellUpTo(db: Database, slug: string, wanted: number): Promise<number> {
  if (!Number.isInteger(wanted) || wanted < 1) {
    throw new ShopError("BAD_QUANTITY", "The quantity must be 1 or more");
  }

  for (let attempt = 1; attempt <= 5; attempt += 1) {
    const { stock } = await db.product.findUniqueOrThrow({ where: { slug } });
    const sold = Math.min(stock, wanted);
    if (sold === 0) return 0;

    // Save only if the stock is still the number that we have just read.
    const { count } = await db.product.updateMany({
      where: { slug, stock },
      data: { stock: stock - sold },
    });
    if (count === 1) return sold;
  }
  throw new ShopError("NOT_AVAILABLE", `Too many people are buying "${slug}". Try again.`);
}
