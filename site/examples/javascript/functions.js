function addDelivery(price, delivery = 70) {
  return price + delivery;
}
const formatPrice = (amount) => `৳${amount.toLocaleString("en-IN")}`;

console.log(formatPrice(addDelivery(850)));
console.log(formatPrice(addDelivery(125000, 0)));

// A callback: you hand over the function, without brackets
const prices = [850, 650, 320];
console.log(prices.map(formatPrice));
