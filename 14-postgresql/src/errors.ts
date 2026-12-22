export type ErrorCode = "NOT_FOUND" | "NOT_AVAILABLE" | "TOO_MANY_LOANS" | "NOT_BORROWED";

// An error that the desk can act on, such as "this copy isn't available".
export class LibraryError extends Error {
  readonly code: ErrorCode;

  constructor(code: ErrorCode, message: string) {
    super(message);
    this.name = "LibraryError";
    this.code = code;
  }
}
