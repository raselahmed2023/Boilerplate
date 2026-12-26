// Gives every problem the same shape, and recognizes what PostgreSQL complains about.
import type { ErrorRequestHandler, RequestHandler } from "express";

import { AppError, notFound } from "./app-error.ts";

// The name of the rule that a change has broken, for example "tasks_assignee"
export function brokenRule(error: unknown): string | undefined {
  // Drizzle wraps the error of PostgreSQL in its own.
  const cause = error instanceof Error ? (error.cause ?? error) : undefined;
  return cause instanceof Error && "constraint" in cause ? String(cause.constraint) : undefined;
}

export const routeNotFound: RequestHandler = (req) => {
  throw notFound(`${req.method} ${req.path}`);
};

function toAppError(error: unknown): AppError {
  if (error instanceof AppError) return error;
  // Problems that Express finds while it reads the request
  if (error instanceof Error && "status" in error && typeof error.status === "number" && error.status < 500) {
    return new AppError(error.status, "bad_request", "The request could not be read. Is the body valid JSON?");
  }
  // The details stay on the server.
  console.error(error);
  return new AppError(500, "server_error", "Something went wrong. Please try again later.");
}

// Express recognizes an error handler by its four parameters.
export const errorHandler: ErrorRequestHandler = (error, req, res, next) => {
  const { status, code, message, details } = toAppError(error);
  if (status === 401) res.set("WWW-Authenticate", "Bearer");
  res.status(status).json({ error: { code, message, details } });
};
