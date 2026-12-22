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

// Values in an address are always text, so numbers have to be converted.
export const page = z.coerce.number("Must be a number.").int().min(1, "Must be 1 or more.").default(1);
export const limit = z.coerce.number("Must be a number.").int().min(1, "Must be from 1 to 50.").max(50, "Must be from 1 to 50.").default(10);
export const numberId = z.strictObject({ id: z.coerce.number("Must be a number.").int().min(1).max(2_147_483_647) });
export const uuid = z.strictObject({ id: z.uuid("Must be a UUID.") });

export interface Page<Item> {
  data: Item[];
  meta: { page: number; limit: number; total: number };
}
