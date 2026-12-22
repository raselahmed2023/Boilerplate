// The addresses under /api/workspaces/:workspaceId/members.
import { Router } from "express";
import { z } from "zod";

import type { Database } from "../../db/client.ts";
import { parse, uuid } from "../../shared/request.ts";
import { currentMembership, requirePermission } from "../workspaces/guard.ts";
import * as members from "./members.service.ts";

const params = z.object({ userId: uuid });
// Nobody becomes an owner here. That happens only when the owner hands over the workspace.
const roleBody = z.strictObject({ role: z.enum(["admin", "member"], "Choose admin or member.") });

export function memberRoutes(db: Database): Router {
  const router = Router();

  router.get("/", async (req, res) => {
    res.json({ data: await members.list(db, currentMembership(res).workspaceId) });
  });

  router.patch("/:userId", requirePermission("members:manage"), async (req, res) => {
    const { userId } = parse(params, req.params);
    await members.changeRole(db, currentMembership(res), userId, parse(roleBody, req.body).role);
    res.status(204).end();
  });

  // Without a permission check, because everybody may leave. The service decides about removing others.
  router.delete("/:userId", async (req, res) => {
    await members.remove(db, currentMembership(res), parse(params, req.params).userId);
    res.status(204).end();
  });

  return router;
}
