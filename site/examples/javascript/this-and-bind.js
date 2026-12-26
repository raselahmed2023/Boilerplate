class Countdown {
  seconds = 3;

  tick() {
    this.seconds -= 1;
    return `The offer ends in ${this.seconds}`;
  }
}

const offer = new Countdown();
console.log(offer.tick());

// Without the object before the dot, `this` is lost
const loose = offer.tick;
try {
  loose();
} catch (error) {
  console.log(error.message);
}

// bind() ties the function to its object
const bound = offer.tick.bind(offer);
console.log(bound());

// call() chooses `this` for one call
console.log(offer.tick.call({ seconds: 100 }));
