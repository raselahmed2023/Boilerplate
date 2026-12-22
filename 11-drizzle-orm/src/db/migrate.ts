// Brings the database up to date. Run it with: npm run migrate
import { withDatabase } from "./client.ts";

await withDatabase(async ({ migrate }) => {
  await migrate();
  console.log("The database is up to date.");
});
