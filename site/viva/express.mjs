// Oral exam questions for each lesson, with an answer to say aloud.
export default {
  "rest-basics": [
    {
      q: ["What is an API, and what is REST?", "API কী, আর REST কী?"],
      a: ["An API lets programs talk to each other, for example a website that asks a server for its products. REST is a common style for such APIs. The address names a thing, such as `/api/orders/42`, and the HTTP method says what to do with it.", "API-এর মাধ্যমে একটি প্রোগ্রাম আরেকটির সঙ্গে কথা বলে, যেমন ওয়েবসাইট সার্ভারের কাছে পণ্যের তালিকা চায়। REST হলো এমন API বানানোর একটি প্রচলিত নিয়ম। এতে `/api/orders/42`-এর মতো ঠিকানা জিনিসটির নাম বলে, আর HTTP Method বলে কী করতে হবে।"],
    },
    {
      q: ["What is the difference between `PUT` and `PATCH`?", "`PUT` ও `PATCH`-এর পার্থক্য কী?"],
      a: ["`PUT` replaces something completely, so I send the whole new version. `PATCH` changes only a part of it. If an order has been packed, I use `PATCH` and send only the new status, not the whole order.", "`PUT` কোনো কিছু পুরোপুরি বদলে দেয়, তাই পুরো নতুন তথ্যটিই পাঠাতে হয়। `PATCH` শুধু একটি অংশ বদলায়। যেমন অর্ডার প্যাক করা হয়ে গেলে `PATCH` দিয়ে শুধু নতুন অবস্থাটি পাঠাব, পুরো অর্ডার নয়।"],
    },
  ],
  "app-and-router": [
    {
      q: ["What are the app and a router in Express?", "Express-এ App ও Router কী?"],
      a: ['`express()` creates the app, which receives every request. A router is a small part of the app that looks after one topic, such as products. I connect it to an address with `app.use("/api/products", router)`.', '`express()` দিয়ে App তৈরি হয়, সব অনুরোধ প্রথমে সেখানেই আসে। Router হলো App-এর একটি ছোট অংশ, যা একটি বিষয় সামলায়, যেমন পণ্য। `app.use("/api/products", router)` লিখে একে একটি ঠিকানার সঙ্গে যুক্ত করি।'],
    },
    {
      q: ["What is the job of a router, and what does it leave to the controller?", "Router-এর কাজ কোনটুকু, আর কোন কাজ Controller-এর?"],
      a: ["The router only decides who handles a request: it connects a method and an address to a function. The controller then reads the request and sends the answer. So I can change an answer without touching the addresses.", "কোন অনুরোধ কে সামলাবে, Router শুধু তা ঠিক করে। অর্থাৎ Method ও ঠিকানাকে একটি Function-এর সঙ্গে যুক্ত করে। এরপর অনুরোধ পড়া ও উত্তর পাঠানো Controller-এর কাজ। তাই ঠিকানায় হাত না দিয়েই উত্তর বদলানো যায়।"],
    },
  ],
  "params-query-body": [
    {
      q: ["What are `req.params`, `req.query` and `req.body` used for?", "`req.params`, `req.query` ও `req.body` কোন কাজে লাগে?"],
      a: ["`req.params` says which thing I mean, such as the id in `/api/orders/42`. `req.query` is for filters, sorting and pages, such as `?status=pending`. `req.body` carries new or changed data, usually as JSON.", "কোন জিনিসটি চাই তা বলে `req.params`, যেমন `/api/orders/42`-এর id। বাছাই, সাজানো ও পৃষ্ঠার জন্য `req.query`, যেমন `?status=pending`। আর নতুন বা বদলানো তথ্য থাকে `req.body`-তে, সাধারণত JSON আকারে।"],
    },
    {
      q: ["You want to filter a list of orders by status. Why is the query the right place, not the body?", "অর্ডারের তালিকা অবস্থা অনুযায়ী বাছাই করতে চান। এর জন্য Body না নিয়ে Query নেওয়া ঠিক কেন?"],
      a: ["A filter doesn't create or change anything, so the request stays a `GET`, and its data belongs in the address. With `?status=pending&page=2`, I can also save or share the link and see the same list again.", "বাছাই করলে কিছু তৈরি হয় না বা বদলায় না। তাই অনুরোধটি `GET`-ই থাকে, আর তার তথ্য থাকে ঠিকানায়। `?status=pending&page=2` থাকলে লিংকটি রেখে দেওয়া বা কাউকে পাঠানো যায়, খুললে একই বাছাই করা তালিকা পাওয়া যায়।"],
    },
  ],
  "http-status-codes": [
    {
      q: ["What do status codes that start with 2, 4 and 5 mean?", "২, ৪ ও ৫ দিয়ে শুরু হওয়া Status Code-এর মানে কী?"],
      a: ["Codes starting with 2 mean success, such as `200`. Codes starting with 4 mean a problem in the request, such as `404` when there is no such product. Codes starting with 5 mean that something went wrong on the server.", "২ দিয়ে শুরু হলে কাজ সফল, যেমন `200`। ৪ দিয়ে শুরু হলে অনুরোধে সমস্যা, যেমন এমন কোনো পণ্য না থাকলে `404`। আর ৫ দিয়ে শুরু হলে বুঝতে হবে সার্ভারে কিছু ভুল হয়েছে।"],
    },
    {
      q: ["When would you send `400`, and when `422`?", "কখন `400` আর কখন `422` পাঠাবেন?"],
      a: ["I send `400` when the server can't even read the request, for example because the JSON is broken. I send `422` when the JSON is fine but a value in it isn't, such as a wrong phone number. In both cases the client has to correct the request.", "সার্ভার অনুরোধটি পড়তেই না পারলে `400` পাঠাব, যেমন JSON লেখায় ভুল থাকলে। JSON ঠিক আছে কিন্তু ভেতরের কোনো মান ঠিক নেই, যেমন ভুল ফোন নম্বর, তাহলে `422`। দুই ক্ষেত্রেই যে অনুরোধ পাঠিয়েছে, তাকেই তা ঠিক করতে হবে।"],
    },
  ],
  "environment-variables": [
    {
      q: ["What is an environment variable, and why do we use it?", "Environment Variable কী, আর কেন ব্যবহার করি?"],
      a: ["It is a setting that lives outside the code, such as the port or a secret key. My computer and the real server can then have different values while the code stays the same. In Node.js, I read it from `process.env`.", "এটি কোডের বাইরে রাখা একটি সেটিং, যেমন Port বা গোপন Key। এতে কোড একই রেখে আমার কম্পিউটারে ও আসল সার্ভারে আলাদা মান ব্যবহার করা যায়। Node.js-এ মানটি পড়ি `process.env` থেকে।"],
    },
    {
      q: ["What is the difference between `.env` and `.env.example`?", "`.env` আর `.env.example`-এর পার্থক্য কী?"],
      a: ["`.env` holds the real values, so Git must ignore it. `.env.example` shows only the names with harmless sample values, and it is committed. A new team member copies it to `.env` and fills in the real values.", "`.env`-এ আসল মানগুলো থাকে, তাই এটি Git-এ জমা দেওয়া হয় না। `.env.example`-এ থাকে শুধু নাম ও নমুনা মান, আর এটি জমা দেওয়া হয়। দলে নতুন কেউ এলে এটি কপি করে `.env` বানান এবং আসল মানগুলো বসান।"],
    },
  ],
  "custom-middleware": [
    {
      q: ["What is middleware in Express?", "Express-এ Middleware কী?"],
      a: ["Middleware is a function that runs between the request and the answer. It gets `req`, `res` and `next`. It can check something, add something or stop the request, and it calls `next()` to go on.", "Middleware হলো এমন একটি Function, যা অনুরোধ আসা ও উত্তর যাওয়ার মাঝখানে চলে। এটি `req`, `res` ও `next` পায়। এটি কিছু যাচাই বা যোগ করতে পারে, অনুরোধ থামাতেও পারে। পরের ধাপে যেতে `next()` চালায়।"],
    },
    {
      q: ["Does the order of middleware matter? Give an example.", "Middleware-এর ক্রম কি গুরুত্বপূর্ণ? একটি উদাহরণ দিন।"],
      a: ["Yes, because middleware runs in the order I write it. `express.json()` has to come before the routes, otherwise they can't read the body. In the same way, the check of an API key has to come before the routes it protects.", "হ্যাঁ, কারণ যে ক্রমে লেখা হয় Middleware সেই ক্রমেই চলে। `express.json()` Route-গুলোর আগে না থাকলে সেখানে Body পড়া যায় না। একইভাবে API Key যাচাইও সেই Route-গুলোর আগে থাকতে হবে, যেগুলোকে এটি সুরক্ষা দেয়।"],
    },
  ],
  "service-layer": [
    {
      q: ["What are the three layers of this API, and what does each one do?", "এই API-এর তিনটি স্তর কী কী, আর কোনটির কাজ কী?"],
      a: ["Routes connect an address to a controller. Controllers read the request and send the answer. Services hold the shop's rules, for example that a shipped order can no longer be cancelled.", "Route একটি ঠিকানাকে Controller-এর সঙ্গে যুক্ত করে। Controller অনুরোধ পড়ে ও উত্তর পাঠায়। আর Service-এ থাকে দোকানের নিয়মকানুন, যেমন পাঠিয়ে দেওয়া অর্ডার আর বাতিল করা যায় না।"],
    },
    {
      q: ["Why shouldn't a service use `req` and `res`?", "Service-এ `req` ও `res` ব্যবহার করা উচিত নয় কেন?"],
      a: ["Without them, I can test the rules without a server and use them again in another program. If something is wrong, the service only throws an error, and another part turns it into an answer. Each part keeps one clear job.", "এগুলো না থাকলে সার্ভার ছাড়াই নিয়মগুলো পরীক্ষা করা যায়, অন্য প্রোগ্রামেও ব্যবহার করা যায়। কিছু ভুল হলে Service শুধু ত্রুটি তৈরি করে, আর সেটিকে উত্তরে রূপ দেয় অন্য অংশ। এতে প্রতিটি অংশের কাজ স্পষ্ট থাকে।"],
    },
  ],
  "error-handling-middleware": [
    {
      q: ["What is an error handler in Express, and where do you put it?", "Express-এ Error Handler কী, আর কোথায় রাখতে হয়?"],
      a: ["It is a middleware with four parameters: `(error, req, res, next)`. The routes only throw errors, and this one function turns them into answers. I add it after all routes, so that it can catch the errors from all of them.", "এটি চারটি Parameter-এর একটি Middleware: `(error, req, res, next)`। Route শুধু ত্রুটি তৈরি করে, আর এই একটি Function সেগুলোকে উত্তরে রূপ দেয়। এটি সব Route-এর পরে যোগ করি, যাতে সবগুলোর ত্রুটিই এখানে আসে।"],
    },
    {
      q: ["How do you treat an unexpected error differently from an expected one?", "প্রত্যাশিত ও অপ্রত্যাশিত ত্রুটি আপনি কীভাবে আলাদাভাবে সামলাবেন?"],
      a: ["An expected error, such as too little stock, goes to the client with its own status and message. For an unexpected one, I log the details on the server and send only a general message with status `500`. The client never sees internal details.", "মজুত কম থাকার মতো প্রত্যাশিত ত্রুটি নিজের Status ও বার্তাসহ পাঠাই। অপ্রত্যাশিত কিছু হলে বিস্তারিত তথ্য সার্ভারের Log-এ রাখি, আর বাইরে যায় `500`-সহ শুধু একটি সাধারণ বার্তা। ভেতরের তথ্য বাইরের কেউ দেখতে পান না।"],
    },
  ],
  "async-error-wrapper": [
    {
      q: ["Why did people write an async wrapper for Express 4?", "Express 4-এর জন্য Async Wrapper লিখতে হতো কেন?"],
      a: ["An `async` handler returns a promise, and Express 4 doesn't notice when that promise is rejected. The request then hangs, and the customer keeps waiting. The wrapper catches the error and hands it to Express, so the error handler can answer.", "`async` Handler একটি Promise ফেরত দেয়, আর সেটি ব্যর্থ হলে Express 4 টের পায় না। তখন অনুরোধটি ঝুলে থাকে, ক্রেতা অপেক্ষা করতেই থাকেন। Wrapper ত্রুটিটি ধরে Express-কে দেয়, ফলে Error Handler উত্তর দিতে পারে।"],
    },
    {
      q: ["You move a project from Express 4 to Express 5. What can you do with the wrappers?", "একটি প্রকল্প Express 4 থেকে Express 5-এ নিলেন। Wrapper-গুলো নিয়ে কী করবেন?"],
      a: ["I can remove them, because Express 5 passes on errors from `async` handlers by itself. They do no harm, so I can do that step by step. I still have to write `await`, because an error in a promise that nobody waits for is not caught.", "সরিয়ে ফেলা যায়, কারণ Express 5 `async` Handler-এর ত্রুটি নিজেই এগিয়ে দেয়। থাকলেও ক্ষতি নেই, তাই ধীরে ধীরে সরালেই চলে। তবে `await` লিখতেই হবে, কারণ যে Promise-এর জন্য কেউ অপেক্ষা করে না, তার ত্রুটি ধরা পড়ে না।"],
    },
  ],
  "input-validation": [
    {
      q: ["What is input validation?", "Input Validation কী?"],
      a: ["It means that I check data from outside before my code uses it: its type, its length and the allowed values. For example, the quantity in an order must be a whole number from 1 to 10. Anything else is refused with a clear message.", "এর মানে বাইরে থেকে আসা তথ্য ব্যবহারের আগে যাচাই করা: তার ধরন, দৈর্ঘ্য ও মান ঠিক আছে কি না। যেমন অর্ডারে পণ্যের পরিমাণ ১ থেকে ১০-এর মধ্যে একটি পূর্ণ সংখ্যা হতে হবে। অন্য কিছু হলে স্পষ্ট বার্তাসহ তা ফিরিয়ে দেওয়া হয়।"],
    },
    {
      q: ["Would you write the checks by hand or use a library such as Zod?", "যাচাইগুলো হাতে লিখবেন, নাকি Zod-এর মতো Library ব্যবহার করবেন?"],
      a: ["For a few fields, my own checks are enough, and I can see exactly how they work. In a larger project, I would use a library such as Zod, because it saves a lot of code. Either way, I report all problems together and name each field.", "ঘর অল্প কয়েকটি হলে নিজের লেখা যাচাই যথেষ্ট, কীভাবে কাজ করে তা-ও বোঝা যায়। বড় প্রকল্পে Zod-এর মতো Library নেব, কারণ এতে অনেক কম কোড লিখতে হয়। যেভাবেই করি, সব সমস্যা একসঙ্গে জানাব এবং প্রতিটি ঘরের নাম বলব।"],
    },
  ],
  cors: [
    {
      q: ["What is CORS?", "CORS কী?"],
      a: ["A browser doesn't let a page on one address read answers from another address unless the other side agrees. CORS is how an API agrees: it sends a header that names the website it allows. The shop's website can then read answers from an API on another port or domain.", "এক ঠিকানার পেজ অন্য ঠিকানার উত্তর পড়তে চাইলে ব্রাউজার তা আটকে দেয়, যদি না অপর পক্ষ অনুমতি দেয়। API সেই অনুমতি দেয় CORS দিয়ে: কোন ওয়েবসাইট অনুমতি পেল, তা একটি Header-এ লিখে পাঠায়। তখন দোকানের ওয়েবসাইট অন্য Port বা Domain-এর API-এর উত্তরও পড়তে পারে।"],
    },
    {
      q: ["You have set up CORS for one website. Is your API now safe from everyone else?", "শুধু একটি ওয়েবসাইটের জন্য CORS চালু করেছেন। আপনার API কি এখন অন্য সবার কাছ থেকে নিরাপদ?"],
      a: ["No. CORS only tells browsers which website may read the answers. A tool such as `curl` ignores it and can still send requests. Private data needs a real check, such as an API key or a login.", "না। কোন ওয়েবসাইট উত্তর পড়তে পারবে, CORS শুধু ব্রাউজারকে তা জানায়। `curl`-এর মতো টুল এটি মানে না, তাই তখনো অনুরোধ পাঠাতে পারে। গোপন তথ্যের জন্য API Key বা লগইনের মতো আসল যাচাই লাগবেই।"],
    },
  ],
  pagination: [
    {
      q: ["What is pagination, and why does an API need it?", "Pagination কী, আর API-তে কেন দরকার?"],
      a: ["Pagination means sending a long list in small parts, one page at a time. A shop may have thousands of orders, and sending all of them at once would be slow. The client asks for one page, for example with `?page=2&limit=10`.", "Pagination মানে লম্বা একটি তালিকা ছোট ছোট অংশে, একবারে একটি করে পৃষ্ঠা পাঠানো। দোকানে হাজার হাজার অর্ডার থাকতে পারে, সব একসঙ্গে পাঠাতে অনেক সময় লাগে। তাই `?page=2&limit=10`-এর মতো অনুরোধে শুধু একটি পৃষ্ঠা চাওয়া হয়।"],
    },
    {
      q: ["There are 45 orders and 10 per page. How does the website know how many pages to show?", "মোট ৪৫টি অর্ডার, প্রতি পৃষ্ঠায় ১০টি। কয়টি পৃষ্ঠা দেখাতে হবে, ওয়েবসাইট তা কীভাবে জানে?"],
      a: ["The answer contains the total number of orders as well as the orders of this page. The website divides the total by the limit and rounds up. 45 divided by 10 is 4.5, so there are 5 pages, and the last one has only 5 orders.", "উত্তরে ওই পৃষ্ঠার অর্ডারের সঙ্গে মোট অর্ডারের সংখ্যাও থাকে। ওয়েবসাইট মোট সংখ্যাকে প্রতি পৃষ্ঠার সংখ্যা দিয়ে ভাগ করে, ভগ্নাংশ থাকলে পরের পূর্ণ সংখ্যা নেয়। ৪৫ ভাগ ১০ হলো ৪.৫, তাই পৃষ্ঠা ৫টি, আর শেষটিতে মাত্র ৫টি অর্ডার।"],
    },
  ],
  "api-testing": [
    {
      q: ["What is an API test?", "API পরীক্ষা কী?"],
      a: ["An API test starts the app, sends real requests and checks the answers. For example, I send a new order to `POST /api/orders` and expect the status `201`. This shows that routes, middleware and services work together.", "API পরীক্ষা App চালু করে, সত্যিকারের অনুরোধ পাঠায় এবং উত্তর মিলিয়ে দেখে। যেমন `POST /api/orders`-এ একটি নতুন অর্ডার পাঠিয়ে দেখি Status `201` আসে কি না। এতে বোঝা যায় Route, Middleware ও Service একসঙ্গে ঠিকমতো কাজ করছে।"],
    },
    {
      q: ["How would you test an Express API without installing a test library?", "কোনো Test Library ইনস্টল না করে একটি Express API কীভাবে পরীক্ষা করবেন?"],
      a: ["Node.js already has what I need. `node:test` runs the tests, `node:assert` compares the values, and `fetch` sends the requests. I create a new app before each test, so that every test starts with the same data.", "যা লাগে তা Node.js-এই আছে। `node:test` পরীক্ষা চালায়, `node:assert` মান মেলায়, আর `fetch` অনুরোধ পাঠায়। প্রতিটি পরীক্ষার আগে নতুন App তৈরি করব, যাতে সব পরীক্ষা একই তথ্য দিয়ে শুরু হয়।"],
    },
  ],
  streams: [
    {
      q: ["What is backpressure?", "Backpressure কী?"],
      a: ["It is what happens when the sender is faster than the receiver. My server can read orders from the database faster than a phone can download them. The sender then has to wait, or the data piles up in memory. `res.write()` returns `false` to say so, and `pipeline()` waits by itself.", "যে পাঠায় সে যদি যে নেয় তার চেয়ে দ্রুত হয়, তখন যা ঘটে তা-ই Backpressure। একটি ফোন যত দ্রুত ডাউনলোড করতে পারে, আমার সার্ভার ডেটাবেস থেকে তার চেয়ে দ্রুত অর্ডার পড়ে। তখন থামতে হয়, না হলে তথ্য মেমোরিতে জমতে থাকে। `res.write()` তা জানাতে `false` দেয়, আর `pipeline()` নিজে থেকেই অপেক্ষা করে।"],
    },
    {
      q: ["When would you send an answer as a stream, and when with `res.json()`?", "কখন Stream দিয়ে উত্তর পাঠাবেন, আর কখন `res.json()` দিয়ে?"],
      a: ["For a page of ten orders, I use `res.json()`. It's simple, and an error can still become a proper `500`. For an export of all orders or a large file, I use a stream, because the memory stays small and the download starts at once. The price is that I can't change the status code once the first piece has been sent.", "দশটি অর্ডারের একটি পৃষ্ঠার জন্য `res.json()` ব্যবহার করি। এটি সহজ, আর সমস্যা হলে ঠিকমতো `500` পাঠানো যায়। সব অর্ডারের তালিকা বা বড় ফাইলের জন্য Stream নিই, কারণ মেমোরি কম লাগে এবং ডাউনলোড সঙ্গে সঙ্গে শুরু হয়। তবে প্রথম অংশ চলে যাওয়ার পর Status Code আর বদলানো যায় না।"],
    },
  ],
  "http-caching": [
    {
      q: ["What is an ETag, and how does it lead to a `304`?", "ETag কী, আর এর মাধ্যমে `304` আসে কীভাবে?"],
      a: ["An ETag is a short name for one version of an answer. The browser keeps the answer together with it. Next time, it sends the ETag in `If-None-Match`. If the version is still the same, the server answers `304 Not Modified` without a body, and the browser shows its own copy.", "ETag হলো উত্তরের একটি সংস্করণের ছোট নাম। ব্রাউজার উত্তরের সঙ্গে এটিও রেখে দেয়। পরেরবার `If-None-Match`-এ সেই ETag পাঠায়। সংস্করণ একই থাকলে সার্ভার কোনো তথ্য ছাড়া `304 Not Modified` জানায়, আর ব্রাউজার নিজের কপিটি দেখায়।"],
    },
    {
      q: ["You cache the product list for 60 seconds, and a price changes. Is that a problem?", "পণ্যের তালিকা ৬০ সেকেন্ডের জন্য Cache করলেন, এর মধ্যে একটি দাম বদলাল। এতে কি সমস্যা হবে?"],
      a: ["For up to a minute, some customers see the old price. For a list, I accept that, because the server has much less work. The order itself never uses the price from the page. It looks the price up again. If the old price must not appear at all, I use `no-cache`, so the browser asks each time.", "সর্বোচ্চ এক মিনিট কিছু ক্রেতা পুরোনো দাম দেখবেন। তালিকার বেলায় আমি এটি মেনে নিই, কারণ সার্ভারের কাজ অনেক কমে। অর্ডার কখনো পৃষ্ঠার দাম ব্যবহার করে না, নতুন করে দাম দেখে নেয়। পুরোনো দাম একেবারেই দেখানো না গেলে `no-cache` দিই, তখন ব্রাউজার প্রতিবার জিজ্ঞেস করে।"],
    },
  ],
  "idempotency-keys": [
    {
      q: ["What does idempotent mean? Give an example.", "Idempotent মানে কী? একটি উদাহরণ দিন।"],
      a: ["An operation is idempotent if repeating it changes nothing more. Setting an order to \"cancelled\" twice leaves it cancelled. Placing an order twice is different, because then there are two orders. `GET`, `PUT` and `DELETE` should be idempotent. For `POST`, I add an idempotency key.", "কোনো কাজ আবার করলে যদি নতুন কিছু না বদলায়, তাহলে সেটি Idempotent। একটি অর্ডার দুবার \"বাতিল\" করলেও সেটি বাতিলই থাকে। কিন্তু দুবার অর্ডার দিলে অর্ডার হয় দুটি। `GET`, `PUT` ও `DELETE` Idempotent হওয়া উচিত। `POST`-এর জন্য আমি Idempotency Key যোগ করি।"],
    },
    {
      q: ["Where would you store idempotency keys in a real shop?", "সত্যিকারের দোকানে Idempotency Key কোথায় রাখবেন?"],
      a: ["In the database, in a table with a unique rule on the key. I save the key and the order in the same transaction, so there is never one without the other. A Map in memory is lost at every restart, and a second server doesn't know it. I delete old keys after a day or so.", "ডেটাবেসে, এমন একটি টেবিলে যেখানে Key-এর ওপর Unique নিয়ম আছে। Key ও অর্ডার একই Transaction-এ জমা রাখি, যাতে একটি ছাড়া অন্যটি কখনো না থাকে। মেমোরির Map সার্ভার আবার চালু হলে হারিয়ে যায়, আর দ্বিতীয় সার্ভার সেটির কথা জানেই না। দিনখানেক পর পুরোনো Key মুছে দিই।"],
    },
  ],
  "request-context": [
    {
      q: ["What is `AsyncLocalStorage` good for?", "`AsyncLocalStorage` কী কাজে লাগে?"],
      a: ["It gives each request a small store of its own. Every function that runs for this request can read it, also after an `await`, without getting it as a parameter. I use it for the request id in the log. With it, I can find all lines of one failed order among thousands of others.", "এটি প্রতিটি অনুরোধকে ছোট একটি নিজস্ব ভান্ডার দেয়। ওই অনুরোধের জন্য চলা যেকোনো Function সেটি পড়তে পারে, `await`-এর পরেও, আর Parameter হিসেবে পাঠাতে হয় না। আমি এতে Log-এর জন্য Request Id রাখি। তাতে হাজারো লাইনের মধ্যে ব্যর্থ একটি অর্ডারের সব লাইন খুঁজে পাওয়া যায়।"],
    },
    {
      q: ["Why not put everything into the context, such as the current order?", "চলতি অর্ডারের মতো সবকিছু এই Context-এ রাখলে অসুবিধা কী?"],
      a: ["Then nobody can see what a function really needs. It works in a request and fails in a test, because the store is empty there. So I keep only things that accompany a request, such as its id. The order stays a normal parameter, and the function is easy to read and to test.", "তখন একটি Function-এর আসলে কী লাগে, তা দেখে বোঝা যায় না। অনুরোধের মধ্যে সেটি চলে, কিন্তু Test-এ ব্যর্থ হয়, কারণ সেখানে ভান্ডার ফাঁকা। তাই শুধু অনুরোধের সঙ্গে থাকা জিনিস রাখি, যেমন তার Id। অর্ডার থাকে সাধারণ Parameter হিসেবে, ফলে Function-টি পড়া ও পরীক্ষা করা সহজ হয়।"],
    },
  ],
  "worker-threads": [
    {
      q: ["Node.js runs JavaScript in one thread. How can it serve many customers at once?", "Node.js JavaScript চালায় একটি Thread-এ। তাহলে একসঙ্গে অনেক ক্রেতাকে সামলায় কীভাবে?"],
      a: ["Most requests spend their time waiting, for example for a database. Node.js doesn't stand still during that time. It goes on with other requests and returns when the answer is there. That works well as long as no code calculates for long. A calculation of four seconds stops everybody for four seconds.", "বেশির ভাগ অনুরোধের সময় কাটে অপেক্ষায়, যেমন ডেটাবেসের জন্য। Node.js তখন বসে থাকে না। অন্য অনুরোধের কাজ করে, আর উত্তর এলে আগেরটিতে ফিরে আসে। কোনো কোড লম্বা সময় হিসাব না করলে এটি ভালোই চলে। চার সেকেন্ডের একটি হিসাব সবাইকে চার সেকেন্ড আটকে রাখে।"],
    },
    {
      q: ["Would you start a new worker for every request?", "প্রতিটি অনুরোধের জন্য কি নতুন Worker চালু করবেন?"],
      a: ["No. Each start costs time and memory, and a hundred requests would mean a hundred threads for a few processor cores. I keep a fixed number of workers in a pool and let further jobs wait in a queue. I also limit the size of a job, so that one request can't calculate for hours.", "না। প্রতিবার চালু করতে সময় ও মেমোরি লাগে, আর একশ অনুরোধ মানে মাত্র কয়েকটি Processor Core-এর জন্য একশটি Thread। আমি একটি Pool-এ নির্দিষ্টসংখ্যক Worker রাখি, বাড়তি কাজ সারিতে অপেক্ষা করে। কাজের আকারও সীমিত রাখি, যাতে একটি অনুরোধ ঘণ্টার পর ঘণ্টা হিসাব না করে।"],
    },
  ],
};
