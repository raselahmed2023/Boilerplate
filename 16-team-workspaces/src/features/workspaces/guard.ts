// The door of a workspace: finds out whether somebody belongs to it, and with which role.
import { and, eq } from "drizzle-orm";
import type { RequestHandler, Response } from "express";

import type { Database } from "../../db/client.ts";
import { members, type Role } from "../../db/schema.ts";
import { forbidden, notFound } from "../../shared/app-error.ts";
import { uuid } from "../../shared/request.ts";
import { currentUser } from "../accounts/accounts.routes.ts";
import { can, type Permission } from "./permissions.ts";

export interface Membership {
  workspaceId: string;
  userId: string;
  role: Role;
}

// Stands in front of every address that begins with /workspaces/:workspaceId.
export const enterWorkspace =
  (db: Database): RequestHandler =>
  async (req, res, next) => {
    const workspaceId = uuid.safeParse(req.params["workspaceId"]);
    const [membership] = workspaceId.success
      ? await db
          .select({ workspaceId: members.workspaceId, userId: members.userId, role: members.role })
          .from(members)
          .where(and(eq(members.workspaceId, workspaceId.data), eq(members.userId, currentUser(res).id)))
      : [];
    // "Not found" and not "forbidden": strangers shouldn't learn that this workspace exists.
    if (!membership) throw notFound("This workspace");
    res.locals["membership"] = membership;
    next();
  };

export function currentMembership(res: Response): Membership {
  const membership: Membership | undefined = res.locals["membership"];
  if (!membership) throw new Error("Put enterWorkspace in front of this route.");
  return membership;
}

export const requirePermission =
  (permission: Permission): RequestHandler =>
  (req, res, next) => {
    if (!can(currentMembership(res).role, permission)) throw forbidden("Your role in this workspace doesn't allow this.");
    next();
  };
