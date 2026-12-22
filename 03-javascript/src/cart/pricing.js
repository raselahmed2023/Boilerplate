// All prices are whole taka. The server must work these out again at checkout,
// because anyone can change code that runs in their own browser.
const COUPONS = new Map([
  ["JUTE10", { code: "JUTE10", percent: 10, minimum: 1000 }],
]);

export class CouponError extends Error {
  name = "CouponError";
}

export function findCoupon(input) {
  const code = input.trim().toUpperCase();
  const coupon = COUPONS.get(code);
  if (!coupon) throw new CouponError(`We don't have a coupon called "${code}".`);
  return coupon;
}

// Joins the cart's ids and quantities with the current product details.
export function getCartLines(items, products) {
  return items.map(({ productId, quantity }) => {
    const product = products.find(({ id }) => id === productId);
    return { product, quantity, lineTotal: product.price * quantity };
  });
}

export function calculateTotals(lines, { coupon = null, deliveryCost = 0 } = {}) {
  const subtotal = lines.reduce((sum, { lineTotal }) => sum + lineTotal, 0);
  const couponApplies = coupon !== null && subtotal >= coupon.minimum;
  const discount = couponApplies ? Math.round((subtotal * coupon.percent) / 100) : 0;
  const delivery = lines.length > 0 ? deliveryCost : 0;

  return { subtotal, discount, delivery, total: subtotal - discount + delivery };
}
