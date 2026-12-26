import assert from "node:assert/strict";
import { after, before, beforeEach, test } from "node:test";

import { eq, sql } from "drizzle-orm";

import { listCoursesAfter } from "../advanced/cursor-pages.ts";
import { searchCourses } from "../advanced/dynamic-search.ts";
import { measureNextLesson, reserveForTeam } from "../advanced/row-locks.ts";
import { salesRanking } from "../advanced/sales-ranking.ts";
import { importCourses } from "../advanced/upserts.ts";
import { openDatabase } from "../src/db/client.ts";
import { courses, lessons } from "../src/db/schema.ts";
import { seed } from "../src/db/seed-data.ts";
import { addCourse, listCourses } from "../src/services/courses.ts";
import { cancelOrder, placeOrder } from "../src/services/orders.ts";

// By default the tests use a PostgreSQL in memory. It has one connection, so its transactions run one after
// another. To see real locks, name an empty database in TEST_DATABASE_URL.
const server = process.env["TEST_DATABASE_URL"];
const { db, migrate, close } = openDatabase(server ?? "memory://");

before(migrate);
after(close);
beforeEach(async () => {
  await db.execute(
    sql`truncate students, courses, lessons, orders, order_items, enrollments restart identity`,
  );
  await seed(db);
});

const slugs = (list: { slug: string }[]) => list.map(({ slug }) => slug);
const NUSRAT = 1;
const TANVIR = 2;

test("a search is built from the parts that the visitor uses", async () => {
  const titles = async (search: Parameters<typeof searchCourses>[1]) =>
    (await searchCourses(db, search)).map(({ title }) => title);

  assert.equal((await titles({})).length, 3);
  assert.deepEqual(await titles({ words: ["web", "css"] }), ["Web Basics with HTML and CSS"]);
  assert.deepEqual(await titles({ minLessons: 2, sort: "-price" }), [
    "JavaScript for Beginners",
    "Web Basics with HTML and CSS",
  ]);
  assert.equal((await titles({ sort: "-minutes" }))[0], "Web Basics with HTML and CSS");
});

test("a visitor can't put SQL into the search", async () => {
  const word = "'; drop table courses; --";
  const { sql: text, params } = searchCourses(db, { words: [word], sort: "price; drop table courses" }).toSQL();
  assert.doesNotMatch(text, /drop table/);
  assert.match(text, /order by "courses"."price" asc, "courses"."id"$/);
  assert.deepEqual(params, [`%${word}%`]);
  assert.deepEqual(await searchCourses(db, { words: [word] }), []);
  assert.equal(await db.$count(courses), 3);
});

test("an import adds new courses, changes prices and leaves the seats alone", async () => {
  const list = [
    { slug: "web-basics", title: "Web Basics with HTML and CSS", price: 1500, seats: 99 },
    { slug: "javascript", title: "JavaScript for Beginners", price: 2800, seats: 99 },
    { slug: "git", title: "Git for Teams", price: 900, seats: 15 },
  ];
  assert.deepEqual(await importCourses(db, list), [
    { slug: "javascript", price: 2800, seats: 20 },
    { slug: "git", price: 900, seats: 15 },
  ]);
  assert.deepEqual(await importCourses(db, list), []);
  assert.deepEqual(await importCourses(db, []), []);
  assert.equal(await db.$count(courses), 4);
});

test("an import refuses a list that names one course twice", async () => {
  const git = { slug: "git", title: "Git", price: 900, seats: 15 };
  await assert.rejects(importCourses(db, [git, { ...git, price: 950 }]), (error: Error) => {
    assert.match(String((error.cause as Error).message), /cannot affect row a second time/);
    return true;
  });
  assert.equal(await db.$count(courses), 3);
});

test("the ranking gives each course its place and its share", async () => {
  assert.deepEqual(await salesRanking(db), []);
  await placeOrder(db, NUSRAT, ["web-basics", "javascript"]);
  await placeOrder(db, TANVIR, ["web-basics"]);
  const cancelled = await placeOrder(db, TANVIR, ["databases"]);
  await cancelOrder(db, cancelled.id);

  assert.deepEqual(await salesRanking(db), [
    { place: 1, title: "Web Basics with HTML and CSS", revenue: 3000, percent: 55 },
    { place: 2, title: "JavaScript for Beginners", revenue: 2500, percent: 45 },
  ]);
});

test("a new course moves the pages with offset, but not with a cursor", async () => {
  const firstByOffset = await listCourses(db, { page: 1, limit: 2 });
  const firstByCursor = await listCoursesAfter(db, undefined, 2);
  assert.deepEqual(slugs(firstByOffset.courses), ["web-basics", "javascript"]);
  assert.deepEqual(slugs(firstByCursor.courses), ["web-basics", "javascript"]);

  // Somebody adds a cheap course while the visitor reads the first page.
  await addCourse(db, { slug: "typing", title: "Typing", price: 300, seats: 50 });
  assert.deepEqual(slugs((await listCourses(db, { page: 2, limit: 2 })).courses), ["javascript", "databases"]);
  const second = await listCoursesAfter(db, firstByCursor.next, 2);
  assert.deepEqual(slugs(second.courses), ["databases"]);
  assert.equal(second.next, undefined);
});

test("a cursor doesn't lose courses with the same price", async () => {
  await addCourse(db, { slug: "git", title: "Git", price: 2500, seats: 10 });
  await addCourse(db, { slug: "linux", title: "Linux", price: 2500, seats: 10 });
  const seen: string[] = [];
  let cursor: Awaited<ReturnType<typeof listCoursesAfter>>["next"];
  do {
    const { courses: page, next } = await listCoursesAfter(db, cursor, 1);
    seen.push(...slugs(page));
    cursor = next;
  } while (cursor);
  assert.deepEqual(seen, ["web-basics", "javascript", "git", "linux", "databases"]);
});

test("two teams share the last seats, and nobody gets a seat twice", async () => {
  await db.update(courses).set({ seats: 5 }).where(eq(courses.slug, "databases"));
  const teams = await Promise.all([reserveForTeam(db, "databases", 4), reserveForTeam(db, "databases", 4)]);
  assert.deepEqual(teams.map(({ reserved }) => reserved).sort(), [1, 4]);
  assert.deepEqual(teams.map(({ waiting }) => waiting).sort(), [0, 3]);
  await assert.rejects(reserveForTeam(db, "unknown", 1), { code: "NOT_FOUND" });
});

test("each lesson is measured once, and a failed one goes back into the queue", async () => {
  await db.update(lessons).set({ minutes: 0 }).where(eq(lessons.courseId, 1));
  const measured: string[] = [];
  const measure = async (title: string) => {
    measured.push(title);
    return 25;
  };
  await assert.rejects(measureNextLesson(db, () => Promise.reject(new Error("The video is broken"))));
  await Promise.all([measureNextLesson(db, measure), measureNextLesson(db, measure)]);
  await measureNextLesson(db, measure);
  assert.deepEqual(measured.sort(), ["Forms", "Layouts with Grid", "Your first page"]);
  assert.equal(await measureNextLesson(db, measure), undefined);
});

test("a second worker takes the next lesson without waiting", { skip: !server && "needs a real server" }, async () => {
  await db.update(lessons).set({ minutes: 0 }).where(eq(lessons.courseId, 1));
  // The second worker starts and finishes while the first one is still measuring.
  const first = await measureNextLesson(db, async () => {
    const second = await measureNextLesson(db, async () => 10);
    assert.equal(second?.title, "Forms");
    return 20;
  });
  assert.equal(first?.title, "Your first page");
});
