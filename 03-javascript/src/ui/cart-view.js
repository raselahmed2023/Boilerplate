// Shows the cart on the page. It only draws; the rules are in cart/.
import { formatPrice } from "../utils/format-price.js";

const template = document.querySelector("#cart-line-template");

function createLine({ product, quantity, lineTotal }) {
  const line = template.content.cloneNode(true);
  line.querySelector(".cart-line__name").textContent = product.name;
  line.querySelector(".cart-line__total").textContent = formatPrice(lineTotal);
  line.querySelector("output").textContent = quantity;

  for (const button of line.querySelectorAll("button")) {
    button.dataset.productId = product.id;
    button.setAttribute("aria-label", `${button.title}: ${product.name}`);
  }
  line.querySelector("[data-action='increase']").disabled = quantity >= product.stock;
  return line;
}

export function renderCart(cartElement, lines, totals, coupon) {
  const find = (selector) => cartElement.querySelector(selector);
  const { action, productId } = document.activeElement?.dataset ?? {};
  const hadFocus = find(".cart__lines").contains(document.activeElement);

  find(".cart__lines").replaceChildren(...lines.map(createLine));
  find(".cart__empty").hidden = lines.length > 0;
  find(".cart__summary").hidden = lines.length === 0;

  for (const [name, amount] of Object.entries(totals)) {
    find(`[data-total="${name}"]`).textContent = formatPrice(amount);
  }
  find(".cart__discount").hidden = totals.discount === 0;

  const missing = coupon ? coupon.minimum - totals.subtotal : 0;
  find(".cart__coupon-note").textContent =
    missing > 0 ? `Add ${formatPrice(missing)} more to use ${coupon.code}.` : "";

  // The old buttons are gone, so put keyboard users back where they were.
  if (hadFocus) {
    const sameButton = find(`button[data-action="${action}"][data-product-id="${productId}"]:enabled`);
    (sameButton ?? find("h2")).focus();
  }
}
