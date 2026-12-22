import { withDatabase } from "./client.ts";

await withDatabase(async ({ migrate }) => {
  await migrate();
  console.log("The database is up to date.");
});
