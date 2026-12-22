// Decides which values are allowed in an order, a status change or a search.
import { DELIVERY_CHARGES, NEXT_STATUSES } from "../services/order-service.js";

const PHONE = /^(\+88)?01[3-9]\d{8}$/;
const isText = (value, min, max) =>
  typeof value === "string" && value.trim().length >= min && value.trim().length <= max;
const isWhole = (value, min, max) => Number.isInteger(value) && value >= min && value <= max;

// Each function returns the clean value and a list of problems.
export function checkNewOrder({ customer, area, items }) {
  const problems = [];
  const report = (field, message) => problems.push({ field, message });

  if (!isText(customer?.name, 2, 80)) report("customer.name", "Write a name of 2 to 80 characters.");
  if (!isText(customer?.phone, 11, 14) || !PHONE.test(customer.phone)) report("customer.phone", "Write a Bangladeshi mobile number.");
  if (!Object.keys(DELIVERY_CHARGES).includes(area)) report("area", "Choose inside-dhaka or outside-dhaka.");

  if (!Array.isArray(items) || items.length < 1 || items.length > 20) {
    report("items", "Send 1 to 20 items.");
  } else {
    items.forEach((item, i) => {
      if (!isText(item?.productId, 1, 80)) report(`items.${i}.productId`, "Choose a product.");
      if (!isWhole(item?.quantity, 1, 10)) report(`items.${i}.quantity`, "Choose a quantity from 1 to 10.");
    });
    if (new Set(items.map((item) => item?.productId)).size < items.length) {
      report("items", "List each product only once.");
    }
  }

  if (problems.length > 0) return { problems };
  // Copy only the known fields, so nothing unexpected gets through.
  const value = {
    customer: { name: customer.name.trim(), phone: customer.phone },
    area,
    items: items.map(({ productId, quantity }) => ({ productId, quantity })),
  };
  return { value, problems };
}

export function checkStatusChange({ status }) {
  const statuses = Object.keys(NEXT_STATUSES);
  if (statuses.includes(status)) return { value: { status }, problems: [] };
  return { problems: [{ field: "status", message: `Choose one of: ${statuses.join(", ")}.` }] };
}

// Values in a URL are always text, so numbers have to be converted.
export function checkOrderQuery({ status, page = "1", limit = "10" }) {
  const problems = [];
  const value = { status, page: Number(page), limit: Number(limit) };

  if (status !== undefined) problems.push(...checkStatusChange({ status }).problems);
  if (!isWhole(value.page, 1, 1_000_000)) problems.push({ field: "page", message: "Must be 1 or more." });
  if (!isWhole(value.limit, 1, 50)) problems.push({ field: "limit", message: "Must be from 1 to 50." });
  return { value, problems };
}

export function checkProductQuery({ search = "", inStock }) {
  const problems = [];
  if (!isText(search, 0, 80)) problems.push({ field: "search", message: "Write up to 80 characters." });
  if (![undefined, "true", "false"].includes(inStock)) {
    problems.push({ field: "inStock", message: "Must be true or false." });
  }
  return { value: { search, inStock: inStock && inStock === "true" }, problems };
}
