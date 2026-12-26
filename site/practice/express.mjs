export default {
  "rest-basics": {
    q: ["Which request should place a new order?", "নতুন অর্ডার দেওয়ার অনুরোধ কোনটি হওয়া উচিত?"],
    a: ["`POST /api/orders`", "`GET /api/orders/new`", "`GET /api/createOrder`"],
    why: ["The address names the thing, and the method says what to do. `GET` must never change data.", "ঠিকানা জিনিসটির নাম বলে, আর Method বলে কী করতে হবে। `GET` দিয়ে কখনো তথ্য বদলানো উচিত নয়।"],
  },
  "app-and-router": {
    q: ["You have the routes `/:id` and `/popular`. Which one comes first?", "`/:id` ও `/popular` দুটি Route আছে। কোনটি আগে লিখবেন?"],
    a: ["`/popular`", "`/:id`", ["The order doesn't matter", "ক্রমে কিছু যায় আসে না"]],
    why: ["Express takes the first match. Otherwise “popular” would be treated as an id.", "Express প্রথম মিলটিই নেয়। নইলে “popular” শব্দটিকেই id মনে করবে।"],
  },
  "params-query-body": {
    q: ["For `/api/orders?page=2`, what is `req.query.page`?", "`/api/orders?page=2`-এর জন্য `req.query.page` কী?"],
    a: [['The text `"2"`', '`"2"` লেখাটি'], ["The number `2`", "`2` সংখ্যাটি"], "`undefined`"],
    why: ["Everything in an address is text. Convert it with `Number()` and check the result.", "ঠিকানার সবকিছুই লেখা। `Number()` দিয়ে বদলে ফলটি যাচাই করুন।"],
  },
  "http-status-codes": {
    q: ["A new order was saved. Which code fits best?", "নতুন অর্ডার জমা হয়েছে। কোন কোডটি সবচেয়ে মানায়?"],
    a: ["`201`", "`200`", "`404`"],
    why: ["`201` means “created”.", "`201` মানে “তৈরি হয়েছে”।"],
  },
  "environment-variables": {
    q: ["You committed `.env` with a secret key by accident. What do you do first?", "ভুলে গোপন Key-সহ `.env` Commit করে ফেলেছেন। আগে কী করবেন?"],
    a: [["Create a new key", "নতুন Key তৈরি করব"], ["Delete the file in the next commit", "পরের Commit-এ ফাইলটি মুছব"], ["Rename the file", "ফাইলের নাম বদলাব"]],
    why: ["The old key stays in the Git history even after you delete the file.", "ফাইল মুছলেও পুরোনো Key Git-এর ইতিহাসে থেকে যায়।"],
  },
  "custom-middleware": {
    q: ["Your middleware neither answers nor calls `next()`. What does the customer see?", "আপনার Middleware উত্তরও দেয় না, `next()`-ও ডাকে না। ক্রেতা কী দেখবেন?"],
    a: [["The page keeps loading", "পৃষ্ঠা লোড হতেই থাকবে"], ["An error 500", "500 ত্রুটি"], ["The normal answer", "স্বাভাবিক উত্তর"]],
    why: ["The request never ends. Every path must answer or call `next()`.", "অনুরোধটি শেষই হয় না। প্রতিটি পথে হয় উত্তর দিতে হবে, নয় `next()` ডাকতে হবে।"],
  },
  "service-layer": {
    q: ["Where does the rule “at most 10 pieces per order” belong?", "“প্রতি অর্ডারে সর্বোচ্চ ১০টি” নিয়মটি কোথায় থাকা উচিত?"],
    a: [["In the service", "Service-এ"], ["In the route", "Route-এ"], ["Only on the website", "শুধু ওয়েবসাইটে"]],
    why: ["Services hold the rules and know nothing about HTTP, so you can test and reuse them.", "নিয়ম থাকে Service-এ, যা HTTP সম্পর্কে কিছু জানে না। তাই সহজে পরীক্ষা ও পুনর্ব্যবহার করা যায়।"],
  },
  "error-handling-middleware": {
    q: ["How does Express recognise an error handler?", "Express কীভাবে Error Handler চেনে?"],
    a: [["It has four parameters", "এতে চারটি Parameter থাকে"], ["Its name is `errorHandler`", "এর নাম `errorHandler`"], ["It is written first", "এটি সবার আগে লেখা হয়"]],
    why: ["`(error, req, res, next)`: all four have to be there. Add it after all routes.", "`(error, req, res, next)`: চারটিই থাকতে হবে। এটি সব Route-এর পরে যোগ করুন।"],
  },
  "async-error-wrapper": {
    q: ["In which version does Express pass on errors from `async` handlers by itself?", "Express-এর কোন সংস্করণ `async` Handler-এর ত্রুটি নিজে থেকেই এগিয়ে দেয়?"],
    a: ["Express 5", "Express 4", ["In none of them", "কোনোটিতেই না"]],
    why: ["In Express 4 the request hangs, so people wrap each handler.", "Express 4-এ অনুরোধ আটকে থাকে, তাই প্রতিটি Handler মুড়ে দিতে হয়।"],
  },
  "input-validation": {
    q: ["An order has three wrong fields. What is the best answer?", "একটি অর্ডারে তিনটি ঘর ভুল। সবচেয়ে ভালো উত্তর কোনটি?"],
    a: [["All three problems, each with its field", "তিনটি সমস্যাই, ঘরের নামসহ"], ["Only the first problem", "শুধু প্রথম সমস্যাটি"], ["“Wrong input”", "“ভুল তথ্য”"]],
    why: ["The website can then show every message next to the right box.", "তখন ওয়েবসাইট প্রতিটি বার্তা সঠিক ঘরের পাশে দেখাতে পারে।"],
  },
  cors: {
    q: ["Who follows the rules of CORS?", "CORS-এর নিয়ম কে মানে?"],
    a: [["Browsers", "ব্রাউজার"], ["Every program", "সব প্রোগ্রাম"], ["The database", "ডেটাবেস"]],
    why: ["Tools such as `curl` ignore it, so CORS doesn't replace a login.", "`curl`-এর মতো টুল এটি মানে না। তাই CORS কখনো লগইনের বিকল্প নয়।"],
  },
  pagination: {
    q: ["Someone asks for `?limit=1000000`. What should the API do?", "কেউ `?limit=1000000` চাইল। API-এর কী করা উচিত?"],
    a: [["Keep to a maximum, such as 50", "সর্বোচ্চ সীমা মানা, যেমন ৫০"], ["Send a million orders", "দশ লাখ অর্ডার পাঠানো"], ["Restart the server", "সার্ভার আবার চালু করা"]],
    why: ["Without a maximum, one request could keep the server busy.", "সীমা না থাকলে একটি অনুরোধই সার্ভারকে ব্যস্ত করে রাখতে পারে।"],
  },
  "api-testing": {
    q: ["Why does each test create a new app?", "প্রতিটি Test নতুন App তৈরি করে কেন?"],
    a: [["So that one test can't spoil the next", "যাতে একটি Test পরেরটিকে নষ্ট না করে"], ["Because Node.js needs it", "Node.js-এর জন্য এটি দরকার বলে"], ["To make the tests slower", "Test ধীর করার জন্য"]],
    why: ["If one test uses up the stock, another would fail for no clear reason.", "একটি Test মজুত শেষ করে ফেললে আরেকটি অকারণে ব্যর্থ হতো।"],
  },
};
