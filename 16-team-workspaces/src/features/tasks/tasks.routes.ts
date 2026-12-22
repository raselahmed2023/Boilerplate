// The addresses under /api/workspaces/:workspaceId/tasks.
import { Router } from "express";
import { z } from "zod";

import { inWorkspace, type Database, type Scope } from "../../db/client.ts";
import { invalid, notFound } from "../../shared/app-error.ts";
import { brokenRule } from "../../shared/errors.ts";
import { id, parse, text, uuid } from "../../shared/request.ts";
import { currentMembership, requirePermission } from "../workspaces/guard.ts";
import * as tasks from "./tasks.repository.ts";

const title = text("a title", 200);
const status = z.enum(["open", "done"], "Choose open or done.");

const params = z.object({ id });
const taskQuery = z.strictObject({ projectId: id.optional(), status: status.optional(), assigneeId: uuid.optional() });
const taskBody = z.strictObject({ projectId: z.int("Choose a project.").min(1).max(2_147_483_647), title, assigneeId: uuid.nullish() });
const taskChanges = z
  .strictObject({ title, status, assigneeId: uuid.nullable() })
  .partial()
  .refine((changes) => Object.keys(changes).length > 0, "Send at least one change.");

// The keys in the database notice a project or a person from another workspace.
function explain(error: unknown): never {
  const rule = brokenRule(error);
  if (rule === "tasks_project") throw notFound("This project");
  if (rule === "tasks_assignee") throw invalid([{ field: "assigneeId", message: "This person isn't in the workspace." }]);
  throw error;
}

export function taskRoutes(db: Database): Router {
  const router = Router();
  const canEdit = requirePermission("tasks:edit");

  router.get("/", async (req, res) => {
    const filter = parse(taskQuery, req.query);
    res.json({ data: await inWorkspace(db, currentMembership(res).workspaceId, (scope) => tasks.list(scope, filter)) });
  });

  router.post("/", canEdit, async (req, res) => {
    const task = parse(taskBody, req.body);
    const add = (scope: Scope) => tasks.add(scope, task);
    res.status(201).json({ data: await inWorkspace(db, currentMembership(res).workspaceId, add).catch(explain) });
  });

  router.patch("/:id", canEdit, async (req, res) => {
    const { id } = parse(params, req.params);
    const changes = parse(taskChanges, req.body);
    const change = (scope: Scope) => tasks.change(scope, id, changes);
    const task = await inWorkspace(db, currentMembership(res).workspaceId, change).catch(explain);
    if (!task) throw notFound("This task");
    res.json({ data: task });
  });

  router.delete("/:id", canEdit, async (req, res) => {
    const { id } = parse(params, req.params);
    const removed = await inWorkspace(db, currentMembership(res).workspaceId, (scope) => tasks.remove(scope, id));
    if (!removed) throw notFound("This task");
    res.status(204).end();
  });

  return router;
}
