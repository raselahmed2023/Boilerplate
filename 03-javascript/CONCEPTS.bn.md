# Pure JavaScript-এর ধারণাসমূহ

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

JavaScript পৃষ্ঠাকে মানুষের কাজে সাড়া দিতে শেখায়। এখানকার ধারণাগুলো একটি অনলাইন দোকান থেকে নেওয়া, যেখানে ক্রেতা পণ্য খোঁজেন, কার্টে যোগ করেন এবং কুপন ব্যবহার করেন। বেশির ভাগ কোডের নমুনা `src/` ফোল্ডার থেকে নেওয়া। `Console` লেখা নমুনাগুলো বাড়তি উদাহরণ।

<!-- contents -->
**প্রাথমিক স্তর:** [তথ্যের ধরন (Type)](#তথ্যের-ধরন-type) · [let, const ও Scope](#let-const-ও-scope) · [Function](#function) · [Template Literal](#template-literal) · [Array Method](#array-method) · [DOM পরিবর্তন করা](#dom-পরিবর্তন-করা) · [localStorage](#localstorage)

**মধ্যম স্তর:** [Closure](#closure) · [Destructuring](#destructuring) · [Spread ও Rest](#spread-ও-rest) · [Optional Chaining](#optional-chaining) · [Event Delegation](#event-delegation) · [ES Module](#es-module) · [Event Loop](#event-loop) · [Promise](#promise) · [fetch-এর সঙ্গে async/await](#fetch-এর-সঙ্গে-asyncawait) · [try/catch দিয়ে ত্রুটি সামলানো](#trycatch-দিয়ে-ত্রুটি-সামলানো) · [Debounce](#debounce)

**উচ্চতর স্তর:** [this ও bind](#this-ও-bind) · [Prototype ও Class](#prototype-ও-class) · [Iterator ও Generator](#iterator-ও-generator) · [অনুরোধ বাতিল করা ও সীমিত রাখা](#অনুরোধ-বাতিল-করা-ও-সীমিত-রাখা) · [Proxy ও Reflect](#proxy-ও-reflect) · [Memory Leak ও WeakMap](#memory-leak-ও-weakmap)
<!-- /contents -->

## তথ্যের ধরন (Type)
<!-- id: types; level: beginner -->

JavaScript-এ প্রতিটি মানের একটি ধরন থাকে:

| ধরন | উদাহরণ | যে কাজে লাগে |
|---|---|---|
| String | `"Floor rug"` | লেখা |
| Number | `850` | পূর্ণ ও দশমিক সংখ্যা |
| Boolean | `true`, `false` | হ্যাঁ বা না |
| `null` | `null` | ইচ্ছা করে ফাঁকা রাখা, যেমন "এখনো কুপন নেই" |
| `undefined` | `undefined` | এখনো কোনো মান দেওয়া হয়নি |
| Object | `{ name: "Floor rug", price: 2400 }` | নামসহ একাধিক মান একসঙ্গে |
| Array | `[850, 650]` | ক্রমে সাজানো তালিকা |

Array আসলে বিশেষ ধরনের Object, তাই `typeof [850]` লিখলে `"object"` পাওয়া যায়। Array কি না তা জানতে `Array.isArray()` ব্যবহার করুন।

দুটি মান তুলনা করতে `===` ব্যবহার করুন, কারণ এটি ধরনও মিলিয়ে দেখে। পুরোনো `==` আগে ধরন বদলে নেয়। তাই `0 == ""` লিখলে `true` পাওয়া যায়, যা সাধারণত কেউ চান না।

<!-- example -->
### বাস্তব উদাহরণ: জমা রাখা কার্ট যাচাই করা

ব্রাউজারে জমা রাখা তথ্য পুরোনো বা নষ্ট হতে পারে। তাই ব্যবহার করার আগে দোকানটি প্রতিটি অংশের ধরন যাচাই করে নেয়:

```js src/cart/storage.js
const isValidItem = (item) =>
  typeof item?.productId === "string" && Number.isInteger(item.quantity) && item.quantity > 0;
```

<!-- mistake -->
### সাধারণ ভুল: লেখার সঙ্গে সংখ্যা যোগ করা

ফর্মের ঘর থেকে সব সময় লেখা পাওয়া যায়, সংখ্যা নয়। তাই `"2" + 1` লিখলে `3` নয়, `"21"` পাওয়া যায়, কারণ `+` এখানে দুটি লেখা জুড়ে দেয়। আগে সংখ্যায় বদলে নিন: `Number("2") + 1`।

## let, const ও Scope
<!-- id: let-const-and-scope; level: beginner -->

`const` দিয়ে তৈরি নাম সব সময় একই মানকে নির্দেশ করে। `let` দিয়ে তৈরি নামের মান পরে বদলানো যায়। সাধারণভাবে `const` ব্যবহার করুন, আর মান সত্যিই বদলালে তবেই `let`। পুরোনো `var` এড়িয়ে চলুন, কারণ এটি কোডের ব্লক মানে না।

কোডের যে অংশে একটি নাম ব্যবহার করা যায়, সেটিই তার **Scope**। `let` ও `const` দিয়ে তৈরি নাম শুধু সবচেয়ে কাছের `{ }` বন্ধনীর ভেতরে কাজ করে। ভেতরের কোড বাইরের নাম ব্যবহার করতে পারে, কিন্তু বাইরের কোড ভেতরের নাম ব্যবহার করতে পারে না।

<!-- example -->
### বাস্তব উদাহরণ: সার্ভারের উত্তর ধরে রাখা

```js src/api/shop.js
let response;
try {
  response = await fetch(new URL(fileName, DATA_FOLDER), { signal: AbortSignal.timeout(TIMEOUT_MS) });
} catch (error) {
  throw new ApiError("We couldn't reach the shop. Check your connection.", { cause: error });
}
```

`response` নামটি `try` ব্লকের আগে লেখা হয়েছে, কারণ ব্লকের পরের কোডেও এটি লাগবে। এর মান পরে বসানো হয়, তাই এখানে `let` দরকার।

<!-- mistake -->
### সাধারণ ভুল: `const` দিলে Object আর বদলায় না ভাবা

`const` শুধু নামটিকে অন্য কিছুর সঙ্গে যুক্ত হতে বাধা দেয়। ভেতরের তথ্যকে সুরক্ষা দেয় না। তাই `const cart = []` লেখার পরও `cart.push(item)` কাজ করে।

## Function
<!-- id: functions; level: beginner -->

Function হলো নাম দেওয়া কিছু ধাপ, যা প্রয়োজনমতো বারবার চালানো যায়। এটি **Parameter** হিসেবে তথ্য নেয়, কাজ করে এবং `return` দিয়ে ফলাফল ফেরত দিতে পারে।

Function লেখার দুটি প্রচলিত উপায়:

- `function getTotal(price) { return price * 2; }`
- `const getTotal = (price) => price * 2;`, যাকে Arrow Function বলে

`{ }` ছাড়া লেখা ছোট Arrow Function নিজে থেকেই ফলাফল ফেরত দেয়। **Callback** হিসেবে এগুলো খুব সুবিধাজনক। Callback হলো এমন Function, যা অন্য কোডের হাতে তুলে দেওয়া হয় এবং পরে চালানো হয়।

Parameter-এর একটি প্রাথমিক মান দেওয়া যায়। Function চালানোর সময় সেটি বাদ পড়লে ওই মান ব্যবহৃত হয়।

<!-- example -->
### বাস্তব উদাহরণ: দাম সাজানোর একটিই জায়গা

```js src/utils/format-price.js
export const formatPrice = (amount) => `৳${amount.toLocaleString("en-IN")}`;
```

`formatPrice(125000)` লিখলে `৳1,25,000` পাওয়া যায়। পৃষ্ঠার সব দাম এই Function হয়ে আসে, তাই দাম দেখানোর ধরন বদলাতে চাইলে একটি জায়গায় বদলালেই চলে।

<!-- mistake -->
### সাধারণ ভুল: Function হাতে তুলে না দিয়ে তখনই চালিয়ে ফেলা

`button.addEventListener("click", updateCart())` লিখলে `updateCart` তখনই চলে যায় এবং শুধু তার ফলাফলটি পাঠানো হয়। বন্ধনী বাদ দিয়ে লিখুন: `button.addEventListener("click", updateCart)`।

## Template Literal
<!-- id: template-literals; level: beginner -->

Template Literal হলো ব্যাকটিক চিহ্নের ভেতরে লেখা String। `${ }`-এর ভেতরে যা থাকে, তার মান হিসাব করে লেখার মধ্যে বসিয়ে দেওয়া হয়। এটি একাধিক লাইনেও লেখা যায়।

`+` দিয়ে টুকরো টুকরো লেখা জোড়ার চেয়ে এটি পড়া সহজ, আর মাঝের ফাঁকা জায়গা বাদ পড়ার আশঙ্কাও কম।

<!-- example -->
### বাস্তব উদাহরণ: কতগুলো পণ্য বাকি আছে তা জানানো

```js src/cart/cart.js
throw new CartError(`${name}: only ${stock} in stock.`);
```

ঝুড়ির ক্ষেত্রে ক্রেতা দেখবেন "Storage basket: only 3 in stock."

<!-- mistake -->
### সাধারণ ভুল: ব্যবহারকারীর লেখা দিয়ে HTML তৈরি করা

`` list.innerHTML = `<li>${review}</li>` `` লিখলে কেউ মতামতের ঘরে HTML লিখে দিলে সেটিও চালু হয়ে যায়, এমনকি ক্ষতিকর কোডও। এই আক্রমণের নাম XSS। তাই পৃষ্ঠায় লেখা বসাতে `textContent` ব্যবহার করুন, যেমনটি এই প্রকল্পে করা হয়েছে।

## Array Method
<!-- id: array-methods; level: beginner -->

Array Method পুরো তালিকার ওপর নিজেই কাজ করে, তাই আলাদা করে লুপ লেখার দরকার খুব কমই হয়:

| Method | যা পাওয়া যায় |
|---|---|
| `map` | প্রতিটি উপাদান বদলে তৈরি নতুন Array |
| `filter` | শর্ত পূরণ করা উপাদানগুলোর নতুন Array |
| `find` | শর্ত পূরণ করা প্রথম উপাদান |
| `reduce` | সব উপাদান মিলিয়ে একটি মান, যেমন মোট দাম |
| `some`, `every` | `true` বা `false`: অন্তত একটি কি মেলে, নাকি সবগুলোই মেলে? |

এগুলোর কোনোটিই মূল Array বদলায় না।

<!-- example -->
### বাস্তব উদাহরণ: কার্টের মোট হিসাব

```js src/cart/pricing.js
const subtotal = lines.reduce((sum, { lineTotal }) => sum + lineTotal, 0);
```

`reduce` শুরু হয় `0` থেকে, তারপর প্রতিটি পণ্যের দাম যোগ করে। ৮৫০ টাকার দুটি ব্যাগ ও ২,৪০০ টাকার একটি গালিচা হলে হিসাবটি হয় ০ + ১,৭০০ + ২,৪০০ = ৪,১০০ টাকা।

<!-- mistake -->
### সাধারণ ভুল: `reduce`-এ শুরুর মান না দেওয়া

শেষের `0` না থাকলে ফাঁকা কার্টে ত্রুটি দেখা দেয়, কারণ শুরু করার মতো কোনো মান থাকে না। `reduce`-এ সব সময় একটি শুরুর মান দিন।

## DOM পরিবর্তন করা
<!-- id: dom-manipulation; level: beginner -->

DOM হলো ব্রাউজারের কাছে থাকা পৃষ্ঠার একটি জীবন্ত রূপ। JavaScript এটি পড়তে ও বদলাতে পারে, আর বদলালে পর্দাতেও সঙ্গে সঙ্গে তা দেখা যায়।

- `document.querySelector(".cart")` CSS Selector-এর সঙ্গে মেলে এমন প্রথম Element খুঁজে দেয়।
- `element.textContent` তার লেখা পড়ে বা বদলায়।
- `element.hidden = true` তাকে লুকিয়ে ফেলে।
- `element.append(child)` তার ভেতরে নতুন কিছু যোগ করে।
- `element.addEventListener("click", ...)` কিছু ঘটলে নির্দিষ্ট কোড চালায়।

যে অংশ বারবার লাগে, তার HTML একবার `<template>`-এর ভেতরে লিখে রাখুন। কপি না করা পর্যন্ত ব্রাউজার সেটি লুকিয়ে রাখে।

<!-- example -->
### বাস্তব উদাহরণ: পণ্যের কার্ডে তথ্য বসানো

```js src/ui/product-list.js
const card = template.content.cloneNode(true);

const picture = card.querySelector("img");
picture.src = image.src;
picture.alt = image.alt;

card.querySelector("h3").textContent = name;
card.querySelector(".product__text").textContent = description;
```

`cloneNode(true)` ভেতরের সবকিছুসহ নমুনাটির একটি কপি তৈরি করে। এরপর কোডটি সেই কপিতে একটি পণ্যের তথ্য বসিয়ে দেয়।

<!-- mistake -->
### সাধারণ ভুল: তৈরি হওয়ার আগেই Element খোঁজা

ব্রাউজার HTML পড়ার আগেই স্ক্রিপ্ট চললে `querySelector` থেকে `null` আসে এবং পরের লাইনে ত্রুটি হয়। `type="module"` দেওয়া স্ক্রিপ্ট নিজে থেকেই HTML-এর জন্য অপেক্ষা করে। অন্য স্ক্রিপ্টে `defer` যোগ করুন।

## localStorage
<!-- id: local-storage; level: beginner -->

`localStorage` ব্রাউজারে অল্প পরিমাণ লেখা জমা রাখে, যা ব্রাউজার বন্ধ করলেও থেকে যায়। প্রতিটি ওয়েবসাইটের জন্য আলাদা জায়গা থাকে।

- `localStorage.setItem(key, text)` তথ্য জমা রাখে।
- `localStorage.getItem(key)` তথ্য পড়ে, কিছু না থাকলে `null` দেয়।

এখানে শুধু লেখা রাখা যায়। তাই Object রাখার আগে `JSON.stringify()` দিয়ে লেখায় বদলে নিতে হয়, আর পড়ার সময় `JSON.parse()` দিয়ে আগের রূপে ফেরাতে হয়।

<!-- example -->
### বাস্তব উদাহরণ: পৃষ্ঠা নতুন করে খুললেও কার্ট থেকে যাওয়া

```js src/cart/storage.js
export function saveItems(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.warn("The cart could not be saved.", error);
  }
}
```

এখানে শুধু পণ্যের পরিচয় ও পরিমাণ জমা রাখা হয়, দাম নয়। তাই ক্রেতা এক সপ্তাহ পরে ফিরে এলেও সেদিনের সঠিক দামই দেখতে পান।

<!-- mistake -->
### সাধারণ ভুল: গোপন তথ্য জমা রাখা

পৃষ্ঠার যেকোনো স্ক্রিপ্ট `localStorage` পড়তে পারে। তাই পাসওয়ার্ড, কার্ডের নম্বর বা লগইনের টোকেন এখানে রাখবেন না।

## Closure
<!-- id: closures; level: intermediate -->

Closure হলো এমন Function, যা তৈরি হওয়ার সময় তার চারপাশে থাকা Variable-গুলো মনে রাখে, এমনকি বাইরের Function-এর কাজ শেষ হয়ে যাওয়ার পরেও।

এর সাহায্যে তথ্যকে সুরক্ষিত রাখা যায়। বাইরের কোড আপনার ফেরত দেওয়া Function ব্যবহার করতে পারে, কিন্তু তার পেছনের Variable-এ হাত দিতে পারে না।

<!-- example -->
### বাস্তব উদাহরণ: যে কার্ট ভুল করেও বদলানো যায় না

```js src/cart/cart.js
export function createCart(savedItems = []) {
  let items = [...savedItems];
  const listeners = [];

  function replaceItems(nextItems) {
    items = nextItems;
    listeners.forEach((listener) => listener());
  }
```

`createCart`-এর কাজ মুহূর্তেই শেষ হয়ে যায়, কিন্তু এর ফেরত দেওয়া Function-গুলো `items` মনে রাখে। সরাসরি বদলানোর মতো কোনো `cart.items` নেই। তাই প্রতিটি পরিবর্তন `setQuantity` হয়ে যায়, আর সেটি আগে মজুত যাচাই করে।

<!-- mistake -->
### সাধারণ ভুল: ভেতরের মূল Array-টিই ফেরত দেওয়া

`getItems` যদি সরাসরি `items` ফেরত দিত, তাহলে বাইরের কোড সেটি বদলে ফেলতে পারত। তাই কার্টটি কপি ফেরত দেয়: `items.map((item) => ({ ...item }))`।

## Destructuring
<!-- id: destructuring; level: intermediate -->

Destructuring এক ধাপেই Object বা Array থেকে মান বের করে সেগুলোর নাম দেয়।

- Object থেকে নাম ধরে: `const { name, price } = product;`
- Array থেকে অবস্থান ধরে: `const [first, second] = products;`

Function-এর Parameter-এও এটি ব্যবহার করা যায়। তখন এক নজরেই বোঝা যায়, Function-টির কোন তথ্যগুলো দরকার।

<!-- example -->
### বাস্তব উদাহরণ: শুধু প্রয়োজনীয় অংশ নেওয়া

```js src/ui/product-list.js
export function searchProducts(products, query) {
  const text = query.trim().toLowerCase();
  return products.filter(({ name, description }) => `${name} ${description}`.toLowerCase().includes(text));
}
```

`{ name, description }` দেখেই বোঝা যায়, খোঁজার সময় দাম বা মজুত বিবেচনায় নেওয়া হয় না।

<!-- mistake -->
### সাধারণ ভুল: না-ও থাকতে পারে এমন মান থেকে তথ্য বের করা

`const { price } = undefined` লিখলে ত্রুটি হয়ে প্রোগ্রাম থেমে যায়। মান না থাকার সম্ভাবনা থাকলে একটি বিকল্প দিন: `const { price } = product ?? {}`।

## Spread ও Rest
<!-- id: spread-and-rest; level: intermediate -->

দুটিই তিনটি বিন্দু দিয়ে লেখা হয়, কিন্তু কাজ একেবারে উল্টো:

- **Spread** খুলে ছড়িয়ে দেয়: `[...items, newItem]` লিখলে `items`-এর সবকিছুর সঙ্গে আরও একটি উপাদান নিয়ে নতুন Array তৈরি হয়।
- **Rest** একত্র করে: `(...args)` লিখলে Function-এ পাঠানো সব মান একটি Array-তে জমা হয়।

মূল তথ্যে হাত না দিয়ে পরিবর্তন আনতে Spread খুব কাজের। বদলে নেওয়া একটি কপি তৈরি করুন, তাহলে মূল তথ্য ব্যবহার করা অন্য কোডে কোনো গোলমাল হবে না।

<!-- example -->
### বাস্তব উদাহরণ: একটি পণ্যের পরিমাণ বদলানো

```js src/cart/cart.js
replaceItems(items.map((item) => (item.productId === id ? { ...item, quantity } : item)));
```

যে পণ্যটি মেলে, তার জন্য `{ ...item, quantity }` সব তথ্য কপি করে শুধু পরিমাণটি বদলে দেয়। বাকি পণ্যগুলো যেমন ছিল তেমনই থাকে।

<!-- mistake -->
### সাধারণ ভুল: ভেতরের সবকিছু কপি হয়েছে ভাবা

Spread শুধু প্রথম স্তরটি কপি করে। `const copy = { ...product }` লেখার পরও `copy.image` ও `product.image` একই Object থাকে। সম্পূর্ণ আলাদা কপি চাইলে `structuredClone(product)` ব্যবহার করুন।

## Optional Chaining
<!-- id: optional-chaining; level: intermediate -->

আগের জিনিসটি থাকলে তবেই `?.` তার ভেতরের মান পড়ে। সেটি `null` বা `undefined` হলে ত্রুটি না দেখিয়ে `undefined` দেয়।

এর সঙ্গে প্রায়ই `??` ব্যবহার করা হয়। বাঁ দিকের মান `null` বা `undefined` হলে এটি একটি বিকল্প মান দেয়।

<!-- example -->
### বাস্তব উদাহরণ: কার্টে পণ্যটি কতগুলো আছে?

```js src/cart/cart.js
function getQuantity(productId) {
  return items.find((item) => item.productId === productId)?.quantity ?? 0;
}
```

পণ্যটি কার্টে না থাকলে `find` থেকে `undefined` আসে। তখন `?.` ত্রুটি হতে দেয় না, আর `??` অনুপস্থিত পরিমাণের জায়গায় `0` বসিয়ে দেয়।

<!-- mistake -->
### সাধারণ ভুল: `??`-এর জায়গায় `||` ব্যবহার করা

`||` চিহ্নটি `0` ও ফাঁকা লেখাকেও বদলে দেয়। `stock || 10` লিখলে মজুত শেষ হয়ে যাওয়া পণ্যের `0`-এর জায়গায় 10 দেখাবে। `stock ?? 10` লিখলে `0` ঠিক থাকে।

## Event Delegation
<!-- id: event-delegation; level: intermediate -->

কোনো Element-এ ক্লিক করলে সেই ঘটনার খবর তার বাইরের Element-গুলোতেও একে একে পৌঁছে যায়। একে Bubbling বলে। **Event Delegation** পদ্ধতিতে বাইরের Element-এ একটি মাত্র Listener বসিয়ে দেখা হয় ভেতরের কোনটিতে ক্লিক করা হয়েছে।

এর দুটি সুবিধা। একশটি বোতামের জন্যও একটি Listener যথেষ্ট, আর পরে যোগ হওয়া বোতামও বাড়তি কোড ছাড়াই কাজ করে।

<!-- example -->
### বাস্তব উদাহরণ: কার্টে যোগ করার সব বোতাম

```js src/main.js
productList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-product-id]");
  if (!button) return;

  const product = findProduct(button.dataset.productId);
  tryChange(() => cart.add(product), `${product.name} added to your cart.`);
});
```

ক্লিক করা জায়গা থেকে ওপরের দিকে গিয়ে `closest()` বোতামটি খুঁজে বের করে। বোতামটি কোন পণ্যের, তা জানায় `data-product-id` Attribute। পণ্য খোঁজার পর কার্ডগুলো নতুন করে তৈরি হয়, তবু এই Listener আগের মতোই কাজ করে।

<!-- mistake -->
### সাধারণ ভুল: সরাসরি `event.target` যাচাই করা

বোতামের ভেতরে ছবি থাকলে `event.target` হতে পারে সেই ছবি, বোতামটি নয়। `closest("button")` দুই ক্ষেত্রেই বোতামটি খুঁজে দেয়।

## ES Module
<!-- id: es-modules; level: intermediate -->

Module হলো নিজস্ব Scope থাকা একটি ফাইল। `export` লেখা অংশগুলোই শুধু অন্য ফাইল ব্যবহার করতে পারে, আর তার জন্য সেখানে `import` লিখতে হয়।

ছোট ছোট Module বোঝা, পরীক্ষা করা ও আবার ব্যবহার করা সহজ। এই প্রকল্পের `cart/` ফোল্ডারের ফাইলগুলো পৃষ্ঠা সম্পর্কে কিছুই জানে না। তাই ব্রাউজার ছাড়াই সেগুলো পরীক্ষা করা যায়।

HTML-এ `<script type="module" src="src/main.js"></script>` লিখে প্রথম Module লোড করুন। বাকিগুলো ব্রাউজার নিজেই খুঁজে নেয়।

<!-- example -->
### বাস্তব উদাহরণ: মূল ফাইলের শুরু

```js src/main.js
import { fetchShopData, ApiError } from "./api/shop.js";
import { createCart, fitToStock, CartError } from "./cart/cart.js";
import { calculateTotals, findCoupon, getCartLines, CouponError } from "./cart/pricing.js";
```

এই লাইনগুলো সূচিপত্রের মতো কাজ করে। কোন অংশ কোন ফাইল থেকে এসেছে, তা এখানেই দেখা যায়।

<!-- mistake -->
### সাধারণ ভুল: `.js` বাদ দেওয়া বা ফাইলটি সরাসরি খোলা

ব্রাউজারে শেষের অংশসহ পুরো পথ লিখতে হয়: `./cart/cart.js`। আবার ফাইলে দুইবার ক্লিক করে পৃষ্ঠা খুললে Module লোড হয় না। তাই একটি লোকাল সার্ভার ব্যবহার করুন।

## Event Loop
<!-- id: event-loop; level: intermediate -->

পৃষ্ঠার JavaScript একবারে একটি কাজই করে। সার্ভারের জন্য অপেক্ষা করার মতো ধীর কাজগুলো চলে পেছনে। কাজ শেষ হলে তার Callback একটি সারিতে গিয়ে দাঁড়ায়।

**Event Loop** সেই সারি থেকে পরের কাজটি তুলে নেয়, তবে চলমান কোড শেষ হলে তবেই:

1. চলমান কোড শেষ পর্যন্ত চালায়।
2. অপেক্ষায় থাকা Promise-এর সব Callback চালায়।
3. পরের কাজটি নেয়, যেমন একটি টাইমার বা ক্লিক।

দুটি কাজের মাঝে ব্রাউজার পর্দা হালনাগাদ করে।

<!-- example -->
### বাস্তব উদাহরণ: দোকানের পৃষ্ঠায় কোনটি আগে ঘটে

```js Console
console.log("1. Show the loading message");

setTimeout(() => console.log("4. Hide the old message"), 0);

Promise.resolve(850).then((price) => console.log(`3. Price ready: ৳${price}`));

console.log("2. Let the customer type");
```

সংখ্যাগুলো দেখাচ্ছে কোন লেখাটি কখন আসবে। টাইমারের সময় `0` হলেও সেটি চলমান কোড ও Promise শেষ হওয়া পর্যন্ত অপেক্ষা করে।

<!-- mistake -->
### সাধারণ ভুল: লম্বা কাজ চালিয়ে পৃষ্ঠা আটকে ফেলা

একটি লম্বা লুপ চলার সময় ব্রাউজার ক্লিকে সাড়া দিতে পারে না, পর্দাও হালনাগাদ করতে পারে না। বড় কাজকে ছোট ছোট ভাগে ভাগ করুন, অথবা Web Worker-এ পাঠিয়ে দিন।

## Promise
<!-- id: promises; level: intermediate -->

যে ফলাফল পরে আসবে, Promise তার প্রতিনিধি হয়ে থাকে। এর তিনটি অবস্থা:

- **pending**: এখনো অপেক্ষা চলছে
- **fulfilled**: কাজ সফল হয়েছে, মান পাওয়া গেছে
- **rejected**: কাজ ব্যর্থ হয়েছে, ত্রুটি পাওয়া গেছে

ফলাফল পেলে কী করতে হবে তা `.then()` ও `.catch()` দিয়ে বলা যায়। আবার `await` লিখে অপেক্ষাও করা যায়, যা পরের অংশে ব্যাখ্যা করা হয়েছে।

`Promise.all()` একসঙ্গে কয়েকটি Promise-এর জন্য অপেক্ষা করে। একটি ব্যর্থ হলে পুরো দলটিই ব্যর্থ হয়।

<!-- example -->
### বাস্তব উদাহরণ: দুটি ফাইল একসঙ্গে আনা

```js src/api/shop.js
const [products, deliveryAreas] = await Promise.all([
  fetchJson("products.json"),
  fetchJson("delivery-areas.json"),
]);
```

দুটি অনুরোধ একসঙ্গে শুরু হয়। প্রতিটিতে এক সেকেন্ড লাগলে মোট অপেক্ষা হয় প্রায় এক সেকেন্ড, দুই সেকেন্ড নয়।

<!-- mistake -->
### সাধারণ ভুল: একটি ব্যর্থ হলেও চলে এমন কাজে `Promise.all` ব্যবহার করা

পরামর্শের তালিকা না এলেও মূল পণ্যগুলো দেখা যাওয়া উচিত। এমন বাড়তি অংশের জন্য `Promise.allSettled()` ব্যবহার করুন। এটি সবগুলোর জন্য অপেক্ষা করে এবং কোনটি সফল আর কোনটি ব্যর্থ, তা জানিয়ে দেয়।

## fetch-এর সঙ্গে async/await
<!-- id: async-await-with-fetch; level: intermediate -->

`fetch()` সার্ভারের কাছে তথ্য চায় এবং একটি Promise ফেরত দেয়। Promise শেষ না হওয়া পর্যন্ত `await` ওই Function-টিকে থামিয়ে রাখে, তবে পৃষ্ঠার বাকি অংশ চলতে থাকে। `async` লেখা Function-এর ভেতরে অথবা Module-এর একেবারে বাইরের স্তরে `await` ব্যবহার করা যায়।

`async` Function সব সময় Promise ফেরত দেয়। তাই যেখান থেকে সেটি চালানো হয়, সেখানেও `await` লাগে।

সার্ভারের উত্তর দুই ধাপে আসে। প্রথমে আসে অবস্থা, তারপর মূল তথ্য, যা `response.json()` দিয়ে পড়তে হয়।

<!-- example -->
### বাস্তব উদাহরণ: দোকানের উত্তর যাচাই করা

```js src/api/shop.js
if (!response.ok) {
  throw new ApiError(`The shop has a problem right now (error ${response.status}).`);
}
return response.json();
```

অবস্থার সংখ্যা ২০০ থেকে ২৯৯-এর মধ্যে হলে, অর্থাৎ কাজ সফল হলে তবেই `response.ok`-এর মান `true` হয়। অনুরোধটির একটি সময়সীমাও আছে, `AbortSignal.timeout(TIMEOUT_MS)`। তাই ইন্টারনেট ধীর হলেও ক্রেতাকে অনন্তকাল অপেক্ষা করতে হয় না।

<!-- mistake -->
### সাধারণ ভুল: ত্রুটির পৃষ্ঠা এলে `fetch` ব্যর্থ হয় ভাবা

কোনো উত্তরই না এলে তবেই `fetch` ব্যর্থ হয়। "404 Not Found" পৃষ্ঠাও একটি উত্তর। তাই `response.ok` যাচাই না করলে আপনার কোড ত্রুটির পৃষ্ঠাকেই পণ্যের তথ্য ভেবে বসবে।

## try/catch দিয়ে ত্রুটি সামলানো
<!-- id: error-handling; level: intermediate -->

কিছু ত্রুটি আপনার নিয়ন্ত্রণের বাইরে, যেমন ইন্টারনেট সংযোগ চলে যাওয়া। `try/catch` থাকলে পৃষ্ঠা থেমে না গিয়ে সমস্যাটি সামলে নিতে পারে।

- `try`-এর ভেতরে থাকে এমন কোড, যা ব্যর্থ হতে পারে।
- `catch` শুধু ব্যর্থ হলেই চলে।
- `finally` দুই ক্ষেত্রেই চলে, তাই শেষের গোছানোর কাজের জন্য আদর্শ।

`throw` দিয়ে নিজেও সমস্যা জানানো যায়। নিজের তৈরি Error Class থাকলে `catch` বুঝতে পারে সমস্যাটি প্রত্যাশিত, নাকি কোডের আসল ভুল।

<!-- example -->
### বাস্তব উদাহরণ: দোকান খোলা

```js src/main.js
try {
  openShop(await fetchShopData());
} catch (error) {
  console.error(error);
  loadError.querySelector("p").textContent =
    error instanceof ApiError ? error.message : "Something went wrong. Please try again.";
  loadError.hidden = false;
} finally {
  loading.hidden = true;
}
```

ক্রেতা একটি স্পষ্ট বার্তা ও আবার চেষ্টা করার বোতাম দেখেন। ডেভেলপার বিস্তারিত তথ্য পান কনসোলে। আর অপেক্ষার লেখাটি দুই ক্ষেত্রেই সরে যায়।

<!-- mistake -->
### সাধারণ ভুল: `catch` ফাঁকা রাখা

`catch {}` লিখলে সমস্যাটি সবার কাছ থেকেই লুকিয়ে যায়। পৃষ্ঠা কাজ করে না, অথচ কেউ কারণ জানতে পারেন না। অন্তত ত্রুটিটি কনসোলে লিখে রাখুন, আর ব্যবহারকারীর ওপর প্রভাব পড়লে তাঁকেও জানান।

## Debounce
<!-- id: debounce; level: intermediate -->

কিছু ঘটনা খুব দ্রুত বারবার ঘটে। "basket" লিখতে গেলে ছয়বার `input` ঘটনা তৈরি হয়। **Debounce** এগুলো থামা পর্যন্ত অপেক্ষা করে, তারপর আপনার কোড একবার চালায়।

এতে ব্রাউজারের কাজ কমে। প্রতিবার খোঁজার সময় সার্ভারে অনুরোধ গেলে সার্ভারের কাজও কমে।

<!-- example -->
### বাস্তব উদাহরণ: পণ্য খোঁজা

```js src/utils/debounce.js
export function debounce(callback, delay) {
  let timer;

  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => callback(...args), delay);
  };
}
```

প্রতিবার কিবোর্ডে চাপ দিলে আগের টাইমার বাতিল হয়ে নতুন টাইমার শুরু হয়। ক্রেতা ২৫০ মিলিসেকেন্ড থামলে তবেই খোঁজার কাজ চলে। এটি Closure-এরও উদাহরণ, কারণ ফেরত দেওয়া Function-টি `timer` মনে রাখে।

<!-- mistake -->
### সাধারণ ভুল: প্রতিবার নতুন করে Debounce তৈরি করা

`input.addEventListener("input", () => debounce(search, 250)())` লিখলে প্রতি চাপেই নতুন টাইমার তৈরি হয়, ফলে আগেরটি কখনো বাতিল হয় না। বাইরে একবার তৈরি করে রাখুন এবং প্রতিবার সেটিই ব্যবহার করুন।

## this ও bind
<!-- id: this-and-bind; level: advanced -->

`this`-এর মান Function কোথায় লেখা হয়েছে তার ওপর নির্ভর করে না। নির্ভর করে **Function-টি কীভাবে চালানো হচ্ছে** তার ওপর:

| যেভাবে চালানো হয় | `this`-এর মান |
|---|---|
| `offer.tick()` | `offer`, অর্থাৎ ডটের আগের Object |
| `tick()` | Module-এ `undefined` |
| `tick.call(offer)` | আপনি যে Object দেন |
| `new Offer()` | নতুন তৈরি হওয়া Object |

Arrow Function-এর নিজের কোনো `this` নেই। সেটি আশপাশের কোডের `this` ব্যবহার করে। `bind()` একটি Function-এর এমন একটি কপি ফেরত দেয়, যার `this` আর বদলানো যায় না।

<!-- example -->
### বাস্তব উদাহরণ: সময় গোনার ঘড়ি, যা নিজের Object হারায় না

```js Console
class Countdown {
  seconds = 3;

  tick() {
    this.seconds -= 1;
    console.log(`The offer ends in ${this.seconds}`);
  }
}

const offer = new Countdown();
setTimeout(() => offer.tick(), 1000);
setTimeout(offer.tick.bind(offer), 2000);
```

দুটি টাইমারই কাজ করে। প্রথমটি `tick` চালায় ডটের আগে `offer` রেখে, আর দ্বিতীয়টি পায় `offer`-এর সঙ্গে বাঁধা একটি কপি। `setTimeout(offer.tick, 1000)` লিখলে টাইমার শুধু Function-টি পেত, আর `this` তখন ওই অফারটি থাকত না।

<!-- mistake -->
### সাধারণ ভুল: Method হিসেবে Arrow Function লেখা

`const cart = { total: 850, show: () => this.total }` লিখলে `this` আর কার্টটি নয়, কারণ Arrow Function সেটি নেয় Object-এর বাইরে থেকে। সাধারণ Method লিখুন: `show() { return this.total; }`।

## Prototype ও Class
<!-- id: prototypes-and-classes; level: advanced -->

প্রতিটি Object আড়ালে আরেকটি Object-এর সঙ্গে যুক্ত থাকে। সেটিই তার **Prototype**। Object-এ যে Property নেই তা চাইলে JavaScript আগে Prototype-এ খোঁজে, তারপর সেই Prototype-এর Prototype-এ, এভাবে চলতে থাকে। এই পথের নাম **Prototype Chain**। এ কারণেই সব Array-তে `map` Method পাওয়া যায়।

`class` দিয়ে এই ব্যবস্থাটি গুছিয়ে লেখা যায়:

- `this.price`-এর মতো Field প্রতিটি Object-এর নিজস্ব।
- Method থাকে একটিই, Prototype-এর ভেতরে, আর সব Object সেটি ভাগ করে ব্যবহার করে।
- `extends` একটি Prototype-এর পেছনে আরেকটি জুড়ে দেয়।
- `#` দিয়ে শুরু হওয়া Field গোপন। শুধু Class-এর ভেতরের কোড সেটি ব্যবহার করতে পারে।

<!-- example -->
### বাস্তব উদাহরণ: ডাউনলোড করার পণ্য

```js Console
class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  label() {
    return `${this.name}: ৳${this.price}`;
  }
}

class Download extends Product {
  label() {
    return `${super.label()} (download)`;
  }
}

const pattern = new Download("Sewing pattern", 120);
console.log(pattern.label()); // Sewing pattern: ৳120 (download)
```

`pattern`-এর নিজের কোনো `label` নেই। JavaScript সেটি খুঁজে পায় `Download.prototype`-এ, আর `super.label()` আরও এক ধাপ পেছনে গিয়ে `Product.prototype`-এরটি চালায়।

<!-- mistake -->
### সাধারণ ভুল: JavaScript-এর নিজস্ব Type-এ Method যোগ করা

`Array.prototype.last = function () { … }` লিখলে পৃষ্ঠার সব Array বদলে যায়, অন্যদের লেখা কোডেরগুলোও। পরে JavaScript-এ একই নামের Method এলে দুটির একটি আর কাজ করবে না। এর বদলে সাধারণ একটি Function লিখুন।

## Iterator ও Generator
<!-- id: iterators-and-generators; level: advanced -->

Array, লেখা ও Map নিয়ে `for...of` চালানো যায়, কারণ এগুলো সবই **Iterable**। এরা একটি **Iterator** দেয়। সেটি এমন একটি Object, যার `next()` Method প্রতিবার একটি করে মান ফেরত দেয়।

Iterator লেখার সবচেয়ে সহজ উপায় হলো **Generator**। এটি শুরু হয় `function*` দিয়ে। প্রতিটি `yield` একটি মান দেয়, তারপর পরের মান না চাওয়া পর্যন্ত Function-টি থেমে থাকে। অর্থাৎ মান তৈরি হয় শুধু দরকারের সময়, তাই তালিকাটি অসীমও হতে পারে।

`async function*` দুটি মানের মাঝখানে অপেক্ষাও করতে পারে। এর মানগুলো পড়তে হয় `for await...of` দিয়ে।

<!-- example -->
### বাস্তব উদাহরণ: পাতায় পাতায় আসা অর্ডার

```js Console
async function* allOrders(loadPage) {
  let page = 1;
  while (page) {
    const { orders, nextPage } = await loadPage(page);
    yield* orders;
    page = nextPage;
  }
}

for await (const order of allOrders(loadPage)) {
  if (order.total >= 5000) {
    console.log(`First large order: ${order.id}`);
    break;
  }
}
```

লুপটির কাছে সব অর্ডার মিলে একটিই লম্বা তালিকা, পাতার কথা সে জানেই না। `break`-এর পর বাকি পাতাগুলো আর লোড হয় না।

<!-- mistake -->
### সাধারণ ভুল: একই Generator দুবার পড়া

`const ids = makeIds()` লেখার পর প্রথম `[...ids]` থেকে সব মান পাওয়া যায়, কিন্তু দ্বিতীয়বার আসে ফাঁকা Array, কারণ Generator-টি ততক্ষণে শেষ। `makeIds()` আবার চালান, অথবা মানগুলো একটি Array-তে রেখে দিন।

## অনুরোধ বাতিল করা ও সীমিত রাখা
<!-- id: cancelling-requests; level: advanced -->

আপনি যে ক্রমে অনুরোধ পাঠান, সার্ভারের উত্তর সব সময় সেই ক্রমে আসে না। একে বলে **Race Condition**। এতে নতুন ফলাফলের জায়গায় পুরোনো ফলাফল দেখা যেতে পারে।

এর সমাধান `AbortController`। এর `signal` দিতে হয় `fetch`-কে, আর `abort()` চালালে অনুরোধটি বাতিল হয়। `AbortSignal.timeout(5000)` এমন একটি Signal দেয়, যা পাঁচ সেকেন্ড পর নিজেই বাতিল করে।

একসঙ্গে খুব বেশি অনুরোধ পাঠানোও একটি সমস্যা। `Promise.all` সবগুলোর জন্য অপেক্ষা করে, কিন্তু কোনোটিকে আটকে রাখে না। তালিকা লম্বা হলে কয়েকটি **Worker** রাখুন, যারা একটির পর একটি কাজ তুলে নেবে।

<!-- example -->
### বাস্তব উদাহরণ: শুধু শেষ খোঁজাটির ফলাফল

```js Console
let current;

async function search(query) {
  current?.abort();
  current = new AbortController();

  const address = `/api/products?q=${encodeURIComponent(query)}`;
  const response = await fetch(address, { signal: current.signal });
  return response.json();
}
```

ক্রেতা প্রথমে "ba", তারপর "bag" লিখলেন। দ্বিতীয়বার Function-টি চললে প্রথম অনুরোধ বাতিল হয়। তাই "ba"-এর উত্তর দেরিতে এলেও "bag"-এর ফলাফল মুছে যায় না।

<!-- mistake -->
### সাধারণ ভুল: বাতিল করা অনুরোধকে ব্যর্থতা হিসেবে দেখানো

`abort()` চালালে `fetch` একটি ত্রুটি দেয়, যার নাম `AbortError`। এটি আপনি নিজেই চেয়েছেন, তাই কোনো বার্তা দেখাবেন না: `if (error.name === "AbortError") return;`। সময় শেষ হয়ে গেলে নামটি হয় `TimeoutError`, আর সেটি ক্রেতাকে জানানো উচিত।

## Proxy ও Reflect
<!-- id: proxy-and-reflect; level: advanced -->

**Proxy** একটি Object-এর সামনে দাঁড়িয়ে থাকে। কেউ কোনো Property পড়লে বা বদলালে আগে আপনার লেখা একটি Function চলে। এমন Function-কে বলে **Trap**। Property পড়ার সময় চলে `get`, আর বদলানোর সময় `set`।

Proxy না থাকলে যা হতো, `Reflect` ঠিক সেটিই করে। তাই Trap সাধারণত আগে নিজের কাজ করে, তারপর একই নামের `Reflect` Method চালায়।

তথ্য বদলালে পৃষ্ঠা নতুন করে আঁকতে Vue এই কৌশল ব্যবহার করে। নিজের কোডে Proxy খুব কমই লাগে, তবে এটি জানলে এমন লাইব্রেরি কীভাবে কাজ করে তা বোঝা যায়।

<!-- example -->
### বাস্তব উদাহরণ: প্রতিটি পরিবর্তন জানায় এমন কার্ট

```js Console
function watch(target, onChange) {
  return new Proxy(target, {
    set(object, key, value, receiver) {
      const worked = Reflect.set(object, key, value, receiver);
      onChange(key, value);
      return worked;
    },
  });
}

const cart = watch({ count: 0 }, (key, value) => console.log(`${key} is now ${value}`));
cart.count += 1; // count is now 1
```

শেষ লাইনটি দেখতে সাধারণ পরিবর্তনের মতো, কিন্তু Trap সেটি ধরে ফেলে। পরিবর্তন সফল হলে `set`-কে `true` ফেরত দিতে হয়। না দিলে Module-এর ভেতরে TypeError হয়।

<!-- mistake -->
### সাধারণ ভুল: মূল Object-টি সরাসরি বদলানো

যে কাজ Proxy-র ভেতর দিয়ে যায়, সে শুধু সেটিই দেখে। অন্য কোনো কোডের হাতে মূল Object-টি থাকলে এবং সেটি বদলালে কোনো Trap চলে না। Object-এর ভেতরে থাকা অন্য Object-এর বেলায়ও একই কথা, যদি না সেগুলোর জন্যও আলাদা Proxy বানান।

## Memory Leak ও WeakMap
<!-- id: memory-and-weakmap; level: advanced -->

JavaScript নিজেই মেমোরি খালি করে। প্রোগ্রাম যে Object-এর কাছে আর পৌঁছাতে পারে না, **Garbage Collector** সেটি মুছে ফেলে। যে Object আর দরকার নেই, অথচ এখনো কোনো কিছু সেটিকে ধরে রেখেছে, তাকেই বলে **Memory Leak**।

সাধারণ তিনটি কারণ:

- এমন তালিকা বা Map, যা শুধু বড়ই হতে থাকে
- এমন টাইমার, যা কেউ `clearInterval` দিয়ে থামায় না
- `window` বা `document`-এর এমন Listener, যা পৃষ্ঠা থেকে সরানো কোনো অংশ এখনো ব্যবহার করে

প্রথম সমস্যাটিতে **WeakMap** কাজে লাগে। এর Key হয় Object, আর WeakMap সেগুলোকে মেমোরিতে ধরে রাখে না। Key হারিয়ে গেলে তার তথ্যও চলে যায়।

<!-- example -->
### বাস্তব উদাহরণ: পৃষ্ঠার পণ্যগুলো নিয়ে টুকে রাখা তথ্য

```js Console
const details = new WeakMap();

function detailsOf(card) {
  if (!details.has(card)) details.set(card, { openedAt: new Date(), clicks: 0 });
  return details.get(card);
}

document.addEventListener("click", (event) => {
  const card = event.target.closest(".product");
  if (card) detailsOf(card).clicks += 1;
});
```

খোঁজার ফলে কোনো পণ্যের কার্ড পৃষ্ঠা থেকে সরে গেলে সেটিকে আর কেউ ধরে রাখে না। তখন ব্রাউজার কার্ড ও তার তথ্য দুটিই মুছে ফেলতে পারে। সাধারণ Map হলে একবার দেখা দেওয়া প্রতিটি কার্ডই জমা থাকত।

<!-- mistake -->
### সাধারণ ভুল: WeakMap-কে তালিকা হিসেবে ব্যবহার করা

WeakMap-এর কোনো `size` নেই, আর এর ওপর লুপও চালানো যায় না, কারণ তথ্য যেকোনো সময় মুছে যেতে পারে। লেখা বা সংখ্যাও Key হতে পারে না। এসব দরকার হলে Map ব্যবহার করুন এবং পুরোনো তথ্য নিজেই মুছুন।
