// Finds the shortest delivery route in a thread of its own, so that the server can go on answering.
import { Worker } from "node:worker_threads";
import { AppError } from "../src/utils/app-error.js";

const file = new URL("./delivery-route-worker.js", import.meta.url);

export async function findRoute(shop, stops) {
  // Each additional stop multiplies the work: 9 stops have 362,880 possible routes, 12 have 479 million.
  if (stops.length > 9) throw new AppError(422, "too_many_stops", "Send at most 9 stops.");

  return new Promise((resolve, reject) => {
    const worker = new Worker(file, { workerData: { shop, stops } });
    worker.once("message", resolve);
    worker.once("error", reject);
    // Without this, a worker that ends early would leave the request waiting forever.
    worker.once("exit", (code) => reject(new Error(`The worker stopped with code ${code}.`)));
  });
}
