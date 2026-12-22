// Turns unknown data from outside into an order that is safe to use.
import { MOBILE_PROVIDERS, type OrderDetails, type OrderItem, type Payment } from "../types/order.ts";
import { failure, success, type Result } from "../types/result.ts";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isOrderItem(value: unknown): value is OrderItem {
  return (
    isRecord(value) &&
    typeof value.productId === "string" &&
    typeof value.name === "string" &&
    Number.isInteger(value.unitPrice) &&
    Number(value.unitPrice) >= 0 &&
    Number.isInteger(value.quantity) &&
    Number(value.quantity) > 0
  );
}

function isPayment(value: unknown): value is Payment {
  if (!isRecord(value)) return false;

  switch (value.method) {
    case "cash":
      return true;
    case "card":
      return typeof value.lastFourDigits === "string" && /^\d{4}$/.test(value.lastFourDigits);
    case "mobile":
      return (
        MOBILE_PROVIDERS.some((provider) => provider === value.provider) &&
        typeof value.transactionId === "string"
      );
    default:
      return false;
  }
}

/** Checks data from outside the program, such as a request body or a file. */
export function parseOrderDetails(input: unknown): Result<OrderDetails> {
  if (!isRecord(input)) return failure("The order must be an object.");

  const { items, payment } = input;
  if (!Array.isArray(items) || items.length === 0) return failure("The order needs at least one item.");
  if (!items.every(isOrderItem)) return failure("An item has a missing or wrong value.");
  if (!isPayment(payment)) return failure("The payment details are not valid.");

  return success({ items, payment });
}
