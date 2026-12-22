// What an order looks like in MongoDB, and the rules for it.
import mongoose from "mongoose";

export const STATUSES = ["pending", "packed", "shipped", "delivered", "cancelled"];

const itemSchema = new mongoose.Schema(
  {
    // Reference: the product has its own document and keeps changing.
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    // Copies: the order must keep the name and price from the day it was placed.
    name: { type: String, required: true },
    price: { type: Number, required: true, min: 1 },
    quantity: { type: Number, required: true, min: 1, max: 20 },
  },
  { _id: false },
);

const orderSchema = new mongoose.Schema(
  {
    // Embedded: always read together with the order.
    customer: {
      name: { type: String, required: true, trim: true },
      phone: { type: String, required: true, match: /^01[3-9]\d{8}$/ },
      address: { type: String, required: true, trim: true },
    },
    items: {
      type: [itemSchema],
      validate: {
        validator: (items) => items.length > 0,
        message: "An order needs at least one item",
      },
    },
    total: { type: Number, required: true, min: 1 },
    status: { type: String, enum: STATUSES, default: "pending" },
  },
  { timestamps: true },
);

orderSchema.index({ "customer.phone": 1, createdAt: -1 });
orderSchema.index({ status: 1, createdAt: -1 });

export const Order = mongoose.model("Order", orderSchema);
