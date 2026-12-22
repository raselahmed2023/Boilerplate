// Keeps the cart in the browser, so it is still there after a reload.

const STORAGE_KEY = "golden-fibre-cart";

const isValidItem = (item) =>
  typeof item?.productId === "string" && Number.isInteger(item.quantity) && item.quantity > 0;

export function loadItems() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved.filter(isValidItem) : [];
  } catch (error) {
    // Storage can be blocked, or hold text that isn't JSON. Start with an empty cart.
    console.warn("The saved cart could not be read.", error);
    return [];
  }
}

export function saveItems(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.warn("The cart could not be saved.", error);
  }
}
