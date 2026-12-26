// Writes down who did what. Each line is saved together with the change it describes.
import { desc, eq, sql } from "drizzle-orm";
import { bigint, jsonb, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

import { inWorkspace, type Database, type Scope } from "../src/db/client.ts";
import type { Task } from "../src/db/schema.ts";
import * as tasks from "../src/features/tasks/tasks.repository.ts";
import type { Membership } from "../src/features/workspaces/guard.ts";
import { notFound } from "../src/shared/app-error.ts";

export const auditLog = pgTable("audit_log", {
  id: bigint({ mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
  workspaceId: uuid("workspace_id").notNull(),
  actorId: uuid("actor_id").notNull(),
  action: text().notNull(),
  details: jsonb().notNull(),
  happenedAt: timestamp("happened_at", { withTimezone: true }).notNull().defaultNow(),
});

// In your own project, put these statements into a migration.
export const AUDIT_LOG_SETUP = [
  sql`
    CREATE TABLE audit_log (
      id bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
      workspace_id uuid NOT NULL REFERENCES workspaces ON DELETE CASCADE,
      -- No foreign key: the line stays when the person leaves.
      actor_id uuid NOT NULL,
      action text NOT NULL,
      details jsonb NOT NULL,
      happened_at timestamptz NOT NULL DEFAULT now()
    )`,
  // Reading and adding, but not UPDATE or DELETE.
  sql`GRANT SELECT, INSERT ON audit_log TO workspace_data`,
  sql`ALTER TABLE audit_log ENABLE ROW LEVEL SECURITY`,
  sql`
    CREATE POLICY one_workspace ON audit_log TO workspace_data
      USING (workspace_id = current_setting('app.workspace_id')::uuid)`,
];

export async function record({ tx, workspaceId }: Scope, actorId: string, action: string, details: object): Promise<void> {
  await tx.insert(auditLog).values({ workspaceId, actorId, action, details });
}

export async function changeTask(db: Database, me: Membership, id: number, changes: tasks.TaskChanges): Promise<Task> {
  return inWorkspace(db, me.workspaceId, async (scope) => {
    const task = await tasks.change(scope, id, changes);
    if (!task) throw notFound("This task");
    // The same transaction: if this line can't be saved, the task doesn't change either.
    await record(scope, me.userId, "task.changed", { id, ...changes });
    return task;
  });
}

// The newest lines of a workspace
export async function history({ tx, workspaceId }: Scope, limit = 50) {
  return tx.select().from(auditLog).where(eq(auditLog.workspaceId, workspaceId)).orderBy(desc(auditLog.id)).limit(limit);
}
