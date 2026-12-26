// Locks rows while the program decides: seats for a whole team, and a queue that several workers share.
import { asc, eq } from "drizzle-orm";

import type { Database } from "../src/db/client.ts";
import { courses, lessons } from "../src/db/schema.ts";
import { CourseError } from "../src/errors.ts";

// Gives a team as many seats as there are. The others go on the waiting list.
export async function reserveForTeam(db: Database, slug: string, people: number) {
  return db.transaction(async (tx) => {
    // Another team waits here until this transaction ends, and then reads the new number.
    const [course] = await tx.select().from(courses).where(eq(courses.slug, slug)).for("update");
    if (!course) throw new CourseError("NOT_FOUND", `There is no course called "${slug}"`);

    const reserved = Math.min(people, course.seats);
    await tx.update(courses).set({ seats: course.seats - reserved }).where(eq(courses.id, course.id));
    return { reserved, waiting: people - reserved };
  });
}

// Takes the next lesson whose length nobody knows yet (0 minutes), and measures its video.
export async function measureNextLesson(db: Database, measure: (title: string) => Promise<number>) {
  return db.transaction(async (tx) => {
    const [lesson] = await tx
      .select({ id: lessons.id, title: lessons.title })
      .from(lessons)
      .where(eq(lessons.minutes, 0))
      .orderBy(asc(lessons.id))
      .limit(1)
      .for("update", { skipLocked: true });
    if (!lesson) return undefined;

    const minutes = await measure(lesson.title);
    await tx.update(lessons).set({ minutes }).where(eq(lessons.id, lesson.id));
    return { ...lesson, minutes };
  });
}
