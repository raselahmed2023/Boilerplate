# GraphQL

[English](README.md) | [বাংলা](README.bn.md)

এটি ঢাকার একটি বইয়ের দোকানের API, যেখানে সবকিছুর জন্য একটিই ঠিকানা। Client ঠিক যেটুকু তথ্য দরকার সেটুকুই চায়: বই, লেখক ও রিভিউ। Key থাকলে ক্রেতারা অর্ডার দিতে পারেন, আর কর্মীরা সেই অর্ডারগুলো সামলান। সঙ্গে ছোট একটি ওয়েব পেজ আছে। ব্রাউজার থেকে API কীভাবে ব্যবহার করতে হয় এবং মজুতের সংখ্যা কীভাবে সঙ্গে সঙ্গে বদলে যায়, তা সেখানে দেখা যায়।

**[শেখার পথের](../LEARNING-PATH.bn.md#ধাপ-২-typescript-ও-api) দ্বিতীয় ধাপ।** আগে পড়ুন: [REST-এর মূল কথা](../06-node-express/CONCEPTS.bn.md#rest-এর-মূল-কথা), [fetch-এর সঙ্গে async/await](../03-javascript/CONCEPTS.bn.md#fetch-এর-সঙ্গে-asyncawait) এবং [Destructuring](../03-javascript/CONCEPTS.bn.md#destructuring)।

## যেভাবে চালাবেন

আপনার কম্পিউটারে [Node.js](https://nodejs.org/) 22.15 বা তার পরের সংস্করণ থাকতে হবে।

```bash
cd 24-graphql
npm install
cp .env.example .env
npm run dev
```

এরপর ব্রাউজারে `http://localhost:4000/graphql` খুলুন। যে পৃষ্ঠাটি আসবে তার নাম **GraphiQL**, এখানে Query লিখে পরীক্ষা করা যায়। ত্রিভুজ আঁকা বোতামটি চাপলে তিনজন লেখকের নাম দেখতে পাবেন। GraphiQL নিজের প্রোগ্রাম ইন্টারনেট থেকে আনে, তাই সংযোগ থাকতে হবে।

দোকানের ওয়েব পেজটি আছে `http://localhost:4000` ঠিকানায়।

তথ্য শুধু মেমোরিতে থাকে, তাই সার্ভার আবার চালু করলে সবকিছু নতুন করে শুরু হয়।

## কমান্ডের তালিকা

| কমান্ড | যা করে |
|---|---|
| `npm run dev` | সার্ভার চালু করে এবং কোনো `.js` ফাইল সংরক্ষণ করলেই আবার চালু করে। `schema.graphql` বদলালে Ctrl+C চেপে থামিয়ে নিজে আবার চালু করুন |
| `npm start` | সার্ভার চালু করে |
| `npm test` | পরীক্ষাগুলো চালায় |
| `npm run check:schema` | শেষ Commit-এর সঙ্গে Schema মিলিয়ে দেখে এবং কোন পরিবর্তনে Client অচল হবে তা জানায় |

## যা যা চাওয়া যায়

| Field | কার জন্য | যা করে |
|---|---|---|
| `authors`, `book(id)`, `books(filter, first, after)` | সবাই | লেখক ও বই দেখায় |
| `search(text)` | সবাই | বই ও লেখক খুঁজে দেয় |
| `me` | সবাই | আপনি কে তা জানায়, Key না থাকলে null |
| `orders(status, first, after)` | কর্মী | সব অর্ডার দেখায়, নতুনগুলো আগে |
| `addReview`, `placeOrder` | যাঁদের Key আছে | রিভিউ যোগ করে, অর্ডার নেয় |
| `changeOrderStatus` | কর্মী | অর্ডারকে পরের ধাপে নিয়ে যায় |
| `stockChanged(bookId)` | সবাই | বইয়ের মজুত বদলালেই নতুন সংখ্যা পাঠায় |

ক্রেতা নুসরাতের নামে অর্ডার দিতে GraphiQL-এর নিচের দিকে "Headers" ঘরটি খুলুন এবং `.env` থেকে তাঁর Key লিখুন:

```json Headers
{ "Authorization": "Bearer nusrat-change-this-to-a-long-random-value" }
```

তারপর এটি পাঠান:

```graphql GraphiQL
mutation {
  placeOrder(input: { area: INSIDE_DHAKA, items: [{ bookId: "ferry", quantity: 2 }] }) {
    ... on Order { id status total }
    ... on OutOfStock { message }
  }
}
```

অর্ডারটির দাম ৳960: ৳450 করে দুটি বই, সঙ্গে ডেলিভারির ৳60। কর্মী হিসেবে কিছু করতে চাইলে অন্য Key-টি ব্যবহার করুন।

## এই ক্রমে কোড পড়ুন

`{ authors { name books { title } } }` Query-টি কোডের ভেতর দিয়ে কীভাবে যায়, তা অনুসরণ করুন:

1. [`src/schema.graphql`](src/schema.graphql): একটি Client যা যা চাইতে পারে, তার সবই এখানে লেখা।
2. [`src/app.js`](src/app.js): Schema-কে কোডের সঙ্গে যুক্ত করে এবং প্রতিটি অনুরোধের জন্য Context তৈরি করে।
3. [`src/limits.js`](src/limits.js): কোনো Query খুব বেশি তথ্য চাইলে ফিরিয়ে দেয়।
4. [`src/resolvers/query.js`](src/resolvers/query.js): প্রথম Resolver `authors` লেখকদের তালিকা আনে।
5. [`src/resolvers/types.js`](src/resolvers/types.js): প্রত্যেক লেখকের জন্য `Author.books` চলে।
6. [`src/loaders.js`](src/loaders.js): সব লেখকের id জড়ো করে তাঁদের বই একবারেই চেয়ে নেয়।
7. [`src/services/catalog.js`](src/services/catalog.js): বইগুলো খুঁজে বের করে।

## ফাইলের তালিকা

| ফাইল | যা আছে |
|---|---|
| `src/schema.graphql` | Schema, অর্থাৎ সব Type ও Field |
| `src/app.js` | সব অংশ এক জায়গায় জোড়া দেয় |
| `src/server.js` | সার্ভার চালু ও বন্ধ করে |
| `src/config/env.js` | সেটিং পড়ে ও যাচাই করে |
| `src/resolvers/` | Query, Mutation, Subscription এবং Type-গুলোর Field |
| `src/services/` | বই ও অর্ডার নিয়ে দোকানের নিয়মকানুন |
| `src/auth.js` | কে অনুরোধ করছেন এবং তিনি কী কী করতে পারেন |
| `src/loaders.js` | DataLoader দিয়ে একবারে অনেকগুলো id-র তথ্য আনা |
| `src/pagination.js` | Cursor দিয়ে পৃষ্ঠা ভাগ করা |
| `src/limits.js` | Query কত গভীর ও কত ভারী হতে পারবে তার সীমা |
| `src/errors.js` | যে ত্রুটিগুলো Client দেখতে পারে |
| `src/data/` | কাল্পনিক লেখক, বই, রিভিউ ও মানুষ |
| `web/` | ওয়েব পেজ, কোনো Framework ছাড়া |
| `tools/check-schema.js` | কোন পরিবর্তনে Client অচল হবে তা খুঁজে বের করে |
| `tests/` | সত্যিকারের Query পাঠিয়ে পরীক্ষা |
| `CONCEPTS.bn.md` | এখানে ব্যবহৃত GraphQL-এর প্রতিটি ধারণার ব্যাখ্যা |

## নিজে পরীক্ষা করুন

1. কোনো Query-তে `title`-এর বদলে `titel` লিখুন। পাঠানোর আগেই GraphiQL ভুলটি দাগিয়ে দেয়, আর সার্ভার সঠিক নামটি জানিয়ে দেয়।
2. লেখক ও গড় রেটিংসহ সব বই চেয়ে টার্মিনালের দিকে তাকান। প্রতিটি বইয়ের জন্য নয়, প্রতি ধরনের তথ্যের জন্য একটি করে `lookup:` লাইন দেখবেন।
3. দুটি উইন্ডোতে দোকানটি খুলে দুটিতেই "The Ferry to Barishal" বেছে নিন, তারপর নুসরাতের Key দিয়ে একটিতে অর্ডার দিন। দুই জায়গাতেই মজুতের সংখ্যা বদলে যাবে।
4. Key ছাড়া `{ me { name } orders { totalCount } }` পাঠান। একটি Field ব্যর্থ হবে, তবু অন্যটির উত্তর আসবে।
5. `src/schema.graphql` ফাইলের `AudioBook` থেকে `narrator: String!` লাইনটি মুছে `npm run check:schema` চালান। এর জন্য Schema আগে Git-এ Commit করা থাকতে হবে।

## নিজের প্রকল্পে ব্যবহার করুন

1. এই ফোল্ডারটি কপি করুন। আগে `src/schema.graphql` ফাইলে নিজের তথ্যের বর্ণনা লিখুন, তারপর Resolver লিখুন।
2. `src/services/`-এর তালিকাগুলোর জায়গায় ডেটাবেস বসান। `find…` নামের প্রতিটি Method আগে থেকেই একসঙ্গে অনেকগুলো id নেয়, যা SQL-এর `WHERE id = ANY(…)`-এর সঙ্গে মিলে যায়।
3. সত্যিকারের ক্রেতাদের জন্য চালু করার আগে নির্দিষ্ট Key-এর বদলে সবার জন্য লগইনের ব্যবস্থা করুন, HTTPS যোগ করুন এবং একজন কতবার অনুরোধ পাঠাতে পারবেন তার সীমা ঠিক করুন। লগইন কীভাবে কাজ করে, তা [লগইনসহ Express API](../15-express-auth-api/README.bn.md) প্রকল্পে দেখানো হয়েছে। লগইনে Cookie ব্যবহার করলে [CSRF](../15-express-auth-api/CONCEPTS.bn.md#csrf-ও-xss) থেকেও API-কে রক্ষা করুন, কারণ Yoga সাধারণ HTML ফর্ম থেকে আসা অনুরোধও নেয়।
4. সার্ভারে `NODE_ENV=production` দিন। তাহলে GraphiQL বন্ধ থাকবে।

---

**এরপর পড়ুন:** [PostgreSQL](../14-postgresql/README.bn.md), অথবা [শেখার পথ](../LEARNING-PATH.bn.md) পৃষ্ঠায় ফিরে যান।
