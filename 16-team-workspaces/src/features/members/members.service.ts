// Lists the people of a workspace, changes their roles and lets them go.
import { and, asc, eq } from "drizzle-orm";

import type { Database } from "../../db/client.ts";
import { invitations, members, tasks, users, type Role } from "../../db/schema.ts";
import { conflict, forbidden, notFound } from "../../shared/app-error.ts";
import type { Membership } from "../workspaces/guard.ts";
import { can, isAbove } from "../workspaces/permissions.ts";

const oneMember = (workspaceId: string, userId: string) =>
  and(eq(members.workspaceId, workspaceId), eq(members.userId, userId));

export async function list(db: Database, workspaceId: string) {
  return db
    .select({ userId: members.userId, name: users.name, email: users.email, role: members.role, joinedAt: members.joinedAt })
    .from(members)
    .innerJoin(users, eq(users.id, members.userId))
    .where(eq(members.workspaceId, workspaceId))
    .orderBy(asc(members.joinedAt), asc(members.userId));
}

// Finds a member and holds the row until the transaction ends, so that nothing changes in between.
async function hold(tx: Database, { workspaceId }: Membership, userId: string): Promise<Role> {
  const [member] = await tx
    .select({ role: members.role })
    .from(members)
    .where(oneMember(workspaceId, userId))
    .for("update");
  if (!member) throw notFound("This member");
  return member.role;
}

export async function changeRole(db: Database, me: Membership, userId: string, role: Role): Promise<void> {
  await db.transaction(async (tx) => {
    const current = await hold(tx, me, userId);
    if (!isAbove(me.role, current) || !isAbove(me.role, role)) {
      throw forbidden("You can only manage people whose role is below your own.");
    }
    await tx.update(members).set({ role }).where(oneMember(me.workspaceId, userId));

    // Someone who may no longer invite people shouldn't have open invitations either.
    if (!can(role, "members:manage")) {
      await tx
        .delete(invitations)
        .where(and(eq(invitations.workspaceId, me.workspaceId), eq(invitations.invitedBy, userId)));
    }
  });
}

// Removes a member. Everybody can also remove themselves, which means leaving.
export async function remove(db: Database, me: Membership, userId: string): Promise<void> {
  await db.transaction(async (tx) => {
    const role = await hold(tx, me, userId);
    if (role === "owner") {
      throw conflict("owner_cannot_leave", "The owner has to hand over the workspace first.");
    }
    if (userId !== me.userId && !isAbove(me.role, role)) {
      throw forbidden("You can only manage people whose role is below your own.");
    }

    // The work belongs to the company, so the tasks stay and wait for somebody else.
    await tx
      .update(tasks)
      .set({ assigneeId: null })
      .where(and(eq(tasks.workspaceId, me.workspaceId), eq(tasks.assigneeId, userId)));
    await tx.delete(members).where(oneMember(me.workspaceId, userId));
  });
}
