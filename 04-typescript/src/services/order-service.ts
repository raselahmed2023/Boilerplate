// The rules for orders: placing them, adding them up and changing their status.
import { randomUUID } from "node:crypto";
import {
  STATUS_LABELS,
  type Order,
  type OrderDetails,
  type OrderItem,
  type OrderStatus,
  type OrderWithCustomer,
  type Payment,
} from "../types/order.ts";
import { failure, success, type Result } from "../types/result.ts";
import type { Repository } from "../utils/repository.ts";
import type { UserService } from "./user-service.ts";

const NEXT_STATUSES: Record<OrderStatus, readonly OrderStatus[]> = {
  pending: ["packed", "cancelled"],
  packed: ["shipped", "cancelled"],
  shipped: ["delivered"],
  delivered: [],
  cancelled: [],
};

export function calculateTotal(items: readonly OrderItem[]): number {
  return items.reduce((total, { unitPrice, quantity }) => total + unitPrice * quantity, 0);
}

export function describePayment(payment: Payment): string {
  switch (payment.method) {
    case "cash":
      return "Cash on delivery";
    case "card":
      return `Card ending in ${payment.lastFourDigits}`;
    case "mobile":
      return `${payment.provider}, transaction ${payment.transactionId}`;
    default:
      return payment satisfies never;
  }
}

export class OrderService {
  readonly #orders: Repository<Order>;
  readonly #users: UserService;

  constructor(orders: Repository<Order>, users: UserService) {
    this.#orders = orders;
    this.#users = users;
  }

  async place(customerId: string, details: OrderDetails): Promise<Result<OrderWithCustomer>> {
    const customer = await this.#users.findPublic(customerId);
    if (!customer) return failure("We couldn't find this customer.");

    const order: Order = {
      ...details,
      id: randomUUID(),
      createdAt: new Date(),
      customerId,
      status: "pending",
    };
    await this.#orders.save(order);
    return success({ ...order, customer });
  }

  async changeStatus(id: string, status: OrderStatus): Promise<Result<Order>> {
    const order = await this.#orders.findById(id);
    if (!order) return failure("We couldn't find this order.");

    if (!NEXT_STATUSES[order.status].includes(status)) {
      return failure(`An order can't go from "${STATUS_LABELS[order.status]}" to "${STATUS_LABELS[status]}".`);
    }
    return success(await this.#orders.save({ ...order, status }));
  }
}
