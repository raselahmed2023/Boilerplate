// The starting point: reads the settings, then starts the server.
import { createApp } from "./app.js";
import { readConfig } from "./config/env.js";
import { products } from "./data/products.js";

let config;
try {
  config = readConfig();
} catch (error) {
  console.error(error.message);
  process.exit(1);
}

const server = createApp({ config, products }).listen(config.port, (error) => {
  if (error) throw error; // For example, the port is already in use.
  console.log(`The API is running at http://localhost:${server.address().port}`);
});

// Finish the current requests before stopping.
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.once(signal, () => server.close(() => process.exit(0)));
}
