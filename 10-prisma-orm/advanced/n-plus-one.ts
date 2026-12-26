// Lists orders with their customers, first with the N+1 problem and then without it.
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

import type { Database } from "../src/database.ts";
import { PrismaClient } from "../src/generated/client.ts";

// Reports the SQL of each query. With log: ["query"], Prisma prints it instead.
export function createLoggedDatabase(url: string, onQuery: (sql: string) => void) {
  const db = new PrismaClient({
    adapter: new PrismaBetterSqlite3({ url }),
    log: [{ emit: "event", level: "query" }],
  });
  db.$on("query", (event) => onQuery(event.query));
  return db;
}

// 20 orders: 21 queries.
export async function listOrdersSlowly(db: Database) {
  const orders = await db.order.findMany({ orderBy: { id: "desc" }, take: 20 });
  const rows = [];
  for (const { id, total, userId } of orders) {
    const user = await db.user.findUniqueOrThrow({ where: { id: userId } });
    rows.push({ id, total, user: { name: user.name } });
  }
  return rows;
}

// 20 orders: 2 queries.
export async function listOrders(db: Database) {
  return db.order.findMany({
    select: { id: true, total: true, user: { select: { name: true } } },
    orderBy: { id: "desc" },
    take: 20,
  });
}
