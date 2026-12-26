// Finds large orders with an index that also sorts them, and shows how much MongoDB had to read.
import { Order } from "../src/models/order.js";

// Equality (status), then sort (createdAt), then range (total).
export const LARGE_ORDERS_INDEX = { status: 1, createdAt: -1, total: 1 };

export function largeOrders(status, minimum) {
  return Order.find({ status, total: { $gte: minimum } })
    .sort({ createdAt: -1 })
    .select({ _id: 0, createdAt: 1, total: 1 })
    .lean();
}

export async function explainQuery(query) {
  const { queryPlanner, executionStats } = await query.explain("executionStats");
  return {
    sortsInMemory: JSON.stringify(queryPlanner.winningPlan).includes('"SORT"'),
    documentsRead: executionStats.totalDocsExamined,
    documentsFound: executionStats.nReturned,
  };
}
