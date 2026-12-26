# Node.js + Express-এর ধারণাসমূহ

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

Node.js দিয়ে সার্ভারে JavaScript চালানো যায়, আর Express সেখানে ওয়েব অনুরোধের উত্তর দেওয়ার কাজটি সহজ করে দেয়। এখানকার ধারণাগুলো একটি দোকানের API থেকে নেওয়া হয়েছে, যা পণ্য দেখায়, অর্ডার নেয় এবং দোকানের কর্মীদের অর্ডার সামলাতে সাহায্য করে।

<!-- contents -->
**প্রাথমিক স্তর:** [REST-এর মূল কথা](#rest-এর-মূল-কথা) · [Express App ও Router](#express-app-ও-router) · [Route Params, Query ও Body](#route-params-query-ও-body) · [HTTP Status Code](#http-status-code) · [Environment Variable](#environment-variable)

**মধ্যম স্তর:** [নিজস্ব Middleware](#নিজস্ব-middleware) · [Service Layer](#service-layer) · [এক জায়গায় ত্রুটি সামলানোর Middleware](#এক-জায়গায়-ত্রুটি-সামলানোর-middleware) · [Async ত্রুটির Wrapper](#async-ত্রুটির-wrapper) · [তথ্য যাচাই (Input Validation)](#তথ্য-যাচাই-input-validation) · [CORS](#cors) · [Pagination](#pagination) · [API পরীক্ষা](#api-পরীক্ষা)

**উচ্চতর স্তর:** [Stream ও বড় উত্তর](#stream-ও-বড়-উত্তর) · [HTTP Caching](#http-caching) · [Idempotency Key](#idempotency-key) · [Request Context](#request-context) · [Worker Thread](#worker-thread)
<!-- /contents -->

## REST-এর মূল কথা
<!-- id: rest-basics; level: beginner -->

**API**-এর মাধ্যমে একটি প্রোগ্রাম আরেকটির সঙ্গে কথা বলে। যেমন ওয়েবসাইট জানতে চায় "আপনাদের কী কী পণ্য আছে?", আর API সেই তথ্য পাঠিয়ে দেয়। এমন API বানানোর একটি বহুল প্রচলিত নিয়ম হলো **REST**। এতে ঠিকানা বলে দেয় কোন জিনিসের কথা হচ্ছে, আর HTTP Method বলে দেয় সেটি নিয়ে কী করতে হবে।

| অনুরোধ | অর্থ |
|---|---|
| `GET /api/products` | পণ্যগুলো দেখাও |
| `POST /api/orders` | নতুন অর্ডার নাও |
| `GET /api/orders/42` | একটি অর্ডার দেখাও |
| `PATCH /api/orders/42/status` | অর্ডারের একটি অংশ বদলাও |

`PUT` কোনো কিছু পুরোপুরি বদলে দেয়, আর `DELETE` মুছে ফেলে। তথ্য সাধারণত JSON আকারে আসা-যাওয়া করে।

<!-- example -->
### বাস্তব উদাহরণ: অর্ডার নিয়ে কর্মীরা যা যা করতে পারেন

```js src/routes/order-routes.js
router.get("/", validate("query", checkOrderQuery), controller.list);
router.get("/:id", controller.get);
router.patch("/:id/status", validate("body", checkStatusChange), controller.changeStatus);
```

ঠিকানাগুলোতে শুধু জিনিসের নাম আছে। কী করতে হবে তা বোঝাচ্ছে `get` বা `patch`-এর মতো Method।

<!-- mistake -->
### সাধারণ ভুল: GET দিয়ে তথ্য বদলানো

ব্রাউজার ও সার্চ ইঞ্জিন অনেক সময় নিজে থেকেই `GET` ঠিকানা খোলে। তাই `GET /orders/42/cancel` দিয়ে অর্ডার বাতিল করা গেলে কারও অজান্তেই তা ঘটে যেতে পারে। তথ্য বদলাতে `POST`, `PATCH` বা `DELETE` ব্যবহার করুন।

## Express App ও Router
<!-- id: app-and-router; level: beginner -->

`express()` যে **App** তৈরি করে, সব অনুরোধ প্রথমে সেখানেই আসে। **Router** হলো App-এর একটি ছোট অংশ, যা একটি নির্দিষ্ট বিষয় সামলায়, যেমন শুধু পণ্য। প্রতিটি Router আলাদা ফাইলে থাকে, তাই প্রকল্প বড় হলেও গোছানো থাকে।

`app.use("/api/products", router)` লিখে Router-কে একটি ঠিকানার সঙ্গে যুক্ত করা হয়। তখন Router-এর ভেতরে `/` মানেই `/api/products`।

<!-- example -->
### বাস্তব উদাহরণ: পণ্যের Router

```js src/routes/product-routes.js
export function productRoutes(controller) {
  const router = Router();

  router.get("/", validate("query", checkProductQuery), controller.list);
  router.get("/:id", controller.get);

  return router;
}
```

কোন অনুরোধ কে সামলাবে, Router শুধু সেটুকু ঠিক করে। উত্তর দেওয়ার কাজ Controller-এর।

<!-- mistake -->
### সাধারণ ভুল: নির্দিষ্ট ঠিকানার আগে `/:id` লেখা

যে Route আগে মিলে যায়, Express সেটিই ব্যবহার করে। `/popular`-এর আগে `/:id` থাকলে `/popular` ঠিকানাটিকে "popular" নামের একটি পণ্য ধরে নেওয়া হয়। তাই নির্দিষ্ট ঠিকানাগুলো আগে লিখুন।

## Route Params, Query ও Body
<!-- id: params-query-body; level: beginner -->

একটি অনুরোধের তিন জায়গায় তথ্য থাকতে পারে:

| জায়গা | উদাহরণ | যখন ব্যবহার করবেন |
|---|---|---|
| `req.params` | `/api/orders/42` | কোন জিনিসটি চাই তা বোঝাতে |
| `req.query` | `?status=pending&page=2` | বাছাই, সাজানো ও পৃষ্ঠার জন্য |
| `req.body` | `POST` বা `PATCH`-এর সঙ্গে পাঠানো JSON | নতুন বা বদলানো তথ্যের জন্য |

Express নিজে থেকে JSON Body পড়ে না। এর জন্য `express.json()` চালু করতে হয়।

<!-- example -->
### বাস্তব উদাহরণ: Params ও Body একসঙ্গে

```js src/controllers/order-controller.js
async changeStatus(req, res) {
  res.json(await orderService.changeStatus(req.params.id, res.locals.body.status));
},
```

কোন অর্ডার তা আসে ঠিকানা থেকে, আর নতুন অবস্থা আসে Body থেকে। যাচাই করার পরের Body-টি থাকে `res.locals.body`-তে।

<!-- mistake -->
### সাধারণ ভুল: Query-এর মানকে সংখ্যা ভাবা

ঠিকানার ভেতরের সব মানই আসলে লেখা। তাই `req.query.page + 1` লিখলে `"2"` নম্বর পৃষ্ঠা হয়ে যায় `"21"`। আগে `Number()` দিয়ে সংখ্যায় বদলে নিন এবং ফলাফল যাচাই করুন।

## HTTP Status Code
<!-- id: http-status-codes; level: beginner -->

প্রতিটি উত্তরের সঙ্গে একটি সংখ্যা থাকে, যা বলে দেয় কী ঘটেছে। ২ দিয়ে শুরু হলে কাজ সফল, ৪ দিয়ে শুরু হলে অনুরোধে সমস্যা, আর ৫ দিয়ে শুরু হলে সার্ভারে সমস্যা।

| সংখ্যা | অর্থ | এই API-তে যখন আসে |
|---|---|---|
| `200` | সব ঠিক আছে | তথ্য পাওয়া গেছে |
| `201` | নতুন কিছু তৈরি হয়েছে | অর্ডার নেওয়া হয়েছে |
| `400` | অনুরোধ ঠিক নেই | JSON লেখায় ভুল আছে |
| `401` | পরিচয় নিশ্চিত নয় | API Key নেই বা ভুল |
| `404` | খুঁজে পাওয়া যায়নি | এমন কোনো পণ্য নেই |
| `409` | বর্তমান অবস্থার সঙ্গে মেলে না | মজুতে যথেষ্ট পণ্য নেই |
| `422` | মান গ্রহণযোগ্য নয় | ফোন নম্বর ভুল |
| `500` | সার্ভারের ত্রুটি | অপ্রত্যাশিত কোনো সমস্যা |

<!-- example -->
### বাস্তব উদাহরণ: একটি নতুন অর্ডার

```js src/controllers/order-controller.js
const order = await orderService.create(res.locals.body);
res.status(201).location(`/api/orders/${order.id}`).json(order);
```

`201` জানায় যে নতুন কিছু তৈরি হয়েছে, আর `Location` Header জানায় সেটি কোথায় পাওয়া যাবে।

<!-- mistake -->
### সাধারণ ভুল: ত্রুটি হলেও 200 পাঠানো

`200`-এর সঙ্গে `{ "error": "..." }` পাঠালে অপর পক্ষ ধরে নেয় অর্ডারটি সফল হয়েছে। সব সময় সঠিক Status Code পাঠান, যাতে অন্য প্রোগ্রাম ও নজরদারির টুলগুলো সমস্যাটি ধরতে পারে।

## Environment Variable
<!-- id: environment-variables; level: beginner -->

কিছু সেটিং আপনার কম্পিউটারে এক রকম আর আসল সার্ভারে আরেক রকম হয়, যেমন Port বা গোপন Key। এগুলো কোডে না লিখে **Environment Variable**-এ রাখতে হয়।

কোড লেখার সময় এগুলো থাকে `.env` ফাইলে। `dotenv` Package সেখান থেকে মানগুলো `process.env`-এ নিয়ে আসে। Git-এ শুধু `.env.example` জমা দিন, যেখানে নামগুলো থাকে কিন্তু আসল গোপন মান থাকে না।

<!-- example -->
### বাস্তব উদাহরণ: এই API-এর সেটিং

```env .env.example
API_KEY=change-this-to-a-long-random-value

# The website that may call this API from a browser
ALLOWED_ORIGIN=http://localhost:5173
```

সার্ভার চালু হওয়ার সময়ই `src/config/env.js` এই মানগুলো যাচাই করে। কোনোটি না থাকলে পরে অদ্ভুত ত্রুটি দেখানোর বদলে তখনই স্পষ্ট বার্তা পাওয়া যায়।

<!-- mistake -->
### সাধারণ ভুল: `.env` ফাইল Git-এ জমা দেওয়া

ফাইলটি পরে মুছে ফেললেও গোপন মানটি Git-এর ইতিহাসে থেকে যায়। এমন হলে সঙ্গে সঙ্গে নতুন Key তৈরি করুন। এই Repository-এর `.gitignore` ফাইলে `.env` আগে থেকেই বাদ দেওয়া আছে।

## নিজস্ব Middleware
<!-- id: custom-middleware; level: intermediate -->

**Middleware** হলো এমন একটি Function, যা অনুরোধ আসা ও উত্তর যাওয়ার মাঝখানে চলে। এটি `req`, `res` ও `next` পায়। এটি কিছু যাচাই করতে পারে, কিছু যোগ করতে পারে, আবার অনুরোধ থামিয়েও দিতে পারে। পরের ধাপে যেতে হলে `next()` চালাতে হয়।

যে ক্রমে লেখা হয়, Middleware সেই ক্রমেই চলে। Log রাখা বা Key যাচাইয়ের মতো যেসব কাজ অনেক Route-এ লাগে, সেগুলোর জন্য এটি ব্যবহার করুন।

<!-- example -->
### বাস্তব উদাহরণ: প্রতিটি অনুরোধের হিসাব রাখা

```js src/middlewares/request-logger.js
export function requestLogger(req, res, next) {
  const started = performance.now();

  // The status is known only after the response has been sent.
  res.on("finish", () => {
    const duration = (performance.now() - started).toFixed(1);
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${duration} ms`);
  });

  next();
}
```

এখন প্রতিটি অনুরোধের জন্য `POST /api/orders 201 12.5 ms`-এর মতো একটি লাইন লেখা হয়। কোনটিতে বেশি সময় লাগছে, তা এক নজরেই বোঝা যায়।

<!-- mistake -->
### সাধারণ ভুল: `next()` লিখতে ভুলে যাওয়া

`next()` না চালালে এবং কোনো উত্তরও না পাঠালে অনুরোধটি কখনো শেষ হয় না, ক্রেতার ব্রাউজার অপেক্ষা করতেই থাকে। Middleware-এর কোড যে পথেই যাক, দুটির একটি করতেই হবে।

## Service Layer
<!-- id: service-layer; level: intermediate -->

এই প্রকল্পে তিনটি স্তর আছে এবং প্রতিটির কাজ আলাদা:

1. **Route** একটি ঠিকানাকে Controller-এর সঙ্গে যুক্ত করে।
2. **Controller** অনুরোধ পড়ে এবং উত্তর পাঠায়।
3. **Service**-এ থাকে দোকানের নিয়মকানুন, HTTP সম্পর্কে এটি কিছুই জানে না।

ফলে সার্ভার ছাড়াই নিয়মগুলো পরীক্ষা করা যায়, আবার অন্য প্রোগ্রামেও ব্যবহার করা যায়। ডেটাবেস যোগ করলে শুধু Service-এর কোড বদলাতে হয়।

<!-- example -->
### বাস্তব উদাহরণ: অর্ডার বাতিল করা

```js src/services/order-service.js
async changeStatus(id, status) {
  const order = await this.get(id);
  if (!NEXT_STATUSES[order.status].includes(status)) {
    throw conflict(`An order can't go from "${order.status}" to "${status}".`);
  }
  order.status = status;
  if (status === "cancelled") await this.#products.returnToStock(order.items);
  return order;
}
```

এখানে `req` বা `res` নেই। কী সমস্যা হয়েছে Service শুধু তা জানায়, আর সেটিকে উত্তরে রূপ দেয় অন্য একটি অংশ।

<!-- mistake -->
### সাধারণ ভুল: ক্রেতার পাঠানো দাম বিশ্বাস করা

পাঠানোর আগে যে কেউ অনুরোধের তথ্য বদলে ফেলতে পারেন। Service যদি Body থেকে দাম নিত, তাহলে কেউ ৳1 দিয়েই একটি কার্পেট কিনে ফেলতে পারতেন। শুধু পণ্য ও পরিমাণ নিন, দাম নিজের তথ্য থেকে বের করুন।

## এক জায়গায় ত্রুটি সামলানোর Middleware
<!-- id: error-handling-middleware; level: intermediate -->

প্রতিটি Route-এ আলাদা করে ত্রুটি না সামলে শুধু ত্রুটি তৈরি করুন, উত্তর দেবে একটিমাত্র Function। চারটি Parameter দেখে Express বুঝে নেয় এটি **Error Handler**: `(error, req, res, next)`। সব Route-এর পরে এটি যোগ করতে হয়।

এতে সব ত্রুটির গঠন একই হয়, তাই ওয়েবসাইটেও ত্রুটি দেখানোর জন্য একটি ব্যবস্থাই যথেষ্ট।

<!-- example -->
### বাস্তব উদাহরণ: সব ত্রুটির একই রকম উত্তর

```js src/middlewares/error-handler.js
export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  const { status, code, message, details } = toAppError(error);
  res.status(status).json({ error: { code, message, details } });
}
```

প্রত্যাশিত ত্রুটিগুলো `toAppError` যেমন আছে তেমনই রাখে। অপ্রত্যাশিত কিছু হলে তার বিবরণ সার্ভারে লেখা থাকে, আর ক্রেতার কাছে যায় `500`-সহ একটি সাধারণ বার্তা।

<!-- mistake -->
### সাধারণ ভুল: আসল ত্রুটির বিবরণ বাইরে পাঠানো

`res.json({ error: error.stack })` লিখলে ফাইলের নাম, ডেটাবেসের তথ্য, এমনকি পাসওয়ার্ডও ফাঁস হয়ে যেতে পারে। বিস্তারিত তথ্য নিজের Log-এ রাখুন, বাইরে পাঠান ছোট ও সহজ একটি বার্তা।

## Async ত্রুটির Wrapper
<!-- id: async-error-wrapper; level: intermediate -->

`async` Function একটি Promise ফেরত দেয়। ভেতরে কিছু ব্যর্থ হলে Promise-টিও ব্যর্থ হয়। **Express 4** এটি টের পায় না, তাই অনুরোধটি ঝুলে থাকে। এ কারণে প্রতিটি Handler-কে ছোট একটি Function দিয়ে মুড়ে নেওয়া হতো, যা ত্রুটিটি `next`-এর কাছে পাঠিয়ে দেয়।

**Express 5** এই কাজ নিজেই করে। এই প্রকল্পে Express 5 ব্যবহার করা হয়েছে, তাই Route-গুলোতে Wrapper লাগেনি। তবে পুরোনো অনেক প্রকল্পে এটি এখনো দেখতে পাবেন।

<!-- example -->
### বাস্তব উদাহরণ: Express 4-এর জন্য Wrapper

```js src/utils/async-handler.js
export const asyncHandler = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res, next)).catch(next);
```

Express 4-এর প্রকল্প হলে লিখতে হতো `router.get("/:id", asyncHandler(controller.get))`।

<!-- mistake -->
### সাধারণ ভুল: `await` লিখতে ভুলে যাওয়া

`await` ছাড়া `sendEmail(order)` চালালে তার ত্রুটি Express 5-এও আপনার Error Handler-এ পৌঁছায় না। তখন স্বাভাবিক নিয়মে Node.js পুরো সার্ভারই বন্ধ করে দেয়। তাই `await` লিখুন, অথবা সেখানে `.catch(...)` যোগ করুন।

## তথ্য যাচাই (Input Validation)
<!-- id: input-validation; level: intermediate -->

বাইরে থেকে আসা তথ্য কখনো চোখ বুজে বিশ্বাস করবেন না। ব্যবহারের আগে **Validation** দিয়ে তথ্যের ধরন, দৈর্ঘ্য ও মান ঠিক আছে কি না দেখে নিতে হয়।

সব সমস্যা একসঙ্গে জানান এবং কোন ঘরে সমস্যা তা উল্লেখ করুন। তাহলে ওয়েবসাইট প্রতিটি বার্তা ঠিক ঘরের পাশে দেখাতে পারবে।

যাচাই কীভাবে কাজ করে তা বোঝাতে এখানে কোডগুলো হাতে লেখা হয়েছে। বড় প্রকল্পে Zod-এর মতো Library ব্যবহার করলে অনেক কম কোড লিখতে হয়।

<!-- example -->
### বাস্তব উদাহরণ: অর্ডারের পণ্যগুলো যাচাই

```js src/utils/validators.js
items.forEach((item, i) => {
  if (!isText(item?.productId, 1, 80)) report(`items.${i}.productId`, "Choose a product.");
  if (!isWhole(item?.quantity, 1, 10)) report(`items.${i}.quantity`, "Choose a quantity from 1 to 10.");
});
```

দ্বিতীয় পণ্যের পরিমাণ ভুল হলে তা `items.1.quantity` নামে জানানো হয়, কারণ গণনা শুরু হয় ০ থেকে।

<!-- mistake -->
### সাধারণ ভুল: শুধু ব্রাউজারে যাচাই করা

ফর্মের যাচাই সাধারণ ক্রেতাকে ভুল এড়াতে সাহায্য করে। কিন্তু ফর্ম ছাড়াও যে কেউ অনুরোধ পাঠাতে পারেন, তাই সার্ভারে সবকিছু আবার যাচাই করতে হবে।

## CORS
<!-- id: cors; level: intermediate -->

এক ঠিকানার পেজ অন্য ঠিকানা থেকে আসা উত্তর পড়তে চাইলে ব্রাউজার তা আটকে দেয়, যদি না অপর পক্ষ অনুমতি দেয়। API এই অনুমতি দেয় **CORS**-এর মাধ্যমে। কোন ওয়েবসাইটকে অনুমতি দেওয়া হলো, তা একটি Header-এ লিখে পাঠায়।

এখানে ঠিকানা বলতে Protocol, Domain ও Port তিনটিকে একসঙ্গে বোঝায়। তাই `http://localhost:5173` আর `http://localhost:4000` দুটি আলাদা ঠিকানা।

<!-- example -->
### বাস্তব উদাহরণ: শুধু দোকানের ওয়েবসাইটকে অনুমতি দেওয়া

```js src/app.js
app.use(cors({ origin: config.allowedOrigin, exposedHeaders: ["Location"] }));
```

`exposedHeaders` থাকায় ওয়েবসাইটের কোড `Location` Header-টিও পড়তে পারে।

<!-- mistake -->
### সাধারণ ভুল: CORS দিয়ে API সুরক্ষিত হয় ভাবা

CORS মেনে চলে শুধু ব্রাউজার। `curl`-এর মতো টুল একে পাত্তাই দেয় না। তাই গোপন তথ্যের জন্য API Key বা লগইনের মতো আলাদা যাচাই লাগবেই।

## Pagination
<!-- id: pagination; level: intermediate -->

একটি দোকানে হাজার হাজার অর্ডার থাকতে পারে। সব একসঙ্গে পাঠাতে গেলে অনেক সময় লাগে, তাই API একবারে একটি করে **পৃষ্ঠা** পাঠায়। কোন পৃষ্ঠা চাই এবং তাতে কয়টি অর্ডার থাকবে, তা অনুরোধেই বলে দেওয়া যায়।

উত্তরের সঙ্গে মোট অর্ডারের সংখ্যাও থাকে। সেটি দেখে ওয়েবসাইট হিসাব করে নেয় মোট কয়টি পৃষ্ঠা আছে।

<!-- example -->
### বাস্তব উদাহরণ: অর্ডারের একটি পৃষ্ঠা

```js src/services/order-service.js
const start = (page - 1) * limit;

return {
  data: matching.slice(start, start + limit),
  pagination: { page, limit, total: matching.length },
};
```

প্রতি পৃষ্ঠায় ১০টি অর্ডার থাকলে তৃতীয় পৃষ্ঠার জন্য `start` হয় ২০, অর্থাৎ প্রথম ২০টি অর্ডার বাদ যায়।

<!-- mistake -->
### সাধারণ ভুল: ইচ্ছেমতো Limit দিতে দেওয়া

কেউ `?limit=1000000` লিখলে একটি অনুরোধই সার্ভারকে ব্যস্ত করে ফেলতে পারে। তাই একটি সর্বোচ্চ সীমা ঠিক করে দিন। এই API-তে সীমাটি ৫০।

## API পরীক্ষা
<!-- id: api-testing; level: intermediate -->

**API পরীক্ষা** App চালু করে, সত্যিকারের অনুরোধ পাঠায় এবং উত্তর মিলিয়ে দেখে। Route, Middleware ও Service একসঙ্গে ঠিকমতো কাজ করছে কি না, তা এতে বোঝা যায়।

এর জন্য যা লাগে তার সবই Node.js-এ আছে। `node:test` পরীক্ষা চালায়, `node:assert` মান মেলায়, আর `fetch` অনুরোধ পাঠায়।

<!-- example -->
### বাস্তব উদাহরণ: যে অর্ডার নেওয়া সম্ভব নয়

```js tests/api.test.js
const items = [{ productId: "tote-bag", quantity: 1 }, { productId: "floor-rug", quantity: 4 }];
const { status, body } = await send("POST", "/api/orders", { body: newOrder({ items }) });

assert.equal(status, 409);
assert.equal(body.error.message, 'Only 3 of "Floor rug" left in stock.');
assert.equal(await stockOf("tote-bag"), 24);
```

শেষ লাইনটিই সবচেয়ে গুরুত্বপূর্ণ। একটি পণ্য যথেষ্ট না থাকলে অন্য পণ্যটিও মজুত থেকে কমানো চলবে না।

<!-- mistake -->
### সাধারণ ভুল: এক পরীক্ষা আরেকটির ওপর নির্ভর করা

একটি পরীক্ষা সব পণ্য শেষ করে ফেললে পরেরটি ব্যর্থ হয়, অথচ কারণ বোঝা যায় না। তাই প্রতিটি পরীক্ষার আগে নতুন App তৈরি করুন। `createApp` চালু না করেই App তৈরি করে দেয়, ফলে কাজটি সহজ।

## Stream ও বড় উত্তর
<!-- id: streams; level: advanced -->

API যদি আগে সব অর্ডার জড়ো করে তারপর পাঠায়, তাহলে বড় তালিকার জন্য অনেক মেমোরি লাগে, আর প্রথম লাইনটি পৌঁছাতেও দেরি হয়। **Stream** তথ্য পাঠায় ছোট ছোট অংশে, বাকি অংশ পড়া চলতে থাকা অবস্থাতেই।

যিনি নিচ্ছেন, তাঁর গতি ডেটাবেসের চেয়ে কম হতে পারে, যেমন ফোনের নেটওয়ার্ক দুর্বল হলে। তখন যে পাঠাচ্ছে তাকে থামতে হয়। একে বলে **Backpressure**। জমা রাখার জায়গা ভরে গেলে `res.write()` ফেরত দেয় `false`, আর আবার কখন পাঠানো যাবে তা জানায় `drain` Event।

এই কাজ সাধারণত নিজের হাতে করতে হয় না। `pipeline()` উৎসকে গন্তব্যের সঙ্গে জুড়ে দেয়, গন্তব্য ভরে গেলে অপেক্ষা করে, আর এক পাশে সমস্যা হলে বা কেউ চলে গেলে দুই পাশই বন্ধ করে।

<!-- example -->
### বাস্তব উদাহরণ: সব অর্ডার একটি ফাইলে

```js advanced/order-export.js
export const exportOrders = (readOrders) => async (req, res) => {
  res.attachment("orders.csv"); // The browser saves the answer as a file.
  try {
    await pipeline(toCsv(readOrders()), res);
  } catch (error) {
    // Somebody closed the page in the middle of the download. That is not our mistake.
    if (error.code !== "ERR_STREAM_PREMATURE_CLOSE") throw error;
  }
};
```

একই ফাইলের `toCsv` একটির পর একটি অর্ডারকে এক লাইন লেখায় বদলে দেয়। ইন্টারনেট ধীর হলে মেমোরি না ভরে কয়েক হাজার অর্ডারের পরেই কাজটি অপেক্ষা করে। কর্মী পৃষ্ঠাটি বন্ধ করে দিলে অর্ডার পড়াও থেমে যায়।

<!-- mistake -->
### সাধারণ ভুল: অপেক্ষা না করে লুপে লিখতে থাকা

`for await (const order of orders) res.write(toLine(order))` দেখতে একই রকম, কিন্তু এটি `false`-এর দিকে তাকায় না। যিনি নিচ্ছেন তিনি ধীর হলে সব লাইন মেমোরিতে জমতে থাকে। ৩,০০,০০০ অর্ডার দিয়ে চালিয়ে দেখা গেছে, একটিমাত্র ডাউনলোডেই লেগেছে প্রায় ১৫০ MB।

## HTTP Caching
<!-- id: http-caching; level: advanced -->

যে উত্তর ব্রাউজারের কাছে আগে থেকেই আছে, তার চেয়ে দ্রুত আর কিছু নেই। কে উত্তরটি রেখে দিতে পারবে এবং কতক্ষণ, তা বলে দেয় `Cache-Control` Header:

| `Cache-Control` | অর্থ | যেখানে ব্যবহার করবেন |
|---|---|---|
| `public, max-age=60` | যে কেউ ৬০ সেকেন্ড রাখতে পারে | পণ্যের তালিকায় |
| `private, no-cache` | শুধু এই ব্রাউজার রাখতে পারে, তবে প্রতিবার ব্যবহারের আগে জিজ্ঞেস করতে হবে | ক্রেতার নিজের অর্ডারে |
| `no-store` | কেউ রাখতে পারবে না | Token ও অন্যান্য গোপন তথ্যে |

"যে কেউ"-এর মধ্যে **CDN**-ও পড়ে। CDN হলো অনেকগুলো সার্ভারের একটি নেটওয়ার্ক, যা ব্যবহারকারীর কাছাকাছি জায়গায় কপি রেখে দেয়।

আবার জিজ্ঞেস করার খরচ কমায় **ETag**। এটি উত্তরের এই সংস্করণের ছোট একটি নাম। ব্রাউজার পরেরবার `If-None-Match`-এ সেটি ফেরত পাঠায়। কিছু না বদলালে সার্ভার কোনো তথ্য না দিয়ে শুধু জানায় `304 Not Modified`।

<!-- example -->
### বাস্তব উদাহরণ: পণ্যের তালিকা

```js advanced/http-caching.js
export const cachedList = (version, load) => async (req, res) => {
  // Ask for the version first. If a product changes in between, the browser only asks once more.
  res.set("ETag", `"${version.get()}"`);
  const data = req.fresh ? null : await load();

  res.set("Cache-Control", "public, max-age=60");
  if (data) res.json({ data });
  else res.status(304).end();
};
```

`req.fresh` দুটি ETag মিলিয়ে দেখে। দাম বদলানোর পর `version.change()` নতুন একটি তৈরি করে। Express নিজেও প্রতিটি `res.json()`-এর জন্য ETag বানায়। তাতে তালিকাটি পাঠাতে হয় না ঠিকই, কিন্তু সার্ভারকে আগে পুরো তালিকা লোড করতেই হয়।

<!-- mistake -->
### সাধারণ ভুল: ব্যক্তিগত উত্তরে `public` লেখা

ক্রেতার অর্ডারের তালিকা `public` দিয়ে পাঠালে CDN সেটি রেখে দিতে পারে এবং পরের জনকে দেখিয়ে দিতে পারে। যে উত্তর লগইনের ওপর নির্ভর করে, সেখানে `private` বা `no-store` লিখুন। `no-cache` নামটি নিয়েও সাবধান: এর অর্থ "আগে জিজ্ঞেস করো", "রেখো না" নয়।

## Idempotency Key
<!-- id: idempotency-keys; level: advanced -->

দুর্বল ইন্টারনেটে একজন ক্রেতা অর্ডারের বোতাম চাপলেন। অর্ডারটি পৌঁছাল, কিন্তু উত্তরটি পথে হারিয়ে গেল। ওয়েবসাইট আবার পাঠাল, আর অর্ডার হয়ে গেল দুটি।

কোনো কাজ দুবার করলেও যদি ফল একবার করার মতোই হয়, তাহলে কাজটি **Idempotent**। `GET`, `PUT` ও `DELETE`-এর এমনই হওয়ার কথা, কিন্তু `POST` তেমন নয়। তাই ওয়েবসাইট প্রতিটি অর্ডারের জন্য এলোমেলো একটি **Idempotency Key** তৈরি করে এবং `Idempotency-Key` Header-এ পাঠায়। Key-টি সার্ভারের চেনা হলে সে প্রথম অর্ডারটিই ফেরত দেয়।

একই Key দিয়ে অন্য একটি অর্ডার এলে বুঝতে হবে ওয়েবসাইটে ভুল আছে। সার্ভার তখন `422` দিয়ে ফিরিয়ে দেয়।

<!-- example -->
### বাস্তব উদাহরণ: পাঁচটি অনুরোধেও একটি অর্ডার

```js advanced/idempotency-key.js
    const earlier = requests.get(key);
    if (earlier && earlier.body !== hash(body)) {
      throw new AppError(422, "key_reused", "This key belongs to another order.");
    }
    if (earlier) return earlier.result;

    const result = work();
    requests.set(key, { body: hash(body), result });
```

`work` অর্ডারটি তৈরি করে এবং একটি Promise ফেরত দেয়। অর্ডার শেষ হওয়ার আগেই Promise-টি জমা রাখা হয়। তাই একই মুহূর্তে পাঁচটি অনুরোধ এলেও সবাই একই অর্ডার পায়। সার্ভার একাধিক হলে Key-গুলো ডেটাবেসে রাখুন, Unique নিয়মসহ এবং অর্ডারের সঙ্গে একই Transaction-এ।

<!-- mistake -->
### সাধারণ ভুল: প্রতিবার নতুন Key বানানো

যে Function অনুরোধ পাঠায়, তার ভেতরেই Key তৈরি করলে প্রতিবার আলাদা Key যায়, আর কোনো সুরক্ষাই থাকে না। প্রতিটি অর্ডারের জন্য Key একবারই তৈরি করুন এবং উত্তর না আসা পর্যন্ত সেটিই ব্যবহার করুন।

## Request Context
<!-- id: request-context; level: advanced -->

ব্যস্ত সার্ভার একসঙ্গে অনেক অনুরোধ সামলায়, তাই Log-এ তাদের লাইনগুলো মিশে যায়। প্রতিটি লাইনে একটি **Request Id** থাকলে বোঝা যায় কোনগুলো একই অনুরোধের। কিন্তু প্রতিটি Function-এ এই Id হাতে হাতে পাঠানো ঝামেলার কাজ।

এর সমাধান Node.js-এর `AsyncLocalStorage`। `run(store, callback)` একটি নিজস্ব ভান্ডারসহ Callback-টি চালায়। সেখান থেকে যা কিছু শুরু হয়, সবই `getStore()` দিয়ে ভান্ডারটি পড়তে পারে, এমনকি `await`-এর পরে বা টাইমারের ভেতরেও। অন্য অনুরোধের ভান্ডার আলাদা।

যা অনুরোধের সঙ্গে শুধু সঙ্গী হয়ে থাকে, যেমন তার Id, তার জন্যই এটি ব্যবহার করুন। কাজ করতে Function-এর যা লাগে, যেমন অর্ডারটি, তা আগের মতোই Parameter দিয়ে পাঠান।

<!-- example -->
### বাস্তব উদাহরণ: Log-এর প্রতিটি লাইনে Id

```js advanced/request-context.js
const context = new AsyncLocalStorage();

// Everything that starts inside next() can read this store, also after an await.
export function requestContext(req, res, next) {
  const requestId = randomUUID();
  res.set("X-Request-Id", requestId);
  context.run({ requestId }, next);
}

export function log(message, details = {}) {
  const { requestId } = context.getStore() ?? {}; // There is no store outside a request.
  console.log(JSON.stringify({ requestId, message, ...details }));
}
```

`requestContext` অন্য সব Middleware-এর আগে বসান। এরপর Service-এ শুধু `log("stock reduced")` লিখলেই Id নিজে থেকে চলে আসে। ক্রেতাও `X-Request-Id` Header-এ একই Id পান। তিনি সাহায্য চাইলে তাই ঠিক লাইনগুলো খুঁজে বের করা যায়।

<!-- mistake -->
### সাধারণ ভুল: এর বদলে সবার জন্য একটি Variable রাখা

ফাইলের শুরুতে `let requestId` লিখে রাখলে একা পরীক্ষা করার সময় সব ঠিকই চলে। কিন্তু দুজন ক্রেতা এলে প্রথমজনের অনুরোধ ডেটাবেসের জন্য অপেক্ষা করার সময় দ্বিতীয়টি Id বদলে দেয়। Log দেখতে ঠিক মনে হয়, অথচ Id থাকে ভুল।

## Worker Thread
<!-- id: worker-threads; level: advanced -->

Node.js আপনার JavaScript চালায় একটি **Thread**-এ, যা একবারে একটিই কাজ করে। ডেটাবেসের জন্য অপেক্ষার সময় সে অন্য ক্রেতাদের কাজ করতে পারে। লম্বা হিসাবের বেলায় তা হয় না। হিসাবটি Thread-কে ব্যস্ত রাখে, আর সেটি শেষ না হওয়া পর্যন্ত কেউ উত্তর পান না, এমনকি `/health`-ও সাড়া দেয় না।

**Worker Thread** প্রথমটির পাশাপাশি দ্বিতীয় একটি Thread-এ JavaScript চালায়। দুটির মধ্যে কোনো Variable ভাগাভাগি হয় না। যা পাঠান তার কপি যায়, আর ফলাফল ফেরে বার্তা হিসেবে।

Worker চালু করতে সময় ও মেমোরি লাগে। বারবার দরকার হলে নির্দিষ্ট অল্প কয়েকটি Worker তৈরি রাখুন। একে বলে **Pool**।

<!-- example -->
### বাস্তব উদাহরণ: ডেলিভারির সবচেয়ে ছোট পথ

```js advanced/delivery-route.js
export async function findRoute(shop, stops) {
  // Each additional stop multiplies the work: 9 stops have 362,880 possible routes, 12 have 479 million.
  if (stops.length > 9) throw new AppError(422, "too_many_stops", "Send at most 9 stops.");

  return new Promise((resolve, reject) => {
    const worker = new Worker(file, { workerData: { shop, stops } });
    worker.once("message", resolve);
    worker.once("error", reject);
    // Without this, a worker that ends early would leave the request waiting forever.
    worker.once("exit", (code) => reject(new Error(`The worker stopped with code ${code}.`)));
  });
}
```

Worker-এর ফাইলটি সম্ভাব্য সব পথ মিলিয়ে দেখে এবং সবচেয়ে ভালোটি `parentPort.postMessage()` দিয়ে পাঠায়। নয়টি ঠিকানার জন্য এতে প্রায় আধা সেকেন্ড লাগে। সেই সময়েও `/health` উত্তর দিতে থাকে।

<!-- mistake -->
### সাধারণ ভুল: যে কাজ শুধু অপেক্ষা করে, তার জন্য Worker রাখা

Query, ফাইল পড়া বা `fetch` Thread-কে ব্যস্ত রাখে না। Node.js এগুলোর জন্য আড়ালে অপেক্ষা করে। এমন কাজে Worker দিলে কোড শুধু ধীর ও জটিল হয়। Processor-কে যখন সত্যিই হিসাব করতে হয়, তখনই Worker ব্যবহার করুন।
