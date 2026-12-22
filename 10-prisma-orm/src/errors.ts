export type ErrorCode = "NOT_FOUND" | "SLUG_TAKEN" | "EMPTY_ORDER" | "BAD_QUANTITY" | "NOT_AVAILABLE" | "CANNOT_CANCEL";

// An error that the caller can act on, such as "not enough stock".
export class ShopError extends Error {
  readonly code: ErrorCode;

  constructor(code: ErrorCode, message: string) {
    super(message);
    this.name = "ShopError";
    this.code = code;
  }
}
