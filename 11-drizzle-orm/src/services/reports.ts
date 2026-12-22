// Answers questions about sales with joins and totals.
import { and, count, desc, eq, isNull, sql, sum } from "drizzle-orm";

import type { Database } from "../db/client.ts";
import { courses, orderItems, orders, students } from "../db/schema.ts";

// A left join keeps courses that nobody has bought yet.
export async function salesByCourse(db: Database) {
  return db
    .select({
      title: courses.title,
      sold: count(orders.id),
      revenue: sql<number>`coalesce(${sum(orderItems.price)} filter (where ${orders.id} is not null), 0)`.mapWith(Number),
    })
    .from(courses)
    .leftJoin(orderItems, eq(orderItems.courseId, courses.id))
    .leftJoin(orders, and(eq(orders.id, orderItems.orderId), eq(orders.status, "paid")))
    .groupBy(courses.id)
    .orderBy((row) => [desc(row.revenue), courses.id]);
}

export async function studentsWithoutOrders(db: Database) {
  return db
    .select({ name: students.name, email: students.email })
    .from(students)
    .leftJoin(orders, eq(orders.studentId, students.id))
    .where(isNull(orders.id))
    .orderBy(students.id);
}
