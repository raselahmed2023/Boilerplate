// Adds the sample data. Run it with: npm run seed
import { withDatabase } from "./client.ts";
import { seed } from "./seed-data.ts";

await withDatabase(async ({ db }) => {
  await seed(db);
  console.log("The sample courses and students are ready.");
});
