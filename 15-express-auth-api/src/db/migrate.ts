// Brings the database up to date: runs every file in migrations/ that hasn't run yet.
import { readdir, readFile } from "node:fs/promises";

import type { Database } from "./database.ts";

const FOLDER = new URL("../../migrations/", import.meta.url);

export async function migrate(db: Database): Promise<string[]> {
  await db.run(`CREATE TABLE IF NOT EXISTS migrations (
    name text PRIMARY KEY,
    applied_at timestamptz NOT NULL DEFAULT now()
  )`);
  const files = (await readdir(FOLDER)).filter((name) => name.endsWith(".sql")).sort();

  return db.transaction(async (tx) => {
    // If two servers start together, the second one waits here.
    await tx.run("LOCK TABLE migrations IN EXCLUSIVE MODE");
    const applied = await tx.query<{ name: string }>("SELECT name FROM migrations");
    const missing = files.filter((file) => !applied.some(({ name }) => name === file));

    for (const file of missing) {
      await tx.run(await readFile(new URL(file, FOLDER), "utf8"));
      await tx.query("INSERT INTO migrations (name) VALUES ($1)", [file]);
    }
    return missing;
  });
}
