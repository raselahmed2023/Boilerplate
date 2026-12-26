interface OrderItem {
  productId: string;
  quantity: number;
}

// "value is OrderItem" tells TypeScript what a true answer means
function isOrderItem(value: unknown): value is OrderItem {
  return (
    typeof value === "object" && value !== null &&
    "productId" in value && typeof value.productId === "string" &&
    "quantity" in value && typeof value.quantity === "number"
  );
}

const data: unknown[] = [{ productId: "rug", quantity: 2 }, { productId: "bag" }, null];

for (const item of data) {
  console.log(isOrderItem(item) ? `${item.quantity} × ${item.productId}` : "Not an order item");
}
