// Pages that begin after the last course you saw, not after a number of rows.
import { asc, sql } from "drizzle-orm";

import type { Database } from "../src/db/client.ts";
import { courses } from "../src/db/schema.ts";

// The place of a course in the list. Two courses can cost the same, so the price alone isn't enough.
export interface Cursor {
  price: number;
  id: number;
}

export async function listCoursesAfter(db: Database, cursor?: Cursor, limit = 10) {
  // One more than needed, only to learn whether there is a next page.
  const rows = await db
    .select()
    .from(courses)
    .where(cursor && sql`(${courses.price}, ${courses.id}) > (${cursor.price}, ${cursor.id})`)
    .orderBy(asc(courses.price), asc(courses.id))
    .limit(limit + 1);

  const page = rows.slice(0, limit);
  const last = page.at(-1);
  const next: Cursor | undefined = last && rows.length > limit ? { price: last.price, id: last.id } : undefined;
  return { courses: page, next };
}
