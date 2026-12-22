// What a client may send to /api/auth. The API documentation is made from the same rules.
import { z } from "zod";

const email = z
  .string("Write an email address.")
  .trim()
  .toLowerCase()
  .pipe(z.email("Write an email address, such as name@example.com."))
  .meta({ examples: ["nusrat@example.com"] });

// bcrypt reads only the first 72 bytes. A Bangla letter takes 3 of them, so count bytes and not letters.
const newPassword = z
  .string("Write a password.")
  .min(12, "Use at least 12 characters.")
  .refine((password) => Buffer.byteLength(password) <= 72, "This password is too long.")
  .meta({ examples: ["three quiet green rickshaws"] });

export const registerBody = z.strictObject({
  name: z.string("Write a name.").trim().min(2, "Write at least 2 letters.").max(80, "Write at most 80 letters."),
  email,
  password: newPassword,
});

// No rules for the length here: a login only has to say whether the password is right.
export const loginBody = z.strictObject({ email, password: z.string("Write a password.").max(200) });

export const changePasswordBody = z.strictObject({
  currentPassword: z.string("Write your current password.").max(200),
  newPassword,
});

export const forgotPasswordBody = z.strictObject({ email });
export const resetPasswordBody = z.strictObject({ token: z.string("The token is missing.").max(100), newPassword });
