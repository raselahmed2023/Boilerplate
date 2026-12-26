// Oral exam questions for each lesson, with an answer to say aloud.
export default {
  types: [
    {
      q: ["Which data types does JavaScript have?", "JavaScript-এ কী কী ধরনের তথ্য আছে?"],
      a: [
        "The ones I use every day are String, Number, Boolean, `null`, `undefined` and Object. An array is a special kind of object. There are also BigInt and Symbol, but they are rare. The type matters, because `2 + 1` is `3`, but `\"2\" + 1` is `\"21\"`.",
        "প্রতিদিন যেগুলো ব্যবহার করি, সেগুলো হলো String, Number, Boolean, `null`, `undefined` ও Object। Array আসলে বিশেষ ধরনের Object। BigInt ও Symbol-ও আছে, তবে সেগুলো কম লাগে। ধরন জানা জরুরি, কারণ `2 + 1` হয় `3`, কিন্তু `\"2\" + 1` হয় `\"21\"`।",
      ],
    },
    {
      q: ["What is the difference between `null` and `undefined`?", "`null` ও `undefined`-এর পার্থক্য কী?"],
      a: [
        "`undefined` means that nothing was ever set, for example a property that doesn't exist. `null` means empty on purpose: I write it myself, as in `let coupon = null` when the customer has no coupon yet. With `===` the two are not equal.",
        "`undefined` মানে কোনো মান কখনো দেওয়াই হয়নি, যেমন যে Property নেই। `null` মানে ইচ্ছা করে ফাঁকা রাখা। এটি আমি নিজে লিখি, যেমন ক্রেতার এখনো কুপন না থাকলে `let coupon = null`। `===` দিয়ে তুলনা করলে দুটি সমান নয়।",
      ],
    },
  ],
  "let-const-and-scope": [
    {
      q: ["What is the difference between `let`, `const` and `var`?", "`let`, `const` ও `var`-এর পার্থক্য কী?"],
      a: [
        "A name made with `const` can't be pointed at another value later, and one made with `let` can. Both exist only inside their block. `var` is older and ignores blocks, which leads to surprises. So I use `const` by default, `let` when the value changes, and I avoid `var`.",
        "`const` দিয়ে তৈরি নামকে পরে অন্য মান দেওয়া যায় না, `let` দিয়ে তৈরি নামকে যায়। দুটিই শুধু নিজের ব্লকের ভেতরে থাকে। `var` পুরোনো এবং ব্লক মানে না, তাই অপ্রত্যাশিত ভুল হয়। সে জন্য আমি সাধারণত `const` লিখি, মান বদলালে `let`, আর `var` এড়িয়ে চলি।",
      ],
    },
    {
      q: ["What is scope, and what happens if you use a name outside its scope?", "Scope কী, আর Scope-এর বাইরে কোনো নাম ব্যবহার করলে কী হয়?"],
      a: [
        "Scope is the part of the code where a name can be used. If I write `const total` inside an `if` block and use it after the block, I get a ReferenceError. That is useful, because names in one block can't disturb the rest of the program.",
        "কোডের যে অংশে একটি নাম ব্যবহার করা যায়, সেটিই তার Scope। `if` ব্লকের ভেতরে `const total` লিখে ব্লকের পরে সেটি ব্যবহার করলে ReferenceError হয়। এতে সুবিধাই হয়, কারণ এক ব্লকের নাম প্রোগ্রামের বাকি অংশে গোলমাল করতে পারে না।",
      ],
    },
  ],
  functions: [
    {
      q: ["What is a function, and why do we use functions?", "Function কী, আর আমরা এটি কেন ব্যবহার করি?"],
      a: [
        "A function is a named set of steps that I can run whenever I need it. It takes parameters and can return a result. In a shop, one function formats every price. If the format changes, I edit one place instead of twenty.",
        "Function হলো নাম দেওয়া কিছু ধাপ, যা প্রয়োজনমতো বারবার চালানো যায়। এটি Parameter নেয় এবং ফলাফল ফেরত দিতে পারে। যেমন একটি দোকানে সব দাম একটি Function সাজিয়ে দেয়। দাম দেখানোর ধরন বদলাতে চাইলে বিশ জায়গায় নয়, এক জায়গায় বদলালেই চলে।",
      ],
    },
    {
      q: ["What is a callback? Give an example.", "Callback কী? একটি উদাহরণ দিন।"],
      a: [
        "A callback is a function that I hand to other code, which runs it later. In `button.addEventListener(\"click\", save)`, the function `save` is the callback, and the browser runs it on every click. I pass only its name. With brackets, it would run at once.",
        "Callback হলো এমন Function, যা আমি অন্য কোডের হাতে তুলে দিই এবং সেই কোড পরে চালায়। `button.addEventListener(\"click\", save)` লাইনে `save` হলো Callback, আর প্রতিটি ক্লিকে ব্রাউজার সেটি চালায়। আমি শুধু নামটি দিই। বন্ধনী দিলে সেটি তখনই চলে যেত।",
      ],
    },
  ],
  "template-literals": [
    {
      q: ["What is a template literal, and why is it better than joining text with `+`?", "Template Literal কী, আর `+` দিয়ে লেখা জোড়ার চেয়ে এটি ভালো কেন?"],
      a: [
        "It is text between backticks, and whatever stands inside `${ }` is worked out and placed into it, as in `` `Only ${stock} left` ``. It is easier to read than many pieces with `+`, I don't forget the spaces, and the text can span several lines.",
        "এটি ব্যাকটিক চিহ্নের ভেতরে লেখা String। `${ }`-এর ভেতরে যা থাকে, তার মান হিসাব করে লেখায় বসানো হয়, যেমন `` `Only ${stock} left` ``। `+` দিয়ে অনেক টুকরো জোড়ার চেয়ে এটি পড়া সহজ, মাঝের ফাঁকা জায়গা বাদ পড়ে না, আর একাধিক লাইনেও লেখা যায়।",
      ],
    },
    {
      q: ["What is XSS, and how do you protect a page from it?", "XSS কী, আর পৃষ্ঠাকে এ থেকে কীভাবে রক্ষা করবেন?"],
      a: [
        "In an XSS attack, someone types HTML with harmful code into a field, such as a review, and my page runs it for every visitor. It happens when I put user text into `innerHTML`. I use `textContent` instead, which shows the text as plain text.",
        "XSS আক্রমণে কেউ মতামতের মতো কোনো ঘরে ক্ষতিকর কোডসহ HTML লিখে দেয়, আর আমার পৃষ্ঠা সব দর্শকের জন্য তা চালিয়ে ফেলে। ব্যবহারকারীর লেখা `innerHTML`-এ বসালে এমন হয়। তাই আমি `textContent` ব্যবহার করি, যা লেখাকে শুধু লেখা হিসেবেই দেখায়।",
      ],
    },
  ],
  "array-methods": [
    {
      q: ["What is the difference between `map` and `filter`?", "`map` ও `filter`-এর পার্থক্য কী?"],
      a: [
        "Both go through a list and give me a new array. `map` changes every item, so the new array has the same length, for example a list of names made from a list of products. `filter` keeps only the items that pass a test. Neither changes the original array.",
        "দুটিই তালিকার ওপর কাজ করে নতুন Array দেয়। `map` প্রতিটি উপাদান বদলায়, তাই নতুন Array-ও সমান লম্বা হয়, যেমন পণ্যের তালিকা থেকে নামের তালিকা। `filter` শুধু শর্ত মেলে এমন উপাদান রাখে। কোনোটিই মূল Array বদলায় না।",
      ],
    },
    {
      q: ["How does `reduce` work? Explain it with a shopping cart.", "`reduce` কীভাবে কাজ করে? কেনাকাটার কার্ট দিয়ে বোঝান।"],
      a: [
        "`reduce` builds one value from a whole list. For a cart, I start with `0`, and for each item the function gets the sum so far and returns a new sum. With items of 1,700 and 2,400 taka, the sum goes from 0 to 1,700 and then to 4,100.",
        "`reduce` পুরো তালিকা থেকে একটি মান তৈরি করে। কার্টের বেলায় শুরু করি `0` দিয়ে। প্রতিটি পণ্যের জন্য Function এ পর্যন্ত হওয়া যোগফল পায় এবং নতুন যোগফল ফেরত দেয়। ১,৭০০ ও ২,৪০০ টাকার পণ্য থাকলে যোগফল ০ থেকে ১,৭০০, তারপর ৪,১০০ হয়।",
      ],
    },
  ],
  "dom-manipulation": [
    {
      q: ["What is the DOM?", "DOM কী?"],
      a: [
        "The DOM is the browser's live model of the page, with an object for every element. JavaScript can find an element with `querySelector()`, change its text or add new parts. The screen updates right away, without loading the page again.",
        "DOM হলো ব্রাউজারের কাছে থাকা পৃষ্ঠার একটি জীবন্ত রূপ, যেখানে প্রতিটি Element একটি Object। JavaScript `querySelector()` দিয়ে কোনো Element খুঁজে তার লেখা বদলাতে বা নতুন অংশ যোগ করতে পারে। পৃষ্ঠা আবার লোড না করেই পর্দায় তা সঙ্গে সঙ্গে দেখা যায়।",
      ],
    },
    {
      q: ["How would you show a list of products that comes from a server?", "সার্ভার থেকে আসা পণ্যের তালিকা পৃষ্ঠায় কীভাবে দেখাবেন?"],
      a: [
        "I write the HTML of one card in a `<template>`. For each product, I copy it with `cloneNode(true)`, fill in the name and the price with `textContent`, and add the copy to the list with `append()`. So the HTML stays in one place, and user text can't do any harm.",
        "একটি কার্ডের HTML আমি `<template>`-এর ভেতরে লিখি। প্রতিটি পণ্যের জন্য `cloneNode(true)` দিয়ে সেটি কপি করি, `textContent` দিয়ে নাম ও দাম বসাই, তারপর `append()` দিয়ে তালিকায় যোগ করি। এতে HTML এক জায়গায় থাকে, আর ব্যবহারকারীর লেখা কোনো ক্ষতি করতে পারে না।",
      ],
    },
  ],
  "local-storage": [
    {
      q: ["What is `localStorage`, and what would you use it for?", "`localStorage` কী, আর কোন কাজে ব্যবহার করবেন?"],
      a: [
        "It keeps small pieces of text in the browser, even after the browser is closed. I would use it for a cart or for the choice between a light and a dark theme. It stores only text, so I save objects with `JSON.stringify()` and read them with `JSON.parse()`.",
        "এটি ব্রাউজারে অল্প পরিমাণ লেখা জমা রাখে, যা ব্রাউজার বন্ধ করলেও থেকে যায়। কার্ট কিংবা হালকা বা গাঢ় থিমের পছন্দ রাখতে আমি এটি ব্যবহার করব। এখানে শুধু লেখা রাখা যায়, তাই Object রাখি `JSON.stringify()` দিয়ে, আর পড়ি `JSON.parse()` দিয়ে।",
      ],
    },
    {
      q: ["Why should a shop save only product ids and quantities in `localStorage`, and not prices?", "দোকানের উচিত `localStorage`-এ শুধু পণ্যের পরিচয় ও পরিমাণ রাখা, দাম নয়। কেন?"],
      a: [
        "Prices change. If the price were saved too, a customer who comes back a week later would see an old one. It also can't be trusted, because everyone can edit the storage in their own browser. So the shop saves the choice and loads today's prices.",
        "দাম বদলায়। দামও জমা রাখলে এক সপ্তাহ পরে ফিরে আসা ক্রেতা পুরোনো দাম দেখতেন। তা ছাড়া নিজের ব্রাউজারে জমা রাখা তথ্য যে কেউ বদলাতে পারেন, তাই সেই দামে ভরসা করা যায় না। সে জন্য দোকান শুধু পছন্দটি জমা রাখে, আর দাম আনে সেদিনেরটি।",
      ],
    },
  ],
  closures: [
    {
      q: ["Explain a closure with a simple example.", "একটি সহজ উদাহরণ দিয়ে Closure বোঝান।"],
      a: [
        "Say `createCounter` has a variable `count` and returns a function that adds one to it. `createCounter` is finished, but the returned function still remembers `count`, so every call gives the next number. This function, together with the variables it remembers, is a closure.",
        "ধরুন `createCounter`-এ `count` নামে একটি Variable আছে, আর এটি এমন Function ফেরত দেয় যা তার সঙ্গে এক যোগ করে। `createCounter`-এর কাজ শেষ, তবু ফেরত দেওয়া Function-টি `count` মনে রাখে। তাই প্রতিবার পরের সংখ্যাটি পাওয়া যায়। মনে রাখা Variable-সহ এই Function-ই হলো Closure।",
      ],
    },
    {
      q: ["How do closures help you keep data private?", "তথ্য সুরক্ষিত রাখতে Closure কীভাবে সাহায্য করে?"],
      a: [
        "I keep the data in a variable inside a function and return only the functions that may use it. In our cart there is no `cart.items` to change from outside. Every change must go through `setQuantity`, which checks the stock first, so the data stays correct.",
        "তথ্যটি আমি একটি Function-এর ভেতরের Variable-এ রাখি এবং শুধু সেই Function-গুলো ফেরত দিই, যেগুলো তা ব্যবহার করতে পারবে। আমাদের কার্টে বাইরে থেকে বদলানোর মতো কোনো `cart.items` নেই। সব পরিবর্তন `setQuantity` হয়ে যায়, যা আগে মজুত যাচাই করে। তাই তথ্য ঠিক থাকে।",
      ],
    },
  ],
  destructuring: [
    {
      q: ["What is destructuring? Show it for an object and an array.", "Destructuring কী? Object ও Array দিয়ে দেখান।"],
      a: [
        "It takes values out of an object or array and gives them names in one step. From an object I take them by name: `const { name, price } = product`. From an array I take them by position: `const [first, second] = products`. The original doesn't change.",
        "এটি এক ধাপেই Object বা Array থেকে মান বের করে সেগুলোর নাম দেয়। Object থেকে মান নিই নাম ধরে: `const { name, price } = product`। Array থেকে নিই অবস্থান ধরে: `const [first, second] = products`। মূল তথ্য বদলায় না।",
      ],
    },
    {
      q: ["What is the advantage of destructuring in a function's parameters?", "Function-এর Parameter-এ Destructuring ব্যবহার করলে সুবিধা কী?"],
      a: [
        "I see at a glance what the function needs. With `({ name, description })` it is clear that the search ignores the price. The order of the values doesn't matter either, and I can give defaults, such as `({ page = 1 })`.",
        "এক নজরেই বোঝা যায় Function-টির কী কী দরকার। `({ name, description })` দেখলে পরিষ্কার হয় যে খোঁজার সময় দাম বিবেচনায় নেওয়া হয় না। মানগুলোর ক্রম নিয়েও ভাবতে হয় না, আর প্রাথমিক মান দেওয়া যায়, যেমন `({ page = 1 })`।",
      ],
    },
  ],
  "spread-and-rest": [
    {
      q: ["Where do you use spread, and why?", "Spread কোথায় ব্যবহার করেন, আর কেন?"],
      a: [
        "I use it to make a changed copy without touching the original. `[...items, newItem]` is a new array with one more item, and `{ ...item, quantity: 3 }` is a copy with a new quantity. Other code that still uses the original isn't surprised by a change.",
        "মূল তথ্যে হাত না দিয়ে বদলে নেওয়া একটি কপি বানাতে এটি ব্যবহার করি। `[...items, newItem]` হলো আরও একটি উপাদানসহ নতুন Array, আর `{ ...item, quantity: 3 }` হলো নতুন পরিমাণসহ একটি কপি। এতে মূল তথ্য ব্যবহার করা অন্য কোডে গোলমাল হয় না।",
      ],
    },
    {
      q: ["What is the difference between a shallow and a deep copy?", "Shallow Copy ও Deep Copy-র পার্থক্য কী?"],
      a: [
        "A shallow copy, such as `{ ...product }`, copies only the first level. Objects inside it, such as `product.image`, are still shared with the original. A deep copy also copies everything inside. For that I use `structuredClone(product)`.",
        "Shallow Copy শুধু প্রথম স্তরটি কপি করে, যেমন `{ ...product }`। ভেতরের Object, যেমন `product.image`, তখনো মূল পণ্যের সঙ্গে ভাগাভাগি থাকে। Deep Copy ভেতরের সবকিছুও কপি করে। তার জন্য আমি `structuredClone(product)` ব্যবহার করি।",
      ],
    },
  ],
  "optional-chaining": [
    {
      q: ["What does `?.` do, and when do you need it?", "`?.` কী করে, আর কখন দরকার হয়?"],
      a: [
        "It reads a property only if the thing before it exists. Otherwise the result is `undefined`, and there is no error. I need it for data that may be missing. For example, `find` gives `undefined` if the product isn't in the cart, so I write `item?.quantity`.",
        "আগের জিনিসটি থাকলে তবেই এটি তার ভেতরের মান পড়ে। না থাকলে ত্রুটি হয় না, ফল হয় `undefined`। যে তথ্য না-ও থাকতে পারে, তার জন্য এটি দরকার। যেমন পণ্যটি কার্টে না থাকলে `find` থেকে `undefined` আসে, তাই লিখি `item?.quantity`।",
      ],
    },
    {
      q: ["Should you write `?.` everywhere, just to be safe?", "নিরাপদ থাকার জন্য সব জায়গায় `?.` লেখা কি উচিত?"],
      a: [
        "No. I use it only where a value may really be missing, such as an optional second address. If something must always be there, `?.` hides the mistake. I would get an `undefined` much later instead of a clear error at the right line.",
        "না। যেখানে মান সত্যিই না থাকতে পারে, শুধু সেখানে লিখি, যেমন ঐচ্ছিক দ্বিতীয় ঠিকানা। যা সব সময় থাকার কথা, সেখানে `?.` লিখলে ভুলটি লুকিয়ে যায়। তখন ঠিক জায়গায় স্পষ্ট ত্রুটির বদলে অনেক পরে গিয়ে একটি `undefined` পাই।",
      ],
    },
  ],
  "event-delegation": [
    {
      q: ["What is event bubbling?", "Event Bubbling কী?"],
      a: [
        "When I click a button, the click event starts at that element and then travels up through its parents: the card, the list and finally the whole document. So a listener on the list also hears clicks on the buttons inside it.",
        "একটি বোতামে ক্লিক করলে ঘটনাটি সেই Element থেকে শুরু হয়, তারপর একে একে বাইরের Element-গুলোতে পৌঁছায়: প্রথমে কার্ড, তারপর তালিকা, শেষে পুরো পৃষ্ঠা। তাই তালিকায় বসানো Listener-ও ভেতরের বোতামের ক্লিকের খবর পায়।",
      ],
    },
    {
      q: ["How does event delegation work, and what are its advantages?", "Event Delegation কীভাবে কাজ করে, আর এর সুবিধা কী?"],
      a: [
        "I put one listener on the parent and use `event.target.closest(\"button\")` to find out which button was clicked. One listener is enough for a hundred buttons. It also works for buttons that are added later, for example after a new search.",
        "বাইরের Element-এ একটি মাত্র Listener বসাই, আর `event.target.closest(\"button\")` দিয়ে জেনে নিই কোন বোতামে ক্লিক হয়েছে। একশটি বোতামের জন্যও একটি Listener যথেষ্ট। পরে যোগ হওয়া বোতামেও এটি কাজ করে, যেমন নতুন করে পণ্য খোঁজার পর।",
      ],
    },
  ],
  "es-modules": [
    {
      q: ["What is a module, and why do we split code into modules?", "Module কী, আর আমরা কোডকে Module-এ ভাগ করি কেন?"],
      a: [
        "A module is a file with its own scope. It shares only what it marks with `export`, and other files bring that in with `import`. Small modules are easier to understand and reuse. I can also test the cart without a browser, because it knows nothing about the page.",
        "Module হলো নিজস্ব Scope থাকা একটি ফাইল। এটি শুধু `export` লেখা অংশগুলো অন্যদের দেয়, আর অন্য ফাইল `import` দিয়ে সেগুলো আনে। ছোট Module বোঝা ও আবার ব্যবহার করা সহজ। কার্টের কোড পৃষ্ঠা সম্পর্কে কিছু জানে না, তাই ব্রাউজার ছাড়াই তা পরীক্ষা করা যায়।",
      ],
    },
    {
      q: ["What is different about a script with `type=\"module\"`?", "`type=\"module\"` দেওয়া স্ক্রিপ্ট কোন দিক থেকে আলাদা?"],
      a: [
        "It can use `import` and `export`, and its names stay inside the file instead of becoming global. It waits until the browser has read the HTML, like a script with `defer`. It also needs a server, because it doesn't load from a file that is opened directly.",
        "এতে `import` ও `export` ব্যবহার করা যায়, আর এর নামগুলো সবার জন্য উন্মুক্ত না হয়ে ফাইলের ভেতরেই থাকে। `defer` দেওয়া স্ক্রিপ্টের মতো এটি HTML পড়া শেষ হওয়ার জন্য অপেক্ষা করে। এর জন্য সার্ভারও লাগে, কারণ সরাসরি খোলা ফাইল থেকে এটি লোড হয় না।",
      ],
    },
  ],
  "event-loop": [
    {
      q: ["What is the event loop?", "Event Loop কী?"],
      a: [
        "JavaScript on a page does one thing at a time. The event loop decides what comes next. When the current code has finished, it runs all waiting Promise callbacks and then takes the next task, such as a timer or a click. That is why a timer with `0` still has to wait.",
        "পৃষ্ঠার JavaScript একবারে একটি কাজই করে। এরপর কোনটি চলবে, তা ঠিক করে Event Loop। চলমান কোড শেষ হলে এটি অপেক্ষায় থাকা Promise-এর সব Callback চালায়, তারপর টাইমার বা ক্লিকের মতো পরের কাজটি নেয়। তাই `0` সময়ের টাইমারকেও অপেক্ষা করতে হয়।",
      ],
    },
    {
      q: ["JavaScript does one thing at a time. How can a page load data without freezing?", "JavaScript একবারে একটি কাজই করে। তাহলে তথ্য আনার সময় পৃষ্ঠা আটকে যায় না কেন?"],
      a: [
        "The waiting doesn't happen in my JavaScript. The browser handles the request in the background, and the page can react to clicks. When the reply is there, its callback joins the queue. A long loop is different: it really keeps JavaScript busy, so the page freezes.",
        "অপেক্ষাটি আমার JavaScript কোডের ভেতরে হয় না। অনুরোধ সামলায় ব্রাউজার, পেছনে, আর পৃষ্ঠা তখনো ক্লিকে সাড়া দেয়। উত্তর এলে তার Callback সারিতে দাঁড়ায়। লম্বা লুপের বেলায় ব্যাপারটি আলাদা: সেটি সত্যিই JavaScript-কে ব্যস্ত রাখে, তাই পৃষ্ঠা আটকে যায়।",
      ],
    },
  ],
  promises: [
    {
      q: ["What is a Promise, and which states can it have?", "Promise কী, আর এর কী কী অবস্থা হতে পারে?"],
      a: [
        "A Promise stands for a result that will arrive later, such as a reply from a server. It starts as pending. Then it becomes fulfilled with a value, or rejected with an error, and after that it doesn't change any more. I react with `.then()` and `.catch()`, or with `await`.",
        "যে ফলাফল পরে আসবে, Promise তার প্রতিনিধি, যেমন সার্ভারের উত্তর। শুরুতে এটি থাকে pending। এরপর মান পেলে হয় fulfilled, ত্রুটি হলে rejected, আর তারপর অবস্থা আর বদলায় না। ফলাফল পেলে কী হবে তা `.then()` ও `.catch()` দিয়ে, অথবা `await` দিয়ে লিখি।",
      ],
    },
    {
      q: ["What happens if a Promise is rejected and nobody handles it?", "কোনো Promise ব্যর্থ হলো, কিন্তু কেউ তা সামলাল না। তখন কী হয়?"],
      a: [
        "In the browser, an error such as \"Uncaught (in promise)\" appears in the console, but the user sees nothing and just waits. In Node.js, the whole program stops. So every chain needs a `.catch()`, or a `try/catch` around the `await`.",
        "ব্রাউজারে কনসোলে \"Uncaught (in promise)\"-এর মতো একটি ত্রুটি দেখা যায়, কিন্তু ব্যবহারকারী কিছুই জানতে পারেন না, শুধু অপেক্ষা করেন। Node.js-এ পুরো প্রোগ্রামই থেমে যায়। তাই শেষে `.catch()` থাকা দরকার, অথবা `await`-এর চারপাশে `try/catch`।",
      ],
    },
  ],
  "async-await-with-fetch": [
    {
      q: ["What do `async` and `await` do?", "`async` ও `await` কী করে?"],
      a: [
        "`await` pauses a function until a Promise is finished and then gives me its value. `async` marks a function in which I may use `await`, and such a function always returns a Promise. So code that waits for a server reads from top to bottom, like normal code.",
        "Promise শেষ না হওয়া পর্যন্ত `await` ওই Function-টিকে থামিয়ে রাখে, তারপর তার মান দেয়। `async` লিখলে Function-এর ভেতরে `await` ব্যবহার করা যায়, আর এমন Function সব সময় Promise ফেরত দেয়। তাই সার্ভারের জন্য অপেক্ষা করা কোডও সাধারণ কোডের মতো ওপর থেকে নিচে পড়া যায়।",
      ],
    },
    {
      q: ["Which steps do you need to load data safely with `fetch`?", "`fetch` দিয়ে নিরাপদে তথ্য আনতে কোন ধাপগুলো দরকার?"],
      a: [
        "First I wait for the reply with `await fetch(url)`. Then I check `response.ok`, because an error page is a reply too. After that I read the content with `await response.json()`. Around it all I put `try/catch` for a lost connection, and I set a time limit.",
        "প্রথমে `await fetch(url)` দিয়ে উত্তরের জন্য অপেক্ষা করি। এরপর `response.ok` যাচাই করি, কারণ ত্রুটির পৃষ্ঠাও একটি উত্তর। তারপর `await response.json()` দিয়ে মূল তথ্য পড়ি। সংযোগ চলে যেতে পারে, তাই সবকিছু `try/catch`-এর ভেতরে রাখি এবং একটি সময়সীমা দিই।",
      ],
    },
  ],
  "error-handling": [
    {
      q: ["How do `try`, `catch` and `finally` work together?", "`try`, `catch` ও `finally` একসঙ্গে কীভাবে কাজ করে?"],
      a: [
        "`try` holds the code that may fail. If it fails, the rest of the block is skipped and `catch` runs with the error. `finally` runs in both cases. For example, I load products in `try`, show a message in `catch` and hide the loading text in `finally`.",
        "`try`-এর ভেতরে থাকে এমন কোড, যা ব্যর্থ হতে পারে। ব্যর্থ হলে ব্লকের বাকি অংশ বাদ পড়ে এবং ত্রুটিটি নিয়ে `catch` চলে। `finally` দুই ক্ষেত্রেই চলে। যেমন `try`-এ পণ্য আনি, `catch`-এ একটি বার্তা দেখাই, আর `finally`-তে অপেক্ষার লেখাটি সরিয়ে ফেলি।",
      ],
    },
    {
      q: ["Why would you create your own error class?", "নিজের Error Class তৈরি করবেন কেন?"],
      a: [
        "Then `catch` can tell an expected problem from a real bug. If `error instanceof ApiError` is true, the message was written for the customer, and I can show it. For any other error, I show a general text and look for the details in the console.",
        "তাহলে `catch` বুঝতে পারে সমস্যাটি প্রত্যাশিত, নাকি কোডের আসল ভুল। `error instanceof ApiError` সত্যি হলে বার্তাটি ক্রেতার জন্যই লেখা, তাই তা দেখানো যায়। অন্য কোনো ত্রুটি হলে একটি সাধারণ বার্তা দেখাই, আর বিস্তারিত তথ্য খুঁজি কনসোলে।",
      ],
    },
  ],
  debounce: [
    {
      q: ["What is debounce, and where would you use it?", "Debounce কী, আর কোথায় ব্যবহার করবেন?"],
      a: [
        "Debounce waits until an event stops firing and then runs my code once. The classic place is a search field. While someone types \"basket\", nothing happens, and after a short pause one search runs instead of six. That saves work for the browser and the server.",
        "কোনো ঘটনা বারবার ঘটা থামা পর্যন্ত Debounce অপেক্ষা করে, তারপর আমার কোড একবার চালায়। সবচেয়ে পরিচিত ব্যবহার হলো খোঁজার ঘরে। কেউ \"basket\" লেখার সময় কিছু হয় না। একটু থামলে ছয়বারের বদলে একবার খোঁজা হয়। এতে ব্রাউজার ও সার্ভার দুটিরই কাজ কমে।",
      ],
    },
    {
      q: ["How would you write a debounce function yourself?", "নিজে একটি Debounce Function কীভাবে লিখবেন?"],
      a: [
        "The outer function has a variable `timer` and returns a new function. Each time that function is called, it cancels the old timer with `clearTimeout()` and starts a new one with `setTimeout()`. It works because the returned function is a closure and remembers `timer`.",
        "বাইরের Function-এ `timer` নামে একটি Variable থাকে, আর সেটি নতুন একটি Function ফেরত দেয়। সেই Function যতবার চালানো হয়, ততবার `clearTimeout()` দিয়ে আগের টাইমার বাতিল করে এবং `setTimeout()` দিয়ে নতুন টাইমার শুরু করে। ফেরত দেওয়া Function-টি একটি Closure, তাই `timer` মনে রাখে।",
      ],
    },
  ],
  "this-and-bind": [
    {
      q: ["How does JavaScript decide what `this` is?", "`this`-এর মান JavaScript কীভাবে ঠিক করে?"],
      a: [
        "It looks at how the function is called. With `offer.tick()`, `this` is `offer`. If I call the function alone, it is `undefined` in a module. With `new`, it is the new object, and `call`, `apply` and `bind` let me choose it. Arrow functions are different: they use the `this` of the code around them.",
        "Function-টি কীভাবে চালানো হচ্ছে, তা দেখে। `offer.tick()` লিখলে `this` হয় `offer`। Function-টি একা চালালে Module-এ সেটি `undefined`। `new` দিলে নতুন Object, আর `call`, `apply` ও `bind` দিয়ে আমি নিজে ঠিক করে দিতে পারি। Arrow Function আলাদা: সেটি আশপাশের কোডের `this` ব্যবহার করে।",
      ],
    },
    {
      q: ["What is the difference between `call`, `apply` and `bind`?", "`call`, `apply` ও `bind`-এর পার্থক্য কী?"],
      a: [
        "All three set `this`. `call` runs the function at once and takes the values one by one. `apply` also runs it at once, but takes the values as an array. `bind` doesn't run anything. It returns a new function with a fixed `this`, which I can hand to a timer or a listener.",
        "তিনটিই `this` ঠিক করে দেয়। `call` Function-টি তখনই চালায় এবং মানগুলো নেয় একটি একটি করে। `apply`-ও তখনই চালায়, তবে মানগুলো নেয় একটি Array হিসেবে। `bind` কিছু চালায় না। সেটি নির্দিষ্ট `this`-সহ নতুন একটি Function ফেরত দেয়, যা টাইমার বা Listener-কে দেওয়া যায়।",
      ],
    },
  ],
  "prototypes-and-classes": [
    {
      q: ["What is the prototype chain?", "Prototype Chain কী?"],
      a: [
        "Every object is linked to another object, its prototype. When I read a property that the object doesn't have, JavaScript looks in the prototype, then in that object's prototype, until the chain ends with `null`. That is how an array finds `map`: the method is on `Array.prototype`, not in the array.",
        "প্রতিটি Object আরেকটি Object-এর সঙ্গে যুক্ত, যাকে বলে তার Prototype। Object-এ নেই এমন Property পড়তে গেলে JavaScript প্রথমে Prototype-এ খোঁজে, তারপর তার Prototype-এ, যতক্ষণ না `null`-এ গিয়ে শেষ হয়। Array এভাবেই `map` খুঁজে পায়: Method-টি থাকে `Array.prototype`-এ, Array-এর ভেতরে নয়।",
      ],
    },
    {
      q: ["Is a JavaScript class something new, or only another way to write prototypes?", "JavaScript-এর Class কি নতুন কিছু, নাকি Prototype লেখারই আরেক উপায়?"],
      a: [
        "Mostly another way to write them. The methods still end up on the prototype, and `extends` links two prototypes. But a class adds some things of its own: private fields with `#`, `super`, and an error if I forget `new`.",
        "মূলত Prototype লেখারই আরেক উপায়। Method-গুলো শেষ পর্যন্ত Prototype-এই থাকে, আর `extends` দুটি Prototype-কে জুড়ে দেয়। তবে Class-এর নিজের কিছু সুবিধাও আছে: `#` দিয়ে গোপন Field, `super`, আর `new` লিখতে ভুলে গেলে ত্রুটি।",
      ],
    },
  ],
  "iterators-and-generators": [
    {
      q: ["What does it mean that an object is iterable?", "একটি Object Iterable, এর মানে কী?"],
      a: [
        "It means that `for...of`, the spread operator and destructuring can read it. Technically, it has a method with the name `Symbol.iterator`. This returns an iterator, whose `next()` gives an object with `value` and `done`. Arrays, strings, Maps and Sets have it, but plain objects don't.",
        "এর মানে `for...of`, Spread ও Destructuring দিয়ে সেটি পড়া যায়। ভেতরের কথা হলো, তার `Symbol.iterator` নামে একটি Method আছে। সেটি একটি Iterator ফেরত দেয়, যার `next()` থেকে আসে `value` ও `done`-সহ একটি Object। Array, String, Map ও Set-এ এটি আছে, সাধারণ Object-এ নেই।",
      ],
    },
    {
      q: ["When would you use a generator instead of returning an array?", "Array ফেরত না দিয়ে কখন Generator ব্যবহার করবেন?"],
      a: [
        "When I may not need all the values, or when there are too many for memory. A generator makes one value at a time. For example, an async generator can load orders page by page. If I find the right order on page two, I stop the loop, and the other pages are never requested.",
        "যখন সব মান না-ও লাগতে পারে, অথবা মান এত বেশি যে মেমোরিতে রাখা কঠিন। Generator একবারে একটি মান তৈরি করে। যেমন একটি async Generator পাতায় পাতায় অর্ডার আনতে পারে। দ্বিতীয় পাতায় দরকারি অর্ডারটি পেয়ে গেলে লুপ থামিয়ে দিই, বাকি পাতাগুলোর জন্য আর অনুরোধ যায় না।",
      ],
    },
  ],
  "cancelling-requests": [
    {
      q: ["What is a race condition in a search field, and how do you prevent it?", "খোঁজার ঘরে Race Condition কীভাবে হয়, আর সেটি ঠেকাবেন কীভাবে?"],
      a: [
        "Each key press may send a request, and the answers can arrive in another order. Then an old answer replaces the newer one. I keep one `AbortController`, call `abort()` before each new request and pass the new `signal` to `fetch`. Debounce helps too, but it only makes the problem rarer.",
        "প্রতিবার লেখার সঙ্গে একটি অনুরোধ যেতে পারে, আর উত্তরগুলো আসতে পারে অন্য ক্রমে। তখন পুরোনো উত্তর নতুনটির জায়গা নিয়ে নেয়। আমি একটি `AbortController` রাখি, নতুন অনুরোধের আগে `abort()` চালাই, আর নতুন `signal` দিই `fetch`-কে। Debounce-ও সাহায্য করে, তবে তাতে সমস্যাটি শুধু কমে, পুরোপুরি যায় না।",
      ],
    },
    {
      q: ["Does `abort()` also stop the work on the server?", "`abort()` চালালে কি সার্ভারের কাজও থেমে যায়?"],
      a: [
        "Not necessarily. The browser closes the connection and ignores the answer, but the server may already have done the work. So I use it for reading data. If a customer cancels an order, I send a separate request for that instead of relying on `abort()`.",
        "সব সময় নয়। ব্রাউজার সংযোগ বন্ধ করে এবং উত্তরটি আর নেয় না, কিন্তু সার্ভার হয়তো কাজটি ততক্ষণে করে ফেলেছে। তাই তথ্য আনার কাজেই এটি ব্যবহার করি। ক্রেতা অর্ডার বাতিল করলে `abort()`-এর ওপর ভরসা না করে তার জন্য আলাদা অনুরোধ পাঠাই।",
      ],
    },
  ],
  "proxy-and-reflect": [
    {
      q: ["What is a Proxy, and where is it used in practice?", "Proxy কী, আর বাস্তবে এটি কোথায় ব্যবহৃত হয়?"],
      a: [
        "A Proxy wraps an object and lets my own functions, the traps, run when a property is read, changed or deleted. Vue uses it to notice that data has changed, so that it can update the page. Other uses are checking values before they are saved, or writing down who reads what.",
        "Proxy একটি Object-কে মুড়ে রাখে। কোনো Property পড়া, বদলানো বা মোছার সময় তখন আমার লেখা Function, অর্থাৎ Trap চলে। তথ্য বদলেছে কি না তা বুঝতে Vue এটি ব্যবহার করে, যাতে পৃষ্ঠাটি হালনাগাদ করা যায়। জমা রাখার আগে মান যাচাই করা বা কে কী পড়ছে তা টুকে রাখার কাজেও এটি লাগে।",
      ],
    },
    {
      q: ["Why use `Reflect` inside a trap, and not just `object[key] = value`?", "Trap-এর ভেতরে শুধু `object[key] = value` না লিখে `Reflect` কেন?"],
      a: [
        "`Reflect.set` returns `true` or `false`, which is exactly what the trap must return. It also passes on the `receiver`, so that setters see the Proxy as `this` and not the object behind it. With the simple version, a frozen object would throw an error inside my trap.",
        "`Reflect.set` ফেরত দেয় `true` বা `false`, আর Trap-কে ঠিক সেটিই ফেরত দিতে হয়। এটি `receiver`-ও পাঠিয়ে দেয়, ফলে Setter-এর ভেতরে `this` হয় Proxy, পেছনের Object নয়। সরাসরি মান বসালে Freeze করা Object-এর বেলায় আমার Trap-এর ভেতরেই ত্রুটি হতো।",
      ],
    },
  ],
  "memory-and-weakmap": [
    {
      q: ["JavaScript has a garbage collector. How can memory leaks still happen?", "JavaScript-এ Garbage Collector আছে। তবু Memory Leak হয় কীভাবে?"],
      a: [
        "The collector removes only what the program can't reach. If I forget to stop a timer, or keep adding to a global list, those objects can still be reached, so they stay. The page then becomes slower the longer it is open. I look for this in the Memory panel of the browser's developer tools.",
        "প্রোগ্রাম যার কাছে আর পৌঁছাতে পারে না, Garbage Collector শুধু সেটিই মোছে। টাইমার থামাতে ভুলে গেলে বা একটি Global তালিকায় শুধু যোগ করতে থাকলে ওই Object-গুলোর কাছে পৌঁছানো যায়, তাই সেগুলো থেকে যায়। তখন পৃষ্ঠা যত বেশি সময় খোলা থাকে, তত ধীর হয়। ব্রাউজারের Developer Tools-এর Memory অংশে আমি এমন সমস্যা খুঁজি।",
      ],
    },
    {
      q: ["What is the difference between a Map and a WeakMap?", "Map ও WeakMap-এর পার্থক্য কী?"],
      a: [
        "A Map keeps its keys alive, accepts any value as a key, has a size and can be looped over. A WeakMap holds its keys weakly, so an entry can disappear when nothing else uses the key. For that reason, it has no size and no loop, and texts and numbers can't be keys. I use it for extra data about objects that I don't own.",
        "Map তার Key-গুলোকে ধরে রাখে, যেকোনো মান Key হতে পারে, `size` আছে এবং লুপ চালানো যায়। WeakMap Key-কে শক্ত করে ধরে না, তাই অন্য কেউ Key-টি ব্যবহার না করলে তথ্যটি মুছে যেতে পারে। সে কারণেই এর `size` নেই, লুপও চলে না, আর লেখা বা সংখ্যা Key হতে পারে না। যে Object আমার নিজের নয়, তার বাড়তি তথ্য রাখতে এটি ব্যবহার করি।",
      ],
    },
  ],
};
