// Builds a new shop for one test, and sends queries to it without a server or a port.
import { createApp } from "../src/app.js";
import { authors, books, reviews } from "../src/data/books.js";
import { people } from "../src/data/people.js";

const keys = { nusrat: "nusrat-key-only-for-tests", tanvir: "tanvir-key-only-for-tests", rafi: "rafi-key-only-for-tests" };
const config = { keys, allowedOrigin: "http://localhost:5173", production: false };

export function openShop(changes = {}) {
  const lookups = [];
  const app = createApp({
    config: { ...config, ...changes },
    data: { authors, books, reviews, people },
    logging: false,
    onLookup: (what) => lookups.push(what),
  });

  const send = (body, headers = {}) => app.fetch("http://shop.test/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/graphql-response+json", ...headers },
    body: JSON.stringify(body),
  });

  // `as` is the id of a person, such as "rafi".
  async function ask(query, variables = {}, { as } = {}) {
    const response = await send({ query, variables }, as && { Authorization: `Bearer ${keys[as]}` });
    return { status: response.status, ...(await response.json()) };
  }

  return { app, ask, send, lookups };
}
