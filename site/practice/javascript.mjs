export default {
  types: [
    {
      q: ['What is `"2" + 1`?', '`"2" + 1`-এর ফল কী?'],
      a: ['`"21"`', "`3`", ["An error", "একটি ত্রুটি"]],
      why: ["`+` joins as soon as one side is text. Convert first: `Number(\"2\") + 1`.", "এক পাশে লেখা থাকলেই `+` জুড়ে দেয়। আগে সংখ্যায় বদলান: `Number(\"2\") + 1`।"],
    },
    {
      q: ["What does `typeof [850, 650]` give?", "`typeof [850, 650]` লিখলে কী পাওয়া যায়?"],
      a: ['`"object"`', '`"array"`', '`"number"`'],
      why: ["An array is a special kind of object. Use `Array.isArray()` to check for one.", "Array আসলে বিশেষ ধরনের Object। Array কি না তা জানতে `Array.isArray()` ব্যবহার করুন।"],
    },
    {
      q: ["Why is `===` safer than `==`?", "`==`-এর চেয়ে `===` বেশি নিরাপদ কেন?"],
      a: [["It checks the type as well", "এটি ধরনও মিলিয়ে দেখে"], ["It turns both sides into text", "এটি দুই পাশকেই লেখায় বদলে নেয়"], ["It checks nothing but the type", "এটি ধরন ছাড়া আর কিছুই দেখে না"]],
      why: ["`==` converts types first, so `0 == \"\"` is `true`. With `===` you get `false`.", "`==` আগে ধরন বদলে নেয়, তাই `0 == \"\"` লিখলে `true` আসে। `===` দিলে আসে `false`।"],
    },
  ],
  "let-const-and-scope": [
    {
      q: ["After `const cart = []`, what happens with `cart.push(\"Rug\")`?", "`const cart = []` লেখার পর `cart.push(\"Rug\")` লিখলে কী হবে?"],
      a: [["It works", "কাজ করবে"], ["An error, because of `const`", "`const`-এর কারণে ত্রুটি হবে"], ["Nothing is added", "কিছুই যোগ হবে না"]],
      why: ["`const` protects the name, not what is inside the array.", "`const` শুধু নামটিকে রক্ষা করে, Array-এর ভেতরের জিনিসকে নয়।"],
    },
    {
      q: ["`let count = 1; if (true) { let count = 2; } console.log(count);` What is printed?", "`let count = 1; if (true) { let count = 2; } console.log(count);` লিখলে কী দেখা যাবে?"],
      a: ["`1`", "`2`", "`undefined`"],
      why: ["The inner `count` exists only inside its own `{ }`. The outer one is still `1`.", "ভেতরের `count` শুধু তার নিজের `{ }` বন্ধনীর ভেতরেই থাকে। বাইরেরটির মান তখনো `1`।"],
    },
    {
      q: ["`response` gets its value inside a `try` block, but you need it after the block too. Where do you create it?", "`response` মান পায় `try` ব্লকের ভেতরে, কিন্তু ব্লকের পরেও সেটি লাগবে। নামটি কোথায় তৈরি করবেন?"],
      a: [["Before the block, with `let`", "ব্লকের আগে, `let` দিয়ে"], ["Inside the block, with `let`", "ব্লকের ভেতরে, `let` দিয়ে"], ["Inside the block, with `const`", "ব্লকের ভেতরে, `const` দিয়ে"]],
      why: ["A name made with `let` or `const` inside a block doesn't exist outside it.", "ব্লকের ভেতরে `let` বা `const` দিয়ে তৈরি নাম বাইরে পাওয়া যায় না।"],
    },
  ],
  functions: [
    {
      q: ["Which line runs `save` on a click?", "ক্লিক করলে `save` চলবে কোন লাইনে?"],
      a: ['`button.addEventListener("click", save)`', '`button.addEventListener("click", save())`', "`button.click = save()`"],
      why: ["Hand over the function without brackets. With `()`, it runs at once.", "বন্ধনী ছাড়া Function-টি দিন। `()` লিখলে সেটি তখনই চলে যায়।"],
    },
    {
      q: ["`const add = (a, b = 5) => a + b;` What does `add(2)` give?", "`const add = (a, b = 5) => a + b;` লেখা আছে। `add(2)` লিখলে কী পাবেন?"],
      a: ["`7`", "`2`", "`undefined`"],
      why: ["The caller leaves out `b`, so its default value `5` is used.", "`b` দেওয়া হয়নি, তাই তার প্রাথমিক মান `5` ব্যবহৃত হয়।"],
    },
    {
      q: ["`const double = (price) => { price * 2; };` Why does `double(100)` give `undefined`?", "`const double = (price) => { price * 2; };` লেখা আছে। `double(100)` থেকে `undefined` আসে কেন?"],
      a: [["`return` is missing inside the braces", "বন্ধনীর ভেতরে `return` নেই"], ["`price` has no default value", "`price`-এর কোনো প্রাথমিক মান নেই"], ["Arrow functions can't return numbers", "Arrow Function সংখ্যা ফেরত দিতে পারে না"]],
      why: ["An arrow function returns its result by itself only without `{ }`.", "`{ }` ছাড়া লিখলে তবেই Arrow Function নিজে থেকে ফলাফল ফেরত দেয়।"],
    },
  ],
  "template-literals": [
    {
      q: ["Which one shows the value of `stock` inside a text?", "লেখার ভেতরে `stock`-এর মান দেখায় কোনটি?"],
      a: ["`` `Only ${stock} left` ``", '`"Only ${stock} left"`', "`'Only {stock} left'`"],
      why: ["Only backticks turn `${ }` into a value.", "শুধু Backtick-এর ভেতরেই `${ }` মান হয়ে যায়।"],
    },
    {
      q: ["`price` is `850`. What does `` `${price * 2} taka` `` give?", "`price`-এর মান `850`। `` `${price * 2} taka` `` লিখলে কী পাবেন?"],
      a: ["`1700 taka`", "`850 * 2 taka`", "`${price * 2} taka`"],
      why: ["Everything inside `${ }` is worked out first and then placed into the text.", "`${ }`-এর ভেতরের সবকিছু আগে হিসাব করা হয়, তারপর লেখার মধ্যে বসানো হয়।"],
    },
    {
      q: ["Customers write the reviews. Why is `` list.innerHTML = `<li>${review}</li>` `` dangerous?", "মতামত লেখেন ক্রেতারা। `` list.innerHTML = `<li>${review}</li>` `` লেখা বিপজ্জনক কেন?"],
      a: [["HTML in a review becomes part of the page", "মতামতে লেখা HTML পৃষ্ঠার অংশ হয়ে যায়"], ["A long review is cut off after the first line", "লম্বা মতামত প্রথম লাইনের পর কেটে যায়"], ["The page shows the name, not the text", "পৃষ্ঠায় লেখার বদলে নামটি দেখা যায়"]],
      why: ["Harmful code could run that way. This attack is called XSS, and `textContent` prevents it.", "এভাবে ক্ষতিকর কোড চলে যেতে পারে। এই আক্রমণের নাম XSS, আর `textContent` তা ঠেকায়।"],
    },
  ],
  "array-methods": [
    {
      q: ["You want only the products under ৳1,000. Which method fits?", "শুধু ৳১,০০০-এর কম দামের পণ্য চান। কোন Method মানায়?"],
      a: ["`filter`", "`map`", "`find`"],
      why: ["`filter` keeps every item that passes a test. `find` gives only the first one.", "শর্ত মেলে এমন সবগুলো রাখে `filter`। `find` দেয় শুধু প্রথমটি।"],
    },
    {
      q: ["What does `[850, 650].map((price) => price * 2)` give?", "`[850, 650].map((price) => price * 2)` লিখলে কী পাবেন?"],
      a: ["`[1700, 1300]`", "`3000`", "`[850, 650]`"],
      why: ["`map` makes a new array in which every item is changed. The original stays as it was.", "`map` প্রতিটি উপাদান বদলে নতুন Array তৈরি করে। মূল Array আগের মতোই থাকে।"],
    },
    {
      q: ["The cart is empty, and `reduce` has no starting value. What happens?", "কার্ট ফাঁকা, আর `reduce`-এ শুরুর মান দেওয়া হয়নি। কী হবে?"],
      a: [["There is an error", "ত্রুটি হবে"], ["You get `0`", "`0` পাওয়া যাবে"], ["You get an empty array", "ফাঁকা Array পাওয়া যাবে"]],
      why: ["With no items and no starting value, there is nothing to begin with. Write a `0` at the end.", "উপাদানও নেই, শুরুর মানও নেই, তাই শুরু করার মতো কিছু থাকে না। শেষে একটি `0` লিখুন।"],
    },
  ],
  "dom-manipulation": [
    {
      q: ["How do you safely show a customer's name on the page?", "ক্রেতার নাম পৃষ্ঠায় নিরাপদে দেখাবেন কীভাবে?"],
      a: ["`element.textContent = name`", "`element.innerHTML = name`", "`document.write(name)`"],
      why: ["`textContent` shows text as text. The others would run HTML that someone typed as their name.", "`textContent` লেখাকে লেখা হিসেবেই দেখায়। বাকিগুলোতে কেউ নামের ঘরে HTML লিখলে তা চলে যায়।"],
    },
    {
      q: ["The products have loaded. Which line hides the loading message?", "পণ্যগুলো চলে এসেছে। অপেক্ষার বার্তাটি লুকাবে কোন লাইন?"],
      a: ["`message.hidden = true`", '`message.append("hidden")`', '`message.textContent = "hidden"`'],
      why: ["`hidden` hides the element. The other two only put the word on the page.", "`hidden` পুরো Element-টি লুকিয়ে ফেলে। বাকি দুটি শুধু শব্দটি পৃষ্ঠায় বসায়।"],
    },
    {
      q: ["A script in the `<head>` gets `null` from `querySelector(\".cart\")`, although the cart is in the HTML. Why?", "HTML-এ কার্ট আছে, তবু `<head>`-এর একটি স্ক্রিপ্ট `querySelector(\".cart\")` থেকে `null` পায়। কেন?"],
      a: [["It ran before the HTML was read", "HTML পড়ার আগেই সেটি চলেছে"], ["It can only find elements by id", "সেটি শুধু id দিয়ে খুঁজতে পারে"], ["It found more than one cart", "সেটি একাধিক কার্ট পেয়েছে"]],
      why: ["Add `defer` or use `type=\"module\"`. Then the script waits for the HTML.", "`defer` যোগ করুন অথবা `type=\"module\"` ব্যবহার করুন। তখন স্ক্রিপ্ট HTML-এর জন্য অপেক্ষা করবে।"],
    },
  ],
  "local-storage": [
    {
      q: ["How do you save an array in `localStorage`?", "`localStorage`-এ একটি Array জমা রাখবেন কীভাবে?"],
      a: [["Turn it into text with `JSON.stringify()`", "`JSON.stringify()` দিয়ে লেখায় বদলে"], ["Save it as it is", "যেমন আছে তেমনই"], ["Turn it into text with `JSON.parse()`", "`JSON.parse()` দিয়ে লেখায় বদলে"]],
      why: ["It stores only text. `JSON.parse()` turns the text back into an array.", "এখানে শুধু লেখা রাখা যায়। `JSON.parse()` সেই লেখাকে আবার Array বানায়।"],
    },
    {
      q: ["Nothing has been saved yet. What does `localStorage.getItem(\"cart\")` give?", "এখনো কিছু জমা রাখা হয়নি। `localStorage.getItem(\"cart\")` থেকে কী পাবেন?"],
      a: ["`null`", "`[]`", "`false`"],
      why: ["So the code must handle a first visit, when there is no saved cart.", "তাই প্রথমবার আসা ক্রেতার কথাও কোডে ভাবতে হয়, যখন জমা রাখা কোনো কার্ট নেই।"],
    },
    {
      q: ["Why doesn't a login token belong in `localStorage`?", "লগইনের টোকেন `localStorage`-এ রাখা উচিত নয় কেন?"],
      a: [["Every script on the page can read it", "পৃষ্ঠার যেকোনো স্ক্রিপ্ট তা পড়তে পারে"], ["It disappears when the browser closes", "ব্রাউজার বন্ধ করলে তা মুছে যায়"], ["Every other website can read it", "অন্য সব ওয়েবসাইট তা পড়তে পারে"]],
      why: ["Harmful code on your page could steal it. Other websites have their own separate storage.", "পৃষ্ঠায় ক্ষতিকর কোড ঢুকলে তা চুরি করতে পারে। অন্য ওয়েবসাইটের জন্য আলাদা জায়গা থাকে।"],
    },
  ],
  closures: [
    {
      q: ["What is a closure?", "Closure কী?"],
      a: [["A function that remembers the variables from where it was made", "যে Function তার জন্মস্থানের Variable মনে রাখে"], ["The curly brace at the end of a function", "Function-এর শেষের বন্ধনী"], ["A function without a name", "নাম ছাড়া Function"]],
      why: ["It can use those variables even after the outer function has finished.", "বাইরের Function শেষ হয়ে গেলেও এটি সেই Variable-গুলো ব্যবহার করতে পারে।"],
    },
    {
      q: ["`function counter() { let count = 0; return () => ++count; }` You run `const next = counter();` and then `next()` twice. What does the second call give?", "`function counter() { let count = 0; return () => ++count; }` লেখা আছে। `const next = counter();` চালিয়ে `next()` দুবার চালালেন। দ্বিতীয়বার কী পাবেন?"],
      a: ["`2`", "`1`", "`0`"],
      why: ["`next` remembers `count` between the calls, so it keeps counting.", "`next` প্রতিবারই আগের `count` মনে রাখে, তাই গোনা চলতে থাকে।"],
    },
    {
      q: ["`items` is private inside `createCart`. Why does `getItems` return copies of the items?", "`createCart`-এর ভেতরে `items` সুরক্ষিত। `getItems` তবু উপাদানগুলোর কপি ফেরত দেয় কেন?"],
      a: [["So that outside code can't change the original", "যাতে বাইরের কোড মূল তথ্য বদলাতে না পারে"], ["Because a closure can't return an array", "কারণ Closure কোনো Array ফেরত দিতে পারে না"], ["Because copies take up less memory", "কারণ কপি রাখতে কম মেমরি লাগে"]],
      why: ["Whoever gets the private array itself can change it, and then it isn't private any more.", "মূল Array-টিই হাতে পেলে যে কেউ তা বদলাতে পারে। তখন সেটি আর সুরক্ষিত থাকে না।"],
    },
  ],
  destructuring: [
    {
      q: ["What does `const { price } = product` do?", "`const { price } = product` লিখলে কী হয়?"],
      a: [["Takes `product.price` out and names it `price`", "`product.price` বের করে `price` নাম দেয়"], ["Makes a new product with a price", "দামসহ নতুন একটি পণ্য বানায়"], ["Removes the price from the product", "পণ্য থেকে দাম মুছে ফেলে"]],
      why: ["The product itself doesn't change.", "মূল পণ্যটি বদলায় না।"],
    },
    {
      q: ["`const [first, second] = [\"Rug\", \"Lamp\", \"Bag\"];` What is `second`?", "`const [first, second] = [\"Rug\", \"Lamp\", \"Bag\"];` লিখলে `second`-এর মান কী?"],
      a: ['`"Lamp"`', '`"Bag"`', '`["Lamp", "Bag"]`'],
      why: ["An array is taken apart by position. `\"Bag\"` has no name here, so it is left out.", "Array থেকে মান নেওয়া হয় অবস্থান ধরে। `\"Bag\"`-এর জন্য কোনো নাম নেই, তাই সেটি বাদ পড়ে।"],
    },
    {
      q: ["`product` may be `undefined`. Which line still works?", "`product`-এর মান `undefined` হতে পারে। তখনো কাজ করবে কোন লাইন?"],
      a: ["`const { price } = product ?? {}`", "`const { price } = product`", "`const price = product.price`"],
      why: ["`?? {}` puts an empty object in its place, so `price` is just `undefined`. The other lines stop with an error.", "`?? {}` তার জায়গায় একটি ফাঁকা Object দেয়, তাই `price` শুধু `undefined` হয়। বাকি লাইনগুলো ত্রুটি দিয়ে থেমে যায়।"],
    },
  ],
  "spread-and-rest": [
    {
      q: ["`const copy = { ...product }`. You change `copy.image.alt`. What happens to `product`?", "`const copy = { ...product }` লিখে `copy.image.alt` বদলালেন। `product`-এর কী হবে?"],
      a: [["It changes too, because both share `image`", "সেটিও বদলাবে, কারণ `image` দুটিতেই এক"], ["Nothing, it is a full copy", "কিছু না, এটি পুরো কপি"], ["It loses its image", "তার ছবি হারিয়ে যাবে"]],
      why: ["Spread copies only the first level. `structuredClone(product)` copies everything.", "Spread শুধু প্রথম স্তর কপি করে। সবকিছু কপি করতে `structuredClone(product)` লিখুন।"],
    },
    {
      q: ["`const items = [1, 2];` What does `[...items, 3]` give?", "`const items = [1, 2];` লেখা আছে। `[...items, 3]` লিখলে কী পাবেন?"],
      a: ["`[1, 2, 3]`", "`[[1, 2], 3]`", "`[3, 1, 2]`"],
      why: ["Spread unpacks the items into the new array. `items` itself doesn't change.", "Spread উপাদানগুলো খুলে নতুন Array-তে বসায়। `items` নিজে বদলায় না।"],
    },
    {
      q: ["Both use three dots. What is the difference between spread and rest?", "দুটিতেই তিনটি বিন্দু থাকে। Spread ও Rest-এর পার্থক্য কী?"],
      a: [["Spread unpacks, rest collects", "Spread ছড়িয়ে দেয়, Rest একত্র করে"], ["Spread collects, rest unpacks", "Spread একত্র করে, Rest ছড়িয়ে দেয়"], ["Spread copies, rest deletes", "Spread কপি করে, Rest মুছে ফেলে"]],
      why: ["`[...items]` takes a list apart. `(...args)` gathers all arguments into one array.", "`[...items]` একটি তালিকা খুলে দেয়। `(...args)` পাঠানো সব মান একটি Array-তে জমা করে।"],
    },
  ],
  "optional-chaining": [
    {
      q: ["`stock` is `0`. What does `stock ?? 10` give?", "`stock`-এর মান `0`। `stock ?? 10` লিখলে কী পাবেন?"],
      a: ["`0`", "`10`", "`undefined`"],
      why: ["`??` steps in only for `null` and `undefined`. `||` would give 10.", "`??` কাজ করে শুধু `null` ও `undefined`-এর বেলায়। `||` লিখলে 10 আসত।"],
    },
    {
      q: ["`const customer = {};` What does `customer.address?.city` give?", "`const customer = {};` লেখা আছে। `customer.address?.city` লিখলে কী পাবেন?"],
      a: ["`undefined`", "`null`", ["An error", "একটি ত্রুটি"]],
      why: ["There is no `address`, so `?.` stops there and gives `undefined`.", "`address` নেই, তাই `?.` সেখানেই থেমে `undefined` দেয়।"],
    },
    {
      q: ["`item` is `undefined`, because the product isn't in the cart. Which code gives `0`?", "পণ্যটি কার্টে নেই, তাই `item`-এর মান `undefined`। কোন কোডে `0` পাওয়া যাবে?"],
      a: ["`item?.quantity ?? 0`", "`item.quantity ?? 0`", "`item?.quantity`"],
      why: ["Without `?.` there is an error, and without `??` the result stays `undefined`. You need both.", "`?.` না থাকলে ত্রুটি হয়, আর `??` না থাকলে ফল `undefined`-ই থাকে। তাই দুটিই লাগে।"],
    },
  ],
  "event-delegation": [
    {
      q: ["A list has 100 delete buttons. What is the simplest way to handle their clicks?", "একটি তালিকায় ১০০টি মোছার বোতাম আছে। ক্লিক সামলানোর সহজ উপায় কোনটি?"],
      a: [["One listener on the list", "তালিকায় একটি Listener"], ["One listener on each button", "প্রতিটি বোতামে একটি করে Listener"], ["A timer that checks the buttons", "একটি Timer, যা বোতামগুলো দেখে"]],
      why: ["Clicks travel up to the parent, so one listener is enough, also for buttons added later.", "ক্লিক ওপরের Element পর্যন্ত পৌঁছায়। তাই একটি Listener-ই যথেষ্ট, পরে যোগ হওয়া বোতামের জন্যও।"],
    },
    {
      q: ["Someone clicks the icon inside a button. What does `event.target.closest(\"button\")` find?", "বোতামের ভেতরের ছবিতে কেউ ক্লিক করলেন। `event.target.closest(\"button\")` কী খুঁজে পাবে?"],
      a: [["The button around the icon", "ছবির বাইরের বোতামটি"], ["The icon inside the button", "বোতামের ভেতরের ছবিটি"], ["The first button on the page", "পৃষ্ঠার প্রথম বোতামটি"]],
      why: ["`event.target` is the icon. From there, `closest()` looks upwards until it finds a button.", "`event.target` হলো ছবিটি। সেখান থেকে `closest()` ওপরের দিকে গিয়ে বোতামটি খুঁজে নেয়।"],
    },
    {
      q: ["The listener is on the whole product list. Why does it contain `if (!button) return;`?", "Listener-টি বসানো হয়েছে পুরো পণ্যতালিকায়। সেখানে `if (!button) return;` লেখা থাকে কেন?"],
      a: [["A click may land outside every button", "ক্লিক কোনো বোতামের বাইরেও পড়তে পারে"], ["New buttons have no listener yet", "নতুন বোতামে এখনো Listener থাকে না"], ["Only the first click should count", "শুধু প্রথম ক্লিকটিই ধরার কথা"]],
      why: ["The list also hears clicks on pictures and empty space. Then `closest()` finds no button.", "ছবি বা ফাঁকা জায়গার ক্লিকও তালিকাটি পায়। তখন `closest()` কোনো বোতাম খুঁজে পায় না।"],
    },
  ],
  "es-modules": [
    {
      q: ["Which import works in a browser?", "ব্রাউজারে কোন Import কাজ করে?"],
      a: ['`import { add } from "./cart.js"`', '`import { add } from "./cart"`', '`import { add } from "cart"`'],
      why: ["The browser needs the full path with its ending.", "ব্রাউজারে ফাইলের শেষাংশসহ পুরো ঠিকানা লিখতে হয়।"],
    },
    {
      q: ["`cart.js` contains `const LIMIT = 10;` and `export function add() {}`. What can another file import?", "`cart.js` ফাইলে আছে `const LIMIT = 10;` আর `export function add() {}`। অন্য ফাইল কী Import করতে পারবে?"],
      a: [["Only `add`", "শুধু `add`"], ["Only `LIMIT`", "শুধু `LIMIT`"], ["`LIMIT` and `add`", "`LIMIT` ও `add` দুটিই"]],
      why: ["A module shares only what it marks with `export`. Everything else stays private.", "Module শুধু `export` লেখা অংশগুলোই অন্যদের দেয়। বাকি সব নিজের কাছে থাকে।"],
    },
    {
      q: ["You open `index.html` with a double click, and the modules don't load. What is missing?", "দুইবার ক্লিক করে `index.html` খুললেন, কিন্তু Module লোড হলো না। কী লাগবে?"],
      a: [["A local server", "একটি লোকাল সার্ভার"], ["A longer file name", "আরও লম্বা ফাইলের নাম"], ["A second script tag", "আরেকটি স্ক্রিপ্ট ট্যাগ"]],
      why: ["The browser doesn't load modules from a file that is opened directly. It needs an address from a server.", "সরাসরি খোলা ফাইল থেকে ব্রাউজার Module লোড করে না। তার জন্য সার্ভারের ঠিকানা লাগে।"],
    },
  ],
  "event-loop": [
    {
      q: ["Which one runs first?", "কোনটি আগে চলে?"],
      a: [["The rest of the current code", "এখনকার কোডের বাকি অংশ"], ["A waiting Promise callback", "অপেক্ষায় থাকা Promise-এর Callback"], ["`setTimeout` with 0 ms", "0 ms-এর `setTimeout`"]],
      why: ["The current code runs to the end. Then come the Promise callbacks, and then the next timer.", "আগে চলতি কোড শেষ হয়। এরপর Promise-এর Callback, তারপর Timer।"],
    },
    {
      q: ["`setTimeout(() => console.log(\"A\"), 0); Promise.resolve().then(() => console.log(\"B\")); console.log(\"C\");` In which order do the letters appear?", "`setTimeout(() => console.log(\"A\"), 0); Promise.resolve().then(() => console.log(\"B\")); console.log(\"C\");` লিখলে অক্ষরগুলো কোন ক্রমে আসবে?"],
      a: ["`C, B, A`", "`A, B, C`", "`C, A, B`"],
      why: ["First the current code, then the Promise callbacks, then the timer.", "আগে চলমান কোড, তারপর Promise-এর Callback, তারপর টাইমার।"],
    },
    {
      q: ["A loop runs for five seconds, and no button reacts. Why?", "একটি লুপ পাঁচ সেকেন্ড ধরে চলছে, আর কোনো বোতাম সাড়া দিচ্ছে না। কেন?"],
      a: [["Clicks wait until the current code ends", "চলমান কোড শেষ না হলে ক্লিক অপেক্ষায় থাকে"], ["The loop removes all the listeners", "লুপটি সব Listener মুছে ফেলে"], ["The browser is waiting for the server", "ব্রাউজার সার্ভারের জন্য অপেক্ষা করছে"]],
      why: ["JavaScript on a page does one thing at a time. Split long work into parts or use a Web Worker.", "পৃষ্ঠার JavaScript একবারে একটি কাজই করে। লম্বা কাজ ভাগ করুন অথবা Web Worker ব্যবহার করুন।"],
    },
  ],
  promises: [
    {
      q: ["Two requests don't depend on each other. How do you wait for both?", "দুটি অনুরোধ একে অপরের ওপর নির্ভর করে না। দুটির জন্য একসঙ্গে অপেক্ষা করবেন কীভাবে?"],
      a: ["`await Promise.all([a(), b()])`", "`await a(); await b();`", "`Promise.wait(a, b)`"],
      why: ["`Promise.all` lets both run at the same time, so you wait only for the slower one.", "`Promise.all` দুটিকে একসঙ্গে চলতে দেয়, তাই শুধু ধীরটির জন্য অপেক্ষা করতে হয়।"],
    },
    {
      q: ["You asked the server for data, and no reply has come yet. Which state is the Promise in?", "সার্ভারের কাছে তথ্য চেয়েছেন, এখনো উত্তর আসেনি। Promise কোন অবস্থায় আছে?"],
      a: ["`pending`", "`fulfilled`", "`rejected`"],
      why: ["It becomes `fulfilled` when the value arrives, or `rejected` if something fails.", "মান চলে এলে সেটি হয় `fulfilled`, আর কিছু ব্যর্থ হলে হয় `rejected`।"],
    },
    {
      q: ["Recommendations may fail to load, but the products must still appear. What do you use for both requests?", "পরামর্শের তালিকা না-ও আসতে পারে, কিন্তু পণ্যগুলো দেখাতেই হবে। দুটি অনুরোধের জন্য কোনটি ব্যবহার করবেন?"],
      a: ["`Promise.allSettled()`", "`Promise.all()`", "`Promise.resolve()`"],
      why: ["It waits for everything and tells you what worked. With `Promise.all()`, one failure makes the whole group fail.", "এটি সবগুলোর জন্য অপেক্ষা করে এবং কোনটি সফল তা জানায়। `Promise.all()` দিলে একটি ব্যর্থ হলেই পুরো দলটি ব্যর্থ হয়।"],
    },
  ],
  "async-await-with-fetch": [
    {
      q: ["The server answers with 404. What does `fetch` do?", "সার্ভার 404 পাঠাল। `fetch` কী করবে?"],
      a: [["It succeeds, and `response.ok` is `false`", "সফল হবে, তবে `response.ok` হবে `false`"], ["It throws an error", "ত্রুটি দেবে"], ["It tries again", "আবার চেষ্টা করবে"]],
      why: ["A 404 is still a reply. `fetch` fails only when no reply arrives at all.", "404-ও একটি উত্তর। কোনো উত্তরই না এলে তবেই `fetch` ব্যর্থ হয়।"],
    },
    {
      q: ["`async function getPrice() { return 850; }` What does `getPrice()` give without `await`?", "`async function getPrice() { return 850; }` লেখা আছে। `await` ছাড়া `getPrice()` লিখলে কী পাবেন?"],
      a: [["A Promise", "একটি Promise"], ["The number `850`", "সংখ্যা `850`"], ["`undefined`", "`undefined`"]],
      why: ["An `async` function always returns a Promise. `await getPrice()` gives you `850`.", "`async` Function সব সময় Promise ফেরত দেয়। `await getPrice()` লিখলে `850` পাবেন।"],
    },
    {
      q: ["A function is waiting at `await fetch(...)`. What happens to the rest of the page?", "একটি Function `await fetch(...)` লাইনে অপেক্ষা করছে। তখন পৃষ্ঠার বাকি অংশের কী হয়?"],
      a: [["It keeps working", "সেটি চলতে থাকে"], ["It freezes until the reply", "উত্তর আসা পর্যন্ত আটকে থাকে"], ["It loads again", "সেটি আবার লোড হয়"]],
      why: ["`await` pauses only the function that contains it. Clicks and typing still work.", "`await` শুধু নিজের Function-টিকে থামায়। ক্লিক করা বা লেখা তখনো চলে।"],
    },
  ],
  "error-handling": [
    {
      q: ["Which part always runs, with or without an error?", "ত্রুটি হোক বা না হোক, কোন অংশটি সব সময় চলে?"],
      a: ["`finally`", "`catch`", "`throw`"],
      why: ["That makes it the right place to tidy up, for example to hide a loading message.", "তাই গুছিয়ে নেওয়ার কাজ এখানেই রাখুন, যেমন লোড হওয়ার বার্তা সরানো।"],
    },
    {
      q: ["`try { throw new Error(\"Oops\"); console.log(\"A\"); } catch { console.log(\"B\"); } finally { console.log(\"C\"); }` What is printed?", "`try { throw new Error(\"Oops\"); console.log(\"A\"); } catch { console.log(\"B\"); } finally { console.log(\"C\"); }` লিখলে কী দেখা যাবে?"],
      a: ["`B, C`", "`A, B, C`", "`C`"],
      why: ["The error jumps straight to `catch`, so the line with `A` is skipped. `finally` runs in any case.", "ত্রুটি হলে কোড সোজা `catch`-এ চলে যায়, তাই `A`-এর লাইনটি বাদ পড়ে। `finally` সব ক্ষেত্রেই চলে।"],
    },
    {
      q: ["What is wrong with an empty `catch {}`?", "`catch {}` ফাঁকা রাখলে সমস্যা কী?"],
      a: [["Nobody learns that something failed", "কিছু ব্যর্থ হয়েছে, তা কেউ জানতে পারে না"], ["The program stops at that line", "প্রোগ্রাম সেই লাইনেই থেমে যায়"], ["The `try` block runs a second time", "`try` ব্লক দ্বিতীয়বার চলে"]],
      why: ["Log the error at the very least, and tell the user if it affects them.", "অন্তত ত্রুটিটি কনসোলে লিখে রাখুন, আর ব্যবহারকারীর ওপর প্রভাব পড়লে তাঁকেও জানান।"],
    },
  ],
  debounce: [
    {
      q: ["Someone types six letters quickly. How often does a debounced search run?", "কেউ দ্রুত ছয়টি অক্ষর লিখলেন। Debounce করা খোঁজা কতবার চলবে?"],
      a: [["Once, after the last letter", "একবার, শেষ অক্ষরের পর"], ["Six times", "ছয়বার"], ["Once, after the first letter", "একবার, প্রথম অক্ষরের পর"]],
      why: ["Each letter cancels the timer before it, so only the last one is left.", "প্রতিটি অক্ষর আগের Timer বাতিল করে, তাই শেষেরটিই শুধু টিকে থাকে।"],
    },
    {
      q: ["The delay is 250 ms. Someone types a letter every 100 ms and then stops. When does the search run?", "Debounce-এর সময় ২৫০ মিলিসেকেন্ড। কেউ প্রতি ১০০ মিলিসেকেন্ডে একটি করে অক্ষর লিখে থামলেন। খোঁজার কাজ কখন চলবে?"],
      a: [["250 ms after the last letter", "শেষ অক্ষরের ২৫০ মিলিসেকেন্ড পরে"], ["Every 250 ms while typing", "লেখার সময় প্রতি ২৫০ মিলিসেকেন্ডে"], ["250 ms after the first letter", "প্রথম অক্ষরের ২৫০ মিলিসেকেন্ড পরে"]],
      why: ["Each letter starts the waiting time again. Only a real pause lets the timer finish.", "প্রতিটি অক্ষর অপেক্ষার সময় নতুন করে শুরু করে। সত্যিই থামলে তবেই টাইমার শেষ হতে পারে।"],
    },
    {
      q: ["Why doesn't `input.addEventListener(\"input\", () => debounce(search, 250)())` save any work?", "`input.addEventListener(\"input\", () => debounce(search, 250)())` লিখলে কাজ একটুও কমে না কেন?"],
      a: [["Every key press gets its own new timer", "প্রতি চাপে আলাদা নতুন টাইমার তৈরি হয়"], ["The delay of 250 ms is far too short", "২৫০ মিলিসেকেন্ড অনেক কম সময়"], ["The `input` event fires only once", "`input` ঘটনা মাত্র একবার ঘটে"]],
      why: ["No call knows the timer of the one before, so nothing is cancelled. Create the debounced function once, outside.", "কোনোটিই আগের টাইমারের খবর জানে না, তাই কিছুই বাতিল হয় না। Debounce করা Function বাইরে একবার তৈরি করুন।"],
    },
  ],
  "this-and-bind": [
    {
      q: ["`const show = cart.show; show();` In a module, what is `this` inside `show`?", "`const show = cart.show; show();` লেখা আছে একটি Module-এ। `show`-এর ভেতরে `this` কী?"],
      a: ["`undefined`", "`cart`", ["The function `show`", "`show` Function-টি নিজেই"]],
      why: ["Nothing is before the dot in this call. It doesn't matter that the function came from `cart`.", "এখানে চালানোর সময় ডটের আগে কিছু নেই। Function-টি `cart` থেকে এসেছে, তাতে কিছু যায় আসে না।"],
    },
    {
      q: ["What does `offer.tick.bind(offer)` do?", "`offer.tick.bind(offer)` লিখলে কী হয়?"],
      a: [["It returns a function tied to `offer`", "`offer`-এর সঙ্গে বাঁধা একটি Function ফেরত দেয়"], ["It runs `tick` at once", "`tick` তখনই চালায়"], ["It adds `tick` to `offer`", "`offer`-এ `tick` যোগ করে"]],
      why: ["`bind` only prepares a function. To run one at once with a chosen `this`, use `call`.", "`bind` শুধু একটি Function তৈরি করে দেয়। পছন্দের `this` দিয়ে তখনই চালাতে চাইলে `call` ব্যবহার করুন।"],
    },
    {
      q: ["`const cart = { total: 850, show: () => this.total };` Why doesn't `cart.show()` give `850`?", "`const cart = { total: 850, show: () => this.total };` লেখা আছে। `cart.show()` থেকে `850` আসে না কেন?"],
      a: [["An arrow function takes `this` from outside", "Arrow Function `this` নেয় বাইরে থেকে"], ["`total` must come after `show`", "`total` লিখতে হয় `show`-এর পরে"], ["Objects can't contain functions", "Object-এর ভেতরে Function রাখা যায় না"]],
      why: ["The object before the dot has no effect on an arrow function. Write `show() { return this.total; }`.", "ডটের আগের Object দিয়ে Arrow Function-এর কিছু বদলায় না। লিখুন `show() { return this.total; }`।"],
    },
  ],
  "prototypes-and-classes": [
    {
      q: ["You create 500 products from one class. How many copies of its method `label` are there?", "একটি Class থেকে ৫০০টি পণ্য তৈরি করলেন। তার `label` Method-এর কপি থাকবে কয়টি?"],
      a: [["One, on the prototype", "একটি, Prototype-এ"], ["500, one in each product", "৫০০টি, প্রতিটি পণ্যে একটি"], ["None until it is called", "না চালানো পর্যন্ত একটিও না"]],
      why: ["All objects of a class share its methods through the prototype. Only the fields belong to each object.", "একটি Class-এর সব Object তার Method-গুলো Prototype থেকে ভাগ করে নেয়। শুধু Field প্রতিটির নিজস্ব।"],
    },
    {
      q: ["`Download` extends `Product`, and both have `label()`. How does the one in `Download` run the other?", "`Download` তৈরি হয়েছে `Product`-কে `extends` করে, আর দুটিতেই `label()` আছে। `Download`-এরটি থেকে অন্যটি চালাবেন কীভাবে?"],
      a: ["`super.label()`", "`this.label()`", "`extends.label()`"],
      why: ["`this.label()` would find its own method again and never stop.", "`this.label()` লিখলে সে বারবার নিজেকেই চালাবে, কখনো থামবে না।"],
    },
    {
      q: ["A class has the field `#stock`. What happens with `product.#stock` outside the class?", "একটি Class-এ `#stock` নামে Field আছে। Class-এর বাইরে `product.#stock` লিখলে কী হবে?"],
      a: [["A SyntaxError", "SyntaxError"], ["It gives `undefined`", "`undefined` আসবে"], ["It gives the stock", "মজুতের সংখ্যা আসবে"]],
      why: ["A `#` field is really private. The program doesn't even start.", "`#` দেওয়া Field সত্যিই গোপন। প্রোগ্রামটি চালুই হবে না।"],
    },
  ],
  "iterators-and-generators": [
    {
      q: ["A generator contains `while (true) { yield id++; }`. Why doesn't the page freeze?", "একটি Generator-এর ভেতরে আছে `while (true) { yield id++; }`। তবু পৃষ্ঠা আটকে যায় না কেন?"],
      a: [["It pauses at each `yield`", "প্রতিটি `yield`-এ এটি থেমে যায়"], ["It runs in the background", "এটি আড়ালে চলে"], ["It stops after 1000 values", "১০০০টি মানের পর এটি থামে"]],
      why: ["The loop goes on only when somebody asks for the next value.", "পরের মান চাইলে তবেই লুপটি আবার এগোয়।"],
    },
    {
      q: ["`const ids = makeIds(); [...ids]; [...ids];` What does the second `[...ids]` give?", "`makeIds` একটি Generator। `const ids = makeIds(); [...ids]; [...ids];` লিখলে দ্বিতীয় `[...ids]` থেকে কী পাবেন?"],
      a: [["An empty array", "ফাঁকা Array"], ["The same values", "একই মানগুলো"], ["The next values", "পরের মানগুলো"]],
      why: ["The first one read the generator to its end. Call `makeIds()` again for a new one.", "প্রথমবারেই Generator-টি শেষ পর্যন্ত পড়া হয়ে গেছে। নতুন করে পেতে `makeIds()` আবার চালান।"],
    },
    {
      q: ["How do you read the values of an `async function*`?", "`async function*`-এর মানগুলো কীভাবে পড়বেন?"],
      a: ["`for await (const order of orders())`", "`for (const order of orders())`", "`for (const order in orders())`"],
      why: ["Each value arrives in a Promise, and `for await` waits for it.", "প্রতিটি মান আসে Promise-এর ভেতরে, আর `for await` তার জন্য অপেক্ষা করে।"],
    },
  ],
  "cancelling-requests": [
    {
      q: ["The customer typed \"bag\", but sees the results for \"ba\". What went wrong?", "ক্রেতা লিখেছেন \"bag\", কিন্তু দেখছেন \"ba\"-এর ফলাফল। সমস্যা কোথায়?"],
      a: [["The older answer arrived last", "আগের অনুরোধের উত্তর পরে এসেছে"], ["`fetch` sent only one request", "`fetch` একটিই অনুরোধ পাঠিয়েছে"], ["The server ignored the last letter", "সার্ভার শেষ অক্ষরটি ধরেনি"]],
      why: ["Answers may arrive in any order. Cancel the older request when a new one starts.", "উত্তর যেকোনো ক্রমে আসতে পারে। নতুন অনুরোধ শুরু হলে আগেরটি বাতিল করুন।"],
    },
    {
      q: ["What must `fetch` receive, so that `controller.abort()` can cancel it?", "`controller.abort()` দিয়ে বাতিল করতে হলে `fetch`-কে কী দিতে হবে?"],
      a: ["`{ signal: controller.signal }`", "`{ abort: controller }`", "`{ cancel: true }`"],
      why: ["The signal connects the two. One signal can also cancel several requests.", "Signal-ই দুটিকে যুক্ত করে। একটি Signal দিয়ে একাধিক অনুরোধও বাতিল করা যায়।"],
    },
    {
      q: ["You must load 300 pictures, but only five at a time. What works?", "৩০০টি ছবি লোড করতে হবে, তবে একসঙ্গে পাঁচটির বেশি নয়। কোনটি কাজ করবে?"],
      a: [["Five workers that share one list", "একটি তালিকা থেকে কাজ নেওয়া পাঁচটি Worker"], ["`Promise.all` with 300 requests", "৩০০টি অনুরোধ দিয়ে `Promise.all`"], ["`Promise.race` with 300 requests", "৩০০টি অনুরোধ দিয়ে `Promise.race`"]],
      why: ["With `Promise.all` and `Promise.race`, all 300 requests have already started.", "`Promise.all` বা `Promise.race` লিখলে ৩০০টি অনুরোধই শুরু হয়ে যায়।"],
    },
  ],
  "proxy-and-reflect": [
    {
      q: ["When does the `set` trap of a Proxy run?", "Proxy-র `set` Trap কখন চলে?"],
      a: [["When a property is changed through the Proxy", "Proxy-র ভেতর দিয়ে কোনো Property বদলালে"], ["When a property is read through the Proxy", "Proxy-র ভেতর দিয়ে কোনো Property পড়লে"], ["When the original object is changed", "মূল Object-টি সরাসরি বদলালে"]],
      why: ["Reading runs `get`. Changes to the original object go around the Proxy.", "পড়ার সময় চলে `get`। আর মূল Object সরাসরি বদলালে Proxy তা জানতেই পারে না।"],
    },
    {
      q: ["Why does a trap call `Reflect.set(...)`?", "Trap-এর ভেতরে `Reflect.set(...)` চালানো হয় কেন?"],
      a: [["So that the change really happens", "যাতে পরিবর্তনটি সত্যিই হয়"], ["So that the trap runs only once", "যাতে Trap একবারই চলে"], ["So that the object can't change", "যাতে Object-টি বদলানো না যায়"]],
      why: ["The trap replaces the normal behavior. `Reflect.set` does that normal part and says whether it worked.", "Trap সাধারণ কাজটির জায়গা নিয়ে নেয়। `Reflect.set` সেই সাধারণ কাজটি করে এবং সফল হয়েছে কি না জানায়।"],
    },
    {
      q: ["`cart` is a Proxy with a `set` trap. Why doesn't `cart.address.city = \"Khulna\"` run it?", "`cart` একটি Proxy, যার `set` Trap আছে। `cart.address.city = \"Khulna\"` লিখলে সেটি চলে না কেন?"],
      a: [["`address` is another object, without a Proxy", "`address` আলাদা একটি Object, যার Proxy নেই"], ["A trap works only with numbers", "Trap শুধু সংখ্যা নিয়ে কাজ করে"], ["`city` must exist first", "`city` আগে থেকেই থাকতে হয়"]],
      why: ["Only `cart` itself is watched. This line reads `address` and changes the object inside.", "নজর রাখা হচ্ছে শুধু `cart`-এর ওপর। এই লাইন `address` পড়ে নিয়ে ভেতরের Object-টি বদলায়।"],
    },
  ],
  "memory-and-weakmap": [
    {
      q: ["When can the garbage collector remove an object?", "Garbage Collector কখন একটি Object মুছতে পারে?"],
      a: [["When the program can't reach it any more", "প্রোগ্রাম যখন সেটির কাছে আর পৌঁছাতে পারে না"], ["When it hasn't been used for a minute", "এক মিনিট ব্যবহার না হলে"], ["When its function has finished", "তার Function শেষ হলেই"]],
      why: ["As long as a list, a listener or a closure points to it, the object stays.", "কোনো তালিকা, Listener বা Closure সেটিকে ধরে রাখলে Object-টি থেকে যায়।"],
    },
    {
      q: ["You want to keep notes about parts of the page, and those parts come and go. What do you use?", "পৃষ্ঠার বিভিন্ন অংশ নিয়ে কিছু তথ্য রাখতে চান, আর অংশগুলো আসে ও যায়। কোনটি ব্যবহার করবেন?"],
      a: [["A `WeakMap`", "`WeakMap`"], ["A `Map`", "`Map`"], ["An array", "Array"]],
      why: ["A WeakMap doesn't keep its keys alive. A Map or an array would hold every removed part.", "WeakMap তার Key-কে ধরে রাখে না। Map বা Array সরানো অংশগুলোও জমিয়ে রাখত।"],
    },
    {
      q: ["Which one is a memory leak?", "কোনটি Memory Leak?"],
      a: [["A `setInterval` that runs after its window was closed", "জানালা বন্ধ হওয়ার পরও চলতে থাকা `setInterval`"], ["A large array inside a function that has finished", "শেষ হয়ে যাওয়া Function-এর ভেতরের বড় একটি Array"], ["A `const` that never changes", "এমন `const`, যা কখনো বদলায় না"]],
      why: ["The timer keeps its callback alive, with everything the callback uses. Stop it with `clearInterval`.", "টাইমার তার Callback-কে ধরে রাখে, সঙ্গে Callback যা যা ব্যবহার করে সব। `clearInterval` দিয়ে সেটি থামান।"],
    },
  ],
};
