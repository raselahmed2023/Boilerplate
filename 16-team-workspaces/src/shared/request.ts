// Turns the unknown values of a request into checked and typed ones.
import { z } from "zod";

import { invalid, type Problem } from "./app-error.ts";

export function parse<Schema extends z.ZodType>(schema: Schema, value: unknown): z.output<Schema> {
  const result = schema.safeParse(value ?? {});
  if (result.success) return result.data;
  throw invalid(result.error.issues.flatMap(toProblems));
}

function toProblems(issue: z.core.$ZodIssue): Problem[] {
  if (issue.code === "unrecognized_keys") {
    return issue.keys.map((field) => ({ field, message: "This field isn't known." }));
  }
  return [{ field: issue.path.join("."), message: issue.message }];
}

export const text = (what: string, max = 80) =>
  z.string(`Write ${what}.`).trim().min(1, `Write ${what}.`).max(max, `Write at most ${max} letters.`);
export const email = z
  .string("Write an email address.")
  .trim()
  .toLowerCase()
  .pipe(z.email("Write an email address, such as name@example.com."));
export const id = z.coerce.number("Must be a number.").int().min(1).max(2_147_483_647);
export const uuid = z.uuid("Must be a UUID.");
