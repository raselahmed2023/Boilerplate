# লগইনসহ Express API

[English](README.md) | [বাংলা](README.bn.md)

এটি একটি ছোট ক্লিনিকের API, TypeScript ও PostgreSQL দিয়ে তৈরি। রোগীরা অ্যাকাউন্ট খুলে ডাক্তার দেখানোর সময় নেন। অভ্যর্থনাকর্মী সেই সময় নিশ্চিত করেন, আর অ্যাডমিন ডাক্তার ও অ্যাকাউন্টগুলো দেখাশোনা করেন। যাঁর যা দেখার কথা নয়, তিনি তা দেখতে পান না।

**[শেখার পথের](../LEARNING-PATH.bn.md#ধাপ-৪-একটি-পূর্ণাঙ্গ-ব্যাকএন্ড) চতুর্থ ধাপ।** আগে পড়ুন: [Node.js + Express](../06-node-express/README.bn.md), [TypeScript](../04-typescript/README.bn.md) এবং [PostgreSQL](../14-postgresql/README.bn.md)-এর প্রাথমিক স্তরের বিষয়গুলো।

## যেভাবে চালাবেন

[Node.js](https://nodejs.org/) ২২.১৮ বা তার পরের সংস্করণ লাগবে। PostgreSQL আলাদা করে ইনস্টল করতে হবে না। শুরুতে এতে [PGlite](https://pglite.dev/) ব্যবহার করা হয়, যা Node.js-এর ভেতরেই চলা সত্যিকারের PostgreSQL।

```bash
cd 15-express-auth-api
npm install
npm run setup
npm start
```

`npm run setup` নতুন গোপন মানসহ একটি `.env` ফাইল লেখে, টেবিলগুলো তৈরি করে এবং একজন অ্যাডমিন ও তিনজন ডাক্তারের তথ্য যোগ করে।

## আপনার প্রথম অনুরোধ

<http://localhost:4000/docs> খুলুন। এখানে প্রতিটি অনুরোধ নিজে পাঠিয়ে দেখা যায়।

1. **POST /auth/login** খুলে **Try it out** চাপুন। ইমেইল ঠিকানা `admin@example.com`, আর পাসওয়ার্ড আছে আপনার `.env` ফাইলের `ADMIN_PASSWORD`-এ। এরপর **Execute** চাপুন।
2. উত্তর থেকে `accessToken` কপি করুন। ওপরের **Authorize** বোতাম চেপে সেখানে বসিয়ে দিন।
3. **GET /users/me** খুলে অনুরোধটি পাঠান। API এখন জানে আপনি কে।

Token-টির মেয়াদ ১৫ মিনিট। তারপর আবার লগইন করুন, অথবা **POST /auth/refresh** ব্যবহার করুন।

## কমান্ডের তালিকা

| কমান্ড | যা করে |
|---|---|
| `npm run setup` | `.env`, টেবিল, অ্যাডমিন ও নমুনা ডাক্তারদের তথ্য তৈরি করে |
| `npm start` | API চালু করে |
| `npm run dev` | API চালু করে এবং প্রতিটি পরিবর্তনের পর নতুন করে চালায় |
| `npm run migrate` | শুধু টেবিলগুলো হালনাগাদ করে, সত্যিকারের সার্ভারের জন্য |
| `npm run check` | Type যাচাই করে |
| `npm test` | মেমোরিতে থাকা ডেটাবেসে পরীক্ষাগুলো চালায় |

সবকিছু নতুন করে শুরু করতে চাইলে API বন্ধ করে `data/` ফোল্ডারটি মুছুন, তারপর `npm run setup` চালান।

## API-এর ঠিকানাগুলো

| ঠিকানা | Method | কার জন্য | যা করে |
|---|---|---|---|
| `/api/auth/register` | `POST` | সবাই | অ্যাকাউন্ট তৈরি করে |
| `/api/auth/login` | `POST` | সবাই | লগইন করায় |
| `/api/auth/refresh` | `POST` | যাঁর কাছে Cookie আছে | নতুন Access Token দেয় |
| `/api/auth/logout` | `POST` | লগইন করা ব্যবহারকারী | এই ডিভাইস থেকে লগআউট করায় |
| `/api/auth/change-password` | `POST` | লগইন করা ব্যবহারকারী | পাসওয়ার্ড বদলায় ও অন্য ডিভাইসগুলো লগআউট করে |
| `/api/auth/forgot-password` | `POST` | সবাই | নতুন পাসওয়ার্ডের জন্য একটি লিংক পাঠায় |
| `/api/auth/reset-password` | `POST` | যাঁর কাছে লিংক আছে | নতুন পাসওয়ার্ড জমা রাখে |
| `/api/users/me` | `GET` | লগইন করা ব্যবহারকারী | নিজের অ্যাকাউন্ট দেখায় |
| `/api/users` | `GET` | অ্যাডমিন | সব অ্যাকাউন্টের তালিকা দেখায় |
| `/api/users/{id}` | `PATCH` | অ্যাডমিন | ভূমিকা বদলায় বা অ্যাকাউন্ট বন্ধ করে |
| `/api/doctors` | `GET` | সবাই | নাম বা বিভাগ দিয়ে ডাক্তার খোঁজে |
| `/api/doctors/{id}` | `GET` | সবাই | একজন ডাক্তারের তথ্য দেখায় |
| `/api/doctors` | `POST` | অ্যাডমিন | ডাক্তার যোগ করে |
| `/api/doctors/{id}` | `PUT`, `DELETE` | অ্যাডমিন | ডাক্তারের তথ্য বদলায় বা মুছে ফেলে |
| `/api/appointments` | `POST` | লগইন করা ব্যবহারকারী | ডাক্তার দেখানোর সময় নেয় |
| `/api/appointments` | `GET` | লগইন করা ব্যবহারকারী | সময়সূচির তালিকা দেখায়। রোগীরা শুধু নিজেরটি পান। |
| `/api/appointments/{id}` | `GET` | রোগী নিজে ও কর্মীরা | একটি সময়সূচি দেখায় |
| `/api/appointments/{id}/status` | `PATCH` | রোগী নিজে ও কর্মীরা | নিশ্চিত, সম্পন্ন বা বাতিল করে। রোগীরা শুধু বাতিল করতে পারেন। |
| `/api/appointments/report` | `GET` | কর্মীরা | কোন ডাক্তারের কতজন রোগী, তা গুনে দেখায় |

## এই ক্রমে কোড পড়ুন

ডাক্তার দেখানোর সময় নেওয়ার একটি অনুরোধ, `POST /api/appointments`, কোডের ভেতর দিয়ে কীভাবে যায় দেখুন:

1. [`src/app.ts`](src/app.ts): প্রতিটি অনুরোধ এই তালিকার ওপর থেকে নিচে যায়।
2. [`src/features/auth/guards.ts`](src/features/auth/guards.ts): কে অনুরোধ করছেন এবং তাঁর সেই অধিকার আছে কি না।
3. [`src/features/appointments/appointments.routes.ts`](src/features/appointments/appointments.routes.ts): মানগুলো যাচাই করে Service-কে কাজটি দেয়।
4. [`src/features/appointments/appointments.service.ts`](src/features/appointments/appointments.service.ts): ক্লিনিকের নিয়মগুলো।
5. [`src/features/appointments/appointments.repository.ts`](src/features/appointments/appointments.repository.ts): SQL।

এরপর লগইন কীভাবে কাজ করে তা পড়ুন:

6. [`src/features/auth/auth.service.ts`](src/features/auth/auth.service.ts): নিবন্ধন থেকে ভুলে যাওয়া পাসওয়ার্ড পর্যন্ত পুরো বিষয়টি।
7. [`src/features/auth/passwords.ts`](src/features/auth/passwords.ts) ও [`tokens.ts`](src/features/auth/tokens.ts): এই কাজের দুটি প্রয়োজনীয় অংশ।
8. [`tests/auth.test.ts`](tests/auth.test.ts): একজন আক্রমণকারী কী কী চেষ্টা করতে পারেন এবং তখন কী হয়।

## ফাইলের তালিকা

| ফাইল | যা আছে |
|---|---|
| `migrations/` | টেবিলগুলো, যে ক্রমে যোগ হয়েছে সেই ক্রমে |
| `src/app.ts`, `src/server.ts` | সব অংশ জোড়া দেয় ও সার্ভার চালু করে |
| `src/config.ts` | সেটিং পড়ে ও যাচাই করে |
| `src/setup.ts` | `setup` ও `migrate` কমান্ডের প্রোগ্রাম |
| `src/openapi.ts` | `/docs` পৃষ্ঠার জন্য প্রতিটি Route-এর বর্ণনা |
| `src/db/` | ডেটাবেসের সঙ্গে সংযোগ করে ও Migration চালায় |
| `src/features/` | লগইন, ব্যবহারকারী, ডাক্তার ও সময়সূচির জন্য একটি করে ফোল্ডার |
| `src/shared/` | ত্রুটি, Log, ইমেইল ও যাচাইয়ের কোড, যা সবখানে লাগে |
| `advanced/` | উচ্চতর প্রতিটি বিষয়ের জন্য ছোট একটি কার্যকর উদাহরণ। মূল API এগুলো ব্যবহার করে না |
| `tests/` | API-এর ২৬টি পরীক্ষা, যা সত্যিকারের অনুরোধ পাঠায়, আর `advanced/`-এর ১২টি |
| `CONCEPTS.bn.md` | এখানে ব্যবহৃত প্রতিটি ধারণার ব্যাখ্যা |

## নিজে পরীক্ষা করুন

1. রোগী হিসেবে নিবন্ধন করে লগইন করুন। তারপর একজন ডাক্তার যোগ করার চেষ্টা করুন। কোন Status Code পেলেন? লগইন ছাড়া চেষ্টা করলে অন্য একটি আসে কেন?
2. একই সময় দুবার নেওয়ার চেষ্টা করুন। এরপর প্রথমটি বাতিল করে আবার চেষ্টা করুন।
3. নিজের ঠিকানা দিয়ে **POST /auth/forgot-password** পাঠান। ইমেইলটি টার্মিনালে দেখা যাবে। `#token=`-এর পরের অংশটুকু দিয়ে নতুন পাসওয়ার্ড ঠিক করুন, তারপর সেটি আরেকবার ব্যবহার করে দেখুন।
4. `appointments.service.ts` ফাইলের `get`-এ `appointment.patientId !== user.id`-এর জায়গায় `false` লিখে `npm test` চালান। কোন পরীক্ষাটি আপত্তি জানায় তা পড়ুন, তারপর পরিবর্তনটি ফিরিয়ে নিন।

## সত্যিকারের PostgreSQL সার্ভার ব্যবহার করা

1. [PostgreSQL ইনস্টল করুন](https://www.postgresql.org/download/), ১৭ বা তার পরের সংস্করণ। তারপর `createdb -U postgres clinic` দিয়ে একটি ফাঁকা ডেটাবেস তৈরি করুন।
2. `.env` ফাইলে `DATABASE_URL=postgres://postgres:YOUR-PASSWORD@localhost:5432/clinic` লিখুন।
3. আবার `npm run setup` চালান।

## নিজের প্রকল্পে ব্যবহার করুন

ফোল্ডারটি কপি করুন এবং `src/features/auth`, `src/features/users`, `src/shared` ও `src/db` রেখে দিন। ডাক্তার ও সময়সূচির জায়গায় নিজের কাজের কোড লিখুন, আর তার টেবিলের জন্য একটি Migration যোগ করুন।

সত্যিকারের মানুষ ব্যবহার শুরু করার আগে:

- `NODE_ENV=production` ঠিক করুন এবং HTTPS ব্যবহার করুন। তখন লগইনের Cookie শুধু HTTPS দিয়েই যাবে।
- `ALLOWED_ORIGIN`-এ আপনার ওয়েবসাইটের ঠিকানা এবং `TRUSTED_PROXIES`-এ API-এর সামনে থাকা Proxy-র সংখ্যা লিখুন।
- ইমেইল পাঠানোর সত্যিকারের একটি সেবার জন্য `Mailer` লিখুন। `src/shared/mailer.ts` ফাইলেরটি ইমেইল না পাঠিয়ে শুধু টার্মিনালে দেখায়।
- নতুন ব্যবহারকারীদের ইমেইল ঠিকানা নিশ্চিত করতে বলুন। এই প্রকল্পে সেই ব্যবস্থা এখনো নেই, তাই যে কেউ অন্যের ঠিকানা দিয়ে নিবন্ধন করতে পারেন।
- একাধিক সার্ভার চালালে অনুরোধের সীমার হিসাব Redis-এর মতো একটি অভিন্ন জায়গায় রাখুন।

---

**এরপর পড়ুন:** [দলের Workspace](../16-team-workspaces/README.bn.md), অথবা [শেখার পথ](../LEARNING-PATH.bn.md) পৃষ্ঠায় ফিরে যান।
