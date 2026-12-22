// The addresses under /api/doctors: everybody may read, and only admins may change.
import { Router, type RequestHandler } from "express";
import { z } from "zod";

import { isMissingReference, type Database } from "../../db/database.ts";
import { conflict, notFound } from "../../shared/app-error.ts";
import { limit, numberId, page, parse } from "../../shared/request.ts";
import { requireRole } from "../auth/guards.ts";
import * as doctors from "./doctors.repository.ts";

const text = (what: string) => z.string(`Write the ${what}.`).trim().min(1, `Write the ${what}.`).max(80, "Write at most 80 letters.");

export const doctorBody = z.strictObject({ name: text("name"), specialty: text("specialty"), room: text("room") });
export const doctorsQuery = z.strictObject({ search: z.string().trim().max(80).default(""), page, limit });

export function doctorRoutes(db: Database, loginOnly: RequestHandler): Router {
  const router = Router();

  router.get("/", async (req, res) => {
    const query = parse(doctorsQuery, req.query);
    const { doctors: data, total } = await doctors.list(db, query);
    res.json({ data, meta: { page: query.page, limit: query.limit, total } });
  });

  router.get("/:id", async (req, res) => {
    const doctor = await doctors.find(db, parse(numberId, req.params).id);
    if (!doctor) throw notFound("This doctor");
    res.json({ data: doctor });
  });

  // From here on, only for admins.
  router.use(loginOnly, requireRole("admin"));

  router.post("/", async (req, res) => {
    const doctor = await doctors.add(db, parse(doctorBody, req.body));
    res.status(201).location(`/api/doctors/${doctor.id}`).json({ data: doctor });
  });

  router.put("/:id", async (req, res) => {
    const { id } = parse(numberId, req.params);
    const doctor = await doctors.replace(db, { id, ...parse(doctorBody, req.body) });
    if (!doctor) throw notFound("This doctor");
    res.json({ data: doctor });
  });

  router.delete("/:id", async (req, res) => {
    try {
      const removed = await doctors.remove(db, parse(numberId, req.params).id);
      if (!removed) throw notFound("This doctor");
    } catch (error) {
      if (isMissingReference(error)) throw conflict("doctor_has_appointments", "This doctor still has appointments.");
      throw error;
    }
    res.status(204).end();
  });

  return router;
}
