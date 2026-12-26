# লগইনসহ Express API: ধারণাসমূহ

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

প্রায় সব পণ্যেই ব্যবহারকারীর অ্যাকাউন্ট থাকে, আর সেখানে ভুল হলে বড় মূল্য দিতে হয়। এখানকার ধারণাগুলো একটি ছোট ক্লিনিকের API থেকে নেওয়া। রোগীরা সেখানে ডাক্তার দেখানোর সময় ঠিক করেন, আর একজনের অসুখের কথা অন্য কেউ জানতে পারেন না।

<!-- contents -->
**প্রাথমিক স্তর:** [ফোল্ডার ও স্তর](#ফোল্ডার-ও-স্তর) · [Zod দিয়ে অনুরোধ যাচাই](#zod-দিয়ে-অনুরোধ-যাচাই) · [সব উত্তরের একই গঠন](#সব-উত্তরের-একই-গঠন) · [Authentication বনাম Authorization](#authentication-বনাম-authorization) · [পাসওয়ার্ড রাখা](#পাসওয়ার্ড-রাখা) · [নিবন্ধন ও লগইন](#নিবন্ধন-ও-লগইন) · [API-এর নথি](#api-এর-নথি)

**মধ্যম স্তর:** [JSON Web Token (JWT)](#json-web-token-jwt) · [Token কোথায় রাখবেন](#token-কোথায়-রাখবেন) · [সুরক্ষিত Route](#সুরক্ষিত-route) · [ভূমিকা অনুযায়ী অধিকার](#ভূমিকা-অনুযায়ী-অধিকার) · [তথ্যটি কার?](#তথ্যটি-কার) · [Refresh Token বদলানো](#refresh-token-বদলানো) · [লগআউট ও অ্যাকাউন্ট বন্ধ করা](#লগআউট-ও-অ্যাকাউন্ট-বন্ধ-করা) · [ভুলে যাওয়া পাসওয়ার্ড](#ভুলে-যাওয়া-পাসওয়ার্ড) · [অনুরোধের সীমা ও নিরাপত্তার Header](#অনুরোধের-সীমা-ও-নিরাপত্তার-header) · [SOLID ও Dependency Injection](#solid-ও-dependency-injection) · [একই মুহূর্তে দুটি অনুরোধ](#একই-মুহূর্তে-দুটি-অনুরোধ) · [Log, অবস্থা যাচাই ও ঠিকভাবে থামা](#log-অবস্থা-যাচাই-ও-ঠিকভাবে-থামা) · [লগইনের পরীক্ষা](#লগইনের-পরীক্ষা)

**উচ্চতর স্তর:** [অন্য সেবার মাধ্যমে লগইন (OAuth)](#অন্য-সেবার-মাধ্যমে-লগইন-oauth) · [দ্বিতীয় ধাপের কোড (2FA)](#দ্বিতীয়-ধাপের-কোড-2fa) · [CSRF ও XSS](#csrf-ও-xss) · [স্বাক্ষরের Key বদলানো](#স্বাক্ষরের-key-বদলানো) · [কার অ্যাকাউন্ট আছে?](#কার-অ্যাকাউন্ট-আছে)
<!-- /contents -->

## ফোল্ডার ও স্তর
<!-- id: feature-folders; level: beginner -->

এখানে কোড সাজানো হয়েছে **কাজ অনুযায়ী**। যেমন, ডাক্তার দেখানোর সময় নিয়ে যা কিছু আছে, সবই `features/appointments` ফোল্ডারে। তাই কোনো নিয়ম বদলালে পাঁচটি ফোল্ডার না খুলে একটি খুললেই চলে।

প্রতিটি কাজের ভেতরে একটি অনুরোধ এই স্তরগুলো পার হয়:

| স্তর | একমাত্র কাজ |
|---|---|
| **Route** | কোন ঠিকানার উত্তর কোন কোড দেবে, তা ঠিক করে |
| **Controller** | অনুরোধ পড়ে এবং উত্তর পাঠায় |
| **Service** | নিয়মগুলো জানে, তবে ওয়েব বা SQL সম্পর্কে কিছুই জানে না |
| **Repository** | সব SQL এখানে থাকে |

ছোট কাজে এত স্তর লাগে না। ডাক্তারদের তালিকার নিজস্ব কোনো নিয়ম নেই, তাই তার জন্য আলাদা Service-ও নেই।

<!-- example -->
### বাস্তব উদাহরণ: অ্যাকাউন্ট তৈরি করা

```ts src/features/auth/auth.controller.ts
    async register(req: Request, res: Response) {
      const user = await auth.register(parse(schemas.registerBody, req.body));
      res.status(201).json({ data: user });
    },
```

Controller মানগুলো যাচাই করে, Service-কে কাজটি দেয় এবং উত্তর পাঠায়। পাসওয়ার্ড নিয়ে কী করা হবে, তা ঠিক করে Service।

<!-- mistake -->
### সাধারণ ভুল: Route-এর ভেতরে নিয়ম লেখা

"রোগী শুধু বাতিল করতে পারবেন", এই নিয়ম একটি Route-এ লিখলে পরের Route-এ সেটি লিখতে ভুলে যাওয়া সহজ। নিয়মটি Service-এ থাকলে সব Route-এর জন্যই তা কাজ করে।

## Zod দিয়ে অনুরোধ যাচাই
<!-- id: zod-validation; level: beginner -->

কোড চালানোর আগেই TypeScript তা যাচাই করে। কিন্তু পরে কোনো অচেনা মানুষ API-তে কী পাঠাবেন, তা যাচাই করা এর পক্ষে সম্ভব নয়। **Zod** সেই কাজটি করে। মানগুলো কেমন হবে তা একবার লিখে দিলে প্রোগ্রাম চলার সময় Zod সেগুলো মিলিয়ে দেখে। একই বর্ণনা থেকে TypeScript তার Type-ও জেনে নেয়।

প্রথম Express প্রকল্পে এই কাজ [হাতে লেখা কোড](../06-node-express/CONCEPTS.bn.md#তথ্য-যাচাই-input-validation) দিয়ে করা হয়েছে। Zod ব্যবহার করলে অনেক কম কোড লিখতে হয়।

<!-- example -->
### বাস্তব উদাহরণ: নতুন অ্যাকাউন্টের তথ্য

```ts src/features/auth/auth.schemas.ts
export const registerBody = z.strictObject({
  name: z.string("Write a name.").trim().min(2, "Write at least 2 letters.").max(80, "Write at most 80 letters."),
  email,
  password: newPassword,
});
```

`trim` শুরু ও শেষের বাড়তি ফাঁকা জায়গা বাদ দেয়। তাই পরের কোড গোছানো মান হাতে পায়।

<!-- mistake -->
### সাধারণ ভুল: অচেনা তথ্যও গ্রহণ করা

কেউ নিবন্ধনের সময় সঙ্গে `"role": "admin"` লিখে পাঠাতে পারেন। যা এসেছে তার পুরোটাই জমা রাখলে নতুন একজন অ্যাডমিন তৈরি হয়ে যাবে। `strictObject` তালিকার বাইরের কোনো তথ্যই গ্রহণ করে না।

## সব উত্তরের একই গঠন
<!-- id: one-answer-shape; level: beginner -->

সব উত্তর দেখতে একই রকম হলে ওয়েবসাইট তৈরি করা সহজ হয়। এখানে কাজ সফল হলে উত্তরে `data` থাকে। তালিকার সঙ্গে `meta`-ও থাকে, যেখানে পৃষ্ঠার নম্বর ও মোট সংখ্যা পাওয়া যায়। কোনো সমস্যা হলে থাকে `error`:

```json
{
  "error": {
    "code": "validation_failed",
    "message": "Some values are not valid.",
    "details": [{ "field": "password", "message": "Use at least 12 characters." }],
    "requestId": "433a8b4f-75bc-41a0-a91f-7b587ff1f04f"
  }
}
```

`code` প্রোগ্রামের জন্য, এটি কখনো বদলায় না। `message` মানুষের জন্য। আর `requestId` দিয়ে Log-এর ঠিক লাইনটি খুঁজে পাওয়া যায়।

<!-- example -->
### বাস্তব উদাহরণ: সব ত্রুটির জন্য একটিই জায়গা

```ts src/shared/middlewares.ts
  const { status, code, message, details } = known;
  if (status === 401) res.set("WWW-Authenticate", "Bearer");
  res.status(status).json({ error: { code, message, details, requestId: res.locals["requestId"] } });
```

বাকি কোড শুধু একটি `AppError` ছুড়ে দেয়, যেমন `notFound("This doctor")`। Express 5 `async` Function-এর ত্রুটিও নিজে ধরে, তাই আলাদা Wrapper লাগে না।

<!-- mistake -->
### সাধারণ ভুল: আসল ত্রুটিটি দেখিয়ে দেওয়া

`relation "users" does not exist`-এর মতো বার্তা থেকে একজন আক্রমণকারী আপনার ডেটাবেস সম্পর্কে জেনে যান। বিস্তারিত তথ্য Log-এ লিখুন, আর উত্তরে শুধু বলুন যে কিছু একটা সমস্যা হয়েছে।

## Authentication বনাম Authorization
<!-- id: authentication-vs-authorization; level: beginner -->

শব্দ দুটি দেখতে প্রায় একই রকম, কিন্তু প্রশ্ন দুটি আলাদা:

| শব্দ | প্রশ্ন | উত্তর "না" হলে |
|---|---|---|
| **Authentication** | আপনি কে? | `401`: আগে লগইন করুন |
| **Authorization** | এই কাজ করার অধিকার কি আপনার আছে? | `403`: আপনাকে চিনি, তবে এই কাজের অনুমতি নেই |

সব সময় প্রথম প্রশ্নটি আগে আসে, দ্বিতীয়টি পরে।

<!-- example -->
### বাস্তব উদাহরণ: ডাক্তারদের তালিকা বদলানো

```ts src/features/doctors/doctors.routes.ts
  // From here on, only for admins.
  router.use(loginOnly, requireRole("admin"));
```

তালিকাটি সবাই পড়তে পারেন, কারণ সেই Route-গুলো এই লাইনের ওপরে আছে। লগইন ছাড়া ডাক্তার যোগ করতে গেলে `401` আসে। আর লগইন করা একজন রোগী চেষ্টা করলে পান `403`।

<!-- mistake -->
### সাধারণ ভুল: শুধু বোতামটি লুকিয়ে রাখা

ওয়েবসাইট রোগীদের কাছ থেকে "ডাক্তার যোগ করুন" বোতামটি লুকিয়ে রাখতে পারে। কিন্তু অন্য কোনো টুল দিয়ে যে কেউ সেই অনুরোধ পাঠাতে পারেন। তাই API-কে প্রতিবার যাচাই করতে হবে।

## পাসওয়ার্ড রাখা
<!-- id: password-hashing; level: beginner -->

পাসওয়ার্ড কখনো সরাসরি জমা রাখবেন না। জমা রাখুন তার **Hash**। এটি এমন একটি হিসাবের ফলাফল, যা থেকে আসল পাসওয়ার্ডটি আর বের করা যায় না। লগইনের সময় একই হিসাব আবার করে দুটি ফলাফল মিলিয়ে দেখা হয়।

SHA-256-এর মতো সাধারণ Hash এই কাজের জন্য খুব দ্রুত। চুরি করা ডেটাবেস হাতে পেলে একজন আক্রমণকারী সেকেন্ডে শত শত কোটি পাসওয়ার্ড মিলিয়ে দেখতে পারেন। **bcrypt** ইচ্ছা করেই ধীরে কাজ করে। সেই সঙ্গে এটি এলোমেলো একটি মান বা **Salt** যোগ করে, তাই দুজনের পাসওয়ার্ড এক হলেও Hash আলাদা হয়।

নতুন পণ্যের জন্য **Argon2id**-ও দেখে নিন। [OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) এটিকেই প্রথমে বেছে নিতে বলে। bcrypt তার চেয়ে পুরোনো, তবে এখনো খুব প্রচলিত।

<!-- example -->
### বাস্তব উদাহরণ: পাসওয়ার্ড জমা রাখা

```ts src/features/auth/passwords.ts
// Each step up doubles the work. 12 takes about a quarter of a second, for you and for an attacker.
export function createPasswords(cost = 12): Passwords {
```

প্রোগ্রামের বাকি অংশ শুধু `hash` ও `matches` ব্যবহার করে। কোনো দিন Argon2id ব্যবহার করতে চাইলে শুধু এই ফাইলটি বদলালেই চলবে।

<!-- mistake -->
### সাধারণ ভুল: bcrypt-এ খুব লম্বা পাসওয়ার্ড দেওয়া

bcrypt শুধু প্রথম ৭২ Byte পড়ে, বাকিটুকু কোনো সতর্কতা ছাড়াই বাদ দেয়। বাংলার প্রতিটি অক্ষর বা কার-চিহ্ন ৩ Byte জায়গা নেয়, তাই এমন মাত্র ২৪টি চিহ্ন ধরে। `auth.schemas.ts` Byte গুনে দেখে এবং এর চেয়ে লম্বা পাসওয়ার্ড গ্রহণ করে না।

## নিবন্ধন ও লগইন
<!-- id: register-and-login; level: beginner -->

**নিবন্ধনের** সময় নতুন একজনের তথ্য তাঁর পাসওয়ার্ডের Hash-সহ জমা রাখা হয়। **লগইনের** সময় পাসওয়ার্ডটি সেই Hash-এর সঙ্গে মিলিয়ে দেখা হয়। মিলে গেলে তাঁকে Token দেওয়া হয়, যা পরে তাঁর পরিচয় হিসেবে কাজ করে।

পাসওয়ার্ড ভুল হোক বা ইমেইল ঠিকানা অচেনা হোক, উত্তর একই হওয়া উচিত। না হলে এই ক্লিনিকের রোগী কারা, তা যে কেউ জেনে নিতে পারবেন।

<!-- example -->
### বাস্তব উদাহরণ: দুই ভুলের একই উত্তর

```ts src/features/auth/auth.service.ts
      const found = await users.findForLogin(db, { email });
      const isRight = await passwords.matches(password, found?.passwordHash);

      // One answer for both mistakes. Otherwise anybody could find out who has an account.
      if (!found || !isRight || found.user.status === "deleted") {
        throw unauthorized("The email address or the password is wrong.");
      }
```

এমন কেউ না থাকলেও `matches` তার হিসাব করে। না হলে অচেনা ঠিকানার উত্তর অনেক তাড়াতাড়ি আসত, আর সময় মেপেই বোঝা যেত ঠিকানাটি আছে কি না।

<!-- mistake -->
### সাধারণ ভুল: নিবন্ধনের কথা ভুলে যাওয়া

নিবন্ধনের সময় এই API এখনো জানিয়ে দেয় যে ঠিকানাটির একটি অ্যাকাউন্ট আগে থেকেই আছে। ব্যবহারকারীর জন্য এটি সুবিধাজনক, কিন্তু একই গোপন তথ্য এতে অচেনা মানুষও জেনে যান। আপনার পণ্যে বিষয়টি গুরুত্বপূর্ণ হলে সব সময় শুধু ইমেইল দেখতে বলুন, আর বাকি কথা সেই ইমেইলে লিখুন।

## API-এর নথি
<!-- id: api-documentation; level: beginner -->

একটি API-তে কোন কোন ঠিকানা আছে, কী পাঠাতে হয় এবং কী উত্তর আসে, তা লিখে রাখার একটি প্রচলিত নিয়ম হলো **OpenAPI**। এই বর্ণনা থেকে **Swagger UI** একটি পৃষ্ঠা তৈরি করে, যেখানে প্রতিটি অনুরোধ নিজে পাঠিয়ে দেখা যায়। সার্ভার চালু রেখে `/docs` খুলুন।

Postman ও Bruno-র মতো টুলও `/api/openapi.json` থেকে একই বর্ণনা নিতে পারে।

<!-- example -->
### বাস্তব উদাহরণ: প্রতিটি Route-এর জন্য একটি লাইন

```ts src/openapi.ts
  "POST /doctors": op("Add a doctor", "admin", 201, { body: doctorBody }),
```

`doctorBody` হলো সেই Zod Schema, যা অনুরোধটিও যাচাই করে। তাই কোনো নিয়ম বদলালে নথিও সঙ্গে সঙ্গে বদলে যায়।

<!-- mistake -->
### সাধারণ ভুল: হাতে নথি লেখা

হাতে লেখা নথি প্রথম দিন ঠিক থাকে, কিন্তু তৃতীয় পরিবর্তনের পরেই ভুল হয়ে যায়। তাই কোড থেকে নথি তৈরি করুন। এখানে কেউ বর্ণনা ছাড়া নতুন Route যোগ করলে একটি পরীক্ষাও ব্যর্থ হয়।

## JSON Web Token (JWT)
<!-- id: jwt; level: intermediate -->

লগইনের পর প্রতিটি অনুরোধের সঙ্গে নিজের পরিচয় দেখাতে হয়। **JWT** হলো সেই কাজের জন্য স্বাক্ষর করা ছোট একটি চিরকুট। এর তিনটি অংশ থাকে: Header, মূল তথ্য ও স্বাক্ষর। অংশগুলোর মাঝে একটি করে ডট থাকে।

এই API-এর একটি Access Token-এর মূল তথ্য এমন:

```json
{
  "sub": "e203ad99-c65a-4f77-8360-5868150f36a1",
  "sid": "bf22d2f4-bc3d-4e8d-8d40-d6d87b8c567f",
  "iss": "clinic-api",
  "iat": 1797925829,
  "exp": 1797926729
}
```

`sub` মানে ব্যবহারকারী, `sid` মানে Session। `iss` জানায় কে এটি তৈরি করেছে, আর `exp` জানায় কখন এর মেয়াদ শেষ। স্বাক্ষরটি তৈরি হয় `JWT_SECRET` দিয়ে। কেউ তথ্যের একটি অক্ষর বদলালেও স্বাক্ষর আর মেলে না।

<!-- example -->
### বাস্তব উদাহরণ: Token যাচাই করা

```ts src/features/auth/tokens.ts
        // Naming the algorithm matters: the token itself must not choose how it is checked.
        const payload = jwt.verify(token, secret, { algorithms: ["HS256"], issuer: ISSUER });
```

`verify` স্বাক্ষর, প্রস্তুতকারক ও মেয়াদ তিনটিই যাচাই করে। `jwt.decode` কিছুই যাচাই করে না, তাই কারও পরিচয় ঠিক করতে এটি কখনো ব্যবহার করবেন না।

<!-- mistake -->
### সাধারণ ভুল: Token-এ গোপন তথ্য রাখা

JWT-তে স্বাক্ষর থাকে, কিন্তু লেখাগুলো লুকানো থাকে না। যাঁর হাতে এটি আছে, তিনিই পড়তে পারেন। তাই এতে শুধু পরিচয়-নম্বর রাখুন, পাসওয়ার্ড বা অসুখের নাম নয়।

## Token কোথায় রাখবেন
<!-- id: cookies-and-headers; level: intermediate -->

লগইনের পর ব্রাউজারের কাছে দুটি Token থাকে, আর দুটির জায়গা আলাদা:

| Token | Access Token | Refresh Token |
|---|---|---|
| মেয়াদ | ১৫ মিনিট | ৭ দিন |
| যে কাজে লাগে | প্রতিটি অনুরোধে | নতুন Access Token নিতে |
| যেখানে থাকে | ওয়েবসাইটের একটি Variable-এ | এমন একটি Cookie-তে, যা JavaScript পড়তে পারে না |
| যেভাবে যায় | `Authorization: Bearer …` Header-এ | Cookie হিসেবে, ব্রাউজার নিজেই পাঠায় |

ক্ষতিকর কোনো Script পৃষ্ঠায় ঢুকে পড়লেও (**XSS**) Cookie-টি পড়তে পারে না। আবার অন্য কোনো ওয়েবসাইট ব্যবহারকারীর নামে অনুরোধ পাঠালে (**CSRF**) ব্রাউজার তার সঙ্গে Cookie-টি দেয় না।

<!-- example -->
### বাস্তব উদাহরণ: Cookie-র সেটিং

```ts src/features/auth/auth.controller.ts
  const cookie: CookieOptions = {
    httpOnly: true, // JavaScript on the page can't read it.
    secure: isProduction, // Only over HTTPS. On your own computer there is none.
    sameSite: "strict", // Other websites can't make the browser send it.
    path: "/api/auth", // Goes only to the routes that need it.
  };
```

`strict` ব্যবহার করলে ওয়েবসাইট ও API-এর মূল ডোমেইন একই হতে হবে, যেমন `www.clinic.example` ও `api.clinic.example`। দুটি আলাদা ডোমেইনে থাকলে ব্রাউজার Cookie-টি পাঠাবে না।

<!-- mistake -->
### সাধারণ ভুল: `localStorage`-এ Token রাখা

পৃষ্ঠার যেকোনো Script `localStorage` পড়তে পারে, এমনকি কোনো Package-এর ভেতরে লুকিয়ে থাকা ক্ষতিকর কোডও। চুরি হওয়া একটি Refresh Token অন্য কম্পিউটারে কয়েক দিন পর্যন্ত কাজ করতে পারে।

## সুরক্ষিত Route
<!-- id: protected-routes; level: intermediate -->

**Guard** হলো Route-এর সামনে দাঁড়ানো একটি Middleware। এটি Token পড়ে মানুষটিকে খুঁজে বের করে, আর কাউকে না পেলে অনুরোধটি সেখানেই থামিয়ে দেয়। ফলে পেছনের Route নিশ্চিত থাকে যে কেউ একজন লগইন করেছেন।

<!-- example -->
### বাস্তব উদাহরণ: কে অনুরোধ করছেন?

```ts src/features/auth/guards.ts
    const [scheme, token] = (req.get("Authorization") ?? "").split(" ");
    if (scheme !== "Bearer" || !token) throw unauthorized();
    res.locals["login"] = await auth.identify(token);
    next();
```

`res.locals` শুধু এই একটি অনুরোধের জন্য। পরের কোড `currentLogin(res)` দিয়ে মানুষটির তথ্য জেনে নেয়।

<!-- mistake -->
### সাধারণ ভুল: প্রতিটি Route আলাদা করে সুরক্ষিত করা

বিশটি Route থাকলে কোনো একটির কথা ভুলে যাওয়া খুবই সম্ভব। তাই শুরুতেই পুরো Router সুরক্ষিত করুন, যেমন `appointments.routes.ts` ফাইলে `router.use(loginOnly)` লেখা আছে। তার নিচের সব Route তখন নিজে থেকেই নিরাপদ।

## ভূমিকা অনুযায়ী অধিকার
<!-- id: roles; level: intermediate -->

এই পদ্ধতিতে অধিকার দেওয়া হয় একটি ভূমিকাকে, আর ভূমিকা দেওয়া হয় মানুষকে। এর নাম **Role-Based Access Control** (RBAC):

| ভূমিকা | যা করতে পারেন |
|---|---|
| `patient` (রোগী) | ডাক্তার দেখানোর সময় নিতে এবং শুধু নিজেরগুলো দেখতে ও বাতিল করতে |
| `receptionist` (অভ্যর্থনাকর্মী) | সবার সময়সূচি দেখতে, তার অবস্থা বদলাতে ও প্রতিবেদন পড়তে |
| `admin` (অ্যাডমিন) | ওপরের সবকিছু, সঙ্গে ডাক্তার ও অ্যাকাউন্টের ব্যবস্থাপনা |

<!-- example -->
### বাস্তব উদাহরণ: ভূমিকা যাচাইয়ের Guard

```ts src/features/auth/guards.ts
export const requireRole =
  (...roles: Role[]): RequestHandler =>
  (req, res, next) => {
    if (!roles.includes(currentLogin(res).user.role)) throw forbidden();
    next();
  };
```

`requireRole("receptionist", "admin")` লিখলে প্রতিবেদনের জন্য একটি Middleware তৈরি হয়। ভূমিকাটি Token থেকে নয়, ডেটাবেস থেকে আসে। তাই কারও ভূমিকা বদলালে তা সঙ্গে সঙ্গে কার্যকর হয়।

<!-- mistake -->
### সাধারণ ভুল: নিজের ভূমিকা নিজে বদলাতে দেওয়া

"প্রোফাইল হালনাগাদ" করার মতো Route-এ কখনো `role` গ্রহণ করবেন না। এখানে শুধু অ্যাডমিন ভূমিকা বদলাতে পারেন, তবে নিজেরটি নয়। না হলে শেষ অ্যাডমিন ভুল করে সবার ঢোকার পথ বন্ধ করে দিতে পারেন।

## তথ্যটি কার?
<!-- id: ownership; level: intermediate -->

শুধু ভূমিকা দেখাই যথেষ্ট নয়। দুজন রোগীর ভূমিকা একই, কিন্তু একজন অন্যজনের তথ্য পড়তে পারবেন না। তাই আরও একটি প্রশ্ন করতে হয়: **এটি কি আপনার?**

এই প্রশ্ন করতে ভুলে যাওয়া API-এর সবচেয়ে পরিচিত দুর্বলতাগুলোর একটি। কেউ হয়তো ভাবলেন, ৭ নম্বরটি আমার, দেখি তো ৮ নম্বরে কী আছে। এর নাম **IDOR** (Insecure Direct Object Reference) বা Broken Object Level Authorization।

<!-- example -->
### বাস্তব উদাহরণ: একটি সময়সূচি খোলা

```ts src/features/appointments/appointments.service.ts
  // Someone else's appointment is "not found" and not "forbidden": even that it exists is private.
  async function get(user: User, id: number): Promise<Appointment> {
    const appointment = await appointments.find(db, id);
    if (!appointment || (!isStaff(user) && appointment.patientId !== user.id)) throw notFound("This appointment");
    return appointment;
  }
```

`changeStatus`-ও আগে এই একই `get` ব্যবহার করে। তাই অচেনা কারও সময় কেউ বাতিলও করতে পারেন না।

<!-- mistake -->
### সাধারণ ভুল: পাঠানো পরিচয়-নম্বর বিশ্বাস করা

সময় নেওয়ার অনুরোধে `patientId` গ্রহণ করলে যে কেউ আপনার নামে সময় নিতে পারতেন। মানুষটি কে, তা সব সময় লগইন থেকে জানুন। অনুরোধের তথ্য বা ঠিকানা থেকে নয়।

## Refresh Token বদলানো
<!-- id: refresh-tokens; level: intermediate -->

Access Token-এর মেয়াদ ১৫ মিনিট, তাই চুরি হলেও সেটি শিগগিরই অকেজো হয়ে যায়। কিন্তু ঘণ্টায় চারবার লগইন করতে কারও ভালো লাগে না। **Refresh Token** পাসওয়ার্ড ছাড়াই নতুন একটি Access Token এনে দেয়।

এর ক্ষমতা বেশি, তাই এটি **মাত্র একবার** কাজ করে। প্রতিবার ব্যবহারের পর নতুন একটি পাওয়া যায়। একে বলে **Rotation**। পুরোনো একটি আবার ফিরে এলে বোঝা যায় সেটি দুজনের কাছে আছে, আর তাঁদের একজন চোর হতে পারেন। তখন API দুজনের জন্যই Session শেষ করে দেয়।

<!-- example -->
### বাস্তব উদাহরণ: আগে ব্যবহার করা Token

```ts src/features/auth/auth.service.ts
      const session = await sessions.rotate(db, sessionId, hashSecret(oldSecret), hashSecret(newSecret));
      if (!session) {
        // This token was used before, so there are two copies of it. One may be stolen: end the session for both.
        await sessions.revoke(db, sessionId);
        throw unauthorized();
      }
```

ডেটাবেসে Token-এর শুধু Hash রাখা হয়। Token-টি লম্বা ও এলোমেলো, তাই এখানে দ্রুত কাজ করা SHA-256-ই যথেষ্ট।

<!-- mistake -->
### সাধারণ ভুল: একই মুহূর্তে দুবার নতুন Token চাওয়া

একটি ওয়েবসাইটের দুটি Tab একই মুহূর্তে নতুন Token চাইলে দ্বিতীয়টি পুরোনো Token পাঠায়। API-এর কাছে তা চুরির মতো মনে হয়, আর ব্যবহারকারী লগআউট হয়ে যান। তাই ওয়েবসাইট যেন একবারে একটিই অনুরোধ পাঠায়। ব্রাউজারের [Web Locks](https://developer.mozilla.org/en-US/docs/Web/API/Web_Locks_API) দিয়ে এটি করা যায়।

## লগআউট ও অ্যাকাউন্ট বন্ধ করা
<!-- id: logout-and-blocking; level: intermediate -->

মেয়াদ শেষ না হওয়া পর্যন্ত একটি JWT কাজ করে, কেউ তা ফিরিয়ে নিতে পারে না। কারও ফোন হারিয়ে গেলে বা কোনো অ্যাকাউন্ট বন্ধ করতে হলে এটি একটি সমস্যা।

তাই এই API প্রতিটি লগইনের জন্য `sessions` টেবিলে একটি সারি রাখে এবং প্রতিটি অনুরোধে তা দেখে নেয়। এতে ছোট একটি Query বেশি লাগে। বিনিময়ে লগআউট, অ্যাকাউন্ট বন্ধ করা ও নতুন পাসওয়ার্ড সঙ্গে সঙ্গে কার্যকর হয়।

<!-- example -->
### বাস্তব উদাহরণ: একটি অ্যাকাউন্ট বন্ধ করা

```ts src/features/users/users.routes.ts
    const user = await db.transaction(async (tx) => {
      const changed = await users.update(tx, id, changes);
      if (changed && changed.status !== "active") await revokeAll(tx, id);
      return changed;
    });
```

দুটি পরিবর্তন একই Transaction-এ হয়। তাই অ্যাকাউন্ট বন্ধ, অথচ তার Session চালু, এমন অবস্থা কখনো তৈরি হয় না।

<!-- mistake -->
### সাধারণ ভুল: লগআউটে শুধু Cookie মুছে ফেলা

ওয়েবসাইট Token-টি ভুলে গেলেও তার কোনো কপি থাকলে সেটি কাজ করতেই থাকে। তাই সার্ভারেও Session-টি শেষ করুন।

## ভুলে যাওয়া পাসওয়ার্ড
<!-- id: password-reset; level: intermediate -->

পুরোনো পাসওয়ার্ড কেউ বের করে দিতে পারেন না, কারণ আপনার কাছে আছে শুধু তার Hash। তাই ইমেইলে এমন একটি লিংক পাঠানো হয়, যা দিয়ে মালিক নতুন পাসওয়ার্ড ঠিক করতে পারেন। এই লিংকের ক্ষমতা পাসওয়ার্ডের সমান। সে জন্য লিংকটি:

- লম্বা ও এলোমেলো
- একবারই কাজ করে, তা-ও মাত্র ৩০ মিনিটের জন্য
- ডেটাবেসে Hash হিসেবে রাখা হয়
- ব্যবহার করা হলে সব Session শেষ করে দেয়

<!-- example -->
### বাস্তব উদাহরণ: একবার ব্যবহারের লিংক

```ts src/features/auth/sessions.repository.ts
  const [reset] = await db.query<{ user_id: string }>(
    "DELETE FROM password_resets WHERE token_hash = $1 AND expires_at > now() RETURNING user_id",
    [tokenHash],
  );
```

লিংকটি খোঁজা ও মুছে ফেলা একই ধাপে হয়। তাই একই মুহূর্তে দুবার ক্লিক করলেও লিংকটি দুবার কাজ করে না।

<!-- mistake -->
### সাধারণ ভুল: "এই ঠিকানা আমাদের কাছে নেই" বলা

এই উত্তর থেকে অচেনা মানুষ জেনে যান কার অ্যাকাউন্ট আছে, কার নেই। এই API সব সময় একই কথা বলে: ঠিকানাটির অ্যাকাউন্ট থাকলে একটি ইমেইল পাঠানো হচ্ছে। কাজ শুরু করার আগেই উত্তরটি পাঠানো হয়, তাই সময় মেপেও কিছু বোঝা যায় না।

## অনুরোধের সীমা ও নিরাপত্তার Header
<!-- id: rate-limits-and-headers; level: intermediate -->

একটি প্রোগ্রাম মিনিটে হাজার হাজার পাসওয়ার্ড দিয়ে চেষ্টা করতে পারে। **Rate Limit** তা থামায়। ১৫ মিনিটে ২০ বার ভুল হলে একই ইন্টারনেট ঠিকানা থেকে আসা পরের চেষ্টাগুলোতে `429` ফেরত যায়। সফল লগইন এই হিসাবে ধরা হয় না। তবে নিবন্ধন ও ভুলে যাওয়া পাসওয়ার্ডের বেলায় প্রতিটি অনুরোধই গোনা হয়।

**Helmet** উত্তরের সঙ্গে কয়েকটি Header যোগ করে, যা ব্রাউজারকে সতর্ক থাকতে বলে। যেমন, অন্য কোনো ওয়েবসাইটের ভেতরে আপনার পৃষ্ঠা দেখানো যাবে না।

<!-- example -->
### বাস্তব উদাহরণ: কোনটি গোনা হবে

```ts src/features/auth/auth.routes.ts
  router.post("/register", limitAll, controller.register);
  router.post("/login", limitFailures, controller.login);
```

ভুলে যাওয়া পাসওয়ার্ডের অনুরোধ সব সময় সফল হয়। তাই শুধু ব্যর্থ অনুরোধ গুনলে কেউ একের পর এক ইমেইল পাঠিয়ে অন্যের মেইলবক্স ভরে ফেলতে পারতেন।

<!-- mistake -->
### সাধারণ ভুল: Proxy-র সংখ্যা ভুল দেওয়া

API-এর সামনে NGINX থাকলে মনে হয় সব অনুরোধ NGINX থেকেই আসছে। তখন সব ব্যবহারকারী মিলে একটিই সীমা ভাগ করে নেন। তাই API-এর সামনে কয়টি Proxy আছে, তা `TRUSTED_PROXIES`-এ লিখুন। তার চেয়ে বেশি লিখবেন না, তাহলে যে কেউ মিথ্যা ঠিকানা দেখাতে পারবেন।

## SOLID ও Dependency Injection
<!-- id: dependency-injection; level: intermediate -->

যে কোড সহজে বদলানো যায়, তা লেখার পাঁচটি নীতির নাম **SOLID**:

| অক্ষর | নীতি | এই প্রকল্পে |
|---|---|---|
| **S** | প্রতিটি অংশের একটিই কাজ | Service জানে নিয়ম, Repository জানে SQL |
| **O** | পুরোনো কোড না বদলে নতুন কিছু যোগ করা | ইমেইল পাঠানোর নতুন উপায় যোগ করলে Service বদলাতে হয় না |
| **L** | প্রতিটি সংস্করণ একই প্রতিশ্রুতি রাখে | ভেতরের PostgreSQL ও সত্যিকারের সার্ভার, দুটিই `Database`-এর সঙ্গে মেলে |
| **I** | শুধু যা দরকার, তা-ই চাওয়া | Repository চায় শুধু `Queryable`, যা কেবল SQL চালাতে পারে |
| **D** | নির্দিষ্ট পণ্যের ওপর নয়, বর্ণনার ওপর নির্ভর করা | Service চেনে `Mailer`, ইমেইল পাঠানোর কোনো প্রতিষ্ঠানকে নয় |

শেষ নীতিটি মানা সম্ভব হয় **Dependency Injection** দিয়ে। কোনো অংশ তার সহায়কদের নিজে তৈরি করে না, বাইরে থেকে পায়।

<!-- example -->
### বাস্তব উদাহরণ: সব অংশ জোড়া দেওয়া

```ts src/server.ts
const app = createApp({ ...config, db, passwords: createPasswords(), mailer: consoleMailer });
```

পরীক্ষাগুলোও একই `createApp` ব্যবহার করে। সেখানে দেওয়া হয় মেমোরিতে থাকা ডেটাবেস, আর এমন একটি Mailer যা ইমেইলগুলো শুধু জমিয়ে রাখে।

<!-- mistake -->
### সাধারণ ভুল: সবকিছুর জন্য Interface লেখা

দুটি সংস্করণ থাকলে Interface কাজে লাগে, যেমন আসল একটি Mailer আর পরীক্ষার জন্য আরেকটি। যে Function একটিই আছে, তার জন্য Interface মানে পড়ার মতো আরও একটি বাড়তি ফাইল।

## একই মুহূর্তে দুটি অনুরোধ
<!-- id: race-conditions; level: intermediate -->

দুজন রোগী একই ডাক্তারের কাছে সাড়ে দশটার সময় চান এবং একই মুহূর্তে ক্লিক করেন। কোড যদি আগে দেখে সময়টি খালি আছে কি না, তারপর জমা রাখে, তাহলে দুজনের বেলাতেই "খালি" দেখা যেতে পারে। একে বলে **Race Condition**। নিজের কম্পিউটারে এটি সহজে চোখে পড়ে না, কিন্তু সত্যিকারের ব্যবহারে ঘটে।

তাই সিদ্ধান্তটি ডেটাবেসকে নিতে দিন। সেখানে কাজগুলো একটির পর একটি হয়, আর দ্বিতীয় সারিটি গ্রহণ করা হয় না।

<!-- example -->
### বাস্তব উদাহরণ: এক সময়ে একজন রোগী

```sql migrations/002-clinic.sql
CREATE UNIQUE INDEX appointments_one_per_time ON appointments (doctor_id, starts_at) WHERE status <> 'cancelled';
```

API আগে না দেখেই জমা রাখার চেষ্টা করে। PostgreSQL যদি জানায় যে এমন একটি সারি আগে থেকেই আছে, তাহলে রোগীকে বলা হয় সময়টি আর খালি নেই। কেউ বাতিল করলে `WHERE` অংশটির কারণে সময়টি আবার খালি হয়ে যায়।

<!-- mistake -->
### সাধারণ ভুল: আগে দেখে নিয়েই নিশ্চিন্ত হওয়া

সুন্দর একটি বার্তা দেখানোর জন্য আগে যাচাই করা ভালো, কিন্তু তাতে কিছুই সুরক্ষিত হয় না। নিয়মটি সব সময় ডেটাবেসেও রাখুন।

## Log, অবস্থা যাচাই ও ঠিকভাবে থামা
<!-- id: logs-and-shutdown; level: intermediate -->

দূরের সার্ভারে চলা প্রোগ্রামের ভেতরে কী হচ্ছে, তা চোখে দেখা যায় না। তিনটি ছোট জিনিস এতে সাহায্য করে:

- **Log**: প্রতিটি অনুরোধের জন্য JSON-এ লেখা একটি লাইন, যা অন্য টুল দিয়ে খোঁজা যায়।
- **অবস্থা যাচাই**: `/health` জানায় API ও তার ডেটাবেস সাড়া দিচ্ছে কি না। Docker বা Load Balancer বারবার এটি দেখে।
- **ঠিকভাবে থামা**: নতুন সংস্করণ চালুর আগে সার্ভার হাতের অনুরোধগুলো শেষ করে, তারপর ডেটাবেস বন্ধ করে।

<!-- example -->
### বাস্তব উদাহরণ: কোনো অনুরোধ না হারিয়ে থামা

```ts src/server.ts
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.once(signal, () => {
    log("stopping", { signal });
    server.close(() => void db.close().then(() => process.exit(0)));
  });
}
```

Ctrl+C চাপলে `SIGINT` আসে। Docker ও বেশির ভাগ সার্ভার পাঠায় `SIGTERM`।

<!-- mistake -->
### সাধারণ ভুল: Log-এ ব্যক্তিগত তথ্য লেখা

Log অনেকেই পড়তে পারেন, আর তা অনেক দিন জমা থাকে। তাই পাসওয়ার্ড, Token বা রোগীর সমস্যার কথা কখনো সেখানে লিখবেন না। এই API ঠিকানার `?` চিহ্নের পরের অংশটুকুও বাদ দেয়।

## লগইনের পরীক্ষা
<!-- id: testing-logins; level: intermediate -->

বেশির ভাগ কাজে আপনি পরীক্ষা করেন কিছু একটা ঠিকমতো হচ্ছে কি না। লগইনের বেলায় আরও জরুরি হলো কিছু জিনিস যে **হচ্ছে না**, তা পরীক্ষা করা। যেমন বদলে দেওয়া Token, দুবার ব্যবহার করা লিংক বা অন্য রোগীর তথ্য।

এখানকার পরীক্ষাগুলো একটি ফাঁকা পোর্টে পুরো API চালু করে সত্যিকারের অনুরোধ পাঠায়। ডেটাবেস থাকে মেমোরিতে, তাই কিছু ইনস্টল করতে বা পরে মুছতে হয় না।

<!-- example -->
### বাস্তব উদাহরণ: Token-এর চুরি হওয়া কপি

```ts tests/auth.test.ts
  assert.equal((await refresh(first)).status, 401); // Someone uses an old copy,
  assert.equal((await refresh(third.cookie)).status, 401); // so nobody can go on.
  assert.equal(await me(third.body.data.accessToken), 401);
```

<!-- mistake -->
### সাধারণ ভুল: যে পরীক্ষা কখনো ব্যর্থ হয় না

Route-টি সবার জন্যই অচল হয়ে গেলেও `401` আশা করা একটি পরীক্ষা সফল হয়। তাই যে অনুরোধ সফল হওয়ার কথা, সেটিও পরীক্ষা করুন। এরপর সুরক্ষার কোডটি অল্প সময়ের জন্য সরিয়ে দেখুন, পরীক্ষাটি তা ধরতে পারে কি না।

## অন্য সেবার মাধ্যমে লগইন (OAuth)
<!-- id: oauth-and-pkce; level: advanced -->

"Google দিয়ে লগইন" করলে রোগীর Google পাসওয়ার্ড আপনি কখনো দেখতে পান না। একটি সেবা আরেকটিকে কীভাবে সীমিত অনুমতি দেবে, সেই নিয়মের নাম **OAuth 2.0**। মানুষটি কে, তা জানায় **OpenID Connect**।

1. আপনার ওয়েবসাইট ব্রাউজারকে Google-এ পাঠায়, রোগী সেখানে লগইন করেন।
2. Google ব্রাউজারকে অল্প সময়ের একটি **Code** দিয়ে ফেরত পাঠায়।
3. আপনার সার্ভার Code-এর বদলে একটি Token নেয় এবং জেনে নেয় মানুষটি কে।

এই পথ সুরক্ষিত রাখে দুটি এলোমেলো মান:

- **`state`** ফিরে আসে Code-এর সঙ্গে। এতে বোঝা যায় লগইনটি এই ব্রাউজার থেকেই শুরু হয়েছিল। না হলে অচেনা কারও পাঠানো লিংক খুলে আপনি তাঁর অ্যাকাউন্টে ঢুকে পড়তে পারতেন।
- **PKCE** Code-টিকে আপনার সার্ভারের সঙ্গে বেঁধে দেয়। শুরুতে পাঠানো হয় একটি গোপন মানের শুধু Hash, আর Code বদলানোর সময় মানটি নিজে। সেটি ছাড়া চুরি করা Code কোনো কাজে আসে না।

<!-- example -->
### বাস্তব উদাহরণ: প্রথম ধাপ

```ts advanced/oauth-and-pkce.ts
export function startLogin(provider: Provider) {
  const attempt = { state: createRandom(), verifier: createRandom() };
  const query = new URLSearchParams({
    response_type: "code",
    client_id: provider.clientId,
    redirect_uri: provider.callbackUrl,
    scope: "openid email",
    state: attempt.state,
    code_challenge: toChallenge(attempt.verifier),
    code_challenge_method: "S256",
  });
  return { url: `${provider.authorizeUrl}?${query}`, attempt };
}
```

ব্রাউজার ফিরে না আসা পর্যন্ত `attempt` থাকে একটি `HttpOnly` Cookie-তে। এই Cookie-র জন্য লাগে `sameSite: "lax"`। `strict` দিলে ব্রাউজার সেটি পাঠাত না, কারণ সে ফিরছে অন্য একটি ওয়েবসাইট থেকে। পরের ধাপ `finishLogin` একই ফাইলে।

<!-- mistake -->
### সাধারণ ভুল: ইমেইল ঠিকানা দেখে অ্যাকাউন্ট খুঁজে নেওয়া

নিবন্ধনের সময় ঠিকানাটি সত্যিই আপনার কি না, এই API তা যাচাই করে না। তাই অচেনা কেউ আপনার ঠিকানা দিয়ে নিবন্ধন করে নিজের মতো পাসওয়ার্ড দিতে পারেন। পরে আপনি Google দিয়ে লগইন করলে প্রোগ্রাম যদি ঠিকানা মিলিয়ে দুটিকে জুড়ে দেয়, তাহলে তিনি আপনার অ্যাকাউন্টে ঢুকে যাবেন। Google প্রত্যেককে যে স্থায়ী পরিচয়-নম্বর দেয়, সেই `sub` জমা রাখুন। পুরোনো অ্যাকাউন্টের সঙ্গে জুড়ুন শুধু তখনই, যখন মালিক নিজে সেখানে লগইন করেছেন।

## দ্বিতীয় ধাপের কোড (2FA)
<!-- id: two-factor-codes; level: advanced -->

শুধু চুরি করা পাসওয়ার্ড দিয়ে অ্যাকাউন্ট খুলে যাওয়া উচিত নয়। **দ্বিতীয় ধাপে** লাগে এমন কিছু, যা মানুষটির হাতে আছে, যেমন ফোন।

Authenticator App ও আপনার সার্ভারের কাছে একই গোপন মান থাকে। App সেটি একবার QR Code থেকে পড়ে নেয়। এই মান আর সময় থেকে দুজনেই একই ছয়টি অঙ্ক হিসাব করে, প্রতি ৩০ সেকেন্ডে নতুন করে। এর নাম **TOTP**। এ জন্য ফোনে ইন্টারনেট লাগে না।

সার্ভারকে কয়েকটি নিয়ম মানতে হয়:

- ঠিক আগের ও পরের কোডটিও গ্রহণ করুন, কারণ সব ঘড়ি হুবহু এক সময় দেখায় না।
- প্রতিটি কোড একবারই গ্রহণ করুন।
- চেষ্টার সীমা রাখুন, কারণ কোড হতে পারে মাত্র দশ লাখ রকমের।
- গোপন মানটি Encrypt করে রাখুন। Hash রাখলে চলবে না, কারণ সার্ভারকে এটি দিয়ে হিসাব করতে হয়।

<!-- example -->
### বাস্তব উদাহরণ: যে কোড একবারই কাজ করে

```ts advanced/two-factor-codes.ts
  // The clock of a phone may be a little wrong, so the step before and the step after count too.
  const current = Math.floor(now / 1000 / STEP_SECONDS);
  const step = [current - 1, current, current + 1].find((each) => sameSecret(codeFor(row.secret, each), code));
  if (step === undefined) return false;

  // Works only if the step is newer than the last one, so nobody can use the same code again.
  const used = await db.query(
    "UPDATE two_factor SET last_step = $2 WHERE user_id = $1 AND last_step < $2 RETURNING user_id",
    [userId, step],
  );
  return used.length === 1;
```

`step` এমন একটি সংখ্যা, যা প্রতি ৩০ সেকেন্ডে এক করে বাড়ে। আগেরটির চেয়ে নতুন হলে তবেই ডেটাবেস সেটি জমা রাখে। তাই একই মুহূর্তে একই কোড পাঁচবার এলেও লগইন হয় একবারই। অঙ্কগুলো হিসাব করে `codeFor`, আর একটি পরীক্ষা সেগুলো RFC 6238 নামের মূল নিয়মের উদাহরণের সঙ্গে মিলিয়ে দেখে।

<!-- mistake -->
### সাধারণ ভুল: কোড নেওয়ার আগেই Token দিয়ে দেওয়া

পাসওয়ার্ড ঠিক হলেই API যদি Access Token পাঠিয়ে দেয় আর কোড চায় শুধু ওয়েবসাইট, তাহলে সরাসরি API-তে অনুরোধ পাঠিয়ে যে কেউ দ্বিতীয় ধাপ এড়িয়ে যেতে পারেন। পাসওয়ার্ডের পর শুধু অল্প সময়ের এমন একটি Token দিন, যা দিয়ে কোড দেওয়া ছাড়া আর কিছু করা যায় না।

## CSRF ও XSS
<!-- id: csrf-and-xss; level: advanced -->

নাম দুটি শুনতে কাছাকাছি, কিন্তু আক্রমণ দুটি আলাদা:

| | CSRF | XSS |
|---|---|---|
| যা ঘটে | অন্য ওয়েবসাইট আপনার নামে অনুরোধ পাঠায় | আপনার পৃষ্ঠার ভেতরে বাইরের Script চলে |
| ঝুঁকিতে থাকে | Cookie, কারণ ব্রাউজার তা নিজে থেকেই পাঠায় | JavaScript-এ রাখা Token, কারণ Script তা পড়তে পারে |
| সুরক্ষা | `SameSite`, সঙ্গে নিজস্ব Header বা Token | লেখা Escape করা, `HttpOnly` ও CSP |

[`SameSite`](#token-কোথায়-রাখবেন) সব Subdomain-কে একই ওয়েবসাইট ধরে নেয়। তাই `blog.clinic.example` হ্যাক হলে সেখান থেকেও আক্রমণ আসতে পারে। এ কারণে এমন কিছুও চাইতে হয়, যা শুধু আপনার পৃষ্ঠাই পাঠাতে পারে: নিজস্ব একটি Header, অথবা **CSRF Token**, অর্থাৎ সার্ভার থেকে পৃষ্ঠাকে দেওয়া একটি এলোমেলো মান।

**Escape** করা মানে `<`-এর মতো চিহ্নকে নিরীহ লেখায় বদলে দেওয়া। এর পরের দেয়াল হলো **Content-Security-Policy** (CSP), যা ব্রাউজারকে জানায় কোন Script চলতে পারবে। `helmet()` আগে থেকেই সাধারণ একটি CSP পাঠায়।

<!-- example -->
### বাস্তব উদাহরণ: দুই আক্রমণের দুটি সুরক্ষা

```ts advanced/csrf-and-xss.ts
// Stands in front of every route that trusts a cookie.
export const ownWebsiteOnly: RequestHandler = (req, res, next) => {
  // A form on another website can't add this header, and a script there needs the permission of CORS first.
  if (!READING.includes(req.method) && req.get("X-Clinic-Website") !== "1") {
    throw forbidden("This request did not come from our website.");
  }
  next();
};

// Allows only scripts that carry this secret word. It is new for every answer, so nobody can write it in advance.
export const onlyOurScripts: RequestHandler = (req, res, next) => {
  const nonce = randomBytes(16).toString("base64");
  res.locals["nonce"] = nonce;
  res.set("Content-Security-Policy", `default-src 'self'; script-src 'nonce-${nonce}'; object-src 'none'; base-uri 'none'`);
  next();
};
```

ফর্ম কোনো Header যোগ করতে পারে না। অন্য ওয়েবসাইটের Script-এর লাগে CORS-এর অনুমতি, যা শুধু আমাদের ওয়েবসাইটের আছে। **Nonce** হলো এলোমেলো একটি শব্দ। কেউ লেখার ভেতরে Script লুকিয়ে দিলেও তাতে এই শব্দটি থাকে না, তাই ব্রাউজার সেটি চালায় না।

<!-- mistake -->
### সাধারণ ভুল: CSRF Token দিয়ে XSS ঠেকাতে চাওয়া

পৃষ্ঠার ভেতরে চলা Script পৃষ্ঠাটির মতোই সবকিছু করতে পারে। সে CSRF Token পড়ে, যেকোনো Header-ও যোগ করে। তাই XSS এই সুরক্ষাও ভেঙে দেয়। আগে বাইরের Script আটকান: মানুষের পাঠানো লেখা দেখান `textContent` দিয়ে, কখনো `innerHTML` দিয়ে নয়।

## স্বাক্ষরের Key বদলানো
<!-- id: signing-key-rotation; level: advanced -->

এই API একটিমাত্র `JWT_SECRET` দিয়ে Token-এ স্বাক্ষর করে এবং তা যাচাইও করে। একটি প্রোগ্রামের জন্য এটি ঠিক আছে। কিন্তু প্রতিবেদন তৈরির মতো দ্বিতীয় কোনো প্রোগ্রাম Token যাচাই করতে চাইলে তাকেও এই গোপন মান দিতে হয়। তখন সে নিজেও Token বানাতে পারে।

`ES256`-এর মতো **Asymmetric** পদ্ধতিতে Key থাকে দুটি। **Private Key** স্বাক্ষর করে, আর **Public Key** শুধু যাচাই করতে পারে। সব Public Key থাকে একটি তালিকায়, যা সবাই পড়তে পারে। এর নাম **JWKS**, আর ঠিকানা সাধারণত `/.well-known/jwks.json`।

প্রতিটি Key-এর একটি পরিচয় আছে। Token তার Header-এ `kid` নামে সেটি লিখে রাখে, তাই যে পড়ে সে জানে কোন Key নিতে হবে। এভাবে কাউকে লগআউট না করেই নিয়মিত Key বদলানো যায়।

<!-- example -->
### বাস্তব উদাহরণ: পালা করে তিনটি Key

```ts advanced/signing-key-rotation.ts
  // The next key is public before it signs anything, and the last one stays until its tokens have expired.
  let next = createKey();
  let current = createKey();
  let previous: typeof current | undefined;

  return {
    // Run this once a month, for example. Tokens and copies of the list must be younger than that.
    rotate() {
      [previous, current, next] = [current, next, createKey()];
    },
    sign: (userId: string) =>
      jwt.sign({}, current.privateKey, {
        algorithm: ALGORITHM,
        keyid: current.id,
        subject: userId,
        issuer: ISSUER,
        expiresIn: "15m",
      }),
```

সবার জন্য খোলা তালিকায় তিনটি Key-ই থাকে। যে প্রোগ্রাম গতকাল তালিকাটি নিয়েছে, সে আগামীকালের Key-ও চেনে। বদলানোর আগের Token-ও কাজ করে, কারণ তার Key এখনো তালিকায় আছে। সত্যিকারের প্রকল্পে সব সার্ভারকে একই Private Key ব্যবহার করতে হয়। তাই সেগুলো শুধু মেমোরিতে নয়, গোপন তথ্য রাখার নিরাপদ জায়গায় রাখুন।

<!-- mistake -->
### সাধারণ ভুল: পুরোনো Key সঙ্গে সঙ্গে মুছে ফেলা

যেদিন Key বদলালেন সেদিনই পুরোনোটি মুছে ফেললে চালু থাকা সব Token অকেজো হয়ে যায়, আর প্রতিটি অনুরোধে `401` আসে। শেষ Token-টির মেয়াদ ফুরানো পর্যন্ত পুরোনো Public Key তালিকায় রাখুন। শুধু চুরি হওয়া Key সঙ্গে সঙ্গে সরাতে হয়।

## কার অ্যাকাউন্ট আছে?
<!-- id: account-enumeration; level: advanced -->

কেউ যে একটি ক্লিনিকের রোগী, সেটিও ব্যক্তিগত তথ্য। কোন কোন ঠিকানার অ্যাকাউন্ট আছে তা অচেনা কেউ বের করতে পারলে তাকে বলে **Account Enumeration**। আক্রমণকারী তখন এটাও জেনে যান, কোথায় পাসওয়ার্ড আন্দাজ করে লাভ আছে।

API তিনভাবে কথাটি ফাঁস করতে পারে:

- **লেখা দিয়ে**: "এই ঠিকানা আমাদের কাছে নেই"
- **Status Code দিয়ে**: এক ঠিকানায় `409`, আরেকটিতে `201`
- **সময় দিয়ে**: চেনা ঠিকানায় বেশি সময় লাগে, কারণ শুধু তখনই ধীর Hash মিলিয়ে দেখা হয়

এই প্রকল্পে [লগইন](#নিবন্ধন-ও-লগইন) ও [ভুলে যাওয়া পাসওয়ার্ড](#ভুলে-যাওয়া-পাসওয়ার্ড) দুই ক্ষেত্রেই আগে থেকে একই উত্তর দেয়। নিবন্ধনে তা এখনো হয় না। নিচের সংস্করণটি সেই ফাঁক বন্ধ করে।

<!-- example -->
### বাস্তব উদাহরণ: যে নিবন্ধন কিছু ফাঁস করে না

```ts advanced/account-enumeration.ts
    const { name, email } = parse(quietRegisterBody, req.body);
    res.status(202).json({ data: { message: "Check your mail to go on." } });

    // Nobody knows this password. If the address is taken, `add` changes nothing.
    const passwordHash = await passwords.hash(createSecret());
    await users.add(db, { name, email, passwordHash });
    // New or not, the owner of the address gets a link to choose a password.
    await auth.forgotPassword(email);
```

প্রোগ্রাম ডেটাবেস দেখার আগেই উত্তর চলে যায়। তাই লেখা বা সময় কোনোটিই ফলাফলের ওপর নির্ভর করতে পারে না। ইমেইলের লিংকটি এটাও প্রমাণ করে যে ঠিকানাটি সত্যিই ওই মানুষের। এই Route-এর আগে `limitAll` বসান, কারণ প্রতিটি অনুরোধেই একটি ইমেইল যায়।

<!-- mistake -->
### সাধারণ ভুল: `===` দিয়ে গোপন মান মেলানো

`===` প্রথম ভুল অক্ষরেই থেমে যেতে পারে। তাই সময় মেপে বোঝা যায় গোপন মানের কতটুকু ঠিক ছিল। `node:crypto`-র `timingSafeEqual` সব সময় একই সময় নেয়। তবে দুটির দৈর্ঘ্য আলাদা হলে এটি ত্রুটি দেয়। এ কারণে একই ফাইলের `sameSecret` দুটি Hash মিলিয়ে দেখে।
