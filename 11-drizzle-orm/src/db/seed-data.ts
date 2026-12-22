// The sample courses and students, and the code that adds them.
import type { Database } from "./client.ts";
import { courses, lessons, students } from "./schema.ts";

const COURSES = [
  {
    slug: "web-basics",
    title: "Web Basics with HTML and CSS",
    price: 1500,
    seats: 30,
    lessons: ["Your first page", "Forms", "Layouts with Grid"],
  },
  {
    slug: "javascript",
    title: "JavaScript for Beginners",
    price: 2500,
    seats: 20,
    lessons: ["Values and functions", "Working with the page"],
  },
  { slug: "databases", title: "Databases in Practice", price: 3200, seats: 1, lessons: ["Tables and keys"] },
];

const STUDENTS = [
  { name: "Nusrat Jahan", email: "nusrat@example.com" },
  { name: "Tanvir Hasan", email: "tanvir@example.com" },
  { name: "Mim Akter", email: "mim@example.com" },
];

// Adds only what is missing, so it is safe to run again.
export async function seed(db: Database): Promise<void> {
  await db.transaction(async (tx) => {
    await tx.insert(students).values(STUDENTS).onConflictDoNothing();

    for (const { lessons: titles, ...course } of COURSES) {
      const [added] = await tx.insert(courses).values(course).onConflictDoNothing().returning();
      if (!added) continue;
      await tx.insert(lessons).values(
        titles.map((title, index) => ({
          courseId: added.id,
          position: index + 1,
          title,
          minutes: 40,
        })),
      );
    }
  });
}
