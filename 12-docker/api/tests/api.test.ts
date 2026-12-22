import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import type { Server } from "node:http";
import type { AddressInfo } from "node:net";
import { after, before, test } from "node:test";

import { PGlite } from "@electric-sql/pglite";

import { createApp } from "../src/app.ts";

// A PostgreSQL in memory, filled by the same file that Docker uses.
const db = new PGlite();
let server: Server;
let address: string;

before(async () => {
  await db.exec(await readFile(new URL("../../db/init.sql", import.meta.url), "utf8"));
  server = createApp(db).listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  address = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});

after(async () => {
  server.close();
  await db.close();
});

const order = (body: string) =>
  fetch(`${address}/api/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
  });

const stockOf = async (slug: string) => {
  const products = (await (await fetch(`${address}/api/products`)).json()) as {
    slug: string;
    stock: number;
  }[];
  return products.find((product) => product.slug === slug)?.stock;
};

test("the health check asks the database", async () => {
  const response = await fetch(`${address}/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: "ok" });
});

test("an order takes the stock", async () => {
  const response = await order('{"slug":"tote-bag","quantity":2,"customer":"Nusrat Jahan"}');
  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), { id: 1, quantity: 2, total: 1700 });
  assert.equal(await stockOf("tote-bag"), 22);
});

test("an order that is too large changes nothing", async () => {
  const response = await order('{"slug":"floor-rug","quantity":7,"customer":"Nusrat Jahan"}');
  assert.equal(response.status, 409);
  assert.equal(await stockOf("floor-rug"), 6);
});

test("invalid requests get a clear answer", async () => {
  for (const body of ["{}", "[]", '{"slug":"tote-bag","quantity":0,"customer":"A"}', "not json"]) {
    assert.equal((await order(body)).status, 400);
  }
  assert.equal((await fetch(`${address}/missing`)).status, 404);
});
