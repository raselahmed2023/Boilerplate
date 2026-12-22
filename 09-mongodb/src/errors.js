// An error that the caller can act on, such as "not enough stock".
export class ShopError extends Error {
  constructor(code, message) {
    super(message);
    this.name = "ShopError";
    this.code = code;
  }
}
