// All queries about tasks. Each one names the workspace.
import { and, asc, eq } from "drizzle-orm";

import type { Scope } from "../../db/client.ts";
import { projects, tasks, users, type Task } from "../../db/schema.ts";

export interface TaskFilter {
  projectId?: number | undefined;
  status?: Task["status"] | undefined;
  assigneeId?: string | undefined;
}

export interface NewTask {
  projectId: number;
  title: string;
  assigneeId?: string | null | undefined;
}

export interface TaskChanges {
  title?: string | undefined;
  status?: Task["status"] | undefined;
  assigneeId?: string | null | undefined;
}

export async function list({ tx, workspaceId }: Scope, { projectId, status, assigneeId }: TaskFilter) {
  return tx
    .select({
      id: tasks.id,
      project: projects.name,
      title: tasks.title,
      status: tasks.status,
      assignee: users.name,
    })
    .from(tasks)
    .innerJoin(projects, and(eq(projects.workspaceId, tasks.workspaceId), eq(projects.id, tasks.projectId)))
    .leftJoin(users, eq(users.id, tasks.assigneeId))
    .where(
      and(
        eq(tasks.workspaceId, workspaceId),
        projectId ? eq(tasks.projectId, projectId) : undefined,
        status ? eq(tasks.status, status) : undefined,
        assigneeId ? eq(tasks.assigneeId, assigneeId) : undefined,
      ),
    )
    .orderBy(asc(tasks.id));
}

export async function add({ tx, workspaceId }: Scope, task: NewTask): Promise<Task> {
  const [added] = await tx.insert(tasks).values({ ...task, workspaceId }).returning();
  return added!;
}

export async function change({ tx, workspaceId }: Scope, id: number, changes: TaskChanges): Promise<Task | undefined> {
  const [task] = await tx
    .update(tasks)
    .set(changes)
    .where(and(eq(tasks.workspaceId, workspaceId), eq(tasks.id, id)))
    .returning();
  return task;
}

export async function remove({ tx, workspaceId }: Scope, id: number): Promise<boolean> {
  const deleted = await tx
    .delete(tasks)
    .where(and(eq(tasks.workspaceId, workspaceId), eq(tasks.id, id)))
    .returning({ id: tasks.id });
  return deleted.length > 0;
}
