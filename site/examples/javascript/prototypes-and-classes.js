class Product {
  #stock = 5; // Only this class can use it

  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  label() {
    return `${this.name}: ৳${this.price}`;
  }

  sell() {
    this.#stock -= 1;
    return this.#stock;
  }
}

class Download extends Product {
  label() {
    return `${super.label()} (download)`;
  }
}

const pattern = new Download("Sewing pattern", 120);
console.log(pattern.label());
console.log(pattern.sell());

// The methods are on the prototypes, not on the object
console.log(Object.keys(pattern));
console.log(Object.getPrototypeOf(pattern) === Download.prototype);
console.log(pattern instanceof Product);
