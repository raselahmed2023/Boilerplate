// All SQL about people. Only findForLogin ever reads the password hash.
import type { Queryable } from "../../db/database.ts";

export const ROLES = ["patient", "receptionist", "admin"] as const;
export const STATUSES = ["active", "blocked", "deleted"] as const;
export type Role = (typeof ROLES)[number];
export type Status = (typeof STATUSES)[number];

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: Status;
}

const COLUMNS = "users.id, users.name, users.email, users.role, users.status";

export async function add(
  db: Queryable,
  user: { name: string; email: string; passwordHash: string; role?: Role },
): Promise<User | undefined> {
  // Gives back nothing if the address is taken. Two people who register at the same moment can't both get it.
  const [added] = await db.query<User>(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (email) DO NOTHING
     RETURNING ${COLUMNS}`,
    [user.name, user.email, user.passwordHash, user.role ?? "patient"],
  );
  return added;
}

export async function findForLogin(
  db: Queryable,
  by: { email: string } | { id: string },
): Promise<{ user: User; passwordHash: string } | undefined> {
  const [column, value] = "email" in by ? ["email", by.email] : ["id", by.id];
  const [row] = await db.query<User & { password_hash: string }>(
    `SELECT ${COLUMNS}, password_hash FROM users WHERE ${column} = $1`,
    [value],
  );
  if (!row) return undefined;
  const { password_hash: passwordHash, ...user } = row;
  return { user, passwordHash };
}

// The user of a session that is still valid. Someone who is blocked or logged out isn't found.
export async function findBySession(db: Queryable, sessionId: string, userId: string): Promise<User | undefined> {
  const [user] = await db.query<User>(
    `SELECT ${COLUMNS}
     FROM sessions
     JOIN users ON users.id = sessions.user_id
     WHERE sessions.id = $1 AND users.id = $2 AND users.status = 'active'
       AND sessions.revoked_at IS NULL AND sessions.expires_at > now()`,
    [sessionId, userId],
  );
  return user;
}

export async function list(db: Queryable, page: number, limit: number): Promise<{ users: User[]; total: number }> {
  const users = await db.query<User>(
    `SELECT ${COLUMNS} FROM users ORDER BY created_at, id LIMIT $1 OFFSET $2`,
    [limit, (page - 1) * limit],
  );
  const [count] = await db.query<{ total: number }>("SELECT count(*) AS total FROM users");
  return { users, total: count!.total };
}

export async function update(
  db: Queryable,
  id: string,
  { role, status }: { role?: Role | undefined; status?: Status | undefined },
): Promise<User | undefined> {
  const [user] = await db.query<User>(
    `UPDATE users SET role = COALESCE($2, role), status = COALESCE($3, status) WHERE id = $1 RETURNING ${COLUMNS}`,
    [id, role ?? null, status ?? null],
  );
  return user;
}

export async function setPassword(db: Queryable, id: string, passwordHash: string): Promise<void> {
  await db.query("UPDATE users SET password_hash = $2 WHERE id = $1", [id, passwordHash]);
}
