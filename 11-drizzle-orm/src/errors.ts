export type ErrorCode = "NOT_FOUND" | "NO_SEATS" | "ALREADY_ENROLLED" | "EMPTY_ORDER" | "CANNOT_CANCEL";

// An error that the caller can act on, such as "no seats left".
export class CourseError extends Error {
  readonly code: ErrorCode;

  constructor(code: ErrorCode, message: string) {
    super(message);
    this.name = "CourseError";
    this.code = code;
  }
}
