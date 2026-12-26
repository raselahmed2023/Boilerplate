// The starting point: reads the settings, then starts the server.
import { createServer } from "node:http";
import { createApp } from "./app.js";
import { readConfig } from "./config/env.js";
import { authors, books, reviews } from "./data/books.js";
import { people } from "./data/people.js";
import { withWebPage } from "./web-page.js";

let config;
try {
  config = readConfig();
} catch (error) {
  console.error(error.message);
  process.exit(1);
}

const app = createApp({
  config,
  data: { authors, books, reviews, people },
  // Prints each question to the "database", so that you can count them.
  onLookup: (what, ids = []) => console.log("lookup:", what, ...ids),
});

const server = createServer(withWebPage(app)).listen(config.port, () => {
  const address = `http://localhost:${server.address().port}`;
  console.log(`The shop is at ${address}, and the API at ${address}/graphql`);
});

// Open subscriptions would keep the server running, so close them as well.
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.once(signal, () => {
    server.close(() => process.exit(0));
    server.closeAllConnections();
  });
}
