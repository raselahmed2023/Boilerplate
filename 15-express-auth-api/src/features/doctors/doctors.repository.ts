// All SQL about doctors.
import type { Queryable } from "../../db/database.ts";

export interface NewDoctor {
  name: string;
  specialty: string;
  room: string;
}

export interface Doctor extends NewDoctor {
  id: number;
}

export interface DoctorSearch {
  search: string;
  page: number;
  limit: number;
}

const COLUMNS = "id, name, specialty, room";

export async function list(db: Queryable, { search, page, limit }: DoctorSearch): Promise<{ doctors: Doctor[]; total: number }> {
  // % and _ have a meaning in ILIKE, so a visitor's own % and _ need a backslash.
  const pattern = `%${search.replace(/[\\%_]/g, "\\$&")}%`;
  const where = "WHERE name ILIKE $1 OR specialty ILIKE $1";
  const doctors = await db.query<Doctor>(
    `SELECT ${COLUMNS} FROM doctors ${where} ORDER BY name, id LIMIT $2 OFFSET $3`,
    [pattern, limit, (page - 1) * limit],
  );
  const [count] = await db.query<{ total: number }>(`SELECT count(*) AS total FROM doctors ${where}`, [pattern]);
  return { doctors, total: count!.total };
}

export async function find(db: Queryable, id: number): Promise<Doctor | undefined> {
  const [doctor] = await db.query<Doctor>(`SELECT ${COLUMNS} FROM doctors WHERE id = $1`, [id]);
  return doctor;
}

export async function add(db: Queryable, { name, specialty, room }: NewDoctor): Promise<Doctor> {
  const [doctor] = await db.query<Doctor>(
    `INSERT INTO doctors (name, specialty, room) VALUES ($1, $2, $3) RETURNING ${COLUMNS}`,
    [name, specialty, room],
  );
  return doctor!;
}

export async function replace(db: Queryable, { id, name, specialty, room }: Doctor): Promise<Doctor | undefined> {
  const [doctor] = await db.query<Doctor>(
    `UPDATE doctors SET name = $2, specialty = $3, room = $4 WHERE id = $1 RETURNING ${COLUMNS}`,
    [id, name, specialty, room],
  );
  return doctor;
}

export async function remove(db: Queryable, id: number): Promise<boolean> {
  const removed = await db.query("DELETE FROM doctors WHERE id = $1 RETURNING id", [id]);
  return removed.length > 0;
}
