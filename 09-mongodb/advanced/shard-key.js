// Judges a possible shard key by the orders that exist. It needs only a replica set, not shards.
import mongoose from "mongoose";

import { Order } from "../src/models/order.js";

export async function judgeShardKey(key) {
  const { db } = mongoose.connection;
  const { keyCharacteristics: found } = await db.admin().command({
    analyzeShardKey: `${db.databaseName}.${Order.collection.name}`,
    key,
    keyCharacteristics: true,
    readWriteDistribution: false,
  });
  return {
    values: found.numDistinctValues,
    largestGroup: found.mostCommonValues[0].frequency,
    growth: found.monotonicity.type,
  };
}
