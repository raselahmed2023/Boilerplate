// In a project, this would be its own file: format-price.js
const file = `
  const symbol = "৳"; // Not exported, so it stays private
  export const formatPrice = (amount) => symbol + amount;
`;

// And this would be: import { formatPrice } from "./format-price.js";
const address = `data:text/javascript,${encodeURIComponent(file)}`;
const module = await import(address);

console.log(module.formatPrice(850));
console.log(Object.keys(module));
console.log(module.symbol);
