import assert from "node:assert/strict";
import { createServer } from "node:http";
import { test } from "node:test";
import { getIntrospectionQuery } from "graphql";
import { createApp } from "../src/app.js";
import { readConfig } from "../src/config/env.js";
import { withWebPage } from "../src/web-page.js";
import { compareSchemas } from "../tools/check-schema.js";
import { ask as askFromPage } from "../web/ask.js";
import { openShop } from "./helpers.js";

test("many books need one lookup for each kind of data", async () => {
  const { ask, lookups } = openShop();
  const { data } = await ask("{ books { edges { node { title rating author { name } reviews { text } } } } }");

  assert.equal(data.books.edges.length, 7);
  assert.deepEqual(lookups, ["a list of books", "reviews of books", "authors"]);
});

test("a subscription sends the new stock, and only for its own book", async () => {
  const { app, ask } = openShop();
  const query = 'subscription { stockChanged(bookId: "ferry") { title stock } }';
  const response = await app.fetch(`http://shop.test/graphql?${new URLSearchParams({ query })}`, { headers: { Accept: "text/event-stream" } });
  assert.match(response.headers.get("content-type"), /text\/event-stream/);

  const buy = (bookId) => ask("mutation ($items: [OrderItemInput!]!) { placeOrder(input: { area: INSIDE_DHAKA, items: $items }) { __typename } }", { items: [{ bookId }] }, { as: "nusrat" });
  const stocks = [];
  let text = "";
  for await (const chunk of response.body.pipeThrough(new TextDecoderStream())) {
    if (text === "") {
      await buy("letters");
      await buy("ferry");
      await buy("ferry");
    }
    text += chunk;
    stocks.splice(0, stocks.length, ...[...text.matchAll(/^data: (.+)$/gm)].map(([, json]) => JSON.parse(json).data.stockChanged));
    if (stocks.length === 2) break; // This closes the stream, like a visitor who leaves the page.
  }
  assert.deepEqual(stocks.map(({ title }) => title), ["The Ferry to Barishal", "The Ferry to Barishal"]);
  assert.equal(stocks.at(-1).stock, 1); // Not 3: each event loads the book again.
});

test("a subscription to a book without stock is refused", async () => {
  const { app } = openShop();
  const query = 'subscription { stockChanged(bookId: "river") { stock } }';
  const response = await app.fetch(`http://shop.test/graphql?${new URLSearchParams({ query })}`, { headers: { Accept: "text/event-stream" } });
  assert.match(await response.text(), /There is no printed book \\"river\\"/);
});

test("limits: a query that is too deep or too expensive never reaches a resolver", async () => {
  const { ask, lookups } = openShop();
  const deep = `{ authors ${"{ books { author ".repeat(5)} { name } ${"} }".repeat(5)} }`;
  const large = "{ books(first: 50) { edges { node { reviews(first: 50) { text } } } } }";
  const hidden = "query ($n: Int!) { books(first: $n) { edges { node { ...A } } } } fragment A on Book { reviews(first: $n) { text } }";
  const repeat = (times, field) => `{ ${Array.from({ length: times }, (_, i) => `a${i}: ${field}`).join(" ")} }`;
  const aliases = repeat(200, "books { totalCount }");
  const typeNames = repeat(200, 'search(text: "fe") { __typename }');
  const schemas = repeat(5, "__schema { types { name } }");
  const negative = `{ minus: books(first: -1000) { totalCount } books(first: 50) { edges { node { reviews(first: 50) { text } } } } }`;

  for (const [query, message] of [[deep, /12 levels deep/], [large, /costs \d+ points/], [hidden, /points/], [aliases, /points/], [typeNames, /points/], [schemas, /points/], [negative, /points/]]) {
    const { status, errors } = await ask(query, { n: 1 });
    assert.equal(status, 400);
    assert.match(errors[0].message, message);
    assert.equal(errors[0].extensions.code, "QUERY_TOO_LARGE");
  }
  assert.deepEqual(lookups, []);
});

test("limits: fragments that double each time, or use themselves, don't keep the server busy", { timeout: 5000 }, async () => {
  const { ask } = openShop();
  const doubling = Array.from({ length: 60 }, (_, i) => `fragment F${i} on Author { a: books { author { ...F${i + 1} } } b: books { author { ...F${i + 1} } } }`);
  assert.equal((await ask(`{ authors { ...F0 } } ${doubling.join(" ")} fragment F60 on Author { name }`)).status, 400);

  const { errors } = await ask("{ authors { ...A } } fragment A on Author { books { author { ...A } } }");
  assert.match(errors.map(({ message }) => message).join(), /Cannot spread fragment "A" within itself/);
});

test("limits: a long text is refused, and GraphiQL can still load the schema", async () => {
  const { ask, send } = openShop();
  assert.equal((await send({ query: `{ me { name } } # ${"x".repeat(20_000)}` })).status, 413);

  assert.equal((await ask(getIntrospectionQuery())).data.__schema.queryType.name, "Query");
});

test("unexpected errors reveal nothing to the client", async () => {
  const broken = createApp({
    config: { keys: {}, allowedOrigin: "http://localhost:5173" },
    data: { authors: [], books: [], reviews: [], people: [] },
    logging: false,
    onLookup: () => { throw new Error("password=secret"); },
  });
  const response = await broken.fetch("http://shop.test/graphql?query={authors{name}}");
  const text = await response.text();

  assert.match(text, /Unexpected error\./);
  assert.doesNotMatch(text, /secret/);
});

test("a schema change that breaks clients is found", () => {
  const before = "type Query { price: Int title: String author: String! }";
  const after = "type Query { title(short: Boolean!): String author: String! pages: Int }";
  const { breaking, other } = compareSchemas(before, after);

  assert.deepEqual(breaking, ["Field Query.price was removed.", "A required argument Query.title(short:) was added."]);
  assert.deepEqual(other, ["Field Query.pages was added."]);
});

test("the web page and its script reach the API", async (t) => {
  const { app } = openShop();
  const server = createServer(withWebPage(app));
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => server.close());
  const address = `http://127.0.0.1:${server.address().port}`;

  assert.match(await (await fetch(address)).text(), /<title>Bookshop<\/title>/);
  assert.equal((await fetch(`${address}/package.json`)).status, 404);

  const url = `${address}/graphql`;
  const key = "nusrat-key-only-for-tests";
  assert.deepEqual(await askFromPage("{ me { name } }", {}, { url, key }), { me: { name: "Nusrat Jahan" } });
  await assert.rejects(askFromPage("{ me { nam } }", {}, { url }), /Cannot query field "nam"/);
});

test("browsers may call the API only from the allowed website, and GraphiQL is off in production", async () => {
  const { app } = openShop({ production: true });
  const answer = await app.fetch("http://shop.test/graphql", { headers: { Origin: "https://example.com", Accept: "text/html" } });
  assert.equal(answer.headers.get("Access-Control-Allow-Origin"), "http://localhost:5173");
  assert.doesNotMatch(await answer.text(), /GraphiQL/);
});

test("the settings are checked before the server starts", () => {
  const good = { CUSTOMER_KEY: "0123456789abcdef", STAFF_KEY: "fedcba9876543210", ALLOWED_ORIGIN: "http://localhost:5173" };

  assert.equal(readConfig(good).port, 4000);
  assert.throws(() => readConfig({ ...good, PORT: "web" }), /PORT must be/);
  assert.throws(() => readConfig({ ...good, STAFF_KEY: good.CUSTOMER_KEY }), /must be different/);
  const example = { ...good, STAFF_KEY: "rafi-change-this-to-a-long-random-value" };
  assert.equal(readConfig(example).production, false);
  assert.throws(() => readConfig({ ...example, NODE_ENV: "production" }), /STAFF_KEY still has the value/);
  assert.throws(() => readConfig({}), /CUSTOMER_KEY[\s\S]*STAFF_KEY[\s\S]*ALLOWED_ORIGIN/);
});
