// Moves prices from taka to paisa while the shop stays open: the SQL for the first and
// the last step, and the function that fills the new column in between.
import type { Database } from "../src/database.ts";

export const EXPAND = `ALTER TABLE "Product" ADD COLUMN "pricePaisa" INTEGER`;

export const CONTRACT = [
  `DROP INDEX "Product_price_idx"`,
  `ALTER TABLE "Product" DROP COLUMN "price"`,
];

export async function fillPricePaisa(db: Database, batch = 500): Promise<number> {
  let filled = 0;
  while (true) {
    const count = await db.$executeRaw`
      UPDATE Product SET pricePaisa = price * 100
      WHERE id IN (SELECT id FROM Product WHERE pricePaisa IS NULL LIMIT ${batch})
    `;
    filled += count;
    if (count < batch) return filled;
  }
}
