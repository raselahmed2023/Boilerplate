// Opens the database: the embedded PostgreSQL, or a real server.
import { fileURLToPath } from "node:url";

import { PGlite } from "@electric-sql/pglite";
import dotenv from "dotenv";
import { drizzle as drizzleServer } from "drizzle-orm/node-postgres";
import { migrate as migrateServer } from "drizzle-orm/node-postgres/migrator";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import { drizzle as drizzleEmbedded } from "drizzle-orm/pglite";
import { migrate as migrateEmbedded } from "drizzle-orm/pglite/migrator";
import pg from "pg";

import * as schema from "./schema.ts";

// Both kinds of PostgreSQL fit this type, so the rest of the code doesn't care which one runs.
export type Database = PgDatabase<PgQueryResultHKT, typeof schema>;

export interface Connection {
  db: Database;
  migrate: () => Promise<void>;
  close: () => Promise<void>;
}

const migrationsFolder = fileURLToPath(new URL("../../drizzle", import.meta.url));

export function getDatabaseUrl(): string {
  dotenv.config({ quiet: true });
  const url = process.env["DATABASE_URL"];
  if (!url) {
    throw new Error("DATABASE_URL is missing. Copy .env.example to .env first.");
  }
  return url;
}

// "postgres://..." connects to a server. Anything else is a folder for the embedded PostgreSQL.
export function openDatabase(url: string): Connection {
  if (/^postgres(ql)?:/.test(url)) {
    const pool = new pg.Pool({ connectionString: url, max: 10 });
    const db = drizzleServer(pool, { schema });
    return {
      db,
      migrate: () => migrateServer(db, { migrationsFolder }),
      close: () => pool.end(),
    };
  }

  const embedded = new PGlite(url);
  const db = drizzleEmbedded(embedded, { schema });
  return {
    db,
    migrate: () => migrateEmbedded(db, { migrationsFolder }),
    close: () => embedded.close(),
  };
}

// Opens the database, runs one task and always closes it again.
export async function withDatabase(task: (connection: Connection) => Promise<void>): Promise<void> {
  const connection = openDatabase(getDatabaseUrl());
  try {
    await task(connection);
  } finally {
    await connection.close();
  }
}
