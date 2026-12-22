// The addresses under /api/workspaces. The id in the address says which workspace a request is about.
import { Router, type RequestHandler } from "express";
import { z } from "zod";

import type { Database } from "../../db/client.ts";
import { invalid } from "../../shared/app-error.ts";
import type { Mailer } from "../../shared/mailer.ts";
import { parse, text, uuid } from "../../shared/request.ts";
import { currentUser } from "../accounts/accounts.routes.ts";
import { invitationRoutes } from "../invitations/invitations.routes.ts";
import { memberRoutes } from "../members/members.routes.ts";
import { projectRoutes } from "../projects/projects.routes.ts";
import { taskRoutes } from "../tasks/tasks.routes.ts";
import { currentMembership, enterWorkspace, requirePermission } from "./guard.ts";
import * as workspaces from "./workspaces.service.ts";

const nameBody = z.strictObject({ name: text("a name") });
const transferBody = z.strictObject({ userId: uuid });

export function workspaceRoutes(
  { db, mailer, websiteUrl }: { db: Database; mailer: Mailer; websiteUrl: string },
  loginOnly: RequestHandler,
): Router {
  const router = Router();
  router.use(loginOnly);

  router.post("/", async (req, res) => {
    const workspace = await workspaces.create(db, currentUser(res).id, parse(nameBody, req.body).name);
    res.status(201).location(`/api/workspaces/${workspace.id}`).json({ data: workspace });
  });

  router.get("/", async (req, res) => {
    res.json({ data: await workspaces.listMine(db, currentUser(res).id) });
  });

  // Everything below is inside one workspace. Nobody gets past this line without belonging to it.
  const inside = Router({ mergeParams: true });
  router.use("/:workspaceId", enterWorkspace(db), inside);

  inside.get("/", async (req, res) => {
    res.json({ data: await workspaces.get(db, currentMembership(res)) });
  });

  inside.patch("/", requirePermission("workspace:rename"), async (req, res) => {
    await workspaces.rename(db, currentMembership(res), parse(nameBody, req.body).name);
    res.json({ data: await workspaces.get(db, currentMembership(res)) });
  });

  inside.delete("/", requirePermission("workspace:delete"), async (req, res) => {
    // Nobody deletes a whole company by accident: the owner has to write its name.
    const { name } = parse(nameBody, req.body);
    const workspace = await workspaces.get(db, currentMembership(res));
    if (name !== workspace.name) throw invalid([{ field: "name", message: "This isn't the name of the workspace." }]);
    await workspaces.remove(db, currentMembership(res));
    res.status(204).end();
  });

  inside.post("/transfer", requirePermission("workspace:transfer"), async (req, res) => {
    const { userId } = parse(transferBody, req.body);
    if (userId === currentUser(res).id) throw invalid([{ field: "userId", message: "Choose somebody else." }]);
    await workspaces.transfer(db, currentMembership(res), userId);
    res.status(204).end();
  });

  inside.use("/members", memberRoutes(db));
  inside.use("/invitations", invitationRoutes({ db, mailer, websiteUrl }));
  inside.use("/projects", projectRoutes(db));
  inside.use("/tasks", taskRoutes(db));

  return router;
}
