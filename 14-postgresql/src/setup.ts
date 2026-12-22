// npm run setup: creates the library with its sample data.
import { openDatabase } from "./db.ts";
import { createLibrary, isLibraryReady } from "./sql-files.ts";

const db = await openDatabase();
try {
  if (await isLibraryReady(db)) {
    console.log("The library is already there. To start again, delete the data/ folder, or use an empty database on your server.");
  } else {
    await createLibrary(db);
    console.log("The library is ready. Next: npm run query queries/01-select.sql");
  }
} finally {
  await db.close();
}
