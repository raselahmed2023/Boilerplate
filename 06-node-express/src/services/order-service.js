// The rules for orders: prices, delivery and the steps from pending to delivered.
import { randomUUID } from "node:crypto";
import { conflict, notFound } from "../utils/app-error.js";

export const DELIVERY_CHARGES = { "inside-dhaka": 60, "outside-dhaka": 120 };

export const NEXT_STATUSES = {
  pending: ["packed", "cancelled"],
  packed: ["shipped", "cancelled"],
  shipped: ["delivered"],
  delivered: [],
  cancelled: [],
};

export class OrderService {
  #orders = new Map();
  #products;

  constructor(productService) {
    this.#products = productService;
  }

  async create({ customer, area, items }) {
    // The prices come from our own data, never from the client.
    const lines = await this.#products.takeFromStock(items);
    const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0);
    const deliveryCharge = DELIVERY_CHARGES[area];

    const order = {
      id: randomUUID(),
      status: "pending",
      customer,
      area,
      items: lines,
      subtotal,
      deliveryCharge,
      total: subtotal + deliveryCharge,
      createdAt: new Date().toISOString(),
    };
    this.#orders.set(order.id, order);
    return order;
  }

  async list({ status, page, limit }) {
    const matching = [...this.#orders.values()]
      .filter((order) => status === undefined || order.status === status)
      .reverse(); // Newest first
    const start = (page - 1) * limit;

    return {
      data: matching.slice(start, start + limit),
      pagination: { page, limit, total: matching.length },
    };
  }

  async get(id) {
    const order = this.#orders.get(id);
    if (!order) throw notFound(`Order "${id}"`);
    return order;
  }

  async changeStatus(id, status) {
    const order = await this.get(id);
    if (!NEXT_STATUSES[order.status].includes(status)) {
      throw conflict(`An order can't go from "${order.status}" to "${status}".`);
    }
    order.status = status;
    if (status === "cancelled") await this.#products.returnToStock(order.items);
    return order;
  }
}
