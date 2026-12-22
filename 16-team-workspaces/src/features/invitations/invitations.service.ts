// Invites people by email, takes invitations back and lets people accept them.
import { and, asc, eq, gt, sql } from "drizzle-orm";

import type { Database } from "../../db/client.ts";
import { invitations, members, users, workspaces, type User } from "../../db/schema.ts";
import { AppError, conflict, forbidden, notFound } from "../../shared/app-error.ts";
import type { Mailer } from "../../shared/mailer.ts";
import { createSecret, hashSecret } from "../../shared/secrets.ts";
import type { Membership } from "../workspaces/guard.ts";
import { isAbove } from "../workspaces/permissions.ts";

// Never select tokenHash for an answer.
const PUBLIC = {
  id: invitations.id,
  email: invitations.email,
  role: invitations.role,
  expiresAt: invitations.expiresAt,
};

const TOO_HIGH = "You can only invite people to roles below your own.";

export async function invite(
  { db, mailer, websiteUrl }: { db: Database; mailer: Mailer; websiteUrl: string },
  me: Membership,
  { email, role }: { email: string; role: "admin" | "member" },
) {
  if (!isAbove(me.role, role)) throw forbidden(TOO_HIGH);

  const [member] = await db
    .select({ id: users.id })
    .from(members)
    .innerJoin(users, eq(users.id, members.userId))
    .where(and(eq(members.workspaceId, me.workspaceId), eq(users.email, email)));
  if (member) throw conflict("already_member", "This person is already in the workspace.");

  const [open] = await db
    .select(PUBLIC)
    .from(invitations)
    .where(and(eq(invitations.workspaceId, me.workspaceId), eq(invitations.email, email)));
  if (open && !isAbove(me.role, open.role)) throw forbidden(TOO_HIGH);

  const secret = createSecret();
  const values = { role, invitedBy: me.userId, tokenHash: hashSecret(secret), expiresAt: sql`now() + interval '7 days'` };
  // A second invitation replaces the first, so only the newest link works.
  const [invitation] = await db
    .insert(invitations)
    .values({ ...values, workspaceId: me.workspaceId, email })
    .onConflictDoUpdate({ target: [invitations.workspaceId, invitations.email], set: values })
    .returning(PUBLIC);

  const [workspace] = await db.select().from(workspaces).where(eq(workspaces.id, me.workspaceId));
  await mailer.send({
    to: email,
    subject: `Join ${workspace!.name}`,
    text: `You have been invited as ${role}. Open this link within 7 days:\n${websiteUrl}/invitation#token=${secret}`,
  });
  return invitation!;
}

export async function list(db: Database, workspaceId: string) {
  return db
    .select(PUBLIC)
    .from(invitations)
    .where(eq(invitations.workspaceId, workspaceId))
    .orderBy(asc(invitations.email));
}

export async function revoke(db: Database, me: Membership, id: string): Promise<void> {
  // The workspace is part of the search, so an id from another workspace finds nothing.
  const thisOne = and(eq(invitations.workspaceId, me.workspaceId), eq(invitations.id, id));
  const [invitation] = await db.select(PUBLIC).from(invitations).where(thisOne);
  if (!invitation) throw notFound("This invitation");
  if (!isAbove(me.role, invitation.role)) throw forbidden(TOO_HIGH);
  await db.delete(invitations).where(thisOne);
}

export async function accept(db: Database, user: User, token: string) {
  return db.transaction(async (tx) => {
    // Finds the invitation and uses it up in one step. The address must be that of the logged-in person.
    const [invitation] = await tx
      .delete(invitations)
      .where(
        and(
          eq(invitations.tokenHash, hashSecret(token)),
          eq(invitations.email, user.email),
          gt(invitations.expiresAt, sql`now()`),
        ),
      )
      .returning();
    if (!invitation) {
      throw new AppError(400, "invalid_invitation", "This invitation has ended, or it is for another email address.");
    }
    const { workspaceId, role } = invitation;
    const joined = await tx
      .insert(members)
      .values({ workspaceId, userId: user.id, role })
      .onConflictDoNothing()
      .returning();
    if (joined.length === 0) throw conflict("already_member", "You are already in this workspace.");
    return { workspaceId, role };
  });
}
