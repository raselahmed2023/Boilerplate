// Chooses for each task how safe a write must be, and which server answers a read.
import { Order } from "../src/models/order.js";

// Waits until enough servers have the change. "majority" survives the loss of the primary.
export async function shipOrder(id, servers = "majority") {
  const { modifiedCount } = await Order.updateOne(
    { _id: id, status: "packed" },
    { $set: { status: "shipped" } },
    { writeConcern: { w: servers, wtimeoutMS: 2000 } },
  );
  return modifiedCount === 1;
}

// A report may be a moment behind, so a secondary can do the work.
export function shippedOrders() {
  return Order.find({ status: "shipped" })
    .read("secondaryPreferred")
    .readConcern("majority")
    .lean();
}
