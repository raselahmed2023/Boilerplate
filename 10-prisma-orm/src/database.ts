// Opens the database.
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import dotenv from "dotenv";

import { PrismaClient } from "./generated/client.ts";

export function getDatabaseUrl(): string {
  dotenv.config({ quiet: true });
  const url = process.env["DATABASE_URL"];
  if (!url) {
    throw new Error("DATABASE_URL is missing. Copy .env.example to .env first.");
  }
  return url;
}

// Create one client when the app starts, and share it.
export function createDatabase(url: string): PrismaClient {
  return new PrismaClient({ adapter: new PrismaBetterSqlite3({ url }) });
}

export type Database = PrismaClient;
