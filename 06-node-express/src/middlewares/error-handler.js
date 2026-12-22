// Every error ends up here and gets the same shape.
import { AppError } from "../utils/app-error.js";

function toAppError(error) {
  if (error instanceof AppError) return error;

  // Problems that Express finds while it reads the request
  if (error.type === "entity.parse.failed") return new AppError(400, "invalid_json", "The request body is not valid JSON.");
  if (error.status >= 400 && error.status < 500) return new AppError(error.status, "bad_request", "The request could not be read.");

  console.error(error); // The full details stay on the server.
  return new AppError(500, "server_error", "Something went wrong. Please try again later.");
}

// Express recognises an error handler by its four parameters.
export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  const { status, code, message, details } = toAppError(error);
  res.status(status).json({ error: { code, message, details } });
}
