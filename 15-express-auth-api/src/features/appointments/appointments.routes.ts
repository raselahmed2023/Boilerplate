// The addresses under /api/appointments. All of them need a login.
import { Router, type RequestHandler } from "express";
import { z } from "zod";

import { limit, numberId, page, parse } from "../../shared/request.ts";
import { currentLogin, requireRole } from "../auth/guards.ts";
import { STATUSES } from "./appointments.repository.ts";
import type { AppointmentService } from "./appointments.service.ts";

const status = z.enum(STATUSES, `Choose one of: ${STATUSES.join(", ")}.`);
const moment = z.iso
  .datetime({ offset: true, error: "Write a date and time with its zone, such as 2030-01-15T10:30:00+06:00." })
  .meta({ examples: ["2030-01-15T10:30:00+06:00"] })
  .transform((text) => new Date(text));
const HALF_HOUR = 30 * 60 * 1000;

export const bookingBody = z.strictObject({
  doctorId: z.int("Choose a doctor.").min(1).max(2_147_483_647),
  startsAt: moment
    .refine((time) => time.getTime() > Date.now(), "Choose a time in the future.")
    .refine((time) => time.getTime() % HALF_HOUR === 0, "Appointments start on the hour or at half past."),
  reason: z.string("Say what it is about.").trim().min(3, "Write at least 3 letters.").max(300, "Write at most 300 letters."),
});
export const statusBody = z.strictObject({ status });
export const appointmentsQuery = z.strictObject({ status: status.optional(), page, limit });
export const reportQuery = z.strictObject({ from: moment, until: moment });

export function appointmentRoutes(service: AppointmentService, loginOnly: RequestHandler): Router {
  const router = Router();
  router.use(loginOnly);

  router.post("/", async (req, res) => {
    const appointment = await service.book(currentLogin(res).user, parse(bookingBody, req.body));
    res.status(201).location(`/api/appointments/${appointment.id}`).json({ data: appointment });
  });

  router.get("/", async (req, res) => {
    const query = parse(appointmentsQuery, req.query);
    const { appointments, total } = await service.list(currentLogin(res).user, query);
    res.json({ data: appointments, meta: { page: query.page, limit: query.limit, total } });
  });

  // Stands before "/:id". Otherwise "report" would be read as an id.
  router.get("/report", requireRole("receptionist", "admin"), async (req, res) => {
    const { from, until } = parse(reportQuery, req.query);
    res.json({ data: await service.report(from, until) });
  });

  router.get("/:id", async (req, res) => {
    res.json({ data: await service.get(currentLogin(res).user, parse(numberId, req.params).id) });
  });

  router.patch("/:id/status", async (req, res) => {
    const { id } = parse(numberId, req.params);
    const { status: next } = parse(statusBody, req.body);
    res.json({ data: await service.changeStatus(currentLogin(res).user, id, next) });
  });

  return router;
}
