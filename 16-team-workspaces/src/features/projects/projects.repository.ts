// All queries about projects. Each one names the workspace.
import { and, asc, eq } from "drizzle-orm";

import type { Scope } from "../../db/client.ts";
import { projects, type Project } from "../../db/schema.ts";

export async function list({ tx, workspaceId }: Scope): Promise<Project[]> {
  return tx.select().from(projects).where(eq(projects.workspaceId, workspaceId)).orderBy(asc(projects.name));
}

// Gives back nothing if the workspace already has a project with this name.
export async function add({ tx, workspaceId }: Scope, name: string): Promise<Project | undefined> {
  const [project] = await tx.insert(projects).values({ workspaceId, name }).onConflictDoNothing().returning();
  return project;
}

export async function remove({ tx, workspaceId }: Scope, id: number): Promise<boolean> {
  const deleted = await tx
    .delete(projects)
    .where(and(eq(projects.workspaceId, workspaceId), eq(projects.id, id)))
    .returning({ id: projects.id });
  return deleted.length > 0;
}
