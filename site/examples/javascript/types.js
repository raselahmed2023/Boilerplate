console.log(typeof "Floor rug");  // string
console.log(typeof 850);          // number
console.log(typeof true);         // boolean
console.log(typeof undefined);    // undefined
console.log(typeof [850, 650]);   // object
console.log(Array.isArray([850])); // true

// + joins text, so convert first
console.log("2" + 1);
console.log(Number("2") + 1);

// === also compares the type
console.log(0 == "", 0 === "");
