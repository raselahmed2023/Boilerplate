// An expected problem that the client should hear about.
export class AppError extends Error {
  constructor(status, code, message, details = []) {
    super(message);
    this.name = "AppError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export const notFound = (what) => new AppError(404, "not_found", `${what} was not found.`);
export const conflict = (message) => new AppError(409, "conflict", message);
export const invalid = (details) => new AppError(422, "validation_failed", "Some values are not valid.", details);
