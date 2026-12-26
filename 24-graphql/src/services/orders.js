// The rules for orders: prices, delivery and the steps from pending to delivered.
import { problem } from "../errors.js";

export const DELIVERY_CHARGES = { INSIDE_DHAKA: 60, OUTSIDE_DHAKA: 120 };

const NEXT_STATUSES = {
  PENDING: ["PACKED", "CANCELLED"],
  PACKED: ["SHIPPED", "CANCELLED"],
  SHIPPED: ["DELIVERED"],
  DELIVERED: [],
  CANCELLED: [],
};

function checkItems(items) {
  if (items.length < 1 || items.length > 20) throw problem("BAD_USER_INPUT", "Order 1 to 20 different books.");
  if (items.some(({ quantity }) => quantity < 1 || quantity > 10)) throw problem("BAD_USER_INPUT", "Order 1 to 10 copies of a book.");
  if (new Set(items.map(({ bookId }) => bookId)).size < items.length) throw problem("BAD_USER_INPUT", "List each book only once.");
}

export class Orders {
  #orders = [];
  #catalog;

  constructor(catalog) {
    this.#catalog = catalog;
  }

  // Gives back either the new order or the book that is missing.
  async place({ customerId, area, items }) {
    checkItems(items);
    // The prices come from our own data, never from the client.
    const { lines, missing } = this.#catalog.takeFromStock(items);
    if (missing) return { missing };

    const subtotal = lines.reduce((sum, { unitPrice, quantity }) => sum + unitPrice * quantity, 0);
    const deliveryCharge = lines.some(({ format }) => format === "print") ? DELIVERY_CHARGES[area] : 0;
    const order = {
      id: String(1001 + this.#orders.length),
      status: "PENDING",
      customerId,
      area,
      items: lines,
      subtotal,
      deliveryCharge,
      total: subtotal + deliveryCharge,
      createdAt: new Date(),
    };
    this.#orders.push(order);
    return { order };
  }

  // Newest first
  async list({ status, customerId } = {}) {
    return this.#orders
      .filter((order) => (status == null || order.status === status) && (customerId == null || order.customerId === customerId))
      .reverse();
  }

  async changeStatus(id, status) {
    const order = this.#orders.find((item) => item.id === id);
    if (!order) throw problem("NOT_FOUND", `There is no order "${id}".`);
    if (!NEXT_STATUSES[order.status].includes(status)) {
      throw problem("CONFLICT", `An order can't go from ${order.status} to ${status}.`);
    }
    order.status = status;
    if (status === "CANCELLED") this.#catalog.returnToStock(order.items);
    return order;
  }
}
