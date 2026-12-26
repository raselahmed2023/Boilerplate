// Runs a transaction as if it were alone, and runs it again when another one got in its way.
import { setTimeout as wait } from "node:timers/promises";

import type { Database, Queryable } from "./db.ts";

// PostgreSQL's codes for "try again": the order of two transactions mattered, or each waited for the other.
const TRY_AGAIN = ["40001", "40P01"];

export async function serializable<Result>(
  db: Database,
  work: (tx: Queryable) => Promise<Result>,
  attempts = 5,
): Promise<Result> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await db.transaction(async (tx) => {
        await tx.run("SET TRANSACTION ISOLATION LEVEL SERIALIZABLE");
        return work(tx);
      });
    } catch (error) {
      const { code = "" } = error as { code?: string };
      if (attempt === attempts || !TRY_AGAIN.includes(code)) throw error;
      // A short pause of random length, so that the two hardly meet again.
      await wait(Math.random() * 20 * attempt);
    }
  }
}
