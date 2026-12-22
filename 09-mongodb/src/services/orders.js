// Places and cancels orders, and keeps the stock right.
import mongoose from "mongoose";

import { ShopError } from "../errors.js";
import { Order } from "../models/order.js";
import { Product } from "../models/product.js";

// Takes stock only if there is enough. The check and the change are one step,
// so two customers can't buy the same last bag.
async function takeStock({ slug, quantity }, session) {
  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new ShopError("BAD_QUANTITY", "The quantity must be 1 or more");
  }
  const product = await Product.findOneAndUpdate(
    { slug: String(slug), stock: { $gte: quantity } },
    { $inc: { stock: -quantity } },
    { session, returnDocument: "after" },
  ).lean();
  if (!product) {
    throw new ShopError("NOT_AVAILABLE", `Not enough stock of "${slug}"`);
  }
  return { product: product._id, name: product.name, price: product.price, quantity };
}

// Everything inside the transaction is saved together, or not at all.
export async function placeOrder({ customer, items }) {
  return mongoose.connection.transaction(async (session) => {
    const lines = [];
    // One at a time: a transaction can't run queries in parallel.
    for (const item of items) {
      lines.push(await takeStock(item, session));
    }
    const total = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
    const [order] = await Order.create([{ customer, items: lines, total }], { session });
    return order.toObject();
  });
}

export async function cancelOrder(id) {
  return mongoose.connection.transaction(async (session) => {
    const order = await Order.findOneAndUpdate(
      { _id: id, status: { $in: ["pending", "packed"] } },
      { $set: { status: "cancelled" } },
      { session, returnDocument: "after" },
    ).lean();
    if (!order) {
      throw new ShopError("CANNOT_CANCEL", "Only a pending or packed order can be cancelled");
    }
    await Product.bulkWrite(
      order.items.map(({ product, quantity }) => ({
        updateOne: { filter: { _id: product }, update: { $inc: { stock: quantity } } },
      })),
      { session },
    );
    return order;
  });
}

// populate() follows the reference and adds the current product.
export async function getOrderWithProducts(id) {
  return Order.findById(id).populate("items.product", "slug price stock").lean();
}
