// Makes it safe to send the same order twice: the second request gets the first order again.
import { createHash } from "node:crypto";
import { AppError } from "../src/utils/app-error.js";

const ONE_DAY = 24 * 60 * 60 * 1000;
const hash = (value) => createHash("sha256").update(JSON.stringify(value)).digest("hex");

// Keeps the keys in memory. With a database, save the key in the same transaction as the order.
export function createOnce({ keepFor = ONE_DAY } = {}) {
  const requests = new Map();

  return async function once(key, body, work) {
    if (!key) throw new AppError(400, "key_missing", "Send an Idempotency-Key header.");

    const earlier = requests.get(key);
    if (earlier && earlier.body !== hash(body)) {
      throw new AppError(422, "key_reused", "This key belongs to another order.");
    }
    if (earlier) return earlier.result;

    const result = work();
    requests.set(key, { body: hash(body), result });
    const timer = setTimeout(() => requests.delete(key), keepFor).unref();
    // An order that failed doesn't count, so the customer can try again with the same key.
    result.catch(() => {
      clearTimeout(timer);
      requests.delete(key);
    });
    return result;
  };
}

export const createOrderOnce = (once, orderService) => async (req, res) => {
  const { body } = res.locals;
  const order = await once(req.get("Idempotency-Key"), body, () => orderService.create(body));
  res.status(201).location(`/api/orders/${order.id}`).json(order);
};
