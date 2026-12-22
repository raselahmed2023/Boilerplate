import assert from "node:assert/strict";
import { after, before, beforeEach, test } from "node:test";

import { eq, sql } from "drizzle-orm";

import { openDatabase } from "../src/db/client.ts";
import { courses, enrollments, orders, students } from "../src/db/schema.ts";
import { seed } from "../src/db/seed-data.ts";
import {
  addCourse,
  changePrice,
  deleteCourse,
  getCoursePage,
  listCourses,
  prepareFindCourse,
} from "../src/services/courses.ts";
import { cancelOrder, getOrders, placeOrder } from "../src/services/orders.ts";
import { salesByCourse, studentsWithoutOrders } from "../src/services/reports.ts";

// By default the tests use a PostgreSQL in memory. TEST_DATABASE_URL must name an empty database,
// because every table is cleared before each test.
const { db, migrate, close } = openDatabase(process.env["TEST_DATABASE_URL"] ?? "memory://");
const findCourse = prepareFindCourse(db);

before(migrate);
after(close);
beforeEach(async () => {
  await db.execute(
    sql`truncate students, courses, lessons, orders, order_items, enrollments restart identity`,
  );
  await seed(db);
});

const seatsIn = async (slug: string) => (await findCourse(slug))?.seats;
const NUSRAT = 1;
const TANVIR = 2;

test("running the migrations and the seed again changes nothing", async () => {
  await migrate();
  await seed(db);
  assert.equal((await listCourses(db)).total, 3);
  assert.equal(await db.$count(students), 3);
});

test("a course can be added, read, changed and deleted", async () => {
  const course = await addCourse(db, { slug: "git", title: "Git", price: 900, seats: 10 });
  assert.equal((await findCourse("git"))?.id, course.id);
  assert.equal((await changePrice(db, "git", 1000)).price, 1000);
  assert.equal(await deleteCourse(db, "git"), true);
  assert.equal(await deleteCourse(db, "git"), false);
  await assert.rejects(changePrice(db, "git", 1), { code: "NOT_FOUND" });
});

test("the database refuses bad values", async () => {
  await assert.rejects(addCourse(db, { slug: "free", title: "Free", price: 0, seats: 1 }));
  await assert.rejects(addCourse(db, { slug: "javascript", title: "Copy", price: 1, seats: 1 }));
  await assert.rejects(db.update(courses).set({ seats: -1 }).where(eq(courses.slug, "databases")));
});

test("courses can be searched, sorted and split into pages", async () => {
  const cheap = await listCourses(db, { maxPrice: 3000 });
  assert.deepEqual(cheap.courses.map((course) => course.slug), ["web-basics", "javascript"]);
  assert.equal((await listCourses(db, { text: "JAVA" })).total, 1);

  const second = await listCourses(db, { page: 2, limit: 2 });
  assert.deepEqual(second.courses.map((course) => course.slug), ["databases"]);
  assert.equal(second.total, 3);
});

test("a course page contains its lessons in order", async () => {
  assert.deepEqual(await getCoursePage(db, "javascript"), {
    title: "JavaScript for Beginners",
    price: 2500,
    lessons: [
      { position: 1, title: "Values and functions" },
      { position: 2, title: "Working with the page" },
    ],
  });
});

test("an order takes the seats and enrolls the student", async () => {
  const order = await placeOrder(db, NUSRAT, ["web-basics", "databases", "databases"]);
  assert.equal(order.total, 4700);
  assert.equal(await seatsIn("web-basics"), 29);
  assert.equal(await seatsIn("databases"), 0);
  assert.equal(await db.$count(enrollments), 2);

  await changePrice(db, "web-basics", 9000);
  const [saved] = await getOrders(db, NUSRAT);
  assert.equal(saved?.student.name, "Nusrat Jahan");
  assert.deepEqual(saved?.items.map((item) => item.price).sort(), [1500, 3200]);
});

test("if one course is full, nothing is saved", async () => {
  await placeOrder(db, NUSRAT, ["databases"]);
  await assert.rejects(placeOrder(db, TANVIR, ["databases", "javascript"]), { code: "NO_SEATS" });
  await assert.rejects(placeOrder(db, TANVIR, ["web-basics", "unknown"]), { code: "NO_SEATS" });
  assert.equal(await seatsIn("javascript"), 20);
  assert.equal(await seatsIn("web-basics"), 30);
  assert.equal(await db.$count(orders), 1);
});

test("two students can't take the last seat together", async () => {
  const results = await Promise.allSettled([
    placeOrder(db, NUSRAT, ["databases"]),
    placeOrder(db, TANVIR, ["databases"]),
  ]);
  assert.equal(results.filter((result) => result.status === "fulfilled").length, 1);
  assert.equal(await seatsIn("databases"), 0);
});

test("a student can't buy the same course twice, or nothing", async () => {
  await placeOrder(db, NUSRAT, ["javascript"]);
  await assert.rejects(placeOrder(db, NUSRAT, ["javascript"]), { code: "ALREADY_ENROLLED" });
  assert.equal(await seatsIn("javascript"), 19);
  await assert.rejects(placeOrder(db, NUSRAT, []), { code: "EMPTY_ORDER" });
});

test("a cancelled order frees the seats once, and the course can be bought again", async () => {
  const order = await placeOrder(db, NUSRAT, ["databases"]);
  assert.equal((await cancelOrder(db, order.id)).status, "cancelled");
  await assert.rejects(cancelOrder(db, order.id), { code: "CANNOT_CANCEL" });
  assert.equal(await seatsIn("databases"), 1);
  await placeOrder(db, NUSRAT, ["databases"]);
});

test("reports count only paid orders", async () => {
  await placeOrder(db, NUSRAT, ["web-basics"]);
  await placeOrder(db, TANVIR, ["web-basics"]);
  const cancelled = await placeOrder(db, NUSRAT, ["databases"]);
  await cancelOrder(db, cancelled.id);

  assert.deepEqual(await salesByCourse(db), [
    { title: "Web Basics with HTML and CSS", sold: 2, revenue: 3000 },
    { title: "JavaScript for Beginners", sold: 0, revenue: 0 },
    { title: "Databases in Practice", sold: 0, revenue: 0 },
  ]);
  assert.deepEqual(await studentsWithoutOrders(db), [
    { name: "Mim Akter", email: "mim@example.com" },
  ]);
});
