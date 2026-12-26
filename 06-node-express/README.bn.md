# Node.js + Express

[English](README.md) | [বাংলা](README.bn.md)

এটি একটি ছোট দোকানের REST API। ক্রেতারা এর মাধ্যমে পণ্য দেখতে ও অর্ডার দিতে পারেন। কর্মীরা অর্ডারের তালিকা দেখতে পারেন এবং প্রতিটি অর্ডারকে ধাপে ধাপে "pending" থেকে "delivered" পর্যন্ত এগিয়ে নিতে পারেন। কোড ভাগ করা আছে Route, Controller, Service ও Middleware-এ।

**[শেখার পথের](../LEARNING-PATH.bn.md#ধাপ-২-typescript-ও-api) দ্বিতীয় ধাপ।** আগে পড়ুন: [ES Module](../03-javascript/CONCEPTS.bn.md#es-module), [fetch-এর সঙ্গে async/await](../03-javascript/CONCEPTS.bn.md#fetch-এর-সঙ্গে-asyncawait) এবং [try/catch দিয়ে ত্রুটি সামলানো](../03-javascript/CONCEPTS.bn.md#trycatch-দিয়ে-ত্রুটি-সামলানো)।

## যেভাবে চালাবেন

আপনার কম্পিউটারে [Node.js](https://nodejs.org/) 22 বা তার পরের সংস্করণ থাকতে হবে।

```bash
cd 06-node-express
npm install
cp .env.example .env
npm run dev
```

এরপর ব্রাউজারে `http://localhost:4000/api/products` খুলুন। JSON আকারে ছয়টি পণ্য দেখতে পাবেন।

তথ্য শুধু মেমোরিতে থাকে, তাই সার্ভার আবার চালু করলে সবকিছু নতুন করে শুরু হয়।

## কমান্ডের তালিকা

| কমান্ড | যা করে |
|---|---|
| `npm run dev` | সার্ভার চালু করে এবং ফাইল সংরক্ষণ করলেই আবার চালু করে |
| `npm start` | সার্ভার চালু করে |
| `npm test` | পরীক্ষাগুলো চালায় |

## ঠিকানার তালিকা

| অনুরোধ | কার জন্য | যা করে |
|---|---|---|
| `GET /health` | সবাই | সার্ভার চলছে কি না জানায় |
| `GET /api/products?search=rug&inStock=true` | সবাই | পণ্যের তালিকা দেখায় |
| `GET /api/products/:id` | সবাই | একটি পণ্য দেখায় |
| `POST /api/orders` | সবাই | নতুন অর্ডার নেয় |
| `GET /api/orders?status=pending&page=1&limit=10` | কর্মী | অর্ডারের তালিকা দেখায়, নতুনগুলো আগে |
| `GET /api/orders/:id` | কর্মী | একটি অর্ডার দেখায় |
| `PATCH /api/orders/:id/status` | কর্মী | অর্ডারের অবস্থা বদলায় |

একটি অর্ডার `pending` থেকে `packed`, `shipped` হয়ে `delivered` হয়। পাঠানোর আগে পর্যন্ত সেটিকে `cancelled` করা যায়, তখন পণ্যগুলো আবার মজুতে ফিরে যায়।

নিচের কমান্ড দুটি দিয়ে একটি অর্ডার দিন, তারপর কর্মী হিসেবে অর্ডারের তালিকা দেখুন। Windows-এ `curl`-এর বদলে `curl.exe` লিখুন।

```bash
curl -X POST http://localhost:4000/api/orders -H "Content-Type: application/json" -d "@sample-order.json"
curl http://localhost:4000/api/orders -H "Authorization: Bearer change-this-to-a-long-random-value"
```

সব ত্রুটির গঠন একই রকম:

```json
{ "error": { "code": "conflict", "message": "Only 3 of \"Floor rug\" left in stock.", "details": [] } }
```

## এই ক্রমে কোড পড়ুন

একটি নতুন অর্ডার, অর্থাৎ `POST /api/orders`, কোডের ভেতর দিয়ে কীভাবে যায় তা অনুসরণ করুন:

1. [`src/app.js`](src/app.js): প্রতিটি অনুরোধ এই তালিকার ওপর থেকে নিচের দিকে যায়।
2. [`src/routes/order-routes.js`](src/routes/order-routes.js): ঠিকানা অনুযায়ী কোন কোড চলবে, তা ঠিক করে।
3. [`src/middlewares/validate.js`](src/middlewares/validate.js), [`src/utils/validators.js`](src/utils/validators.js): কোনো মান ভুল হলে অর্ডারটি ফিরিয়ে দেয়।
4. [`src/controllers/order-controller.js`](src/controllers/order-controller.js): অনুরোধ পড়ে এবং উত্তর পাঠায়।
5. [`src/services/order-service.js`](src/services/order-service.js): দাম হিসাব করে, মজুত থেকে পণ্য কমায় এবং অর্ডারটি জমা রাখে।
6. [`src/middlewares/error-handler.js`](src/middlewares/error-handler.js): সব ত্রুটি শেষে এখানে আসে এবং একই রকম গঠন পায়।

## ফাইলের তালিকা

| ফাইল | যা আছে |
|---|---|
| `src/app.js` | সব অংশ এক জায়গায় জোড়া দেয় |
| `src/server.js` | সার্ভার চালু ও বন্ধ করে |
| `src/config/env.js` | সেটিং পড়ে ও যাচাই করে |
| `src/routes/` | ঠিকানাকে Controller-এর সঙ্গে যুক্ত করে |
| `src/controllers/` | অনুরোধ পড়ে ও উত্তর পাঠায় |
| `src/services/` | দোকানের নিয়মকানুন |
| `src/middlewares/` | Log, API Key, তথ্য যাচাই ও ত্রুটি সামলানো |
| `src/utils/` | ত্রুটির ধরন, যাচাইয়ের কোড ও Async Wrapper |
| `src/data/products.js` | পণ্যের তালিকা |
| `advanced/` | উচ্চতর প্রতিটি বিষয়ের জন্য ছোট একটি কার্যকর উদাহরণ। মূল API এগুলো ব্যবহার করে না |
| `tests/` | সত্যিকারের অনুরোধ পাঠিয়ে পরীক্ষা |
| `CONCEPTS.bn.md` | এখানে ব্যবহৃত Express-এর প্রতিটি ধারণার ব্যাখ্যা |

## নিজে পরীক্ষা করুন

1. `sample-order.json` ফাইলে একটি পণ্যের পরিমাণ `0` করে আবার অর্ডার পাঠান। কোন ঘরে ভুল, উত্তরেই তা লেখা থাকবে।
2. চারটি কার্পেট অর্ডার করুন। মজুতে আছে মাত্র তিনটি, তাই `409` পাবেন।
3. `.env` থেকে `API_KEY` মুছে সার্ভার চালু করুন। কী বাদ পড়েছে, সার্ভারই তা জানিয়ে দেবে।

## নিজের প্রকল্পে ব্যবহার করুন

1. এই ফোল্ডারটি কপি করুন এবং `src/data/products.js` ফাইলে নিজের পণ্য বসান।
2. `.env` ফাইলে লম্বা ও এলোমেলো একটি `API_KEY` এবং আপনার ওয়েবসাইটের ঠিকানা দিন।
3. সত্যিকারের ক্রেতাদের জন্য চালু করার আগে ডেটাবেস ও HTTPS যোগ করুন এবং একজন কতবার অনুরোধ পাঠাতে পারবেন তার সীমা ঠিক করুন। সবার জন্য একটি Key না রেখে প্রত্যেক কর্মীর আলাদা লগইনের ব্যবস্থা করুন। কীভাবে করবেন, তা [লগইনসহ Express API](../15-express-auth-api/README.bn.md) প্রকল্পে দেখানো হয়েছে।

[FastAPI-এর উদাহরণে](../07-python-fastapi/README.bn.md) একই API Python দিয়ে বানানো হয়েছে, তাই দুটি মিলিয়ে দেখতে পারেন।

---

**এরপর পড়ুন:** [PostgreSQL](../14-postgresql/README.bn.md), অথবা [শেখার পথ](../LEARNING-PATH.bn.md) পৃষ্ঠায় ফিরে যান।
