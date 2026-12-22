import assert from "node:assert/strict";
import { test } from "node:test";
import { debounce } from "../src/utils/debounce.js";

test("only the last search runs, after typing stops", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const searches = [];
  const search = debounce((text) => searches.push(text), 250);

  search("ba");
  t.mock.timers.tick(200);
  search("basket");
  t.mock.timers.tick(249);
  assert.deepEqual(searches, []);

  t.mock.timers.tick(1);
  assert.deepEqual(searches, ["basket"]);
});
