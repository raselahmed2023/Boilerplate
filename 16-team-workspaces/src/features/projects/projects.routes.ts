// The addresses under /api/workspaces/:workspaceId/projects.
import { Router } from "express";
import { z } from "zod";

import { inWorkspace, type Database } from "../../db/client.ts";
import { conflict, notFound } from "../../shared/app-error.ts";
import { id, parse, text } from "../../shared/request.ts";
import { currentMembership, requirePermission } from "../workspaces/guard.ts";
import * as projects from "./projects.repository.ts";

const projectBody = z.strictObject({ name: text("a name") });
const params = z.object({ id });

export function projectRoutes(db: Database): Router {
  const router = Router();

  router.get("/", async (req, res) => {
    res.json({ data: await inWorkspace(db, currentMembership(res).workspaceId, projects.list) });
  });

  router.post("/", requirePermission("projects:edit"), async (req, res) => {
    const { name } = parse(projectBody, req.body);
    const project = await inWorkspace(db, currentMembership(res).workspaceId, (scope) => projects.add(scope, name));
    if (!project) throw conflict("name_taken", "This workspace already has a project with this name.");
    res.status(201).json({ data: project });
  });

  router.delete("/:id", requirePermission("projects:edit"), async (req, res) => {
    const { id } = parse(params, req.params);
    const removed = await inWorkspace(db, currentMembership(res).workspaceId, (scope) => projects.remove(scope, id));
    if (!removed) throw notFound("This project");
    res.status(204).end();
  });

  return router;
}
