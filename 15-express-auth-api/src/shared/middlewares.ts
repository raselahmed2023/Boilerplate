// Code that every request passes through: the log, the limits and the errors.
import { randomUUID } from "node:crypto";

import type { ErrorRequestHandler, RequestHandler } from "express";
import { rateLimit } from "express-rate-limit";

import { AppError, notFound } from "./app-error.ts";
import { log } from "./log.ts";

// Gives each request an id and writes one line when the answer has been sent.
export const requestLogger: RequestHandler = (req, res, next) => {
  const started = performance.now();
  const requestId = randomUUID();
  res.locals["requestId"] = requestId;
  res.set("X-Request-Id", requestId);

  res.on("finish", () => {
    log("request", {
      requestId,
      method: req.method,
      // Without the part after "?", because that could hold something private.
      path: req.originalUrl.split("?")[0],
      status: res.statusCode,
      ms: Math.round(performance.now() - started),
    });
  });
  next();
};

// Slows down programs that guess passwords or flood somebody's mailbox.
// The numbers are kept in memory. If you run several servers, use a shared store such as Redis.
export const limitRequests = (limit: number, { onlyFailed }: { onlyFailed: boolean }): RequestHandler =>
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit,
    skipSuccessfulRequests: onlyFailed,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    handler: (req, res, next) =>
      next(new AppError(429, "too_many_requests", "Too many attempts. Try again in 15 minutes.")),
  });

// Answers requests for addresses that don't exist.
export const routeNotFound: RequestHandler = (req) => {
  throw notFound(`${req.method} ${req.path}`);
};

function toAppError(error: unknown): AppError | null {
  if (error instanceof AppError) return error;
  // Problems that Express finds while it reads the request
  if (error instanceof Error && "status" in error && typeof error.status === "number" && error.status < 500) {
    return new AppError(error.status, "bad_request", "The request could not be read. Is the body valid JSON?");
  }
  return null;
}

// Every error ends up here and gets the same shape. Express recognizes an error handler by its four parameters.
export const errorHandler: ErrorRequestHandler = (error, req, res, next) => {
  let known = toAppError(error);
  if (!known) {
    // The details stay on the server. The id in the answer leads to this line.
    log("server_error", { requestId: res.locals["requestId"], error: error instanceof Error ? error.stack : String(error) });
    known = new AppError(500, "server_error", "Something went wrong. Please try again later.");
  }
  if (res.headersSent) return;

  const { status, code, message, details } = known;
  if (status === 401) res.set("WWW-Authenticate", "Bearer");
  res.status(status).json({ error: { code, message, details, requestId: res.locals["requestId"] } });
};
