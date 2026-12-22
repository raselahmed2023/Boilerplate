// Shows the products on the page, and finds the ones that match a search.
import { formatPrice } from "../utils/format-price.js";

const template = document.querySelector("#product-template");

function createCard({ id, name, description, price, oldPrice, stock, image }) {
  const card = template.content.cloneNode(true);

  const picture = card.querySelector("img");
  picture.src = image.src;
  picture.alt = image.alt;

  card.querySelector("h3").textContent = name;
  card.querySelector(".product__text").textContent = description;
  card.querySelector(".product__price").textContent = formatPrice(price);
  card.querySelector(".product__old-price").textContent = oldPrice ? formatPrice(oldPrice) : "";

  const button = card.querySelector("button");
  button.dataset.productId = id;
  button.disabled = stock === 0;
  button.textContent = stock === 0 ? "Sold out" : "Add to cart";
  button.setAttribute("aria-label", `${button.textContent}: ${name}`);

  return card;
}

export function renderProducts(list, products) {
  list.replaceChildren(...products.map(createCard));
}

export function searchProducts(products, query) {
  const text = query.trim().toLowerCase();
  return products.filter(({ name, description }) => `${name} ${description}`.toLowerCase().includes(text));
}
