import { after, before, beforeEach } from "node:test";
import { MongoMemoryReplSet } from "mongodb-memory-server-core";

import { connect, disconnect } from "../src/connection.js";
import { Order } from "../src/models/order.js";
import { Product } from "../src/models/product.js";
import { seedProducts } from "../src/seed.js";

// Each test file gets its own empty server. Transactions need a replica set.
export function useTestDatabase() {
  let server;
  before(async () => {
    server = await MongoMemoryReplSet.create({ replSet: { count: 1 } });
    await connect(server.getUri("shop-test"));
  });
  beforeEach(async () => {
    await Promise.all([Product.deleteMany(), Order.deleteMany()]);
    await seedProducts();
  });
  after(async () => {
    await disconnect();
    await server?.stop();
  });
}

export const customer = { name: "Nusrat Jahan", phone: "01712345678", address: "Mirpur, Dhaka" };
