// Reads a price list into the database: adds the new courses and updates the ones that exist.
import { sql } from "drizzle-orm";

import type { Database } from "../src/db/client.ts";
import { courses, type NewCourse } from "../src/db/schema.ts";

// Gives back only the courses that are new or different.
export async function importCourses(db: Database, list: NewCourse[]) {
  if (list.length === 0) return [];
  return db
    .insert(courses)
    .values(list)
    .onConflictDoUpdate({
      target: courses.slug,
      // "excluded" is the row that couldn't be added. The seats aren't here, because students have taken some.
      set: { title: sql`excluded.title`, price: sql`excluded.price` },
      setWhere: sql`(${courses.title}, ${courses.price}) is distinct from (excluded.title, excluded.price)`,
    })
    .returning({ slug: courses.slug, price: courses.price, seats: courses.seats });
}
