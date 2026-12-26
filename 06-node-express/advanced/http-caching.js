// Lets browsers keep a list, and answers 304 if it hasn't changed since then.
import { randomUUID } from "node:crypto";

// Call change() after every change to the products. With a database, keep the version there.
export function createVersion() {
  let current = randomUUID();
  return {
    get: () => current,
    change: () => void (current = randomUUID()),
  };
}

export const cachedList = (version, load) => async (req, res) => {
  // Ask for the version first. If a product changes in between, the browser only asks once more.
  res.set("ETag", `"${version.get()}"`);
  const data = req.fresh ? null : await load();

  res.set("Cache-Control", "public, max-age=60");
  if (data) res.json({ data });
  else res.status(304).end();
};
