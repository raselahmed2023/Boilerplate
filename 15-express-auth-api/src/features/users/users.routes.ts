// The addresses under /api/users. Short enough to need no separate controller.
import { Router, type RequestHandler } from "express";
import { z } from "zod";

import type { Database } from "../../db/database.ts";
import { forbidden, notFound } from "../../shared/app-error.ts";
import { limit, page, parse, uuid } from "../../shared/request.ts";
import { currentLogin, requireRole } from "../auth/guards.ts";
import { revokeAll } from "../auth/sessions.repository.ts";
import * as users from "./users.repository.ts";

export const usersQuery = z.strictObject({ page, limit });
export const userChanges = z
  .strictObject({
    role: z.enum(users.ROLES, `Choose one of: ${users.ROLES.join(", ")}.`).optional(),
    status: z.enum(users.STATUSES, `Choose one of: ${users.STATUSES.join(", ")}.`).optional(),
  })
  .refine(({ role, status }) => role ?? status, "Send a role, a status or both.");

export function userRoutes(db: Database, loginOnly: RequestHandler): Router {
  const router = Router();
  router.use(loginOnly);

  router.get("/me", (req, res) => {
    res.json({ data: currentLogin(res).user });
  });

  // From here on, only for admins.
  router.use(requireRole("admin"));

  router.get("/", async (req, res) => {
    const query = parse(usersQuery, req.query);
    const { users: data, total } = await users.list(db, query.page, query.limit);
    res.json({ data, meta: { ...query, total } });
  });

  router.patch("/:id", async (req, res) => {
    const { id } = parse(uuid, req.params);
    const changes = parse(userChanges, req.body);
    // Otherwise the last admin could lock everybody out.
    if (id === currentLogin(res).user.id) throw forbidden("You can't change your own role or status.");

    const user = await db.transaction(async (tx) => {
      const changed = await users.update(tx, id, changes);
      if (changed && changed.status !== "active") await revokeAll(tx, id);
      return changed;
    });
    if (!user) throw notFound("This user");
    res.json({ data: user });
  });

  return router;
}
