export default {
  "rest-basics": [
    {
      q: ["Which request should place a new order?", "নতুন অর্ডার দেওয়ার অনুরোধ কোনটি হওয়া উচিত?"],
      a: ["`POST /api/orders`", "`GET /api/orders/new`", "`GET /api/createOrder`"],
      why: ["The address names the thing, and the method says what to do. `GET` must never change data.", "ঠিকানা জিনিসটির নাম বলে, আর Method বলে কী করতে হবে। `GET` দিয়ে কখনো তথ্য বদলানো উচিত নয়।"],
    },
    {
      q: ["Staff want to change only the status of order 42. Which request fits best?", "কর্মীরা ৪২ নম্বর অর্ডারের শুধু অবস্থা বদলাতে চান। কোন অনুরোধটি সবচেয়ে মানায়?"],
      a: ["`PATCH /api/orders/42/status`", "`GET /api/orders/42/setStatus`", "`POST /api/changeOrderStatus`"],
      why: ["`PATCH` changes a part of something, and the address contains only nouns.", "`PATCH` কোনো কিছুর একটি অংশ বদলায়, আর ঠিকানায় থাকে শুধু জিনিসের নাম।"],
    },
    {
      q: ["Why is it dangerous if `GET /orders/42/cancel` cancels an order?", "`GET /orders/42/cancel` দিয়ে অর্ডার বাতিল হলে বিপদ কোথায়?"],
      a: [["A link preview could cancel it", "লিংকের প্রিভিউ থেকেও তা বাতিল হতে পারে"], ["`GET` can't send back an answer", "`GET` কোনো উত্তর ফেরত দিতে পারে না"], ["Addresses can't contain numbers", "ঠিকানায় সংখ্যা রাখা যায় না"]],
      why: ["Browsers and search engines open `GET` addresses by themselves. Use `POST`, `PATCH` or `DELETE` for changes.", "ব্রাউজার ও সার্চ ইঞ্জিন নিজে থেকেই `GET` ঠিকানা খোলে। তথ্য বদলাতে `POST`, `PATCH` বা `DELETE` ব্যবহার করুন।"],
    },
  ],
  "app-and-router": [
    {
      q: ["You have the routes `/:id` and `/popular`. Which one comes first?", "`/:id` ও `/popular` দুটি Route আছে। কোনটি আগে লিখবেন?"],
      a: ["`/popular`", "`/:id`", ["The order doesn't matter", "ক্রমে কিছু যায় আসে না"]],
      why: ["Express takes the first match. Otherwise “popular” would be treated as an id.", "Express প্রথম মিলটিই নেয়। নইলে “popular” শব্দটিকেই id মনে করবে।"],
    },
    {
      q: ['The app has `app.use("/api/products", router)`. Which address does `router.get("/:id")` answer?', 'App-এ আছে `app.use("/api/products", router)`। `router.get("/:id")` কোন ঠিকানার উত্তর দেয়?'],
      a: ["`/api/products/7`", "`/products/api/7`", "`/7/api/products`"],
      why: ["Inside this router, `/` already means `/api/products`. The rest is added to it.", "এই Router-এর ভেতরে `/` মানেই `/api/products`। বাকি অংশ তার পরে যোগ হয়।"],
    },
    {
      q: ["Why do products and orders each get their own router?", "পণ্য ও অর্ডারের জন্য আলাদা আলাদা Router রাখা হয় কেন?"],
      a: [["The project stays tidy as it grows", "প্রকল্প বড় হলেও গোছানো থাকে"], ["An app can have only a few routes", "একটি App-এ অল্প কয়টি Route রাখা যায়"], ["Each router needs its own server", "প্রতিটি Router-এর আলাদা সার্ভার লাগে"]],
      why: ["Each router looks after one topic in its own file, so you quickly find what you need.", "প্রতিটি Router নিজের ফাইলে একটি বিষয় সামলায়। তাই দরকারি কোড সহজেই খুঁজে পাওয়া যায়।"],
    },
  ],
  "params-query-body": [
    {
      q: ["For `/api/orders?page=2`, what is `req.query.page`?", "`/api/orders?page=2`-এর জন্য `req.query.page` কী?"],
      a: [['The text `"2"`', '`"2"` লেখাটি'], ["The number `2`", "`2` সংখ্যাটি"], "`undefined`"],
      why: ["Everything in an address is text. Convert it with `Number()` and check the result.", "ঠিকানার সবকিছুই লেখা। `Number()` দিয়ে বদলে ফলটি যাচাই করুন।"],
    },
    {
      q: ["A customer sends a new order with a name, a phone number and products. Where do you read them?", "একজন ক্রেতা নাম, ফোন নম্বর ও পণ্যসহ নতুন অর্ডার পাঠালেন। তথ্যগুলো কোথা থেকে পড়বেন?"],
      a: ["`req.body`", "`req.query`", "`req.params`"],
      why: ["New data travels in the body. `req.params` says which thing you mean, and `req.query` is for filters and pages.", "নতুন তথ্য থাকে Body-তে। কোন জিনিসটি চাই তা বলে `req.params`, আর বাছাই ও পৃষ্ঠার জন্য আছে `req.query`।"],
    },
    {
      q: ["The website sends JSON, but `req.body` is `undefined`. What did you probably forget?", "ওয়েবসাইট JSON পাঠাচ্ছে, কিন্তু `req.body` হচ্ছে `undefined`। সম্ভবত কী লিখতে ভুলেছেন?"],
      a: ["`app.use(express.json())`", "`app.use(express.Router())`", "`Number(req.body)`"],
      why: ["Express doesn't read JSON bodies by itself. Turn it on before your routes.", "Express নিজে থেকে JSON Body পড়ে না। Route-গুলোর আগে এটি চালু করতে হয়।"],
    },
  ],
  "http-status-codes": [
    {
      q: ["A new order was saved. Which code fits best?", "নতুন অর্ডার জমা হয়েছে। কোন কোডটি সবচেয়ে মানায়?"],
      a: ["`201`", "`200`", "`404`"],
      why: ["`201` means “created”.", "`201` মানে “তৈরি হয়েছে”।"],
    },
    {
      q: ["A customer wants 4 rugs, but only 3 are in stock. Which code does this API send?", "একজন ক্রেতা ৪টি কার্পেট চান, কিন্তু মজুতে আছে ৩টি। এই API কোন কোড পাঠায়?"],
      a: ["`409`", "`404`", "`500`"],
      why: ["`409` means conflict. The request is readable, but it doesn't fit the current stock.", "`409` মানে বর্তমান অবস্থার সঙ্গে মেলে না। অনুরোধটি পড়া গেছে, কিন্তু মজুতের সঙ্গে মিলছে না।"],
    },
    {
      q: ["An order fails, but the API answers `200` with an error text. What goes wrong?", "অর্ডার ব্যর্থ হলো, তবু API ত্রুটির লেখাসহ `200` পাঠাল। এতে সমস্যা কী?"],
      a: [["Programs think it succeeded", "অন্য প্রোগ্রাম একে সফল ভাবে"], ["Browsers block the answer", "ব্রাউজার উত্তরটি আটকে দেয়"], ["The text can't be read", "লেখাটি পড়া যায় না"]],
      why: ["Programs look at the code first. Send a matching one, so that everyone notices the problem.", "প্রোগ্রাম আগে কোডটিই দেখে। সঠিক কোড পাঠালে সবাই সমস্যাটি ধরতে পারে।"],
    },
  ],
  "environment-variables": [
    {
      q: ["You committed `.env` with a secret key by accident. What do you do first?", "ভুলে গোপন Key-সহ `.env` Commit করে ফেলেছেন। আগে কী করবেন?"],
      a: [["Create a new key", "নতুন Key তৈরি করব"], ["Delete the file in the next commit", "পরের Commit-এ ফাইলটি মুছব"], ["Rename the file", "ফাইলের নাম বদলাব"]],
      why: ["The old key stays in the Git history even after you delete the file.", "ফাইল মুছলেও পুরোনো Key Git-এর ইতিহাসে থেকে যায়।"],
    },
    {
      q: ["Which of these belongs in an environment variable?", "এগুলোর মধ্যে কোনটি Environment Variable-এ রাখা উচিত?"],
      a: [["The secret API key", "গোপন API Key"], ["The list of all routes", "সব Route-এর তালিকা"], ["The code of a service", "একটি Service-এর কোড"]],
      why: ["Secrets and settings that differ from computer to computer don't belong in the code.", "গোপন মান, আর যেসব সেটিং একেক কম্পিউটারে একেক রকম, সেগুলো কোডে রাখা ঠিক নয়।"],
    },
    {
      q: ["Why does this API check its settings as soon as the server starts?", "সার্ভার চালু হওয়ার সঙ্গে সঙ্গেই এই API সেটিংগুলো যাচাই করে কেন?"],
      a: [["A missing value shows up at once", "কোনো মান না থাকলে তখনই জানা যায়"], ["The secrets are then encrypted", "গোপন মানগুলো তখন এনক্রিপ্ট হয়ে যায়"], ["The `.env` file is then deleted", "`.env` ফাইলটি তখন মুছে যায়"]],
      why: ["You get a clear message right away instead of a strange error later.", "পরে অদ্ভুত ত্রুটি দেখানোর বদলে তখনই স্পষ্ট বার্তা পাওয়া যায়।"],
    },
  ],
  "custom-middleware": [
    {
      q: ["Your middleware neither answers nor calls `next()`. What does the customer see?", "আপনার Middleware উত্তরও দেয় না, `next()`-ও ডাকে না। ক্রেতা কী দেখবেন?"],
      a: [["The page keeps loading", "পৃষ্ঠা লোড হতেই থাকবে"], ["An error 500", "500 ত্রুটি"], ["The normal answer", "স্বাভাবিক উত্তর"]],
      why: ["The request never ends. Every path must answer or call `next()`.", "অনুরোধটি শেষই হয় না। প্রতিটি পথে হয় উত্তর দিতে হবে, নয় `next()` ডাকতে হবে।"],
    },
    {
      q: ["You want to log every request, whatever its route. What is the best way?", "যে Route-ই হোক, প্রতিটি অনুরোধের Log রাখতে চান। সবচেয়ে ভালো উপায় কোনটি?"],
      a: [["One middleware before the routes", "সব Route-এর আগে একটি Middleware"], ["One middleware after the routes", "সব Route-এর পরে একটি Middleware"], ["The same lines in every route", "প্রতিটি Route-এ একই কয়েকটি লাইন"]],
      why: ["Middleware runs in the order you write it. After the routes, the request has already been answered.", "যে ক্রমে লেখা হয়, Middleware সেই ক্রমেই চলে। Route-এর পরে লিখলে ততক্ষণে উত্তর চলে গেছে।"],
    },
    {
      q: ["Why does `requestLogger` wait for the `finish` event before it writes the line?", "`requestLogger` লাইনটি লেখার আগে `finish` Event-এর জন্য অপেক্ষা করে কেন?"],
      a: [["Only then is the status known", "তখনই Status জানা যায়"], ["Only then is the address known", "তখনই ঠিকানা জানা যায়"], ["It makes the answer faster", "এতে উত্তর দ্রুত যায়"]],
      why: ["The route sets the status later. When the answer has been sent, the status and the time are final.", "Status ঠিক করে Route, আর তা হয় পরে। উত্তর চলে গেলে Status ও সময় দুটিই নিশ্চিত হয়।"],
    },
  ],
  "service-layer": [
    {
      q: ["Where does the rule “a shipped order can't be cancelled” belong?", "“পাঠিয়ে দেওয়া অর্ডার বাতিল করা যায় না” নিয়মটি কোথায় থাকা উচিত?"],
      a: [["In the service", "Service-এ"], ["In the route", "Route-এ"], ["Only on the website", "শুধু ওয়েবসাইটে"]],
      why: ["Services hold the rules and know nothing about HTTP, so you can test and reuse them.", "নিয়ম থাকে Service-এ, যা HTTP সম্পর্কে কিছু জানে না। তাই সহজে পরীক্ষা ও পুনর্ব্যবহার করা যায়।"],
    },
    {
      q: ["A function reads `req.params.id` and calls `res.json()`. Which layer is it in?", "একটি Function `req.params.id` পড়ে এবং `res.json()` চালায়। এটি কোন স্তরের?"],
      a: ["Controller", "Service", "Route"],
      why: ["Controllers read the request and send the answer. A service knows nothing about `req` and `res`.", "Controller অনুরোধ পড়ে ও উত্তর পাঠায়। Service `req` ও `res` সম্পর্কে কিছুই জানে না।"],
    },
    {
      q: ["A request says that the rug costs ৳1. What should the service do?", "অনুরোধে লেখা আছে কার্পেটের দাম ৳1। Service-এর কী করা উচিত?"],
      a: [["Look up the real price itself", "নিজের তথ্য থেকে আসল দাম বের করা"], ["Use the price in the request", "অনুরোধের দামটিই ব্যবহার করা"], ["Ask the browser for the price", "ব্রাউজারের কাছে দাম জানতে চাওয়া"]],
      why: ["Anyone can change a request before sending it. Take only the product and the quantity from it.", "পাঠানোর আগে যে কেউ অনুরোধ বদলে ফেলতে পারেন। সেখান থেকে শুধু পণ্য ও পরিমাণ নিন।"],
    },
  ],
  "error-handling-middleware": [
    {
      q: ["How does Express recognize an error handler?", "Express কীভাবে Error Handler চেনে?"],
      a: [["It has four parameters", "এতে চারটি Parameter থাকে"], ["Its name is `errorHandler`", "এর নাম `errorHandler`"], ["It is written first", "এটি সবার আগে লেখা হয়"]],
      why: ["`(error, req, res, next)`: all four have to be there. Add it after all routes.", "`(error, req, res, next)`: চারটিই থাকতে হবে। এটি সব Route-এর পরে যোগ করুন।"],
    },
    {
      q: ["Ten routes can throw errors. How many functions have to write the error answer?", "দশটি Route থেকে ত্রুটি আসতে পারে। ত্রুটির উত্তর লেখার জন্য কয়টি Function লাগবে?"],
      a: [["One, the error handler", "একটি, Error Handler"], ["Ten, one in each route", "দশটি, প্রতিটি Route-এ একটি"], ["None, Node.js does it", "একটিও না, Node.js তা করে"]],
      why: ["The routes only throw. One function after them answers, so every error looks the same.", "Route শুধু ত্রুটি তৈরি করে। সব Route-এর পরে থাকা একটি Function উত্তর দেয়, তাই সব ত্রুটির গঠন একই হয়।"],
    },
    {
      q: ["Why shouldn't you send `error.stack` to the client?", "`error.stack` বাইরে পাঠানো উচিত নয় কেন?"],
      a: [["It can reveal private details", "এতে ভেতরের তথ্য ফাঁস হতে পারে"], ["It is too long for JSON", "JSON-এর জন্য এটি বেশি লম্বা"], ["It is always empty", "এটি সব সময় ফাঁকা থাকে"]],
      why: ["It may contain file names or database details. Keep it in your log and send a short message.", "এতে ফাইলের নাম বা ডেটাবেসের তথ্য থাকতে পারে। এটি নিজের Log-এ রাখুন, বাইরে পাঠান ছোট একটি বার্তা।"],
    },
  ],
  "async-error-wrapper": [
    {
      q: ["In which version does Express pass on errors from `async` handlers by itself?", "Express-এর কোন সংস্করণ `async` Handler-এর ত্রুটি নিজে থেকেই এগিয়ে দেয়?"],
      a: ["Express 5", "Express 4", ["In none of them", "কোনোটিতেই না"]],
      why: ["In Express 4 the request hangs, so people wrap each handler.", "Express 4-এ অনুরোধ আটকে থাকে, তাই প্রতিটি Handler মুড়ে দিতে হয়।"],
    },
    {
      q: ["An Express 5 route calls `sendEmail(order)` without `await`, and it fails. What happens by default?", "Express 5-এর একটি Route `await` ছাড়া `sendEmail(order)` চালাল, আর সেটি ব্যর্থ হলো। স্বাভাবিক নিয়মে কী হবে?"],
      a: [["Node.js stops the server", "Node.js সার্ভার বন্ধ করে দেবে"], ["Your error handler answers", "আপনার Error Handler উত্তর দেবে"], ["Express sends the email again", "Express আবার ইমেইলটি পাঠাবে"]],
      why: ["Nobody waits for that promise, so the error never reaches the handler. Use `await` or `.catch(...)`.", "ওই Promise-এর জন্য কেউ অপেক্ষা করে না, তাই ত্রুটিটি Handler-এ পৌঁছায় না। `await` বা `.catch(...)` লিখুন।"],
    },
    {
      q: ["In an Express 4 project, what does `asyncHandler` do when a handler fails?", "Express 4-এর প্রকল্পে কোনো Handler ব্যর্থ হলে `asyncHandler` কী করে?"],
      a: [["It passes the error to `next`", "ত্রুটিটি `next`-এর কাছে পাঠায়"], ["It runs the handler again", "Handler-টি আবার চালায়"], ["It hides the error silently", "ত্রুটিটি চুপচাপ লুকিয়ে ফেলে"]],
      why: ["From `next`, the error goes on to your error handler. Without the wrapper, the request would hang.", "`next` থেকে ত্রুটিটি আপনার Error Handler-এ যায়। Wrapper না থাকলে অনুরোধটি ঝুলে থাকত।"],
    },
  ],
  "input-validation": [
    {
      q: ["An order has three wrong fields. What is the best answer?", "একটি অর্ডারে তিনটি ঘর ভুল। সবচেয়ে ভালো উত্তর কোনটি?"],
      a: [["All three problems, each with its field", "তিনটি সমস্যাই, ঘরের নামসহ"], ["Only the first problem", "শুধু প্রথম সমস্যাটি"], ["“Wrong input”", "“ভুল তথ্য”"]],
      why: ["The website can then show every message next to the right box.", "তখন ওয়েবসাইট প্রতিটি বার্তা সঠিক ঘরের পাশে দেখাতে পারে।"],
    },
    {
      q: ["The third item of an order has a wrong quantity. Which field name does this API report?", "অর্ডারের তৃতীয় পণ্যের পরিমাণ ভুল। এই API কোন ঘরের নাম জানাবে?"],
      a: ["`items.2.quantity`", "`items.3.quantity`", "`quantity.items.3`"],
      why: ["Counting starts at 0, so the third item has the number 2.", "গণনা শুরু হয় ০ থেকে, তাই তৃতীয় পণ্যের নম্বর ২।"],
    },
    {
      q: ["The order form already checks everything in the browser. Why must the server check again?", "অর্ডারের ফর্ম ব্রাউজারেই সবকিছু যাচাই করে। তবু সার্ভারে আবার যাচাই করতে হয় কেন?"],
      a: [["Requests can come without the form", "ফর্ম ছাড়াও অনুরোধ আসতে পারে"], ["Browsers can't check phone numbers", "ব্রাউজার ফোন নম্বর যাচাই করতে পারে না"], ["The form's checks are always too slow", "ফর্মের যাচাই সব সময় খুব ধীর হয়"]],
      why: ["Anyone can send a request with another tool and skip your form completely.", "অন্য টুল দিয়ে যে কেউ অনুরোধ পাঠাতে পারেন, তখন আপনার ফর্মের যাচাই চলেই না।"],
    },
  ],
  cors: [
    {
      q: ["Who follows the rules of CORS?", "CORS-এর নিয়ম কে মানে?"],
      a: [["Browsers", "ব্রাউজার"], ["Every program", "সব প্রোগ্রাম"], ["The database", "ডেটাবেস"]],
      why: ["Tools such as `curl` ignore it, so CORS doesn't replace a login.", "`curl`-এর মতো টুল এটি মানে না। তাই CORS কখনো লগইনের বিকল্প নয়।"],
    },
    {
      q: ["For a browser, are `http://localhost:5173` and `http://localhost:4000` the same address?", "ব্রাউজারের কাছে `http://localhost:5173` ও `http://localhost:4000` কি একই ঠিকানা?"],
      a: [["No, the ports are different", "না, Port আলাদা"], ["Yes, both are `localhost`", "হ্যাঁ, দুটিই `localhost`"], ["Yes, both start with `http`", "হ্যাঁ, দুটিই `http` দিয়ে শুরু"]],
      why: ["The protocol, the domain and the port all have to match.", "Protocol, Domain ও Port তিনটিই মিলতে হবে।"],
    },
    {
      q: ["The shop's website gets a CORS error. Where do you solve it?", "দোকানের ওয়েবসাইটে CORS-এর ত্রুটি দেখাচ্ছে। সমাধান কোথায় করবেন?"],
      a: [["In the API's settings", "API-এর সেটিংয়ে"], ["In the website's HTML", "ওয়েবসাইটের HTML-এ"], ["In each customer's browser", "প্রত্যেক ক্রেতার ব্রাউজারে"]],
      why: ["Only the API can give permission. It sends a header that names the website it allows.", "অনুমতি দিতে পারে শুধু API। কোন ওয়েবসাইটকে অনুমতি দেওয়া হলো, তা একটি Header-এ লিখে পাঠায়।"],
    },
  ],
  pagination: [
    {
      q: ["Someone asks for `?limit=1000000`. What should the API do?", "কেউ `?limit=1000000` চাইল। API-এর কী করা উচিত?"],
      a: [["Keep to a maximum, such as 50", "সর্বোচ্চ সীমা মানা, যেমন ৫০"], ["Send a million orders", "দশ লাখ অর্ডার পাঠানো"], ["Restart the server", "সার্ভার আবার চালু করা"]],
      why: ["Without a maximum, one request could keep the server busy.", "সীমা না থাকলে একটি অনুরোধই সার্ভারকে ব্যস্ত করে রাখতে পারে।"],
    },
    {
      q: ["Page 4 is requested with 10 orders per page. How many orders are skipped?", "প্রতি পৃষ্ঠায় ১০টি করে অর্ডার, চাওয়া হয়েছে পৃষ্ঠা ৪। কয়টি অর্ডার বাদ যাবে?"],
      a: [["30", "৩০টি"], ["40", "৪০টি"], ["4", "৪টি"]],
      why: ["`(page - 1) * limit` is 3 times 10. The first three pages are skipped.", "`(page - 1) * limit` মানে ৩ গুণ ১০। আগের তিনটি পৃষ্ঠা বাদ যায়।"],
    },
    {
      q: ["Why does each answer also contain the `total` number of orders?", "প্রতিটি উত্তরে মোট অর্ডারের সংখ্যা `total`-ও থাকে কেন?"],
      a: [["To work out how many pages there are", "মোট কয়টি পৃষ্ঠা তা হিসাব করতে"], ["To make the database answer faster", "ডেটাবেসের উত্তর দ্রুত করতে"], ["To stop people who ask for too much", "যাঁরা বেশি চান তাঁদের থামাতে"]],
      why: ["One page alone doesn't show how long the whole list is.", "শুধু একটি পৃষ্ঠা দেখে বোঝা যায় না পুরো তালিকা কত লম্বা।"],
    },
  ],
  "api-testing": [
    {
      q: ["Why does each test create a new app?", "প্রতিটি Test নতুন App তৈরি করে কেন?"],
      a: [["So that one test can't spoil the next", "যাতে একটি Test পরেরটিকে নষ্ট না করে"], ["Because Node.js needs it", "Node.js-এর জন্য এটি দরকার বলে"], ["To make the tests slower", "Test ধীর করার জন্য"]],
      why: ["If one test uses up the stock, another would fail for no clear reason.", "একটি Test মজুত শেষ করে ফেললে আরেকটি অকারণে ব্যর্থ হতো।"],
    },
    {
      q: ["An order has a bag that is in stock and too many rugs. The answer is `409`. What else should the test check?", "একটি অর্ডারে মজুতে থাকা ব্যাগ আছে, কিন্তু কার্পেট চাওয়া হয়েছে মজুতের চেয়ে বেশি। উত্তর এল `409`। পরীক্ষায় আর কী দেখা উচিত?"],
      a: [["The stock of the bag is unchanged", "ব্যাগের মজুত আগের মতোই আছে"], ["The stock of the bag went down", "ব্যাগের মজুত কমেছে"], ["The order was saved without rugs", "কার্পেট ছাড়াই অর্ডার জমা হয়েছে"]],
      why: ["An order that can't be filled must take nothing from the stock.", "যে অর্ডার নেওয়া সম্ভব নয়, তার জন্য মজুত থেকে কিছুই কমানো চলবে না।"],
    },
    {
      q: ["What does an API test show that a test of one single function can't?", "শুধু একটি Function পরীক্ষা করলে যা বোঝা যায় না, API পরীক্ষায় এমন কী বোঝা যায়?"],
      a: [["The parts work together", "সব অংশ একসঙ্গে ঠিকমতো কাজ করে"], ["The code is easy to read", "কোড সহজে পড়া যায়"], ["The server can never stop", "সার্ভার কখনো বন্ধ হবে না"]],
      why: ["A real request passes through routes, middleware and services, just like a customer's request.", "সত্যিকারের অনুরোধ Route, Middleware ও Service পার হয়ে যায়, ঠিক ক্রেতার অনুরোধের মতো।"],
    },
  ],
  streams: [
    {
      q: ["`res.write(line)` returns `false`. What does that tell you?", "`res.write(line)` থেকে `false` এলে কী বোঝা যায়?"],
      a: [["Wait before you send more", "আরও পাঠানোর আগে অপেক্ষা করতে হবে"], ["The line was lost and must be sent again", "লাইনটি হারিয়ে গেছে, আবার পাঠাতে হবে"], ["The customer closed the page", "ক্রেতা পৃষ্ঠাটি বন্ধ করে দিয়েছেন"]],
      why: ["The line is kept, but the buffer is full. The event `drain` says when there is room again.", "লাইনটি জমা আছে, তবে রাখার জায়গা ভরে গেছে। আবার জায়গা হলে `drain` Event তা জানায়।"],
    },
    {
      q: ["An export reads 300,000 orders and writes each one with `res.write()` in a loop. The customer's connection is slow. What happens?", "একটি লুপ ৩,০০,০০০ অর্ডার পড়ে প্রতিটি `res.write()` দিয়ে লিখছে। ক্রেতার ইন্টারনেট ধীর। কী হবে?"],
      a: [["The lines pile up in the server's memory", "লাইনগুলো সার্ভারের মেমোরিতে জমতে থাকবে"], ["The loop slows down to the speed of the customer", "লুপটি ক্রেতার গতির সঙ্গে মিলিয়ে ধীর হয়ে যাবে"], ["Express leaves out the lines that don't fit", "যে লাইনের জায়গা হয় না, Express তা বাদ দেবে"]],
      why: ["A loop doesn't look at the answer of `res.write()`. `pipeline()` does, and waits.", "লুপটি `res.write()`-এর উত্তর দেখে না। `pipeline()` দেখে এবং অপেক্ষা করে।"],
    },
    {
      q: ["The database fails in the middle of a download. Why does `pipeline()` break the connection off?", "ডাউনলোডের মাঝখানে ডেটাবেসে সমস্যা হলো। `pipeline()` তখন সংযোগ কেটে দেয় কেন?"],
      a: [["So that half a file doesn't look complete", "যাতে অর্ধেক ফাইলকে পুরো মনে না হয়"], ["So that the browser gets the status `500`", "যাতে ব্রাউজার ঠিকমতো `500` Status-টি পায়"], ["So that the database starts again", "যাতে ডেটাবেস আবার চালু হয়"]],
      why: ["The status `200` has already been sent. Only a broken connection can still show the problem.", "`200` Status তো আগেই চলে গেছে। সমস্যাটি বোঝানোর একমাত্র উপায় তখন সংযোগ কেটে দেওয়া।"],
    },
  ],
  "http-caching": [
    {
      q: ["The browser sends `If-None-Match: \"v7\"`, and the list still has the ETag `\"v7\"`. What does the server answer?", "ব্রাউজার পাঠাল `If-None-Match: \"v7\"`, আর তালিকার ETag এখনো `\"v7\"`। সার্ভার কী উত্তর দেবে?"],
      a: [["`304`, without a body", "`304`, কোনো তথ্য ছাড়া"], ["`200`, with the whole list", "`200`, পুরো তালিকাসহ"], ["`404`, without a body", "`404`, কোনো তথ্য ছাড়া"]],
      why: ["The browser already has this version. `304 Not Modified` tells it to use its copy.", "এই সংস্করণ ব্রাউজারের কাছেই আছে। `304 Not Modified` তাকে নিজের কপি ব্যবহার করতে বলে।"],
    },
    {
      q: ["What does `Cache-Control: no-cache` mean?", "`Cache-Control: no-cache` লিখলে কী বোঝায়?"],
      a: [["Ask before using the copy", "ব্যবহারের আগে জিজ্ঞেস করো"], ["Never keep a copy of this answer", "এই উত্তরের কোনো কপি রেখো না"], ["Keep the copy for as long as you like", "যত দিন খুশি কপিটি রেখে দাও"]],
      why: ["The name is misleading. `no-store` is the one that forbids keeping a copy.", "নামটি বিভ্রান্তিকর। কপি রাখতে নিষেধ করে `no-store`।"],
    },
    {
      q: ["A customer opens \"My orders\" and sees the orders of a stranger. Which header can cause this?", "একজন ক্রেতা \"আমার অর্ডার\" খুলে অন্য একজনের অর্ডার দেখলেন। কোন Header-এর কারণে এমন হতে পারে?"],
      a: ["`Cache-Control: public, max-age=60`", "`Cache-Control: private, no-cache`", "`Cache-Control: no-store`"],
      why: ["With `public`, a CDN may keep the answer for one customer and give it to the next.", "`public` লেখা থাকলে CDN একজনের উত্তর রেখে দিয়ে পরের জনকে দিতে পারে।"],
    },
  ],
  "idempotency-keys": [
    {
      q: ["Who creates the idempotency key of an order?", "একটি অর্ডারের Idempotency Key তৈরি করে কে?"],
      a: [["The website, before the first attempt", "ওয়েবসাইট, প্রথমবার পাঠানোর আগে"], ["The server, after it has saved the order", "সার্ভার, অর্ডারটি জমা হয়ে যাওয়ার পরে"], ["The database, together with the order number", "ডেটাবেস, অর্ডার নম্বরের সঙ্গে"]],
      why: ["The answer may get lost. Only a key that the website already has can be sent again.", "উত্তর পথে হারিয়ে যেতে পারে। যে Key ওয়েবসাইটের কাছে আগে থেকেই আছে, শুধু সেটিই আবার পাঠানো যায়।"],
    },
    {
      q: ["`async function send(order) { const key = crypto.randomUUID(); … }` runs again after a timeout. Why are there two orders?", "`async function send(order) { const key = crypto.randomUUID(); … }` সময় শেষ হওয়ার পর আবার চলল। অর্ডার দুটি হলো কেন?"],
      a: [["Each attempt has another key", "প্রতিবার আলাদা Key গেছে"], ["The key is too short to be safe", "Key-টি খুব ছোট, তাই নিরাপদ নয়"], ["`POST` can't have extra headers", "`POST`-এ বাড়তি Header দেওয়া যায় না"]],
      why: ["For the server, these are two different orders. Create the key outside of the function that sends.", "সার্ভারের কাছে এগুলো দুটি আলাদা অর্ডার। যে Function পাঠায়, Key তৈরি করুন তার বাইরে।"],
    },
    {
      q: ["Five requests with the same key arrive at the same moment. Why is only one order created?", "একই Key নিয়ে পাঁচটি অনুরোধ একই মুহূর্তে এল। অর্ডার একটিই তৈরি হয় কেন?"],
      a: [["The promise is saved at once", "Promise-টি সঙ্গে সঙ্গে জমা রাখা হয়"], ["Express handles one request per second", "Express সেকেন্ডে একটি অনুরোধ সামলায়"], ["The other four get the status `409`", "বাকি চারটি `409` Status পায়"]],
      why: ["The other four find the promise of the first one and wait for the same result.", "বাকি চারটি প্রথমটির Promise খুঁজে পায় এবং একই ফলাফলের জন্য অপেক্ষা করে।"],
    },
  ],
  "request-context": [
    {
      q: ["How does a service read the id of the current request?", "একটি Service চলতি অনুরোধের Id কীভাবে পড়বে?"],
      a: ["`context.getStore()`", "`context.run()`", "`res.locals.getStore()`"],
      why: ["`run()` starts a new store, once for each request. `getStore()` reads it, wherever the code is.", "`run()` প্রতিটি অনুরোধের জন্য নতুন ভান্ডার চালু করে। `getStore()` যেকোনো জায়গা থেকে সেটি পড়ে।"],
    },
    {
      q: ["`let requestId;` stands at the top of a file, and a middleware sets it for each request. When does the log become wrong?", "ফাইলের শুরুতে আছে `let requestId;`, আর একটি Middleware প্রতিটি অনুরোধে তা বদলায়। Log কখন ভুল হবে?"],
      a: [["When two requests run at once", "যখন দুটি অনুরোধ একসঙ্গে চলে"], ["When the server has been started again", "যখন সার্ভার আবার চালু করা হয়"], ["When a request has no body", "যখন অনুরোধে কোনো Body থাকে না"]],
      why: ["While the first one waits, the second one overwrites the id. Both now write the same id.", "প্রথমটি অপেক্ষা করার সময় দ্বিতীয়টি Id বদলে দেয়। তখন দুটিই একই Id লেখে।"],
    },
    {
      q: ["Which value belongs in the store, and not in a parameter?", "কোনটি Parameter-এ না দিয়ে ভান্ডারে রাখা উচিত?"],
      a: [["The request id for the log", "Log-এর জন্য Request Id"], ["The order that is saved", "যে অর্ডার জমা রাখা হচ্ছে"], ["The price that is calculated with", "যে দাম দিয়ে হিসাব হচ্ছে"]],
      why: ["What a function needs for its work should be visible in its parameters. The id only accompanies the request.", "কাজের জন্য Function-এর যা লাগে, তা তার Parameter-এই দেখা যাওয়া উচিত। Id শুধু অনুরোধের সঙ্গে থাকে।"],
    },
  ],
  "worker-threads": [
    {
      q: ["Which work belongs in a worker thread?", "কোন কাজটি Worker Thread-এ দেওয়া উচিত?"],
      a: [["Finding the best delivery route", "ডেলিভারির সেরা পথ হিসাব করা"], ["Waiting for an answer from a bank", "ব্যাংকের উত্তরের জন্য অপেক্ষা করা"], ["Reading an order from the database", "ডেটাবেস থেকে একটি অর্ডার পড়া"]],
      why: ["Only the calculation keeps the processor busy. Node.js waits for the other two in the background.", "শুধু হিসাবের কাজটিই Processor-কে ব্যস্ত রাখে। বাকি দুটির জন্য Node.js আড়ালে অপেক্ষা করে।"],
    },
    {
      q: ["A route handler calculates for four seconds in the main thread. Another customer asks for `/health` meanwhile. What happens?", "একটি Route মূল Thread-এ চার সেকেন্ড ধরে হিসাব করছে। এর মধ্যে আরেকজন `/health` চাইলেন। কী হবে?"],
      a: [["It answers after the calculation", "হিসাব শেষ হওয়ার পর উত্তর আসবে"], ["It answers at once, as always", "সব সময়ের মতো সঙ্গে সঙ্গে উত্তর আসবে"], ["Express stops the calculation first", "Express আগে হিসাবটি থামিয়ে দেবে"]],
      why: ["One thread does one thing at a time. A worker leaves the main thread free for others.", "একটি Thread একবারে একটিই কাজ করে। Worker থাকলে মূল Thread অন্যদের জন্য ফাঁকা থাকে।"],
    },
    {
      q: ["How does the result get from the worker to the main thread?", "Worker থেকে ফলাফল মূল Thread-এ পৌঁছায় কীভাবে?"],
      a: [["As a message", "বার্তা হিসেবে"], ["Through a shared variable", "দুজনের একই Variable দিয়ে"], ["With `return` in the worker file", "Worker ফাইলের `return` দিয়ে"]],
      why: ["The two threads don't share variables. The worker calls `parentPort.postMessage()`.", "দুটি Thread-এর মধ্যে Variable ভাগাভাগি হয় না। Worker চালায় `parentPort.postMessage()`।"],
    },
  ],
};
