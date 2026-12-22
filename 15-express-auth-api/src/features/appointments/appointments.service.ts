// The rules for appointments: who may see which one, and what may happen to it.
import { isDuplicate, isMissingReference, type Database } from "../../db/database.ts";
import { conflict, forbidden, notFound } from "../../shared/app-error.ts";
import type { User } from "../users/users.repository.ts";
import * as appointments from "./appointments.repository.ts";
import type { Appointment, AppointmentStatus } from "./appointments.repository.ts";

// Which statuses an appointment can come from
const ALLOWED_FROM: Record<AppointmentStatus, readonly AppointmentStatus[]> = {
  booked: [],
  confirmed: ["booked"],
  completed: ["confirmed"],
  cancelled: ["booked", "confirmed"],
};

const isStaff = (user: User) => user.role !== "patient";

export type AppointmentService = ReturnType<typeof createAppointmentService>;

export function createAppointmentService(db: Database) {
  // Someone else's appointment is "not found" and not "forbidden": even that it exists is private.
  async function get(user: User, id: number): Promise<Appointment> {
    const appointment = await appointments.find(db, id);
    if (!appointment || (!isStaff(user) && appointment.patientId !== user.id)) throw notFound("This appointment");
    return appointment;
  }

  return {
    get,

    list(user: User, search: { status?: AppointmentStatus | undefined; page: number; limit: number }) {
      // Patients see only their own, whatever they ask for.
      return appointments.list(db, {
        patientId: isStaff(user) ? null : user.id,
        status: search.status ?? null,
        page: search.page,
        limit: search.limit,
      });
    },

    async book(user: User, input: { doctorId: number; startsAt: Date; reason: string }): Promise<Appointment> {
      try {
        const id = await appointments.add(db, { ...input, patientId: user.id });
        return await get(user, id);
      } catch (error) {
        // The unique index decides, so two patients who click at the same moment can't both get the time.
        if (isDuplicate(error)) throw conflict("time_taken", "This time is already taken. Choose another one.");
        if (isMissingReference(error)) throw notFound("This doctor");
        throw error;
      }
    },

    async changeStatus(user: User, id: number, status: AppointmentStatus): Promise<Appointment> {
      const { status: current } = await get(user, id);
      if (!isStaff(user) && status !== "cancelled") throw forbidden("You can only cancel an appointment.");

      if (!(await appointments.changeStatus(db, id, ALLOWED_FROM[status], status))) {
        throw conflict("wrong_status", `An appointment that is ${current} can't become ${status}.`);
      }
      return get(user, id);
    },

    report: (from: Date, until: Date) => appointments.report(db, from, until),
  };
}
