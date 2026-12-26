// Puts the API together.
import { readFileSync } from "node:fs";
import { createPubSub, createSchema, createYoga } from "graphql-yoga";
import { findViewer } from "./auth.js";
import { queryLimits } from "./limits.js";
import { createLoaders } from "./loaders.js";
import { Mutation } from "./resolvers/mutation.js";
import { Query } from "./resolvers/query.js";
import { Subscription } from "./resolvers/subscription.js";
import { types } from "./resolvers/types.js";
import { Catalog } from "./services/catalog.js";
import { Orders } from "./services/orders.js";

export const schema = createSchema({
  typeDefs: readFileSync(new URL("schema.graphql", import.meta.url), "utf8"),
  resolvers: { Query, Mutation, Subscription, ...types },
});

// Builds the API without starting a server, so tests can create their own copy.
export function createApp({ config, data, logging = true, onLookup }) {
  const pubSub = createPubSub();
  const people = new Map(data.people.map((person) => [person.id, person]));
  const catalog = new Catalog({
    ...data,
    onLookup,
    onStockChange: (bookId) => pubSub.publish("stockChanged", bookId, bookId),
  });
  const orders = new Orders(catalog);
  const rule = queryLimits({ maxDepth: 10, maxCost: 2000 });

  return createYoga({
    schema,
    // Runs once for each request. Every resolver gets the result as its third argument.
    context: ({ request }) => ({
      viewer: findViewer(request.headers.get("authorization"), data.people, config.keys),
      load: createLoaders(catalog),
      catalog,
      orders,
      people,
      pubSub,
    }),
    plugins: [{ onValidate: ({ addValidationRule }) => addValidationRule(rule) }],
    maxRequestBodySize: 20_000, // bytes
    cors: { origin: config.allowedOrigin, credentials: false },
    graphiql: !config.production && { title: "Bookshop", defaultQuery: "{\n  authors {\n    name\n  }\n}\n" },
    landingPage: false,
    logging,
  });
}
