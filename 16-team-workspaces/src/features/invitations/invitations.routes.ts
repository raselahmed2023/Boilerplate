// Two groups of addresses: inviting happens inside a workspace, accepting happens before you belong to it.
import { Router, type RequestHandler } from "express";
import { z } from "zod";

import type { Database } from "../../db/client.ts";
import type { Mailer } from "../../shared/mailer.ts";
import { email, parse, uuid } from "../../shared/request.ts";
import { currentUser } from "../accounts/accounts.routes.ts";
import { currentMembership, requirePermission } from "../workspaces/guard.ts";
import * as invitations from "./invitations.service.ts";

const inviteBody = z.strictObject({
  email,
  role: z.enum(["admin", "member"], "Choose admin or member.").default("member"),
});
const params = z.object({ id: uuid });
const acceptBody = z.strictObject({ token: z.string("The token is missing.").max(100) });

// /api/workspaces/:workspaceId/invitations
export function invitationRoutes(parts: { db: Database; mailer: Mailer; websiteUrl: string }): Router {
  const router = Router();
  router.use(requirePermission("members:manage"));

  router.post("/", async (req, res) => {
    const invitation = await invitations.invite(parts, currentMembership(res), parse(inviteBody, req.body));
    res.status(201).json({ data: invitation });
  });

  router.get("/", async (req, res) => {
    res.json({ data: await invitations.list(parts.db, currentMembership(res).workspaceId) });
  });

  router.delete("/:id", async (req, res) => {
    await invitations.revoke(parts.db, currentMembership(res), parse(params, req.params).id);
    res.status(204).end();
  });

  return router;
}

// /api/invitations
export function acceptRoutes(db: Database, loginOnly: RequestHandler): Router {
  const router = Router();

  router.post("/accept", loginOnly, async (req, res) => {
    res.json({ data: await invitations.accept(db, currentUser(res), parse(acceptBody, req.body).token) });
  });

  return router;
}
