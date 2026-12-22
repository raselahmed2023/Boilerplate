// The starting point: opens the database and starts the server.
import { createApp } from "./app.ts";
import { config } from "./config.ts";
import { openDatabase } from "./db/client.ts";
import { consoleMailer } from "./shared/mailer.ts";

const { db, close } = openDatabase(config.databaseUrl);
const app = createApp({ db, mailer: consoleMailer, websiteUrl: config.websiteUrl });

const server = app.listen(config.port, (error) => {
  if (error) throw error; // For example, the port is already in use.
  console.log(`The API is running at http://localhost:${config.port}/api`);
});

// Finishes the current requests and then closes the database.
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.once(signal, () => server.close(() => void close().then(() => process.exit(0))));
}
