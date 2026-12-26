// Collects everything that belongs to one company, and nothing else, so that the owner can take it along.
import { eq } from "drizzle-orm";

import { inWorkspace, type Database } from "../src/db/client.ts";
import { workspaces } from "../src/db/schema.ts";
import * as invitations from "../src/features/invitations/invitations.service.ts";
import * as members from "../src/features/members/members.service.ts";
import * as projects from "../src/features/projects/projects.repository.ts";
import * as tasks from "../src/features/tasks/tasks.repository.ts";
import type { Membership } from "../src/features/workspaces/guard.ts";
import { forbidden } from "../src/shared/app-error.ts";

const WORKSPACE = { name: workspaces.name, createdAt: workspaces.createdAt };

export async function exportWorkspace(db: Database, { workspaceId, role }: Membership) {
  if (role !== "owner") throw forbidden("Only the owner can export the workspace.");
  return db.transaction(
    async (tx) => {
      const [workspace] = await tx.select(WORKSPACE).from(workspaces).where(eq(workspaces.id, workspaceId));
      const people = {
        members: await members.list(tx, workspaceId),
        invitations: await invitations.list(tx, workspaceId),
      };
      // From here on, row-level security hides the rows of every other company.
      const work = await inWorkspace(tx, workspaceId, async (scope) => ({
        projects: await projects.list(scope),
        tasks: await tasks.list(scope, {}),
      }));
      return { exportedAt: new Date(), workspace, ...people, ...work };
    },
    // All parts show the same moment, although other people keep working.
    { isolationLevel: "repeatable read", accessMode: "read only" },
  );
}
