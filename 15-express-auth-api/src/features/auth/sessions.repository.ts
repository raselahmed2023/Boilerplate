// All SQL about logins and links for a new password.
import type { Queryable } from "../../db/database.ts";

export interface Session {
  id: string;
  user_id: string;
  expires_at: Date;
}

export async function start(db: Queryable, userId: string, tokenHash: string): Promise<Session> {
  const [session] = await db.query<Session>(
    `INSERT INTO sessions (user_id, token_hash, expires_at)
     VALUES ($1, $2, now() + interval '7 days')
     RETURNING id, user_id, expires_at`,
    [userId, tokenHash],
  );
  return session!;
}

// Swaps the old token for a new one. Works only once for each token, because the hash changes.
export async function rotate(
  db: Queryable,
  id: string,
  oldHash: string,
  newHash: string,
): Promise<Session | undefined> {
  const [session] = await db.query<Session>(
    `UPDATE sessions
     SET token_hash = $3
     FROM users
     WHERE sessions.id = $1 AND sessions.token_hash = $2
       AND sessions.revoked_at IS NULL AND sessions.expires_at > now()
       AND users.id = sessions.user_id AND users.status = 'active'
     RETURNING sessions.id, sessions.user_id, sessions.expires_at`,
    [id, oldHash, newHash],
  );
  return session;
}

export async function revoke(db: Queryable, id: string): Promise<void> {
  await db.query("UPDATE sessions SET revoked_at = now() WHERE id = $1 AND revoked_at IS NULL", [id]);
}

export async function revokeAll(db: Queryable, userId: string, exceptId: string | null = null): Promise<void> {
  await db.query(
    `UPDATE sessions SET revoked_at = now()
     WHERE user_id = $1 AND revoked_at IS NULL AND id IS DISTINCT FROM $2`,
    [userId, exceptId],
  );
}

// A new link replaces the old one.
export async function addPasswordReset(db: Queryable, userId: string, tokenHash: string): Promise<void> {
  await db.query(
    `INSERT INTO password_resets (user_id, token_hash, expires_at)
     VALUES ($1, $2, now() + interval '30 minutes')
     ON CONFLICT (user_id) DO UPDATE SET token_hash = EXCLUDED.token_hash, expires_at = EXCLUDED.expires_at`,
    [userId, tokenHash],
  );
}

// Finds the link and deletes it in one step, so it can't be used twice.
export async function usePasswordReset(db: Queryable, tokenHash: string): Promise<string | undefined> {
  const [reset] = await db.query<{ user_id: string }>(
    "DELETE FROM password_resets WHERE token_hash = $1 AND expires_at > now() RETURNING user_id",
    [tokenHash],
  );
  return reset?.user_id;
}
