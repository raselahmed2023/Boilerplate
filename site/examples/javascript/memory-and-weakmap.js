// A Map keeps every key, so it only grows
const history = new Map();
for (let id = 1; id <= 1000; id++) history.set({ id }, "seen");
console.log(`The Map still holds ${history.size} objects`);

// A WeakMap doesn't keep its keys alive
const details = new WeakMap();
let card = { name: "Tote bag" };
details.set(card, { clicks: 3 });
console.log(details.get(card));

card = null; // Nothing points to the card now, so it can be removed

// That is why a WeakMap has no size, and why only objects can be keys
console.log(details.size);
try {
  details.set("Tote bag", { clicks: 0 });
} catch (error) {
  console.log(error.name);
}
