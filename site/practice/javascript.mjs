export default {
  types: {
    q: ['What is `"2" + 1`?', '`"2" + 1`-এর ফল কী?'],
    a: ['`"21"`', "`3`", ["An error", "একটি ত্রুটি"]],
    why: ["`+` joins as soon as one side is text. Convert first: `Number(\"2\") + 1`.", "এক পাশে লেখা থাকলেই `+` জুড়ে দেয়। আগে সংখ্যায় বদলান: `Number(\"2\") + 1`।"],
  },
  "let-const-and-scope": {
    q: ["After `const cart = []`, what happens with `cart.push(\"Rug\")`?", "`const cart = []` লেখার পর `cart.push(\"Rug\")` লিখলে কী হবে?"],
    a: [["It works", "কাজ করবে"], ["An error, because of `const`", "`const`-এর কারণে ত্রুটি হবে"], ["Nothing is added", "কিছুই যোগ হবে না"]],
    why: ["`const` protects the name, not what is inside the array.", "`const` শুধু নামটিকে রক্ষা করে, Array-এর ভেতরের জিনিসকে নয়।"],
  },
  functions: {
    q: ["Which line runs `save` on a click?", "ক্লিক করলে `save` চলবে কোন লাইনে?"],
    a: ['`button.addEventListener("click", save)`', '`button.addEventListener("click", save())`', "`button.click = save()`"],
    why: ["Hand over the function without brackets. With `()`, it runs at once.", "বন্ধনী ছাড়া Function-টি দিন। `()` লিখলে সেটি তখনই চলে যায়।"],
  },
  "template-literals": {
    q: ["Which one shows the value of `stock` inside a text?", "লেখার ভেতরে `stock`-এর মান দেখায় কোনটি?"],
    a: ["`` `Only ${stock} left` ``", '`"Only ${stock} left"`', "`'Only {stock} left'`"],
    why: ["Only backticks turn `${ }` into a value.", "শুধু Backtick-এর ভেতরেই `${ }` মান হয়ে যায়।"],
  },
  "array-methods": {
    q: ["You want only the products under ৳1,000. Which method fits?", "শুধু ৳১,০০০-এর কম দামের পণ্য চান। কোন Method মানায়?"],
    a: ["`filter`", "`map`", "`find`"],
    why: ["`filter` keeps every item that passes a test. `find` gives only the first one.", "শর্ত মেলে এমন সবগুলো রাখে `filter`। `find` দেয় শুধু প্রথমটি।"],
  },
  "dom-manipulation": {
    q: ["How do you safely show a customer's name on the page?", "ক্রেতার নাম পৃষ্ঠায় নিরাপদে দেখাবেন কীভাবে?"],
    a: ["`element.textContent = name`", "`element.innerHTML = name`", "`document.write(name)`"],
    why: ["`textContent` shows text as text. The others would run HTML that someone typed as their name.", "`textContent` লেখাকে লেখা হিসেবেই দেখায়। বাকিগুলোতে কেউ নামের ঘরে HTML লিখলে তা চলে যায়।"],
  },
  "local-storage": {
    q: ["How do you save an array in `localStorage`?", "`localStorage`-এ একটি Array জমা রাখবেন কীভাবে?"],
    a: [["Turn it into text with `JSON.stringify()`", "`JSON.stringify()` দিয়ে লেখায় বদলে"], ["Save it as it is", "যেমন আছে তেমনই"], ["Turn it into text with `JSON.parse()`", "`JSON.parse()` দিয়ে লেখায় বদলে"]],
    why: ["It stores only text. `JSON.parse()` turns the text back into an array.", "এখানে শুধু লেখা রাখা যায়। `JSON.parse()` সেই লেখাকে আবার Array বানায়।"],
  },
  closures: {
    q: ["What is a closure?", "Closure কী?"],
    a: [["A function that remembers the variables from where it was made", "যে Function তার জন্মস্থানের Variable মনে রাখে"], ["The curly brace at the end of a function", "Function-এর শেষের বন্ধনী"], ["A function without a name", "নাম ছাড়া Function"]],
    why: ["It can use those variables even after the outer function has finished.", "বাইরের Function শেষ হয়ে গেলেও এটি সেই Variable-গুলো ব্যবহার করতে পারে।"],
  },
  destructuring: {
    q: ["What does `const { price } = product` do?", "`const { price } = product` লিখলে কী হয়?"],
    a: [["Takes `product.price` out and names it `price`", "`product.price` বের করে `price` নাম দেয়"], ["Makes a new product with a price", "দামসহ নতুন একটি পণ্য বানায়"], ["Removes the price from the product", "পণ্য থেকে দাম মুছে ফেলে"]],
    why: ["The product itself doesn't change.", "মূল পণ্যটি বদলায় না।"],
  },
  "spread-and-rest": {
    q: ["`const copy = { ...product }`. You change `copy.image.alt`. What happens to `product`?", "`const copy = { ...product }` লিখে `copy.image.alt` বদলালেন। `product`-এর কী হবে?"],
    a: [["It changes too, because both share `image`", "সেটিও বদলাবে, কারণ `image` দুটিতেই এক"], ["Nothing, it is a full copy", "কিছু না, এটি পুরো কপি"], ["It loses its image", "তার ছবি হারিয়ে যাবে"]],
    why: ["Spread copies only the first level. `structuredClone(product)` copies everything.", "Spread শুধু প্রথম স্তর কপি করে। সবকিছু কপি করতে `structuredClone(product)` লিখুন।"],
  },
  "optional-chaining": {
    q: ["`stock` is `0`. What does `stock ?? 10` give?", "`stock`-এর মান `0`। `stock ?? 10` লিখলে কী পাবেন?"],
    a: ["`0`", "`10`", "`undefined`"],
    why: ["`??` steps in only for `null` and `undefined`. `||` would give 10.", "`??` কাজ করে শুধু `null` ও `undefined`-এর বেলায়। `||` লিখলে 10 আসত।"],
  },
  "event-delegation": {
    q: ["A list has 100 delete buttons. What is the simplest way to handle their clicks?", "একটি তালিকায় ১০০টি মোছার বোতাম আছে। ক্লিক সামলানোর সহজ উপায় কোনটি?"],
    a: [["One listener on the list", "তালিকায় একটি Listener"], ["One listener on each button", "প্রতিটি বোতামে একটি করে Listener"], ["A timer that checks the buttons", "একটি Timer, যা বোতামগুলো দেখে"]],
    why: ["Clicks travel up to the parent, so one listener is enough, also for buttons added later.", "ক্লিক ওপরের Element পর্যন্ত পৌঁছায়। তাই একটি Listener-ই যথেষ্ট, পরে যোগ হওয়া বোতামের জন্যও।"],
  },
  "es-modules": {
    q: ["Which import works in a browser?", "ব্রাউজারে কোন Import কাজ করে?"],
    a: ['`import { add } from "./cart.js"`', '`import { add } from "./cart"`', '`import { add } from "cart"`'],
    why: ["The browser needs the full path with its ending.", "ব্রাউজারে ফাইলের শেষাংশসহ পুরো ঠিকানা লিখতে হয়।"],
  },
  "event-loop": {
    q: ["Which one runs first?", "কোনটি আগে চলে?"],
    a: [["The rest of the current code", "এখনকার কোডের বাকি অংশ"], ["A waiting Promise callback", "অপেক্ষায় থাকা Promise-এর Callback"], ["`setTimeout` with 0 ms", "0 ms-এর `setTimeout`"]],
    why: ["The current code runs to the end. Then come the Promise callbacks, and then the next timer.", "আগে চলতি কোড শেষ হয়। এরপর Promise-এর Callback, তারপর Timer।"],
  },
  promises: {
    q: ["Two requests don't depend on each other. How do you wait for both?", "দুটি অনুরোধ একে অপরের ওপর নির্ভর করে না। দুটির জন্য একসঙ্গে অপেক্ষা করবেন কীভাবে?"],
    a: ["`await Promise.all([a(), b()])`", "`await a(); await b();`", "`Promise.wait(a, b)`"],
    why: ["`Promise.all` lets both run at the same time, so you wait only for the slower one.", "`Promise.all` দুটিকে একসঙ্গে চলতে দেয়, তাই শুধু ধীরটির জন্য অপেক্ষা করতে হয়।"],
  },
  "async-await-with-fetch": {
    q: ["The server answers with 404. What does `fetch` do?", "সার্ভার 404 পাঠাল। `fetch` কী করবে?"],
    a: [["It succeeds, and `response.ok` is `false`", "সফল হবে, তবে `response.ok` হবে `false`"], ["It throws an error", "ত্রুটি দেবে"], ["It tries again", "আবার চেষ্টা করবে"]],
    why: ["A 404 is still a reply. `fetch` fails only when no reply arrives at all.", "404-ও একটি উত্তর। কোনো উত্তরই না এলে তবেই `fetch` ব্যর্থ হয়।"],
  },
  "error-handling": {
    q: ["Which part always runs, with or without an error?", "ত্রুটি হোক বা না হোক, কোন অংশটি সব সময় চলে?"],
    a: ["`finally`", "`catch`", "`throw`"],
    why: ["That makes it the right place to tidy up, for example to hide a loading message.", "তাই গুছিয়ে নেওয়ার কাজ এখানেই রাখুন, যেমন লোড হওয়ার বার্তা সরানো।"],
  },
  debounce: {
    q: ["Someone types six letters quickly. How often does a debounced search run?", "কেউ দ্রুত ছয়টি অক্ষর লিখলেন। Debounce করা খোঁজা কতবার চলবে?"],
    a: [["Once, after the last letter", "একবার, শেষ অক্ষরের পর"], ["Six times", "ছয়বার"], ["Once, after the first letter", "একবার, প্রথম অক্ষরের পর"]],
    why: ["Each letter cancels the timer before it, so only the last one is left.", "প্রতিটি অক্ষর আগের Timer বাতিল করে, তাই শেষেরটিই শুধু টিকে থাকে।"],
  },
};
