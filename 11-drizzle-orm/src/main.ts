// A complete example: uses each service once and prints the results.
import { eq } from "drizzle-orm";

import { withDatabase } from "./db/client.ts";
import { students } from "./db/schema.ts";
import { seed } from "./db/seed-data.ts";
import { getCoursePage, listCourses } from "./services/courses.ts";
import { cancelOrder, getOrders, placeOrder } from "./services/orders.ts";
import { salesByCourse, studentsWithoutOrders } from "./services/reports.ts";

await withDatabase(async ({ db, migrate }) => {
  await migrate();
  await seed(db);

  const { courses, total } = await listCourses(db, { maxPrice: 3000, withSeats: true });
  console.log(`Courses up to 3000 taka: ${total}`);
  console.table(courses);
  console.log("One course:", await getCoursePage(db, "web-basics"));

  const everyone = await db.select().from(students).where(eq(students.email, "nusrat@example.com"));
  const nusrat = everyone[0]!;

  const order = await placeOrder(db, nusrat.id, ["web-basics", "databases"]);
  console.log(`\nOrder placed: ${order.total} taka, ${order.status}`);

  try {
    await placeOrder(db, nusrat.id, ["javascript", "databases"]);
  } catch (error) {
    console.log(`Order refused: ${(error as Error).message}`);
  }

  const [latest] = await getOrders(db, nusrat.id);
  console.log("Courses in the order:", latest?.items.map((item) => item.course.title));

  console.log("\nSales by course");
  console.table(await salesByCourse(db));
  console.log("No orders yet:", (await studentsWithoutOrders(db)).map((student) => student.name));

  await cancelOrder(db, order.id);
  console.log("\nOrder cancelled, and the seats are free again.");
});
