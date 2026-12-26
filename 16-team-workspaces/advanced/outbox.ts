// Sends messages to other programs without losing any: first they are saved, then a worker delivers them.
import { and, asc, eq, isNull, lte, sql } from "drizzle-orm";
import { bigint, integer, jsonb, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

import { inWorkspace, type Database } from "../src/db/client.ts";
import * as tasks from "../src/features/tasks/tasks.repository.ts";
import type { Membership } from "../src/features/workspaces/guard.ts";
import { notFound } from "../src/shared/app-error.ts";

export const outbox = pgTable("outbox", {
  id: bigint({ mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
  workspaceId: uuid("workspace_id").notNull(),
  event: text().notNull(),
  data: jsonb().notNull(),
  attempts: integer().notNull().default(0),
  tryAt: timestamp("try_at", { withTimezone: true }).notNull().defaultNow(),
  sentAt: timestamp("sent_at", { withTimezone: true }),
});

export type Message = typeof outbox.$inferSelect;

// In your own project, put these statements into a migration.
export const OUTBOX_SETUP = [
  sql`
    CREATE TABLE outbox (
      id bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
      workspace_id uuid NOT NULL REFERENCES workspaces ON DELETE CASCADE,
      event text NOT NULL,
      data jsonb NOT NULL,
      attempts integer NOT NULL DEFAULT 0,
      try_at timestamptz NOT NULL DEFAULT now(),
      sent_at timestamptz
    )`,
  sql`CREATE INDEX outbox_waiting ON outbox (id) WHERE sent_at IS NULL`,
  // Inside a workspace, the program can only add messages. The worker below reads them.
  sql`GRANT INSERT ON outbox TO workspace_data`,
  sql`ALTER TABLE outbox ENABLE ROW LEVEL SECURITY`,
  sql`
    CREATE POLICY one_workspace ON outbox TO workspace_data
      USING (workspace_id = current_setting('app.workspace_id')::uuid)`,
];

// Part 1: the change and its message are saved together.
export async function finishTask(db: Database, me: Membership, id: number): Promise<void> {
  await inWorkspace(db, me.workspaceId, async (scope) => {
    const task = await tasks.change(scope, id, { status: "done" });
    if (!task) throw notFound("This task");
    const message = { event: "task.done", data: { id, title: task.title } };
    await scope.tx.insert(outbox).values({ workspaceId: scope.workspaceId, ...message });
  });
}

// Part 2: a worker sends one message. The answer is false if nothing is waiting.
export async function deliverNext(db: Database, send: (message: Message) => Promise<void>): Promise<boolean> {
  return db.transaction(async (tx) => {
    const [message] = await tx
      .select()
      .from(outbox)
      .where(and(isNull(outbox.sentAt), lte(outbox.tryAt, sql`now()`)))
      .orderBy(asc(outbox.id))
      .limit(1)
      // A second worker skips this message and takes the next one.
      .for("update", { skipLocked: true });
    if (!message) return false;

    const sent = await send(message).then(() => true, () => false);
    const later = sql`now() + interval '1 minute' * ${2 ** message.attempts}`;
    await tx
      .update(outbox)
      .set(sent ? { sentAt: sql`now()` } : { attempts: message.attempts + 1, tryAt: later })
      .where(eq(outbox.id, message.id));
    return true;
  });
}

// Sends everything that is due. Call it every few seconds.
export async function deliverAll(db: Database, send: (message: Message) => Promise<void>): Promise<void> {
  while (await deliverNext(db, send));
}
