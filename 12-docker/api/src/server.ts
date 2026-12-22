// The starting point: connects to the database, starts the API and stops it cleanly.
import pg from "pg";

import { createApp } from "./app.ts";

// The address and password come from PGHOST, PGUSER, PGPASSWORD and PGDATABASE.
const pool = new pg.Pool({ max: 10, connectionTimeoutMillis: 5000 });
pool.on("error", (error) => console.error("Lost a database connection:", error.message));

const port = Number(process.env["PORT"] ?? 4000);
// 0.0.0.0 accepts requests from outside the container. localhost would not.
const server = createApp(pool).listen(port, "0.0.0.0", () => {
  console.log(`The API is listening on port ${port}`);
});

// "docker stop" sends SIGTERM. Finish the open requests, then stop.
function shutDown(signal: string) {
  console.log(`${signal} received, shutting down`);
  server.close(async () => {
    await pool.end();
    process.exit(0);
  });
}
process.on("SIGTERM", shutDown);
process.on("SIGINT", shutDown);
