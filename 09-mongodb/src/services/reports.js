// Works out the best sellers and the sales of each day.
import { Order } from "../models/order.js";

export async function bestSellers(limit = 5) {
  return Order.aggregate([
    { $match: { status: { $ne: "cancelled" } } },
    { $unwind: "$items" },
    {
      $group: {
        _id: "$items.product",
        name: { $last: "$items.name" },
        sold: { $sum: "$items.quantity" },
        revenue: { $sum: { $multiply: ["$items.price", "$items.quantity"] } },
      },
    },
    { $sort: { revenue: -1, _id: 1 } },
    { $limit: limit },
    { $project: { _id: 0, name: 1, sold: 1, revenue: 1 } },
  ]);
}

export async function salesByDay() {
  return Order.aggregate([
    { $match: { status: { $ne: "cancelled" } } },
    {
      $group: {
        // Dates are stored in UTC. The shop's day starts at midnight in Dhaka.
        _id: {
          $dateToString: { date: "$createdAt", format: "%Y-%m-%d", timezone: "Asia/Dhaka" },
        },
        orders: { $sum: 1 },
        revenue: { $sum: "$total" },
      },
    },
    { $sort: { _id: 1 } },
    { $project: { _id: 0, day: "$_id", orders: 1, revenue: 1 } },
  ]);
}
