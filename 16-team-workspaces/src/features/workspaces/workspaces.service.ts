// Creates, renames, hands over and deletes workspaces.
import { and, asc, eq } from "drizzle-orm";

import type { Database } from "../../db/client.ts";
import { members, projects, workspaces, type Role, type Workspace } from "../../db/schema.ts";
import { forbidden, notFound } from "../../shared/app-error.ts";
import type { Membership } from "./guard.ts";

export interface MyWorkspace extends Workspace {
  role: Role;
}

const COLUMNS = { id: workspaces.id, name: workspaces.name, createdAt: workspaces.createdAt, role: members.role };

// Both rows or none: a workspace without an owner would belong to nobody.
export async function create(db: Database, userId: string, name: string): Promise<MyWorkspace> {
  return db.transaction(async (tx) => {
    const [workspace] = await tx.insert(workspaces).values({ name }).returning();
    await tx.insert(members).values({ workspaceId: workspace!.id, userId, role: "owner" });
    return { ...workspace!, role: "owner" };
  });
}

export async function listMine(db: Database, userId: string): Promise<MyWorkspace[]> {
  return db
    .select(COLUMNS)
    .from(members)
    .innerJoin(workspaces, eq(workspaces.id, members.workspaceId))
    .where(eq(members.userId, userId))
    .orderBy(asc(workspaces.name), asc(workspaces.id));
}

export async function get(db: Database, { workspaceId, role }: Membership): Promise<MyWorkspace> {
  const [workspace] = await db.select().from(workspaces).where(eq(workspaces.id, workspaceId));
  if (!workspace) throw notFound("This workspace");
  return { ...workspace, role };
}

export async function rename(db: Database, { workspaceId }: Membership, name: string): Promise<void> {
  await db.update(workspaces).set({ name }).where(eq(workspaces.id, workspaceId));
}

// Makes another member the owner. The old owner stays as an admin.
export async function transfer(db: Database, { workspaceId, userId }: Membership, nextOwnerId: string): Promise<void> {
  const setRole = (tx: Database, id: string, from: Role | undefined, role: Role) =>
    tx
      .update(members)
      .set({ role })
      .where(and(eq(members.workspaceId, workspaceId), eq(members.userId, id), from && eq(members.role, from)))
      .returning();

  await db.transaction(async (tx) => {
    // The old owner steps down first, because the database allows only one owner.
    const [previous] = await setRole(tx, userId, "owner", "admin");
    if (!previous) throw forbidden("You don't own this workspace any more.");
    // An error here undoes the first step too, so the workspace always has an owner.
    const [next] = await setRole(tx, nextOwnerId, undefined, "owner");
    if (!next) throw notFound("This member");
  });
}

// Deletes the workspace with everything in it.
export async function remove(db: Database, { workspaceId }: Membership): Promise<void> {
  await db.transaction(async (tx) => {
    // Projects and their tasks go first. Otherwise the tasks would still hold on to the members.
    await tx.delete(projects).where(eq(projects.workspaceId, workspaceId));
    await tx.delete(workspaces).where(eq(workspaces.id, workspaceId));
  });
}
