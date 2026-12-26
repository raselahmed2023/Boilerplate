// Keeps a workspace inside its plan: the free one has room for three people.
import { eq } from "drizzle-orm";

import type { Database } from "../src/db/client.ts";
import { invitations, members, workspaces, type User } from "../src/db/schema.ts";
import { accept } from "../src/features/invitations/invitations.service.ts";
import { conflict, notFound } from "../src/shared/app-error.ts";
import { hashSecret } from "../src/shared/secrets.ts";

const FREE_SEATS = 3;

// Call it in the same transaction that adds the person.
export async function claimSeat(tx: Database, workspaceId: string, seats = FREE_SEATS): Promise<void> {
  // Locks the workspace: a second request waits here until this transaction ends.
  const [workspace] = await tx.select().from(workspaces).where(eq(workspaces.id, workspaceId)).for("update");
  if (!workspace) throw notFound("This workspace");

  const taken = await tx.$count(members, eq(members.workspaceId, workspaceId));
  if (taken >= seats) throw conflict("plan_full", `This plan has room for ${seats} people.`);
}

// Accepts an invitation, but only if the workspace has a free seat.
export async function acceptWithinPlan(db: Database, user: User, token: string, seats = FREE_SEATS) {
  return db.transaction(async (tx) => {
    const [invitation] = await tx
      .select({ workspaceId: invitations.workspaceId })
      .from(invitations)
      .where(eq(invitations.tokenHash, hashSecret(token)));
    if (invitation) await claimSeat(tx, invitation.workspaceId, seats);
    // "accept" checks everything else. A token that doesn't exist fails here too.
    return accept(tx, user, token);
  });
}
