// Adds the sample data. Run it with: npm run seed
import { createDatabase, getDatabaseUrl } from "../src/database.ts";
import { seed } from "../src/seed-data.ts";

const db = createDatabase(getDatabaseUrl());
try {
  await seed(db);
  console.log(`Products in the shop: ${await db.product.count()}`);
} finally {
  await db.$disconnect();
}
