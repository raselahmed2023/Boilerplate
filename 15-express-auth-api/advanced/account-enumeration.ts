// Gives strangers no way to find out who has an account: one answer, sent before the work begins.
import { createHash, timingSafeEqual } from "node:crypto";

import type { RequestHandler } from "express";

import type { Database } from "../src/db/database.ts";
import { registerBody } from "../src/features/auth/auth.schemas.ts";
import type { AuthService } from "../src/features/auth/auth.service.ts";
import type { Passwords } from "../src/features/auth/passwords.ts";
import { createSecret } from "../src/features/auth/tokens.ts";
import * as users from "../src/features/users/users.repository.ts";
import { parse } from "../src/shared/request.ts";

// The password is chosen later, with the link from the mail. So only the owner of the mailbox can finish.
const quietRegisterBody = registerBody.omit({ password: true });

interface Parts {
  db: Database;
  passwords: Passwords;
  auth: AuthService;
}

export const quietRegister =
  ({ db, passwords, auth }: Parts): RequestHandler =>
  async (req, res) => {
    const { name, email } = parse(quietRegisterBody, req.body);
    res.status(202).json({ data: { message: "Check your mail to go on." } });

    // Nobody knows this password. If the address is taken, `add` changes nothing.
    const passwordHash = await passwords.hash(createSecret());
    await users.add(db, { name, email, passwordHash });
    // New or not, the owner of the address gets a link to choose a password.
    await auth.forgotPassword(email);
  };

// Compares two secrets. With ===, the time shows how many of the first characters are right.
export function sameSecret(a: string, b: string): boolean {
  const hash = (text: string) => createHash("sha256").update(text).digest();
  return timingSafeEqual(hash(a), hash(b)); // Hashes, because both sides must have the same length.
}
