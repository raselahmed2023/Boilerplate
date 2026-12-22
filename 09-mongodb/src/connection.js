// Opens and closes the connection to MongoDB.
import mongoose from "mongoose";

import { Order } from "./models/order.js";
import { Product } from "./models/product.js";

// Call this once, when the app starts. Mongoose keeps a pool of connections
// and shares it between all queries.
export async function connect(uri) {
  await mongoose.connect(uri, {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
  });

  // Wait until the indexes exist, so that unique slugs are enforced from the start.
  await Promise.all([Product.init(), Order.init()]);
}

export async function disconnect() {
  await mongoose.disconnect();
}

// Connects, runs one task and always disconnects, even after an error.
export async function withDatabase(uri, task) {
  try {
    await connect(uri);
    await task();
  } catch (error) {
    console.error(`Stopped: ${error.message}`);
    process.exitCode = 1;
  } finally {
    await disconnect();
  }
}
