const shop = "Golden Fibre";
let visitors = 10;
visitors = visitors + 1;
console.log(shop, visitors);

if (visitors > 5) {
  const message = "A busy day";
  console.log(message);
}
// "message" exists only inside the { } above
console.log(typeof message);

// const protects the name, not what is inside
const cart = [];
cart.push("Tote bag");
console.log(cart);
