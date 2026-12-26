// Runs in its own thread, started by delivery-route.js: tries every possible route.
import { parentPort, workerData } from "node:worker_threads";

const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

function shortestRoute({ shop, stops }) {
  let best = { km: Infinity, names: [] };

  const visit = (here, left, km, names) => {
    if (left.length === 0 && km < best.km) best = { km, names };
    for (const next of left) {
      visit(next, left.filter((stop) => stop !== next), km + distance(here, next), [...names, next.name]);
    }
  };

  visit(shop, stops, 0, []);
  return best;
}

parentPort.postMessage(shortestRoute(workerData));
