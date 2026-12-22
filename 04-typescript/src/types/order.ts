// What an order looks like. The other files build on these types.
import type { Entity } from "./entity.ts";
import type { PublicUser } from "./user.ts";

export interface OrderItem {
  productId: string;
  name: string;
  unitPrice: number;
  quantity: number;
}

export type Payment =
  | { method: "cash" }
  | { method: "card"; lastFourDigits: string }
  | { method: "mobile"; provider: MobileProvider; transactionId: string };

export const MOBILE_PROVIDERS = ["bKash", "Nagad", "Rocket"] as const;
export type MobileProvider = (typeof MOBILE_PROVIDERS)[number];

export const STATUS_LABELS = {
  pending: "Waiting to be packed",
  packed: "Packed",
  shipped: "On its way",
  delivered: "Delivered",
  cancelled: "Cancelled",
} as const;
export type OrderStatus = keyof typeof STATUS_LABELS;

export interface Order extends Entity {
  customerId: string;
  items: readonly OrderItem[];
  payment: Payment;
  status: OrderStatus;
}

export type OrderDetails = Pick<Order, "items" | "payment">;
export type OrderWithCustomer = Order & { customer: PublicUser };
