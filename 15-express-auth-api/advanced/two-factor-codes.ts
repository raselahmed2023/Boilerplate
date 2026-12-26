// Six-digit codes from an authenticator app (TOTP, RFC 6238), each of them good for one login.
import { createHmac, randomBytes } from "node:crypto";

import type { Queryable } from "../src/db/database.ts";
import { sameSecret } from "./account-enumeration.ts";

const STEP_SECONDS = 30;
const BASE32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

// In a real project, this is a migration, and the secret is encrypted with a key from outside the database.
export const TWO_FACTOR_TABLE = `CREATE TABLE two_factor (
  user_id uuid PRIMARY KEY REFERENCES users (id),
  secret bytea NOT NULL,
  last_step integer NOT NULL DEFAULT 0
)`;

export const createTotpSecret = () => randomBytes(20);

// The text behind the QR code that the patient scans with the app.
export function toQrText(secret: Uint8Array, email: string): string {
  const bits = Array.from(secret, (byte) => byte.toString(2).padStart(8, "0")).join("");
  const letters = (bits.match(/.{1,5}/g) ?? []).map((part) => BASE32[parseInt(part.padEnd(5, "0"), 2)]);
  return `otpauth://totp/Clinic:${encodeURIComponent(email)}?secret=${letters.join("")}&issuer=Clinic`;
}

// The app and the server calculate this separately. They share the secret and the time.
export function codeFor(secret: Uint8Array, step: number, digits = 6): string {
  const counter = Buffer.alloc(8);
  counter.writeBigUInt64BE(BigInt(step));
  const hash = createHmac("sha1", secret).update(counter).digest();
  const start = hash.readUInt8(19) & 15; // The last four bits say where to read the number.
  const number = hash.readUInt32BE(start) & 0x7fffffff;
  return String(number % 10 ** digits).padStart(digits, "0");
}

export async function useCode(db: Queryable, userId: string, code: string, now = Date.now()): Promise<boolean> {
  const [row] = await db.query<{ secret: Uint8Array }>("SELECT secret FROM two_factor WHERE user_id = $1", [userId]);
  if (!row) return false;

  // The clock of a phone may be a little wrong, so the step before and the step after count too.
  const current = Math.floor(now / 1000 / STEP_SECONDS);
  const step = [current - 1, current, current + 1].find((each) => sameSecret(codeFor(row.secret, each), code));
  if (step === undefined) return false;

  // Works only if the step is newer than the last one, so nobody can use the same code again.
  const used = await db.query(
    "UPDATE two_factor SET last_step = $2 WHERE user_id = $1 AND last_step < $2 RETURNING user_id",
    [userId, step],
  );
  return used.length === 1;
}
