// The tables, how they belong together, and their TypeScript types.
import { relations, sql } from "drizzle-orm";
import {
  check,
  index,
  integer,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
  unique,
} from "drizzle-orm/pg-core";

export const orderStatus = pgEnum("order_status", ["paid", "cancelled"]);

const id = () => integer().primaryKey().generatedAlwaysAsIdentity();
const createdAt = () => timestamp("created_at", { withTimezone: true }).notNull().defaultNow();

export const students = pgTable("students", {
  id: id(),
  name: text().notNull(),
  email: text().notNull().unique(),
  createdAt: createdAt(),
});

export const courses = pgTable(
  "courses",
  {
    id: id(),
    slug: text().notNull().unique(),
    title: text().notNull(),
    price: integer().notNull(),
    seats: integer().notNull(),
  },
  (table) => [
    index("courses_price_idx").on(table.price),
    check("courses_price_positive", sql`${table.price} > 0`),
    check("courses_seats_not_negative", sql`${table.seats} >= 0`),
  ],
);

export const lessons = pgTable(
  "lessons",
  {
    id: id(),
    courseId: integer("course_id")
      .notNull()
      .references(() => courses.id, { onDelete: "cascade" }),
    position: integer().notNull(),
    title: text().notNull(),
    minutes: integer().notNull(),
  },
  (table) => [unique().on(table.courseId, table.position)],
);

export const orders = pgTable(
  "orders",
  {
    id: id(),
    studentId: integer("student_id")
      .notNull()
      .references(() => students.id),
    status: orderStatus().notNull().default("paid"),
    total: integer().notNull(),
    createdAt: createdAt(),
  },
  (table) => [index("orders_student_idx").on(table.studentId)],
);

export const orderItems = pgTable(
  "order_items",
  {
    orderId: integer("order_id")
      .notNull()
      .references(() => orders.id, { onDelete: "cascade" }),
    courseId: integer("course_id")
      .notNull()
      .references(() => courses.id),
    // The price on the day of the order.
    price: integer().notNull(),
  },
  (table) => [primaryKey({ columns: [table.orderId, table.courseId] })],
);

// Many-to-many: a student takes many courses, and a course has many students.
export const enrollments = pgTable(
  "enrollments",
  {
    studentId: integer("student_id")
      .notNull()
      .references(() => students.id),
    courseId: integer("course_id")
      .notNull()
      .references(() => courses.id),
  },
  (table) => [primaryKey({ columns: [table.studentId, table.courseId] })],
);

// The relations below are for db.query only. They don't change the database.
export const studentsRelations = relations(students, ({ many }) => ({
  orders: many(orders),
  enrollments: many(enrollments),
}));

export const coursesRelations = relations(courses, ({ many }) => ({
  lessons: many(lessons),
  enrollments: many(enrollments),
}));

export const lessonsRelations = relations(lessons, ({ one }) => ({
  course: one(courses, { fields: [lessons.courseId], references: [courses.id] }),
}));

export const ordersRelations = relations(orders, ({ one, many }) => ({
  student: one(students, { fields: [orders.studentId], references: [students.id] }),
  items: many(orderItems),
}));

export const orderItemsRelations = relations(orderItems, ({ one }) => ({
  order: one(orders, { fields: [orderItems.orderId], references: [orders.id] }),
  course: one(courses, { fields: [orderItems.courseId], references: [courses.id] }),
}));

export const enrollmentsRelations = relations(enrollments, ({ one }) => ({
  student: one(students, { fields: [enrollments.studentId], references: [students.id] }),
  course: one(courses, { fields: [enrollments.courseId], references: [courses.id] }),
}));

export type Course = typeof courses.$inferSelect;
export type NewCourse = typeof courses.$inferInsert;
export type Order = typeof orders.$inferSelect;
