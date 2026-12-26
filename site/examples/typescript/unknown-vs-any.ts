const text = '{ "price": 850 }';

// any: TypeScript stays silent, even about this spelling mistake
const loose: any = JSON.parse(text);
console.log(loose.prise);

// unknown: you have to check before you use it
const safe: unknown = JSON.parse(text);
if (typeof safe === "object" && safe !== null && "price" in safe) {
  console.log(safe.price);
}

// Try it: add console.log(safe.price); here
