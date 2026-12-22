// npm run query <file>: runs a SQL file and shows the answer to each statement.
import { readFile } from "node:fs/promises";

import { openDatabase, type Queryable } from "./db.ts";
import { splitStatements } from "./sql-files.ts";

function show(rows: Record<string, unknown>[]): void {
  if (rows.length === 0) console.log("Done. No rows to show.");
  else if ("QUERY PLAN" in rows[0]!) console.log(rows.map((row) => row["QUERY PLAN"]).join("\n"));
  else console.table(rows);
}

async function runFile(connection: Queryable, path: string): Promise<void> {
  for (const { comment, sql } of splitStatements(await readFile(path, "utf8"))) {
    console.log(`\n${comment || sql}`);
    show(await connection.query(sql));
  }
}

const path = process.argv[2];
if (!path) {
  console.error("Name a file, for example: npm run query queries/01-select.sql");
  process.exit(1);
}

const db = await openDatabase();
try {
  await db.session((connection) => runFile(connection, path));
} catch (error) {
  console.error(`\nStopped here: ${(error as Error).message}`);
  process.exitCode = 1;
} finally {
  await db.close();
}
