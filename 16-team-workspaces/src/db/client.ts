// Opens the database, and opens the work of one workspace.
import { fileURLToPath } from "node:url";

import { PGlite } from "@electric-sql/pglite";
import { sql } from "drizzle-orm";
import { drizzle as drizzleServer } from "drizzle-orm/node-postgres";
import { migrate as migrateServer } from "drizzle-orm/node-postgres/migrator";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import { drizzle as drizzleEmbedded } from "drizzle-orm/pglite";
import { migrate as migrateEmbedded } from "drizzle-orm/pglite/migrator";
import pg from "pg";

import * as schema from "./schema.ts";

export type Database = PgDatabase<PgQueryResultHKT, typeof schema>;

export interface Connection {
  db: Database;
  migrate: () => Promise<void>;
  close: () => Promise<void>;
}

const migrationsFolder = fileURLToPath(new URL("../../drizzle", import.meta.url));

// "postgres://..." connects to a server. Anything else is a folder for the PostgreSQL inside Node.js.
export function openDatabase(url: string): Connection {
  if (/^postgres(ql)?:/.test(url)) {
    const pool = new pg.Pool({ connectionString: url, max: 10 });
    pool.on("error", (error) => console.error("A database connection was lost:", error.message));
    const db = drizzleServer(pool, { schema });
    return { db, migrate: () => migrateServer(db, { migrationsFolder }), close: () => pool.end() };
  }
  const embedded = new PGlite(url);
  const db = drizzleEmbedded(embedded, { schema });
  return { db, migrate: () => migrateEmbedded(db, { migrationsFolder }), close: () => embedded.close() };
}

// The way into one workspace. Code for projects and tasks asks for a Scope,
// so nobody can call it without saying which workspace it is about.
export interface Scope {
  tx: Database;
  workspaceId: string;
}

export function inWorkspace<Result>(
  db: Database,
  workspaceId: string,
  work: (scope: Scope) => Promise<Result>,
): Promise<Result> {
  return db.transaction(async (tx) => {
    // PostgreSQL now hides the rows of every other workspace. See drizzle/0001_row-level-security.sql.
    // Both settings end with the transaction, so the next request can't inherit them.
    await tx.execute(sql`SELECT set_config('app.workspace_id', ${workspaceId}, true)`);
    await tx.execute(sql`SET LOCAL ROLE workspace_data`);
    return work({ tx, workspaceId });
  });
}
