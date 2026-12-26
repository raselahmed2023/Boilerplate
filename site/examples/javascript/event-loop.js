console.log("1. The code starts");

setTimeout(() => console.log("4. A timer, even with 0 ms"), 0);

Promise.resolve().then(() => console.log("3. A finished Promise"));

console.log("2. The code ends");
