// Finds, adds, changes and deletes courses.
import { and, asc, count, eq, gt, ilike, lte, sql } from "drizzle-orm";

import type { Database } from "../db/client.ts";
import { courses, type Course, type NewCourse } from "../db/schema.ts";
import { CourseError } from "../errors.ts";

export interface CourseSearch {
  text?: string;
  maxPrice?: number;
  withSeats?: boolean;
  page?: number;
  limit?: number;
}

export async function listCourses(db: Database, search: CourseSearch = {}) {
  const { text, maxPrice, withSeats, page = 1, limit = 10 } = search;

  // and() leaves out every condition that is undefined.
  const where = and(
    text ? ilike(courses.title, `%${text}%`) : undefined,
    maxPrice === undefined ? undefined : lte(courses.price, maxPrice),
    withSeats ? gt(courses.seats, 0) : undefined,
  );

  const rows = await db
    .select({ slug: courses.slug, title: courses.title, price: courses.price })
    .from(courses)
    .where(where)
    .orderBy(asc(courses.price), asc(courses.id))
    .limit(limit)
    .offset((page - 1) * limit);

  const [result] = await db.select({ total: count() }).from(courses).where(where);
  return { courses: rows, total: result?.total ?? 0 };
}

export async function addCourse(db: Database, input: NewCourse): Promise<Course> {
  const [course] = await db.insert(courses).values(input).returning();
  return course!;
}

export async function changePrice(db: Database, slug: string, price: number): Promise<Course> {
  const [course] = await db
    .update(courses)
    .set({ price })
    .where(eq(courses.slug, slug))
    .returning();
  if (!course) throw new CourseError("NOT_FOUND", `There is no course called "${slug}"`);
  return course;
}

export async function deleteCourse(db: Database, slug: string): Promise<boolean> {
  const deleted = await db
    .delete(courses)
    .where(eq(courses.slug, slug))
    .returning({ id: courses.id });
  return deleted.length === 1;
}

// Call this once and keep the result. The SQL text is built only one time.
export function prepareFindCourse(db: Database) {
  const query = db
    .select()
    .from(courses)
    .where(eq(courses.slug, sql.placeholder("slug")))
    .prepare("find_course");

  return async (slug: string): Promise<Course | undefined> => {
    const [course] = await query.execute({ slug });
    return course;
  };
}

export async function getCoursePage(db: Database, slug: string) {
  return db.query.courses.findFirst({
    where: eq(courses.slug, slug),
    columns: { title: true, price: true },
    with: {
      lessons: {
        columns: { position: true, title: true },
        orderBy: (lesson) => asc(lesson.position),
      },
    },
  });
}
