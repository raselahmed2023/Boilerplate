// Brings the database up to date. Run it with: npm run migrate
import { config } from "../config.ts";
import { openDatabase } from "./client.ts";

const { migrate, close } = openDatabase(config.databaseUrl);
try {
  await migrate();
  console.log("The database is up to date.");
} finally {
  await close();
}
