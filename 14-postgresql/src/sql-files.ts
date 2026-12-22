// Reads the SQL files: schema/ builds the library, and queries/ holds the practice queries.
import { readdir, readFile } from "node:fs/promises";

import type { Database } from "./db.ts";

const SCHEMA = new URL("../schema/", import.meta.url);

// Builds the tables, the rules and the sample data. If one file fails, nothing is kept.
export async function createLibrary(db: Database): Promise<void> {
  const files = (await readdir(SCHEMA)).filter((name) => name.endsWith(".sql")).sort();
  await db.transaction(async (tx) => {
    for (const file of files) await tx.run(await readFile(new URL(file, SCHEMA), "utf8"));
  });
}

export async function isLibraryReady(db: Database): Promise<boolean> {
  const [result] = await db.query<{ ready: boolean }>("SELECT to_regclass('public.loans') IS NOT NULL AS ready");
  return result?.ready ?? false;
}

export interface Statement {
  comment: string;
  sql: string;
}

// Cuts a file at each ";" that isn't part of a comment, a text in quotes or a function body.
export function splitStatements(file: string): Statement[] {
  const parts = file.replaceAll("\r\n", "\n").match(/(?:--[^\n]*|'[^']*'|\$\$[\s\S]*?\$\$|[^;])+/g) ?? [];
  return parts
    .map((part) => {
      const [comments = ""] = part.match(/^(?:\s*--[^\n]*(?:\n|$))*/) ?? [];
      return {
        comment: comments.replace(/^[ \t]*-- ?/gm, "").trim(),
        sql: part.slice(comments.length).trim(),
      };
    })
    .filter(({ sql }) => sql !== "");
}
