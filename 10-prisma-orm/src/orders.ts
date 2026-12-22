// Places and cancels orders, and keeps the stock right.
import type { Database } from "./database.ts";
import { ShopError } from "./errors.ts";
import type { Prisma } from "./generated/client.ts";

export interface CartItem {
  slug: string;
  quantity: number;
}

const orderDetails = {
  items: {
    select: { quantity: true, unitPrice: true, product: { select: { name: true } } },
  },
} satisfies Prisma.OrderInclude;

// The type follows from the query above. Change one, and the other changes too.
export type OrderWithItems = Prisma.OrderGetPayload<{ include: typeof orderDetails }>;

async function takeStock(tx: Prisma.TransactionClient, { slug, quantity }: CartItem) {
  // The check and the change are one step, so two customers can't buy the same last bag.
  const { count } = await tx.product.updateMany({
    where: { slug, stock: { gte: quantity } },
    data: { stock: { decrement: quantity } },
  });
  if (count === 0) throw new ShopError("NOT_AVAILABLE", `Not enough stock of "${slug}"`);

  const product = await tx.product.findUniqueOrThrow({ where: { slug } });
  return { productId: product.id, unitPrice: product.price, quantity };
}

export async function placeOrder(
  db: Database,
  userId: number,
  cart: CartItem[],
): Promise<OrderWithItems> {
  if (cart.length === 0) throw new ShopError("EMPTY_ORDER", "Choose at least one product");
  if (cart.some(({ quantity }) => !Number.isInteger(quantity) || quantity < 1)) {
    throw new ShopError("BAD_QUANTITY", "Each quantity must be 1 or more");
  }

  return db.$transaction(async (tx) => {
    const items = [];
    for (const item of cart) {
      items.push(await takeStock(tx, item));
    }
    const total = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    return tx.order.create({
      data: { userId, total, items: { create: items } },
      include: orderDetails,
    });
  });
}

export async function cancelOrder(db: Database, id: number): Promise<OrderWithItems> {
  return db.$transaction(async (tx) => {
    const { count } = await tx.order.updateMany({
      where: { id, status: { in: ["PENDING", "PACKED"] } },
      data: { status: "CANCELLED" },
    });
    if (count === 0) {
      throw new ShopError("CANNOT_CANCEL", "Only a pending or packed order can be cancelled");
    }

    const items = await tx.orderItem.findMany({ where: { orderId: id } });
    for (const { productId, quantity } of items) {
      await tx.product.update({
        where: { id: productId },
        data: { stock: { increment: quantity } },
      });
    }
    return tx.order.findUniqueOrThrow({ where: { id }, include: orderDetails });
  });
}
