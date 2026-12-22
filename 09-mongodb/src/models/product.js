// What a product looks like in MongoDB, and the rules for it.
import mongoose from "mongoose";

export const CATEGORIES = ["bags", "home", "kitchen"];

const wholeNumber = {
  validator: Number.isInteger,
  message: "{PATH} must be a whole number",
};

const productSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      match: /^[a-z0-9]+(-[a-z0-9]+)*$/,
    },
    name: { type: String, required: true, trim: true, maxlength: 100 },
    category: { type: String, required: true, enum: CATEGORIES },
    price: { type: Number, required: true, min: 1, validate: wholeNumber },
    stock: { type: Number, default: 0, min: 0, validate: wholeNumber },
    // Each product can have different details, so this is an open map.
    details: { type: Map, of: String, default: {} },
  },
  { timestamps: true },
);

// Finds one category and returns it already sorted by price.
productSchema.index({ category: 1, price: 1 });

export const Product = mongoose.model("Product", productSchema);
