// The starting point: reads the settings, then starts the server.
import { createApp } from "./app.ts";
import { loadEnvFile, readConfig, type Config } from "./config.ts";
import { openDatabase } from "./db/database.ts";
import { createPasswords } from "./features/auth/passwords.ts";
import { log } from "./shared/log.ts";
import { consoleMailer } from "./shared/mailer.ts";

let config: Config;
try {
  loadEnvFile();
  config = readConfig();
} catch (error) {
  console.error((error as Error).message);
  process.exit(1);
}

const db = await openDatabase(config.databaseUrl);
const app = createApp({ ...config, db, passwords: createPasswords(), mailer: consoleMailer });

const server = app.listen(config.port, (error) => {
  if (error) throw error; // For example, the port is already in use.
  console.log(`The API is running. Try it at http://localhost:${config.port}/docs`);
});

// Finishes the current requests and then closes the database.
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.once(signal, () => {
    log("stopping", { signal });
    server.close(() => void db.close().then(() => process.exit(0)));
  });
}
