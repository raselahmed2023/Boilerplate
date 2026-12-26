// Ranks the courses by revenue: first a total for each course, then its place and share.
import { and, desc, eq, sql, sum } from "drizzle-orm";

import type { Database } from "../src/db/client.ts";
import { courses, orderItems, orders } from "../src/db/schema.ts";

export async function salesRanking(db: Database) {
  const sales = db.$with("sales").as(
    db
      .select({ title: courses.title, revenue: sum(orderItems.price).mapWith(Number).as("revenue") })
      .from(orderItems)
      .innerJoin(orders, and(eq(orders.id, orderItems.orderId), eq(orders.status, "paid")))
      .innerJoin(courses, eq(courses.id, orderItems.courseId))
      .groupBy(courses.id),
  );

  return db
    .with(sales)
    .select({
      place: sql<number>`rank() over (order by ${sales.revenue} desc)`.mapWith(Number),
      title: sales.title,
      revenue: sales.revenue,
      percent: sql<number>`round(100.0 * ${sales.revenue} / sum(${sales.revenue}) over ())`.mapWith(Number),
    })
    .from(sales)
    .orderBy(desc(sales.revenue), sales.title);
}
