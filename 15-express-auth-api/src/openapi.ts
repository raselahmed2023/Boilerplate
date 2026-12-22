// Describes the API in the OpenAPI format. The rules for each request come from the same
// Zod schemas that check it, so the documentation can't disagree with the code.
import { z } from "zod";

import { appointmentsQuery, bookingBody, reportQuery, statusBody } from "./features/appointments/appointments.routes.ts";
import * as auth from "./features/auth/auth.schemas.ts";
import { doctorBody, doctorsQuery } from "./features/doctors/doctors.routes.ts";
import { userChanges, usersQuery } from "./features/users/users.routes.ts";

type Access = "everyone" | "cookie" | "logged in" | "staff" | "admin";
interface Operation {
  summary: string;
  access: Access;
  success: 200 | 201 | 202 | 204;
  problems?: number[];
  body?: z.ZodType;
  query?: z.ZodObject;
}

const op = (summary: string, access: Access, success: Operation["success"], more: Partial<Operation> = {}): Operation => ({
  summary,
  access,
  success,
  ...more,
});

export const operations: Record<string, Operation> = {
  "POST /auth/register": op("Create an account", "everyone", 201, { body: auth.registerBody, problems: [409, 429] }),
  "POST /auth/login": op("Log in", "everyone", 200, { body: auth.loginBody, problems: [401, 403, 429] }),
  "POST /auth/refresh": op("Get a new access token", "cookie", 200),
  "POST /auth/logout": op("Log out on this device", "logged in", 204),
  "POST /auth/change-password": op("Change your password", "logged in", 204, { body: auth.changePasswordBody, problems: [403, 429] }),
  "POST /auth/forgot-password": op("Ask for a link to choose a new password", "everyone", 202, { body: auth.forgotPasswordBody, problems: [429] }),
  "POST /auth/reset-password": op("Choose a new password with the link", "everyone", 204, { body: auth.resetPasswordBody, problems: [400, 429] }),

  "GET /users/me": op("See your own account", "logged in", 200),
  "GET /users": op("List all accounts", "admin", 200, { query: usersQuery }),
  "PATCH /users/{id}": op("Change a role, or block an account", "admin", 200, { body: userChanges, problems: [404] }),

  "GET /doctors": op("Find doctors", "everyone", 200, { query: doctorsQuery }),
  "GET /doctors/{id}": op("See one doctor", "everyone", 200, { problems: [404] }),
  "POST /doctors": op("Add a doctor", "admin", 201, { body: doctorBody }),
  "PUT /doctors/{id}": op("Change a doctor", "admin", 200, { body: doctorBody, problems: [404] }),
  "DELETE /doctors/{id}": op("Remove a doctor", "admin", 204, { problems: [404, 409] }),

  "POST /appointments": op("Book an appointment", "logged in", 201, { body: bookingBody, problems: [404, 409] }),
  "GET /appointments": op("List appointments. Patients see only their own.", "logged in", 200, { query: appointmentsQuery }),
  "GET /appointments/report": op("Count the appointments of each doctor", "staff", 200, { query: reportQuery }),
  "GET /appointments/{id}": op("See one appointment", "logged in", 200, { problems: [404] }),
  "PATCH /appointments/{id}/status": op("Confirm, complete or cancel. Patients can only cancel.", "logged in", 200, { body: statusBody, problems: [403, 404, 409] }),
};

const MEANING: Record<number, string> = {
  200: "Done", 201: "Created", 202: "Accepted", 204: "Done, nothing to show",
  400: "The request or the link is wrong", 401: "Not logged in, or the login is wrong", 403: "Not allowed", 404: "Not found",
  409: "Doesn't fit what is there already", 422: "Some values are not valid", 429: "Too many attempts",
};

// "input" describes what a client sends, before Zod converts it.
const toJsonSchema = (schema: z.ZodType) => {
  const { $schema, ...rest } = z.toJSONSchema(schema, { io: "input" });
  return rest;
};

function describe(key: string, { summary, access, success, problems = [], body, query }: Operation) {
  const [, path = ""] = key.split(" ");
  const hasId = path.includes("{id}");
  const answers = [success, ...problems];
  if (access !== "everyone") answers.push(401);
  if (access === "staff" || access === "admin") answers.push(403);
  if (body || query || hasId) answers.push(422);

  const queryParameters = Object.entries(query?.shape ?? {}).map(([name, schema]) => ({
    name,
    in: "query",
    required: !z.safeParse(schema, undefined).success,
    schema: toJsonSchema(schema),
  }));
  return {
    tags: [path.split("/")[1]],
    summary: access === "staff" || access === "admin" ? `${summary} (${access} only)` : summary,
    ...(access !== "everyone" && access !== "cookie" && { security: [{ accessToken: [] }] }),
    parameters: [...(hasId ? [{ name: "id", in: "path", required: true, schema: { type: "string" } }] : []), ...queryParameters],
    ...(body && { requestBody: { required: true, content: { "application/json": { schema: toJsonSchema(body) } } } }),
    responses: Object.fromEntries([...new Set(answers)].sort().map((status) => [status, { description: MEANING[status] }])),
  };
}

export function createOpenApi() {
  const paths: Record<string, Record<string, unknown>> = {};
  for (const [key, operation] of Object.entries(operations)) {
    const [method = "", path = ""] = key.split(" ");
    paths[path] = { ...paths[path], [method.toLowerCase()]: describe(key, operation) };
  }
  return {
    openapi: "3.1.0",
    info: { title: "Clinic API", version: "1.0.0", description: "Log in, copy the access token and paste it after pressing Authorize." },
    servers: [{ url: "/api" }],
    components: { securitySchemes: { accessToken: { type: "http", scheme: "bearer", bearerFormat: "JWT" } } },
    paths,
  };
}
