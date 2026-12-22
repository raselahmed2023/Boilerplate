# Pure TypeScript

[English](README.md) | [বাংলা](README.bn.md)

এটি একটি দোকানের ব্যবহারকারী ও অর্ডার ব্যবস্থাপনার Type-Safe মডিউল। এটি ক্রেতার নিবন্ধন করে, বাইরে থেকে আসা অর্ডার যাচাই করে, মোট দাম হিসাব করে এবং অর্ডারকে ধাপে ধাপে এগিয়ে নেয়। এর জন্য TypeScript ছাড়া আর কোনো টুল লাগে না, আর কোড চালাতেও বাড়তি কিছু ইনস্টল করতে হয় না।

**[শেখার পথের](../LEARNING-PATH.bn.md#ধাপ-২-typescript-ও-api) দ্বিতীয় ধাপ।** আগে পড়ুন: [Function](../03-javascript/CONCEPTS.bn.md#function), [ES Module](../03-javascript/CONCEPTS.bn.md#es-module) এবং [Promise](../03-javascript/CONCEPTS.bn.md#promise)।

## যেভাবে চালাবেন

আপনার কম্পিউটারে [Node.js](https://nodejs.org/) 22.18 বা তার পরের সংস্করণ থাকতে হবে, যা সরাসরি TypeScript ফাইল চালাতে পারে।

```bash
cd 04-typescript
npm install
npm start
```

এরপর দুটি ব্যাগ ও এক সেট কোস্টারের একটি অর্ডার দেখতে পাবেন, সঙ্গে থাকবে মোট দাম, পরিশোধের উপায় ও বর্তমান অবস্থা।

## কমান্ডের তালিকা

| কমান্ড | যা করে |
|---|---|
| `npm start` | `src/main.ts` ফাইলের উদাহরণটি চালায় |
| `npm test` | আগে Type যাচাই করে, তারপর পরীক্ষাগুলো চালায় |
| `npm run typecheck` | শুধু Type যাচাই করে |
| `npm run build` | `dist/` ফোল্ডারে JavaScript ফাইল তৈরি করে |

Node.js যাচাই না করেই Type সরিয়ে দেয়। তাই Type-এর ভুল খুঁজতে `npm run typecheck` বা `npm test` চালান।

## এই ক্রমে কোড পড়ুন

1. [`src/types/order.ts`](src/types/order.ts): একটি অর্ডারের গঠন কেমন। বাকি সবকিছু এই Type-গুলোর ওপর দাঁড়িয়ে আছে।
2. [`src/utils/parse-order.ts`](src/utils/parse-order.ts): বাইরে থেকে আসা অজানা তথ্য যাচাই করে অর্ডারে পরিণত করে।
3. [`src/services/order-service.ts`](src/services/order-service.ts): দোকানের নিয়ম, যেমন কোন অবস্থার পর কোন অবস্থায় যাওয়া যায়।
4. [`src/utils/repository.ts`](src/utils/repository.ts): Generic-এর সাহায্যে যেকোনো ধরনের তথ্য জমা রাখে।
5. [`src/main.ts`](src/main.ts): সবগুলো অংশ একসঙ্গে ব্যবহার করে। প্রতিটি লাইন `npm start`-এর ফলাফলের সঙ্গে মিলিয়ে দেখুন।

## ফাইলের তালিকা

| ফাইল | যা আছে |
|---|---|
| `src/types/` | ব্যবহারকারী, অর্ডার, পরিশোধ ও ফলাফলের গঠন |
| `src/services/` | নিবন্ধন, অর্ডার গ্রহণ ও অর্ডারের অবস্থা বদলানোর কোড |
| `src/utils/repository.ts` | যেকোনো Type-এর তথ্য মেমোরিতে রাখে |
| `src/utils/parse-order.ts` | বাইরে থেকে আসা অর্ডার যাচাই করে |
| `src/main.ts` | `data/new-order.json` ব্যবহার করে একটি সম্পূর্ণ উদাহরণ |
| `tests/types.test.ts` | যেসব ভুল Compiler-কে ধরতেই হবে |
| `tsconfig.json` | মন্তব্যসহ কঠোর সেটিং |
| `CONCEPTS.bn.md` | এখানে ব্যবহৃত TypeScript-এর প্রতিটি ধারণার ব্যাখ্যা |

## নিজে পরীক্ষা করুন

1. `data/new-order.json` ফাইলে একটি পণ্যের পরিমাণ `0` করে `npm start` চালান।
2. `src/types/order.ts` ফাইলে `Payment`-এর সঙ্গে `| { method: "bank"; accountName: string }` যোগ করে `npm run typecheck` চালান। কোন কোন কোড বদলাতে হবে, TypeScript নিজেই তা দেখিয়ে দেবে।

## নিজের প্রকল্পে ব্যবহার করুন

1. এই ফোল্ডারটি কপি করুন এবং `src/types/`-এর Type-গুলো নিজের তথ্য অনুযায়ী বদলে নিন।
2. `Repository`-এর ভেতরের কোড বদলে নিজের ডেটাবেস যুক্ত করুন। Service-এর কোড যেমন আছে তেমনই রাখা যাবে।

---

**এরপর পড়ুন:** [Node.js + Express](../06-node-express/README.bn.md), অথবা [শেখার পথ](../LEARNING-PATH.bn.md) পৃষ্ঠায় ফিরে যান।
