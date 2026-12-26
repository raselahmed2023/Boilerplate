const customer = { name: "Mim", address: { city: "Khulna" } };
const guest = { name: "Rafi" };

console.log(customer.address?.city);
console.log(guest.address?.city);

// ?? gives a fallback for null and undefined
console.log(guest.address?.city ?? "No address yet");

// || also replaces 0, which is wrong here
const stock = 0;
console.log(stock || 10, stock ?? 10);
