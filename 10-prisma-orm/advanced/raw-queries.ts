// Asks a question in SQL that Prisma's own methods can't answer, and keeps the input safe.
import type { Database } from "../src/database.ts";

export async function revenueByProduct(db: Database, text: string, minimum = 1) {
  // Prisma sends the values in ${…} apart from the SQL, so nobody can add a command.
  const rows = await db.$queryRaw<{ name: string; revenue: bigint }[]>`
    SELECT Product.name, SUM(OrderItem.quantity * OrderItem.unitPrice) AS revenue
    FROM OrderItem
    JOIN Product ON Product.id = OrderItem.productId
    WHERE Product.name LIKE ${`%${text}%`}
    GROUP BY Product.id
    HAVING revenue >= ${minimum}
    ORDER BY revenue DESC
  `;
  return rows.map(({ name, revenue }) => ({ name, revenue: Number(revenue) }));
}
