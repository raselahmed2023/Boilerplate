// Answers requests for addresses that don't exist.
import { notFound } from "../utils/app-error.js";

export function routeNotFound(req) {
  throw notFound(`${req.method} ${req.path}`);
}
