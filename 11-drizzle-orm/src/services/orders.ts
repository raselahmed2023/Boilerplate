// Places and cancels orders, and keeps the number of seats right.
import { and, desc, eq, gt, inArray, sql } from "drizzle-orm";

import type { Database } from "../db/client.ts";
import { courses, enrollments, orderItems, orders, type Order } from "../db/schema.ts";
import { CourseError } from "../errors.ts";

// Takes the seats, saves the order and enrolls the student, or does nothing at all.
export async function placeOrder(db: Database, studentId: number, slugs: string[]): Promise<Order> {
  // Sorted, so that two orders lock the same courses in the same order.
  const wanted = [...new Set(slugs)].sort();
  if (wanted.length === 0) throw new CourseError("EMPTY_ORDER", "Choose at least one course");

  return db.transaction(async (tx) => {
    const booked = [];
    for (const slug of wanted) {
      const [course] = await tx
        .update(courses)
        .set({ seats: sql`${courses.seats} - 1` })
        .where(and(eq(courses.slug, slug), gt(courses.seats, 0)))
        .returning({ courseId: courses.id, price: courses.price });
      // An error inside the function undoes everything.
      if (!course) throw new CourseError("NO_SEATS", `No seats left in "${slug}"`);
      booked.push(course);
    }

    const enrolled = await tx
      .insert(enrollments)
      .values(booked.map(({ courseId }) => ({ studentId, courseId })))
      .onConflictDoNothing()
      .returning();
    if (enrolled.length < booked.length) {
      throw new CourseError("ALREADY_ENROLLED", "The student already has one of these courses");
    }

    const total = booked.reduce((sum, { price }) => sum + price, 0);
    const [order] = await tx.insert(orders).values({ studentId, total }).returning();
    await tx.insert(orderItems).values(booked.map((item) => ({ ...item, orderId: order!.id })));
    return order!;
  });
}

export async function cancelOrder(db: Database, orderId: number): Promise<Order> {
  return db.transaction(async (tx) => {
    const [order] = await tx
      .update(orders)
      .set({ status: "cancelled" })
      .where(and(eq(orders.id, orderId), eq(orders.status, "paid")))
      .returning();
    if (!order) throw new CourseError("CANNOT_CANCEL", "Only a paid order can be cancelled");

    const items = await tx.select().from(orderItems).where(eq(orderItems.orderId, orderId));
    const courseIds = items.map((item) => item.courseId);
    await tx
      .update(courses)
      .set({ seats: sql`${courses.seats} + 1` })
      .where(inArray(courses.id, courseIds));
    await tx
      .delete(enrollments)
      .where(
        and(eq(enrollments.studentId, order.studentId), inArray(enrollments.courseId, courseIds)),
      );
    return order;
  });
}

export async function getOrders(db: Database, studentId: number) {
  return db.query.orders.findMany({
    where: eq(orders.studentId, studentId),
    orderBy: desc(orders.id),
    with: {
      student: { columns: { name: true } },
      items: {
        columns: { price: true },
        with: { course: { columns: { title: true } } },
      },
    },
  });
}
