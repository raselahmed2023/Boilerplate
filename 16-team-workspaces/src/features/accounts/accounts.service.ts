// A small login: one random token for each device. 15-express-auth-api has the complete version.
import bcrypt from "bcrypt";
import { and, eq, gt, sql } from "drizzle-orm";

import type { Database } from "../../db/client.ts";
import { sessions, users, type User } from "../../db/schema.ts";
import { conflict, unauthorized } from "../../shared/app-error.ts";
import { createSecret, hashSecret } from "../../shared/secrets.ts";

const PUBLIC = { id: users.id, name: users.name, email: users.email };

export async function register(
  db: Database,
  input: { name: string; email: string; password: string },
  passwordCost: number,
): Promise<User> {
  const passwordHash = await bcrypt.hash(input.password, passwordCost);
  const [user] = await db
    .insert(users)
    .values({ name: input.name, email: input.email, passwordHash })
    .onConflictDoNothing()
    .returning(PUBLIC);
  if (!user) throw conflict("email_taken", "There is already an account with this email address.");
  return user;
}

export async function logIn(db: Database, input: { email: string; password: string }): Promise<string> {
  const [user] = await db.select().from(users).where(eq(users.email, input.email));
  if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) {
    throw unauthorized("The email address or the password is wrong.");
  }
  const token = createSecret();
  await db
    .insert(sessions)
    .values({ tokenHash: hashSecret(token), userId: user.id, expiresAt: sql`now() + interval '7 days'` });
  return token;
}

export async function findByToken(db: Database, token: string): Promise<User | undefined> {
  const [user] = await db
    .select(PUBLIC)
    .from(sessions)
    .innerJoin(users, eq(users.id, sessions.userId))
    .where(and(eq(sessions.tokenHash, hashSecret(token)), gt(sessions.expiresAt, sql`now()`)));
  return user;
}

export async function logOut(db: Database, token: string): Promise<void> {
  await db.delete(sessions).where(eq(sessions.tokenHash, hashSecret(token)));
}
