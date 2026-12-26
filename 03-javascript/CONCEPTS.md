# Pure JavaScript concepts

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

JavaScript makes a page respond to people. These concepts come from an online shop where customers search products, fill a cart and use a coupon. Most code samples are from the `src/` folder. Those marked `Console` are extra examples.

<!-- contents -->
**Beginner:** [Types](#types) · [let, const and Scope](#let-const-and-scope) · [Functions](#functions) · [Template Literals](#template-literals) · [Array Methods](#array-methods) · [DOM Manipulation](#dom-manipulation) · [localStorage](#localstorage)

**Intermediate:** [Closures](#closures) · [Destructuring](#destructuring) · [Spread and Rest](#spread-and-rest) · [Optional Chaining](#optional-chaining) · [Event Delegation](#event-delegation) · [ES Modules](#es-modules) · [Event Loop](#event-loop) · [Promises](#promises) · [async/await with fetch](#asyncawait-with-fetch) · [try/catch Error Handling](#trycatch-error-handling) · [Debounce](#debounce)

**Advanced:** [this and bind](#this-and-bind) · [Prototypes and Classes](#prototypes-and-classes) · [Iterators and Generators](#iterators-and-generators) · [Cancelling and Limiting Requests](#cancelling-and-limiting-requests) · [Proxy and Reflect](#proxy-and-reflect) · [Memory Leaks and WeakMap](#memory-leaks-and-weakmap)
<!-- /contents -->

## Types
<!-- id: types; level: beginner -->

Every value in JavaScript has a type:

| Type | Example | Used for |
|---|---|---|
| String | `"Floor rug"` | Text |
| Number | `850` | Whole and decimal numbers |
| Boolean | `true`, `false` | Yes or no |
| `null` | `null` | Empty on purpose, such as "no coupon yet" |
| `undefined` | `undefined` | Not set |
| Object | `{ name: "Floor rug", price: 2400 }` | Several named values together |
| Array | `[850, 650]` | A list in order |

An array is a special kind of object, so `typeof [850]` gives `"object"`. Use `Array.isArray()` to recognize one.

Compare values with `===`, which checks the type as well. The older `==` converts types first, so `0 == ""` is `true`, which is rarely what you want.

<!-- example -->
### Real-world example: checking a saved cart

Data saved in the browser can be old or damaged. Before using an item, the shop checks the type of each part:

```js src/cart/storage.js
const isValidItem = (item) =>
  typeof item?.productId === "string" && Number.isInteger(item.quantity) && item.quantity > 0;
```

<!-- mistake -->
### Common mistake: adding a number to text

Form fields always give you text. `"2" + 1` is `"21"`, not `3`, because `+` joins text. Convert first: `Number("2") + 1`.

## let, const and Scope
<!-- id: let-const-and-scope; level: beginner -->

`const` creates a name that always points to the same value. `let` creates one you can change later. Use `const` by default and `let` only when the value really changes. Avoid the older `var`, which ignores blocks.

**Scope** is the part of the code where a name can be used. Names made with `let` and `const` exist only inside the nearest pair of curly braces `{ }`. Inner code can use outer names, but not the other way round.

<!-- example -->
### Real-world example: keeping a reply from the server

```js src/api/shop.js
let response;
try {
  response = await fetch(new URL(fileName, DATA_FOLDER), { signal: AbortSignal.timeout(TIMEOUT_MS) });
} catch (error) {
  throw new ApiError("We couldn't reach the shop. Check your connection.", { cause: error });
}
```

`response` is declared before the `try` block because the code after the block needs it too. It gets its value later, so it must be `let`.

<!-- mistake -->
### Common mistake: thinking `const` freezes an object

`const` stops you from pointing the name at something else. It doesn't protect what is inside: after `const cart = []`, `cart.push(item)` still works.

## Functions
<!-- id: functions; level: beginner -->

A function is a named set of steps you can run whenever you need it. It takes **parameters**, does its work and can **return** a result.

There are two common forms:

- `function getTotal(price) { return price * 2; }`
- `const getTotal = (price) => price * 2;`, called an arrow function

A short arrow function without curly braces returns its result by itself. Arrow functions are handy as **callbacks**: functions you hand to other code to run later.

A parameter can have a default value, used when the caller leaves it out.

<!-- example -->
### Real-world example: one place that formats prices

```js src/utils/format-price.js
export const formatPrice = (amount) => `৳${amount.toLocaleString("en-IN")}`;
```

`formatPrice(125000)` returns `৳1,25,000`. Every price on the page goes through this function, so changing the format takes one edit.

<!-- mistake -->
### Common mistake: calling a function instead of handing it over

`button.addEventListener("click", updateCart())` runs `updateCart` immediately and passes on its result. Leave out the brackets: `button.addEventListener("click", updateCart)`.

## Template Literals
<!-- id: template-literals; level: beginner -->

A template literal is text between backticks. Anything inside `${ }` is worked out and placed into the text. It can also span several lines.

It is easier to read than joining pieces with `+`, and you are less likely to forget a space.

<!-- example -->
### Real-world example: telling the customer how many are left

```js src/cart/cart.js
throw new CartError(`${name}: only ${stock} in stock.`);
```

For the storage basket, the customer sees "Storage basket: only 3 in stock."

<!-- mistake -->
### Common mistake: building HTML from user text

`` list.innerHTML = `<li>${review}</li>` `` runs any HTML that someone typed into their review, including harmful code. This attack is called XSS. Put text on the page with `textContent` instead, as this project does.

## Array Methods
<!-- id: array-methods; level: beginner -->

Array methods work through a list for you, so you rarely need to write a loop:

| Method | What it gives you |
|---|---|
| `map` | A new array with every item changed |
| `filter` | A new array with only the items that pass a test |
| `find` | The first item that passes a test |
| `reduce` | One value built from all items, such as a total |
| `some`, `every` | `true` or `false`: does any item pass, or do all of them? |

None of these change the original array.

<!-- example -->
### Real-world example: adding up the cart

```js src/cart/pricing.js
const subtotal = lines.reduce((sum, { lineTotal }) => sum + lineTotal, 0);
```

`reduce` starts with `0` and adds each line's total. Two bags at ৳850 and one rug at ৳2,400 give 0 + 1,700 + 2,400 = ৳4,100.

<!-- mistake -->
### Common mistake: forgetting the starting value in `reduce`

Without the `0` at the end, an empty cart causes an error: "Reduce of empty array with no initial value". Always give `reduce` a starting value.

## DOM Manipulation
<!-- id: dom-manipulation; level: beginner -->

The DOM is the browser's live model of the page. JavaScript can read and change it, and the screen updates right away.

- `document.querySelector(".cart")` finds the first match for a CSS selector.
- `element.textContent` reads or sets its text.
- `element.hidden = true` hides it.
- `element.append(child)` adds something inside it.
- `element.addEventListener("click", ...)` runs code when something happens.

For repeated parts, write the HTML once in a `<template>`. The browser keeps it hidden until you copy it.

<!-- example -->
### Real-world example: filling a product card

```js src/ui/product-list.js
const card = template.content.cloneNode(true);

const picture = card.querySelector("img");
picture.src = image.src;
picture.alt = image.alt;

card.querySelector("h3").textContent = name;
card.querySelector(".product__text").textContent = description;
```

`cloneNode(true)` copies the template with everything inside it. The code then fills the copy with one product's details.

<!-- mistake -->
### Common mistake: looking for an element that isn't there yet

If the script runs before the browser has read the HTML, `querySelector` returns `null`, and the next line fails. A script with `type="module"` waits for the HTML automatically. For other scripts, add `defer`.

## localStorage
<!-- id: local-storage; level: beginner -->

`localStorage` keeps small pieces of text in the browser, even after it is closed. Each website has its own storage.

- `localStorage.setItem(key, text)` saves.
- `localStorage.getItem(key)` reads, and gives `null` if nothing is there.

It stores only text, so turn objects into text with `JSON.stringify()` and back again with `JSON.parse()`.

<!-- example -->
### Real-world example: a cart that survives a reload

```js src/cart/storage.js
export function saveItems(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.warn("The cart could not be saved.", error);
  }
}
```

Only product ids and quantities are saved, not prices. When the customer returns a week later, they see today's prices.

<!-- mistake -->
### Common mistake: storing secrets

Any script on the page can read `localStorage`. Don't keep passwords, card numbers or login tokens there.

## Closures
<!-- id: closures; level: intermediate -->

A closure is a function that remembers the variables from the place where it was created, even after the outer function has finished.

This lets you keep data private. Outside code can use the functions you return, but can't touch the variables behind them.

<!-- example -->
### Real-world example: a cart nobody can change by accident

```js src/cart/cart.js
export function createCart(savedItems = []) {
  let items = [...savedItems];
  const listeners = [];

  function replaceItems(nextItems) {
    items = nextItems;
    listeners.forEach((listener) => listener());
  }
```

`createCart` finishes at once, but the functions it returns still remember `items`. There is no `cart.items` to change directly, so every change goes through `setQuantity`, which checks the stock first.

<!-- mistake -->
### Common mistake: returning the private array itself

If `getItems` returned `items`, outside code could still change it. The cart returns copies instead: `items.map((item) => ({ ...item }))`.

## Destructuring
<!-- id: destructuring; level: intermediate -->

Destructuring takes values out of an object or array and gives them names in one step.

- From an object, by name: `const { name, price } = product;`
- From an array, by position: `const [first, second] = products;`

It also works in a function's parameters, which shows at a glance what the function needs.

<!-- example -->
### Real-world example: using only what matters

```js src/ui/product-list.js
export function searchProducts(products, query) {
  const text = query.trim().toLowerCase();
  return products.filter(({ name, description }) => `${name} ${description}`.toLowerCase().includes(text));
}
```

`{ name, description }` makes it clear that search ignores the price and stock.

<!-- mistake -->
### Common mistake: destructuring something that may be missing

`const { price } = undefined` stops the program with an error. If a value may be missing, give it a default: `const { price } = product ?? {}`.

## Spread and Rest
<!-- id: spread-and-rest; level: intermediate -->

Both use three dots, but they do opposite jobs:

- **Spread** unpacks: `[...items, newItem]` makes a new array with everything from `items` plus one more.
- **Rest** collects: `(...args)` gathers all the arguments of a function into one array.

Spread is useful for changing data without touching the original. Create a changed copy instead, so other code that still uses the original isn't surprised.

<!-- example -->
### Real-world example: changing one quantity

```js src/cart/cart.js
replaceItems(items.map((item) => (item.productId === id ? { ...item, quantity } : item)));
```

For the matching product, `{ ...item, quantity }` copies the item and replaces its quantity. All other items stay as they are.

<!-- mistake -->
### Common mistake: expecting a deep copy

Spread copies only the first level. In `const copy = { ...product }`, `copy.image` is still the same object as `product.image`. For a full copy, use `structuredClone(product)`.

## Optional Chaining
<!-- id: optional-chaining; level: intermediate -->

`?.` reads a property only if the thing before it exists. If it is `null` or `undefined`, the result is `undefined` and there is no error.

It often comes with `??`, which gives a fallback when the left side is `null` or `undefined`.

<!-- example -->
### Real-world example: how many are in the cart?

```js src/cart/cart.js
function getQuantity(productId) {
  return items.find((item) => item.productId === productId)?.quantity ?? 0;
}
```

If the product isn't in the cart, `find` gives `undefined`. `?.` avoids an error, and `??` turns the missing quantity into `0`.

<!-- mistake -->
### Common mistake: using `||` where you need `??`

`||` also replaces `0` and empty text. With `stock || 10`, a sold-out product with a stock of `0` would show 10. `stock ?? 10` keeps the `0`.

## Event Delegation
<!-- id: event-delegation; level: intermediate -->

When you click an element, the event also travels up through its parents. This is called bubbling. With **event delegation**, you put one listener on a parent and check which child was clicked.

It has two benefits: one listener is enough for a hundred buttons, and buttons added later work without extra code.

<!-- example -->
### Real-world example: every "Add to cart" button

```js src/main.js
productList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-product-id]");
  if (!button) return;

  const product = findProduct(button.dataset.productId);
  tryChange(() => cart.add(product), `${product.name} added to your cart.`);
});
```

`closest()` looks for a button from the clicked spot upwards. The button's `data-product-id` attribute says which product it belongs to. After a search, the cards are new, but this listener still works.

<!-- mistake -->
### Common mistake: checking `event.target` directly

If a button contains an icon, `event.target` is the icon, not the button. `closest("button")` finds the button either way.

## ES Modules
<!-- id: es-modules; level: intermediate -->

A module is a file with its own scope. It shares only what it marks with `export`, and other files bring that in with `import`.

Small modules are easier to understand, test and reuse. In this project, the files in `cart/` know nothing about the page, so the tests can run them without a browser.

In HTML, load the first module with `<script type="module" src="src/main.js"></script>`. The browser finds the rest by itself.

<!-- example -->
### Real-world example: the start of the main file

```js src/main.js
import { fetchShopData, ApiError } from "./api/shop.js";
import { createCart, fitToStock, CartError } from "./cart/cart.js";
import { calculateTotals, findCoupon, getCartLines, CouponError } from "./cart/pricing.js";
```

These lines work like a table of contents: you can see where each part comes from.

<!-- mistake -->
### Common mistake: leaving out `.js` or opening the file directly

In the browser, write the full path with its ending: `./cart/cart.js`. Modules also don't load when you open the page by double-clicking it, so use a local server.

## Event Loop
<!-- id: event-loop; level: intermediate -->

JavaScript on a page does one thing at a time. Slow work, such as waiting for a server, happens in the background. When it is done, its callback joins a queue.

The **event loop** takes the next job from the queue, but only when the current code has finished:

1. Run the current code to the end.
2. Run all waiting Promise callbacks.
3. Take the next task, such as a timer or a click.

The browser updates the screen between tasks.

<!-- example -->
### Real-world example: what happens first on the shop page

```js Console
console.log("1. Show the loading message");

setTimeout(() => console.log("4. Hide the old message"), 0);

Promise.resolve(850).then((price) => console.log(`3. Price ready: ৳${price}`));

console.log("2. Let the customer type");
```

The numbers show the order of the output. Even with a delay of `0`, the timer waits for the current code and the Promise.

<!-- mistake -->
### Common mistake: long work that freezes the page

While a long loop runs, the browser can't react to clicks or redraw the screen. Split big jobs into smaller parts, or move them to a Web Worker.

## Promises
<!-- id: promises; level: intermediate -->

A Promise stands for a result that will arrive later. It has three states:

- **pending**: still waiting
- **fulfilled**: finished, with a value
- **rejected**: failed, with an error

You can react with `.then()` and `.catch()`, or wait for it with `await`, which is explained next.

`Promise.all()` waits for several Promises at the same time. If one of them fails, the whole group fails.

<!-- example -->
### Real-world example: loading two files together

```js src/api/shop.js
const [products, deliveryAreas] = await Promise.all([
  fetchJson("products.json"),
  fetchJson("delivery-areas.json"),
]);
```

Both requests start together. If each takes one second, the page waits about one second, not two.

<!-- mistake -->
### Common mistake: using `Promise.all` when one failure is acceptable

If recommendations fail to load, the products should still appear. For optional parts, use `Promise.allSettled()`, which waits for everything and tells you what worked and what didn't.

## async/await with fetch
<!-- id: async-await-with-fetch; level: intermediate -->

`fetch()` asks a server for data and returns a Promise. `await` pauses the function until the Promise is finished, while the rest of the page keeps working. You can use `await` inside a function marked `async`, or at the top level of a module.

An `async` function always returns a Promise, so whoever calls it needs `await` too.

A reply arrives in two steps: first the status, then the content, which you read with `response.json()`.

<!-- example -->
### Real-world example: checking the shop's reply

```js src/api/shop.js
if (!response.ok) {
  throw new ApiError(`The shop has a problem right now (error ${response.status}).`);
}
return response.json();
```

`response.ok` is `true` only for successful status codes, from 200 to 299. The request also has a time limit, `AbortSignal.timeout(TIMEOUT_MS)`, so customers don't wait forever on a slow connection.

<!-- mistake -->
### Common mistake: thinking `fetch` fails on error pages

`fetch` fails only when no reply arrives at all. A "404 Not Found" page counts as a reply, so without checking `response.ok`, your code would treat an error page as product data.

## try/catch Error Handling
<!-- id: error-handling; level: intermediate -->

Some errors are out of your control, such as a lost connection. `try/catch` lets the page deal with them instead of stopping.

- `try` holds the code that may fail.
- `catch` runs only if it does.
- `finally` runs in both cases, which is ideal for tidying up.

`throw` reports a problem yourself. With your own error classes, `catch` can tell an expected problem from a real bug.

<!-- example -->
### Real-world example: opening the shop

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

The customer sees a clear message and a "Try again" button. The developer finds the details in the console. The loading text disappears either way.

<!-- mistake -->
### Common mistake: an empty `catch`

`catch {}` hides the problem from everyone. The page seems broken and nobody knows why. At the very least, log the error, and tell the user if it affects them.

## Debounce
<!-- id: debounce; level: intermediate -->

Some events fire many times in a row. Typing "basket" causes six `input` events. **Debounce** waits until they stop, then runs your code once.

This saves work for the browser. When each search goes to a server, it saves the server's work too.

<!-- example -->
### Real-world example: product search

```js src/utils/debounce.js
export function debounce(callback, delay) {
  let timer;

  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => callback(...args), delay);
  };
}
```

Each key press cancels the previous timer and starts a new one. Only when the customer pauses for 250 milliseconds does the search run. This is also a closure: the returned function remembers `timer`.

<!-- mistake -->
### Common mistake: creating the debounced function inside the event

`input.addEventListener("input", () => debounce(search, 250)())` makes a new timer on every key press, so nothing is ever cancelled. Create it once, outside, and call that one each time.

## this and bind
<!-- id: this-and-bind; level: advanced -->

`this` doesn't depend on where a function is written. It depends on **how the function is called**:

| Call | `this` is |
|---|---|
| `offer.tick()` | `offer`, the object before the dot |
| `tick()` | `undefined` in a module |
| `tick.call(offer)` | the object that you pass |
| `new Offer()` | the new object |

An arrow function has no `this` of its own. It uses the one from the code around it. `bind()` returns a copy of a function whose `this` can't change any more.

<!-- example -->
### Real-world example: a countdown that keeps its object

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

Both timers work. The first one calls `tick` with `offer` before the dot, and the second one gets a copy that is tied to `offer`. With `setTimeout(offer.tick, 1000)`, the timer would get the bare function, and `this` would no longer be the offer.

<!-- mistake -->
### Common mistake: an arrow function as a method

In `const cart = { total: 850, show: () => this.total }`, `this` is not the cart, because the arrow function takes it from outside the object. Write a normal method: `show() { return this.total; }`.

## Prototypes and Classes
<!-- id: prototypes-and-classes; level: advanced -->

Every object has a hidden link to another object, its **prototype**. If you ask for a property that the object doesn't have, JavaScript looks in the prototype, then in the prototype's prototype, and so on. This path is the **prototype chain**. It's the reason why every array has a `map` method.

`class` is a tidy way to set this up:

- Fields such as `this.price` belong to each object.
- Methods exist once, on the prototype, and all objects share them.
- `extends` puts one prototype behind another.
- A field that begins with `#` is private. Only code inside the class can use it.

<!-- example -->
### Real-world example: a product you can download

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

`pattern` has no `label` of its own. JavaScript finds it on `Download.prototype`, and `super.label()` goes one step further, to `Product.prototype`.

<!-- mistake -->
### Common mistake: adding methods to built-in types

`Array.prototype.last = function () { … }` changes every array on the page, also those of other people's code. If JavaScript later gets a method with the same name, one of the two breaks. Write a normal function instead.

## Iterators and Generators
<!-- id: iterators-and-generators; level: advanced -->

`for...of` works with arrays, texts and Maps because they are all **iterable**. They hand out an **iterator**, an object with a `next()` method that returns one value at a time.

A **generator** is the easiest way to write one. It begins with `function*`. Each `yield` hands out a value, and then the function pauses until somebody asks for the next one. So the values are made only when they are needed, and the list may even be endless.

`async function*` can also wait between two values. You read it with `for await...of`.

<!-- example -->
### Real-world example: orders that arrive page by page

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

The loop sees one long list and knows nothing about pages. After `break`, the remaining pages are never loaded.

<!-- mistake -->
### Common mistake: reading the same generator twice

After `const ids = makeIds()`, the first `[...ids]` gives all values and the second one gives an empty array, because the generator is already finished. Call `makeIds()` again, or keep the values in an array.

## Cancelling and Limiting Requests
<!-- id: cancelling-requests; level: advanced -->

Answers from a server don't always arrive in the order in which you asked. Such a **race condition** can show old results over new ones.

An `AbortController` solves it. You pass its `signal` to `fetch`, and `abort()` cancels the request. `AbortSignal.timeout(5000)` gives you a signal that cancels by itself after five seconds.

Sending too many requests at once is a problem too. `Promise.all` waits for all of them, but it doesn't hold any back. For long lists, let a few **workers** take one item after another.

<!-- example -->
### Real-world example: only the latest search counts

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

A customer types "ba" and then "bag". The second call cancels the first one, so a slow answer for "ba" can't replace the results for "bag".

<!-- mistake -->
### Common mistake: showing a cancelled request as a failure

After `abort()`, `fetch` throws an error with the name `AbortError`. You wanted this, so don't show a message: `if (error.name === "AbortError") return;`. A timeout has another name, `TimeoutError`, and the customer should hear about it.

## Proxy and Reflect
<!-- id: proxy-and-reflect; level: advanced -->

A **Proxy** stands in front of an object. Each time somebody reads or changes a property, one of your functions runs first. Such a function is called a **trap**. `get` runs when a property is read, and `set` when it is changed.

`Reflect` does what would have happened without the Proxy. So a trap usually does its own work and then calls the `Reflect` method with the same name.

Vue uses this to redraw a page when data changes. You rarely need a Proxy in your own code, but it explains how such libraries work.

<!-- example -->
### Real-world example: a cart that reports every change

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

The last line looks like a normal change, but the trap sees it. A `set` trap must return `true` if the change worked. Otherwise, a module throws a TypeError.

<!-- mistake -->
### Common mistake: changing the original object

The Proxy only sees what goes through it. If other code still has the original object and changes that, no trap runs. The same is true for objects inside the object, unless you give each of them a Proxy too.

## Memory Leaks and WeakMap
<!-- id: memory-and-weakmap; level: advanced -->

JavaScript frees memory by itself. Its **garbage collector** removes every object that the program can't reach any more. A **memory leak** is an object that you no longer need, but that something still points to.

Three common causes:

- a list or Map that only grows
- a timer that nobody stops with `clearInterval`
- a listener on `window` or `document` that still uses a removed part of the page

A **WeakMap** helps with the first one. Its keys are objects, and it doesn't keep them alive. When the key is gone, the entry goes too.

<!-- example -->
### Real-world example: notes about products on the page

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

When a search removes a card from the page, nothing else points to that card. The browser can then free both the card and its notes. A normal Map would keep every card that ever appeared.

<!-- mistake -->
### Common mistake: using a WeakMap as a list

A WeakMap has no `size`, and you can't loop over it, because entries may disappear at any time. Texts and numbers can't be keys either. If you need any of that, use a Map and delete old entries yourself.
