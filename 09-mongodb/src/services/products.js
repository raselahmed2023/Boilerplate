// Finds, adds, changes and deletes products.
import { ShopError } from "../errors.js";
import { Product } from "../models/product.js";

export async function createProduct(input) {
  try {
    return await Product.create(input);
  } catch (error) {
    // 11000 is MongoDB's code for a value that breaks a unique index.
    if (error.code === 11000) {
      throw new ShopError("SLUG_TAKEN", `"${input.slug}" already exists`);
    }
    throw error;
  }
}

export async function getProduct(slug) {
  const product = await Product.findOne({ slug: String(slug) }).lean();
  if (!product) {
    throw new ShopError("NOT_FOUND", `There is no product called "${slug}"`);
  }
  return product;
}

// Builds the filter from the values that were actually given.
function toFilter({ category, maxPrice, inStock }) {
  const filter = {};
  // String() stops input such as { $ne: null } from acting as an operator.
  if (category) filter.category = String(category);
  if (maxPrice !== undefined) filter.price = { $lte: Number(maxPrice) };
  if (inStock) filter.stock = { $gt: 0 };
  return filter;
}

export async function listProducts({ page = 1, limit = 10, ...search } = {}) {
  const filter = toFilter(search);
  const size = Math.min(Math.max(Math.trunc(Number(limit)) || 10, 1), 50);
  const current = Math.max(Math.trunc(Number(page)) || 1, 1);

  const [products, total] = await Promise.all([
    Product.find(filter)
      .sort({ price: 1, _id: 1 })
      .skip((current - 1) * size)
      .limit(size)
      .select("slug name category price stock")
      .lean(),
    Product.countDocuments(filter),
  ]);

  return { products, total, page: current, pages: Math.ceil(total / size) };
}

export async function changePrice(slug, price) {
  const product = await Product.findOneAndUpdate(
    { slug: String(slug) },
    { $set: { price } },
    { returnDocument: "after", runValidators: true },
  ).lean();
  if (!product) {
    throw new ShopError("NOT_FOUND", `There is no product called "${slug}"`);
  }
  return product;
}

export async function deleteProduct(slug) {
  const { deletedCount } = await Product.deleteOne({ slug: String(slug) });
  return deletedCount === 1;
}

// Shows how MongoDB runs a search: IXSCAN uses an index, COLLSCAN reads everything.
export async function explainSearch(filter) {
  const plan = await Product.find(filter).explain("executionStats");
  const text = JSON.stringify(plan.queryPlanner.winningPlan);
  return {
    usesIndex: text.includes("IXSCAN"),
    documentsRead: plan.executionStats.totalDocsExamined,
    documentsFound: plan.executionStats.nReturned,
  };
}
