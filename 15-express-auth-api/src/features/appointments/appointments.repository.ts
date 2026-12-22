// All SQL about appointments.
import type { Queryable } from "../../db/database.ts";

export const STATUSES = ["booked", "confirmed", "completed", "cancelled"] as const;
export type AppointmentStatus = (typeof STATUSES)[number];

export interface Appointment {
  id: number;
  doctorId: number;
  doctor: string;
  patientId: string;
  patient: string;
  startsAt: Date;
  reason: string;
  status: AppointmentStatus;
}

export interface AppointmentSearch {
  // Only this patient's appointments, or null for everybody's
  patientId: string | null;
  status: AppointmentStatus | null;
  page: number;
  limit: number;
}

const SELECT = `
  SELECT
    appointments.id,
    appointments.doctor_id AS "doctorId",
    doctors.name AS doctor,
    appointments.patient_id AS "patientId",
    users.name AS patient,
    appointments.starts_at AS "startsAt",
    appointments.reason,
    appointments.status
  FROM appointments
  JOIN doctors ON doctors.id = appointments.doctor_id
  JOIN users ON users.id = appointments.patient_id`;

export async function find(db: Queryable, id: number): Promise<Appointment | undefined> {
  const [appointment] = await db.query<Appointment>(`${SELECT} WHERE appointments.id = $1`, [id]);
  return appointment;
}

export async function list(db: Queryable, { patientId, status, page, limit }: AppointmentSearch) {
  // A filter that is null lets every row pass.
  const where = `WHERE ($1::uuid IS NULL OR appointments.patient_id = $1)
    AND ($2::text IS NULL OR appointments.status = $2)`;
  const appointments = await db.query<Appointment>(
    `${SELECT} ${where} ORDER BY appointments.starts_at, appointments.id LIMIT $3 OFFSET $4`,
    [patientId, status, limit, (page - 1) * limit],
  );
  const [count] = await db.query<{ total: number }>(`SELECT count(*) AS total FROM appointments ${where}`, [
    patientId,
    status,
  ]);
  return { appointments, total: count!.total };
}

export async function add(
  db: Queryable,
  { doctorId, patientId, startsAt, reason }: { doctorId: number; patientId: string; startsAt: Date; reason: string },
): Promise<number> {
  const [added] = await db.query<{ id: number }>(
    `INSERT INTO appointments (doctor_id, patient_id, starts_at, reason) VALUES ($1, $2, $3, $4) RETURNING id`,
    [doctorId, patientId, startsAt, reason],
  );
  return added!.id;
}

// Changes the status only if it still is one of `from`, so two people can't undo each other's work.
export async function changeStatus(
  db: Queryable,
  id: number,
  from: readonly AppointmentStatus[],
  to: AppointmentStatus,
): Promise<boolean> {
  const changed = await db.query("UPDATE appointments SET status = $3 WHERE id = $1 AND status = ANY($2) RETURNING id", [
    id,
    from,
    to,
  ]);
  return changed.length > 0;
}

export interface DoctorReport {
  doctor: string;
  appointments: number;
  completed: number;
  cancelled: number;
}

export async function report(db: Queryable, from: Date, until: Date): Promise<DoctorReport[]> {
  return db.query<DoctorReport>(
    `SELECT
       doctors.name AS doctor,
       count(appointments.id) AS appointments,
       count(*) FILTER (WHERE appointments.status = 'completed') AS completed,
       count(*) FILTER (WHERE appointments.status = 'cancelled') AS cancelled
     FROM doctors
     LEFT JOIN appointments
       ON appointments.doctor_id = doctors.id AND appointments.starts_at >= $1 AND appointments.starts_at < $2
     GROUP BY doctors.id
     ORDER BY appointments DESC, doctors.name`,
    [from, until],
  );
}
