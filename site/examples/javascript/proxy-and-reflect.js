function watch(target, onChange) {
  return new Proxy(target, {
    set(object, key, value, receiver) {
      const worked = Reflect.set(object, key, value, receiver);
      onChange(key, value);
      return worked;
    },
  });
}

const plain = { count: 0 };
const cart = watch(plain, (key, value) => console.log(`${key} is now ${value}`));
cart.count += 1;
cart.coupon = "JUTE10";

// This goes around the Proxy, so nothing is reported
plain.count = 50;
console.log(cart.count);

// A `get` trap can answer for properties that don't exist
const prices = new Proxy({ bag: 850 }, {
  get: (object, key) => Reflect.get(object, key) ?? "not for sale",
});
console.log(prices.bag, prices.boat);
