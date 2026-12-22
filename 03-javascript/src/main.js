// The starting point: loads the shop's data, then connects the page, the cart and the buttons.
import { fetchShopData, ApiError } from "./api/shop.js";
import { createCart, fitToStock, CartError } from "./cart/cart.js";
import { calculateTotals, findCoupon, getCartLines, CouponError } from "./cart/pricing.js";
import { loadItems, saveItems } from "./cart/storage.js";
import { renderCart } from "./ui/cart-view.js";
import { renderProducts, searchProducts } from "./ui/product-list.js";
import { debounce } from "./utils/debounce.js";

const loading = document.querySelector("#loading");
const loadError = document.querySelector("#load-error");
const shop = document.querySelector("#shop");
const productList = document.querySelector("#product-list");
const searchInput = document.querySelector("#search");
const cartElement = document.querySelector("#cart");
const areaSelect = document.querySelector("#area");
const couponForm = document.querySelector("#coupon-form");
const message = document.querySelector("#message");

let messageTimer;

function showMessage(text) {
  clearTimeout(messageTimer);
  message.textContent = text;
  messageTimer = setTimeout(() => { message.textContent = ""; }, 5000);
}

function openShop({ products, deliveryAreas }) {
  const cart = createCart(fitToStock(loadItems(), products));
  const findProduct = (id) => products.find((product) => product.id === id);
  let coupon = null;

  function updateCart() {
    const lines = getCartLines(cart.getItems(), products);
    const area = deliveryAreas.find(({ id }) => id === areaSelect.value);
    const totals = calculateTotals(lines, { coupon, deliveryCost: area?.cost });
    renderCart(cartElement, lines, totals, coupon);
  }

  // Runs a cart change and shows the reason if it isn't allowed.
  function tryChange(change, successText) {
    try {
      change();
      showMessage(successText);
    } catch (error) {
      if (!(error instanceof CartError || error instanceof CouponError)) throw error;
      showMessage(error.message);
    }
  }

  productList.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-product-id]");
    if (!button) return;

    const product = findProduct(button.dataset.productId);
    tryChange(() => cart.add(product), `${product.name} added to your cart.`);
  });

  cartElement.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const { action, productId } = button.dataset;
    const product = findProduct(productId);
    const quantity = cart.getQuantity(productId);
    const nextQuantity = { increase: quantity + 1, decrease: quantity - 1, remove: 0 }[action];

    tryChange(
      () => cart.setQuantity(product, nextQuantity),
      nextQuantity > 0 ? `${product.name}: ${nextQuantity} in your cart.` : `${product.name} removed.`,
    );
  });

  couponForm.addEventListener("submit", (event) => {
    event.preventDefault();
    tryChange(() => {
      coupon = findCoupon(new FormData(couponForm).get("coupon"));
      updateCart();
    }, "Coupon saved.");
  });

  const search = debounce((query) => {
    const results = searchProducts(products, query);
    renderProducts(productList, results);
    showMessage(results.length > 0 ? `Products found: ${results.length}` : `No products match "${query}".`);
  }, 250);
  searchInput.addEventListener("input", () => search(searchInput.value));

  areaSelect.append(...deliveryAreas.map(({ id, name }) => new Option(name, id)));
  areaSelect.addEventListener("change", updateCart);

  cart.onChange(() => {
    saveItems(cart.getItems());
    updateCart();
  });

  renderProducts(productList, products);
  updateCart();
  shop.hidden = false;
}

async function start() {
  loading.hidden = false;
  loadError.hidden = true;

  try {
    openShop(await fetchShopData());
  } catch (error) {
    console.error(error);
    loadError.querySelector("p").textContent =
      error instanceof ApiError ? error.message : "Something went wrong. Please try again.";
    loadError.hidden = false;
  } finally {
    loading.hidden = true;
  }
}

loadError.querySelector("button").addEventListener("click", start);
start();
