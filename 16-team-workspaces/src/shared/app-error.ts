export interface Problem {
  field: string;
  message: string;
}

// An expected problem that the client should hear about.
export class AppError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details: Problem[];

  constructor(status: number, code: string, message: string, details: Problem[] = []) {
    super(message);
    this.name = "AppError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

// 401: we don't know who you are. 403: we know you, but you may not do this.
export const unauthorized = (message = "Log in first.") => new AppError(401, "unauthorized", message);
export const forbidden = (message = "You may not do this.") => new AppError(403, "forbidden", message);
export const notFound = (what: string) => new AppError(404, "not_found", `${what} was not found.`);
export const conflict = (code: string, message: string) => new AppError(409, code, message);
export const invalid = (details: Problem[]) =>
  new AppError(422, "validation_failed", "Some values are not valid.", details);
