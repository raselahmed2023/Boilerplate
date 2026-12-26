// A search whose words, limits and order come from the address of a page, without letting SQL in.
import { and, asc, count, desc, eq, ilike, sql } from "drizzle-orm";

import type { Database } from "../src/db/client.ts";
import { courses, lessons } from "../src/db/schema.ts";

// Only these can end up in ORDER BY, whatever the visitor writes.
const SORTS = {
  price: asc(courses.price),
  "-price": desc(courses.price),
  // SQL that Drizzle has no function for. Columns in ${} become quoted names.
  "-minutes": sql`sum(${lessons.minutes}) desc nulls last`,
};

export interface Search {
  words?: string[];
  minLessons?: number;
  sort?: string;
}

export function searchCourses(db: Database, { words = [], minLessons, sort = "price" }: Search) {
  const order = Object.hasOwn(SORTS, sort) ? SORTS[sort as keyof typeof SORTS] : SORTS.price;
  let query = db
    .select({ title: courses.title, price: courses.price, lessons: count(lessons.id) })
    .from(courses)
    .leftJoin(lessons, eq(lessons.courseId, courses.id))
    .where(and(...words.map((word) => ilike(courses.title, `%${word}%`))))
    .groupBy(courses.id)
    .orderBy(order, courses.id)
    .$dynamic();

  if (minLessons) query = query.having(sql`count(${lessons.id}) >= ${minLessons}`);
  return query;
}
