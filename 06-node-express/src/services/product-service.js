// The products and their stock.
import { conflict, notFound } from "../utils/app-error.js";

// The methods are async so that a database can replace the Map later.
export class ProductService {
  #products;

  constructor(products) {
    this.#products = new Map(products.map((product) => [product.id, { ...product }]));
  }

  async list({ search = "", inStock } = {}) {
    const words = search.toLowerCase();
    return [...this.#products.values()].filter(
      (product) =>
        product.name.toLowerCase().includes(words) &&
        (inStock === undefined || product.stock > 0 === inStock),
    );
  }

  async get(id) {
    return this.#find(id);
  }

  // Takes every item or none of them. There is no await between checking and
  // reducing the stock, so two orders can't both get the last item.
  async takeFromStock(items) {
    const lines = items.map(({ productId, quantity }) => {
      const product = this.#find(productId);
      if (product.stock < quantity) {
        throw conflict(`Only ${product.stock} of "${product.name}" left in stock.`);
      }
      return { product, quantity };
    });
    for (const { product, quantity } of lines) product.stock -= quantity;

    return lines.map(({ product, quantity }) => ({
      productId: product.id,
      name: product.name,
      unitPrice: product.price,
      quantity,
      lineTotal: product.price * quantity,
    }));
  }

  async returnToStock(items) {
    for (const { productId, quantity } of items) this.#find(productId).stock += quantity;
  }

  #find(id) {
    const product = this.#products.get(id);
    if (!product) throw notFound(`Product "${id}"`);
    return product;
  }
}
