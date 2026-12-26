// Works out two answers from the same orders: how the sales add up, and which products sell most.
import { Order } from "../src/models/order.js";

const day = { $dateTrunc: { date: "$createdAt", unit: "day", timezone: "Asia/Dhaka" } };

const byDay = [
  { $group: { _id: day, revenue: { $sum: "$total" } } },
  {
    $setWindowFields: {
      sortBy: { _id: 1 },
      output: { soFar: { $sum: "$revenue", window: { documents: ["unbounded", "current"] } } },
    },
  },
];

const byProduct = [
  { $unwind: "$items" },
  { $group: { _id: "$items.product", sold: { $sum: "$items.quantity" } } },
  { $lookup: { from: "products", localField: "_id", foreignField: "_id", as: "product" } },
  { $project: { sold: 1, left: { $first: "$product.stock" } } },
  { $sort: { sold: -1, _id: 1 } },
];

export async function salesReport() {
  const [report] = await Order.aggregate([
    { $match: { status: { $ne: "cancelled" } } },
    { $facet: { byDay, byProduct } },
  ]);
  return report;
}
