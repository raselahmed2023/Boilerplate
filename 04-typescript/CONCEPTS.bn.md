# Pure TypeScript-এর ধারণাসমূহ

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

TypeScript হলো Type যুক্ত JavaScript। কোড লেখার সময়ই এটি ভুল ধরিয়ে দেয়, তাই অনেক ভুল ক্রেতার কাছে পৌঁছানোর আগেই ঠিক হয়ে যায়। এখানকার ধারণাগুলো একটি অনলাইন দোকানের ব্যবহারকারী ও অর্ডার ব্যবস্থাপনার মডিউল থেকে নেওয়া হয়েছে।

<!-- contents -->
**প্রাথমিক স্তর:** [কঠোর tsconfig](#কঠোর-tsconfig) · [মৌলিক Type](#মৌলিক-type) · [Union ও Intersection Type](#union-ও-intersection-type) · [type বনাম interface](#type-বনাম-interface) · [Function ও async Function-এর ফলাফলের Type](#function-ও-async-function-এর-ফলাফলের-type)

**মধ্যম স্তর:** [Generics](#generics) · [Utility Type](#utility-type) · [Narrowing ও Type Guard](#narrowing-ও-type-guard) · [Discriminated Union](#discriminated-union) · [unknown বনাম any](#unknown-বনাম-any) · [as const ও Enum](#as-const-ও-enum) · [keyof](#keyof)
<!-- /contents -->

## কঠোর tsconfig
<!-- id: strict-tsconfig; level: beginner -->

TypeScript কোন ফাইলগুলো যাচাই করবে এবং কতটা খুঁটিয়ে করবে, তা লেখা থাকে `tsconfig.json` ফাইলে। এর সবচেয়ে গুরুত্বপূর্ণ লাইন `"strict": true`। এটি একসঙ্গে অনেকগুলো যাচাই চালু করে, যার একটি হলো কোনো মান `null` বা `undefined` হতে পারে কি না তা দেখা। TypeScript 6 থেকে এগুলো শুরু থেকেই চালু থাকে। তবু লাইনটি লিখে রাখুন, যাতে সবাই দেখতে পান।

`tsc` কমান্ড এই ফাইল পড়ে কোডের সমস্যাগুলো জানায়। Type শুধু কোড লেখার সময়ই কাজে লাগে। চালানোর আগে সেগুলো সরিয়ে ফেলা হয়, তাই প্রোগ্রাম এতটুকুও ধীর হয় না।

<!-- example -->
### বাস্তব উদাহরণ: এই প্রকল্পের কঠোর যাচাই

```jsonc tsconfig.json
// Strict checks
"strict": true,
"noUncheckedIndexedAccess": true,
"exactOptionalPropertyTypes": true,
"noImplicitReturns": true,
"noFallthroughCasesInSwitch": true,
```

`noUncheckedIndexedAccess` মনে করিয়ে দেয় যে তালিকা ফাঁকা থাকলে `items[0]`-এর মান `undefined` হতে পারে। `strict`-এর মধ্যে এই যাচাইটি নেই, তাই আলাদা করে লিখতে হয়েছে।

<!-- mistake -->
### সাধারণ ভুল: কঠোর যাচাই পরে চালু করার জন্য ফেলে রাখা

বড় প্রকল্পে হঠাৎ `strict` চালু করলে একসঙ্গে শত শত ত্রুটি দেখা দিতে পারে। প্রথম দিন থেকেই এটি চালু রাখুন। পুরোনো প্রকল্প হলে একটি একটি করে যাচাই চালু করুন।

## মৌলিক Type
<!-- id: basic-types; level: beginner -->

Type লিখতে হয় কোলনের পরে: `const price: number = 850`।

| Type | উদাহরণ |
|---|---|
| `string` | `"Floor rug"` |
| `number` | `2400` |
| `boolean` | `true` |
| `string[]` | `["Dhaka", "Sylhet"]` |
| `[string, number]` | `["Floor rug", 2400]`, নির্দিষ্ট ক্রমের তালিকা, যাকে Tuple বলে |
| `Date` | `new Date()` |

সব জায়গায় Type লেখার দরকার নেই। অনেক ক্ষেত্রে TypeScript নিজেই তা বুঝে নেয়, একে বলে **Inference**। যেমন `const price = 850` লিখলেই এটি বুঝতে পারে মানটি সংখ্যা। Function-এর Parameter ও একাধিক জায়গায় ব্যবহৃত তথ্যের জন্য Type লিখুন, বাকিটা Inference-এর ওপর ছেড়ে দিন।

নামের পরে `?` দিলে সেই Property না থাকলেও চলে।

<!-- example -->
### বাস্তব উদাহরণ: দোকানের একজন ব্যবহারকারী

```ts src/types/user.ts
export interface User extends Entity {
  name: string;
  email: string;
  role: Role;
  phone?: string;
}
```

প্রত্যেক ব্যবহারকারীর নাম, ইমেইল ও ভূমিকা থাকতেই হবে। ফোন নম্বর না-ও থাকতে পারে, তাই সেটি ব্যবহার করার আগে আছে কি না তা দেখে নিতে TypeScript আপনাকে বাধ্য করে।

<!-- mistake -->
### সাধারণ ভুল: `string`-এর জায়গায় `String` লেখা

বড় হাতের অক্ষরে শুরু হওয়া `String`, `Number` ও `Boolean` আসলে JavaScript-এর বিশেষ Object। Type হিসেবে সব সময় ছোট হাতের অক্ষরের নামগুলো ব্যবহার করুন।

## Union ও Intersection Type
<!-- id: union-and-intersection-types; level: beginner -->

**Union** (`|`) মানে "এগুলোর যেকোনো একটি"। যেমন `"customer" | "staff"` লিখলে শুধু এই দুটি শব্দই চলবে। বানান ভুল হলে TypeScript ধরিয়ে দেয়, আর লেখার সময় সঠিক মানগুলোর পরামর্শও দেখায়।

**Intersection** (`&`) মানে "সবগুলো একসঙ্গে"। অর্থাৎ মানটিতে দুটি Type-এর সবকিছুই থাকতে হবে।

<!-- example -->
### বাস্তব উদাহরণ: ব্যবহারকারীর ভূমিকা এবং ক্রেতাসহ অর্ডার

একজন ব্যবহারকারীর ভূমিকা এই দুটির একটি:

```ts src/types/user.ts
export type Role = "customer" | "staff";
```

অর্ডারের পৃষ্ঠায় অর্ডারের সঙ্গে ক্রেতার নামও লাগে, তাই দুটি Type জুড়ে দেওয়া হয়েছে:

```ts src/types/order.ts
export type OrderWithCustomer = Order & { customer: PublicUser };
```

<!-- mistake -->
### সাধারণ ভুল: যাচাই না করেই একটি Type-এর নিজস্ব সুবিধা ব্যবহার করা

কোনো মান `string | number` হলে সরাসরি `.toUpperCase()` চালানো যায় না, কারণ সেটি সংখ্যাও হতে পারে। আগে `typeof` দিয়ে যাচাই করুন। একে Narrowing বলে, যা নিচে আলাদা করে ব্যাখ্যা করা হয়েছে।

## type বনাম interface
<!-- id: type-vs-interface; level: beginner -->

দুটি দিয়েই Object-এর গঠন বর্ণনা করা যায়, আর সেই কাজে যেকোনোটি ব্যবহার করলেই চলে। পার্থক্য হলো এর বাইরে কোনটি কী পারে:

| সুবিধা | `interface` | `type` |
|---|---|---|
| Object-এর গঠন বর্ণনা | হ্যাঁ | হ্যাঁ |
| অন্যটির ওপর ভিত্তি করে তৈরি | `extends` | `&` |
| Union, Tuple ও অন্যান্য মিশ্রণ | না | হ্যাঁ |
| একই নামে আবার লিখে Property যোগ করা | হ্যাঁ | না |

সহজ নিয়ম হলো, Object-এর গঠনের জন্য `interface` এবং বাকি সবকিছুর জন্য `type` ব্যবহার করুন।

<!-- example -->
### বাস্তব উদাহরণ: জমা রাখা প্রতিটি তথ্যে যা থাকে

```ts src/types/entity.ts
export interface Entity {
  readonly id: string;
  readonly createdAt: Date;
}
```

`User` ও `Order` দুটিই এই `interface` থেকে তৈরি, তাই প্রতিটিতে একটি `id` ও তৈরির তারিখ থাকে। `readonly` থাকায় অন্য কোড এই মানগুলো বদলাতে পারে না।

<!-- mistake -->
### সাধারণ ভুল: একই নামে দুবার `interface` লেখা

এক ফাইলে একই নামের দুটি `interface` থাকলে কোনো ত্রুটি ছাড়াই সেগুলো মিশে যায়। ফলে এমন Property চলে আসে, যা আপনি আশা করেননি। `type` হলে একই নাম দুবার ব্যবহারের ত্রুটি দেখানো হয়।

## Function ও async Function-এর ফলাফলের Type
<!-- id: function-and-async-return-types; level: beginner -->

Function কী ফেরত দেবে, তা Parameter-এর পরে লেখা যায়: `function getTotal(): number`। TypeScript অনেক সময় নিজেই এটি বুঝে নেয়। তবু একাধিক জায়গায় ব্যবহৃত Function-এ লিখে রাখলে সুবিধা আছে। ভুল কিছু ফেরত দিলে ত্রুটিটি সেই Function-এর ভেতরেই দেখা যায়, যেখানে যেখানে সেটি ব্যবহৃত হয়েছে সেখানে নয়।

- `void` মানে Function-টি কাজের কিছু ফেরত দেয় না।
- `never` মানে এটি স্বাভাবিকভাবে কখনো শেষ হয় না, যেমন সব সময় ত্রুটি দেখায়।
- `async` Function সব সময় `Promise` ফেরত দেয়। তাই এর Type হয় `Promise<User>`, শুধু `User` নয়।

<!-- example -->
### বাস্তব উদাহরণ: ক্রেতার প্রকাশযোগ্য তথ্য খোঁজা

```ts src/services/user-service.ts
async findPublic(id: string): Promise<PublicUser | undefined> {
  const user = await this.#users.findById(id);
  return user && { id: user.id, name: user.name };
}
```

ফলাফলের Type থেকে দুটি কথা জানা যায়। ফলাফলের জন্য অপেক্ষা করতে হবে, আর এমন ব্যবহারকারী না-ও থাকতে পারে।

<!-- mistake -->
### সাধারণ ভুল: `await` লিখতে ভুলে যাওয়া

`await` না লিখলে ব্যবহারকারীর তথ্য নয়, একটি `Promise` পাওয়া যায়। এখানে TypeScript সাহায্য করে। `findPublic(id).name` লিখলে ত্রুটি দেখায়, কারণ `Promise`-এর কোনো `name` নেই।

## Generics
<!-- id: generics; level: intermediate -->

Generic হলো এমন Type, যার একটি অংশ ফাঁকা রাখা থাকে এবং পরে পূরণ করা হয়। ফাঁকা অংশটি `< >` চিহ্নের ভেতরে লেখা হয়, সাধারণত `T` নামে। ফলে একই কোড নানা Type-এর সঙ্গে কাজ করে, আবার যাচাইও পুরোপুরি বজায় থাকে।

ফাঁকা জায়গায় কী বসতে পারবে, তা `extends` দিয়ে সীমিত করা যায়। `T extends Entity` মানে, `Entity`-এর সবকিছু আছে এমন যেকোনো Type চলবে।

<!-- example -->
### বাস্তব উদাহরণ: সব ধরনের তথ্যের জন্য একটিই Repository

```ts src/utils/repository.ts
export class Repository<T extends Entity> {
  readonly #records = new Map<string, T>();

  async save(record: T): Promise<T> {
    this.#records.set(record.id, record);
    return record;
  }
```

`new Repository<User>()` শুধু ব্যবহারকারীর তথ্য রাখে, আর `new Repository<Order>()` রাখে শুধু অর্ডার। অথচ কোড লেখা হয়েছে একবারই। প্রতিটি `T` যেহেতু একটি `Entity`, তাই `record.id` নিশ্চিন্তে ব্যবহার করা যায়।

<!-- mistake -->
### সাধারণ ভুল: প্রয়োজন ছাড়াই Generic ব্যবহার করা

কোনো Function-এ `T` মাত্র একবার থাকলে সাধারণত তাতে কোনো লাভ হয় না। `function printName<T extends User>(user: T): void` না লিখে `function printName(user: User): void` লিখলে কোড বেশি পরিষ্কার হয়।

## Utility Type
<!-- id: utility-types; level: intermediate -->

আপনার আগের Type থেকে নতুন Type তৈরি করার জন্য TypeScript-এ কিছু তৈরি ব্যবস্থা আছে:

| Utility Type | ফলাফল |
|---|---|
| `Partial<User>` | কোনো Property-ই আর বাধ্যতামূলক থাকে না |
| `Pick<User, "id" \| "name">` | শুধু ওই Property-গুলো থাকে |
| `Omit<User, "id">` | ওই Property বাদে বাকি সব থাকে |
| `Readonly<User>` | কোনো Property বদলানো যায় না |
| `Record<Role, string>` | প্রতিটি ভূমিকার জন্য একটি করে মান থাকা Object |

`User` বদলালে এগুলোও সঙ্গে সঙ্গে বদলে যায়। তাই একই তথ্যের কয়েকটি কপি হাতে মিলিয়ে রাখতে হয় না।

<!-- example -->
### বাস্তব উদাহরণ: একই ব্যবহারকারীর তিনটি রূপ

```ts src/types/user.ts
export type NewUser = Omit<User, "id" | "createdAt">;
export type UserChanges = Partial<Pick<User, "name" | "phone">>;
export type PublicUser = Readonly<Pick<User, "id" | "name">>;
```

- **নিবন্ধনের সময়** `id` ঠিক করে সার্ভার, তাই বাইরে থেকে তা নেওয়া হয় না।
- **প্রোফাইল সম্পাদনার সময়** ব্যবহারকারী নাম, ফোন নম্বর বা দুটিই বদলাতে পারেন, কিন্তু নিজের ভূমিকা নয়।
- **অন্যদের দেখানোর সময়** থাকে শুধু `id` ও নাম।

<!-- mistake -->
### সাধারণ ভুল: Type তথ্য মুছে দেয় ভাবা

`Pick` শুধু Type বদলায়, আসল তথ্য নয়। পুরো ব্যবহারকারীর তথ্য `PublicUser` হিসেবে ফেরত দিলে ইমেইল ঠিকানাটি তথ্যের ভেতরে থেকেই যায়। `findPublic`-এর মতো শুধু প্রয়োজনীয় অংশ নিয়ে নতুন Object তৈরি করুন।

## Narrowing ও Type Guard
<!-- id: narrowing-and-type-guards; level: intermediate -->

**Narrowing** মানে, TypeScript আপনার যাচাইগুলো অনুসরণ করে। `if (typeof value === "string")` লেখার পর ওই ব্লকের ভেতরে সে জানে যে `value` একটি `string`।

`=== null`, `Array.isArray()`, `instanceof` এবং `"phone" in user` দিয়েও একইভাবে যাচাই করা যায়।

**Type Guard** হলো এমন যাচাইয়ের জন্য আপনার নিজের লেখা Function। এর ফলাফলের Type লেখা হয় `value is OrderItem`। এটি `true` দিলে TypeScript মানটিকে ওই Type হিসেবে ধরে নেয়।

<!-- example -->
### বাস্তব উদাহরণ: বাইরে থেকে আসা অর্ডার যাচাই করা

```ts src/utils/parse-order.ts
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}
```

অর্ডার যাচাই করার সময় প্রথমে এই Guard ব্যবহার করা হয়, তারপর প্রতিটি Property দেখা হয়। শুধু সম্পূর্ণ সঠিক অর্ডারই সব ধাপ পার হতে পারে:

```ts src/utils/parse-order.ts
const { items, payment } = input;
if (!Array.isArray(items) || items.length === 0) return failure("The order needs at least one item.");
if (!items.every(isOrderItem)) return failure("An item has a missing or wrong value.");
if (!isPayment(payment)) return failure("The payment details are not valid.");
```

<!-- mistake -->
### সাধারণ ভুল: Type Guard-এ কম যাচাই করা

TypeScript আপনার Guard-কে কোনো প্রশ্ন ছাড়াই বিশ্বাস করে। `isOrderItem` যদি `quantity` যাচাই করতে ভুলে যেত, তাহলে ভুল তথ্যও সঠিক হিসেবে পার হয়ে যেত। তাই `parse-order.test.ts` ফাইলের মতো ভুল তথ্য দিয়েও Guard পরীক্ষা করুন।

## Discriminated Union
<!-- id: discriminated-unions; level: intermediate -->

Discriminated Union হলো কয়েকটি Object-এর Union, যেখানে সবগুলোতে একটি একই নামের Property থাকে, কিন্তু প্রতিটিতে তার মান আলাদা। সেই Property যাচাই করলেই TypeScript বুঝতে পারে এটি কোন Object।

যে জিনিসের কয়েকটি রূপ আছে এবং প্রতিটি রূপে আলাদা তথ্য লাগে, তার জন্য এটি মানানসই।

<!-- example -->
### বাস্তব উদাহরণ: দাম পরিশোধের উপায়

শুধু কার্ডের ক্ষেত্রেই শেষ চার অঙ্ক থাকে, আর শুধু মোবাইল পেমেন্টেই লেনদেনের নম্বর থাকে:

```ts src/types/order.ts
export type Payment =
  | { method: "cash" }
  | { method: "card"; lastFourDigits: string }
  | { method: "mobile"; provider: MobileProvider; transactionId: string };
```

প্রতিটি `case`-এর ভেতরে ঠিক প্রয়োজনীয় Property-গুলোই পাওয়া যায়:

```ts src/services/order-service.ts
switch (payment.method) {
  case "cash":
    return "Cash on delivery";
  case "card":
    return `Card ending in ${payment.lastFourDigits}`;
  case "mobile":
    return `${payment.provider}, transaction ${payment.transactionId}`;
  default:
    return payment satisfies never;
}
```

শেষ লাইনটি বাড়তি নিরাপত্তা দেয়। কেউ পরিশোধের চতুর্থ একটি উপায় যোগ করে এই Function-টি বদলাতে ভুলে গেলে `tsc` এখানেই ত্রুটি দেখাবে।

<!-- mistake -->
### সাধারণ ভুল: এক Object-এ অনেকগুলো ঐচ্ছিক Property রাখা

`{ method: string; lastFourDigits?: string; transactionId?: string }` লিখলে নগদ পরিশোধেও কার্ডের অঙ্ক থাকতে পারে, আবার কার্ডে পরিশোধ করেও অঙ্ক না থাকতে পারে। Union ব্যবহার করলে এমন ভুল মিশ্রণ সম্ভবই হয় না।

## unknown বনাম any
<!-- id: unknown-vs-any; level: intermediate -->

দুটিই যেকোনো মান রাখতে পারে, কিন্তু আচরণ একেবারে বিপরীত:

- `any` যাচাই বন্ধ করে দেয়। মানটি নিয়ে যা খুশি করা যায়, TypeScript কিছুই বলে না।
- `unknown` যাচাই চালু রাখে। মানটি আসলে কী, তা না দেখে ব্যবহার করা যায় না।

বাইরে থেকে আসা তথ্যের জন্য `unknown` ব্যবহার করুন। যেমন ফাইল, ব্যবহারকারীর অনুরোধ বা অন্য সেবার উত্তর।

<!-- example -->
### বাস্তব উদাহরণ: ফাইল থেকে অর্ডার পড়া

```ts src/main.ts
const input: unknown = JSON.parse(file);
```

`JSON.parse` ফেরত দেয় `any`। এখানে `unknown` লেখায় তথ্যটি ব্যবহার করার আগে `parseOrderDetails` দিয়ে যাচাই করতেই হয়।

<!-- mistake -->
### সাধারণ ভুল: ত্রুটি থামাতে `as` ব্যবহার করা

`JSON.parse(file) as Order` আসলে কিছুই যাচাই করে না। আপনি শুধু TypeScript-কে আপনার কথা বিশ্বাস করতে বলছেন। ফাইলে ভুল থাকলে প্রোগ্রাম পরে অন্য কোথাও গিয়ে থেমে যাবে, যেখান থেকে আসল কারণ বোঝা কঠিন।

## as const ও Enum
<!-- id: as-const-and-enums; level: intermediate -->

কখনো কখনো একটি মান নির্দিষ্ট কয়েকটির একটি হতে হয়। আবার সেই তালিকাটিও প্রোগ্রামের দরকার হয়, যেমন মেনুতে দেখানোর জন্য।

**`as const`** লিখলে TypeScript হুবহু মানগুলো মনে রাখে এবং সেগুলো বদলাতে দেয় না। এরপর মান থেকেই Type তৈরি করা যায়, তাই তালিকাটি একবার লিখলেই চলে।

**Enum** হলো নির্দিষ্ট কয়েকটি মানের নাম দেওয়ার জন্য TypeScript-এর নিজস্ব ব্যবস্থা:

```ts Enum
enum DeliveryArea {
  InsideDhaka = "inside-dhaka",
  OutsideDhaka = "outside-dhaka",
}

const area: DeliveryArea = DeliveryArea.InsideDhaka;
```

অনেক প্রকল্পেই Enum দেখতে পাবেন। অন্য Type-এর মতো এটি মুছে যায় না, বরং আসল JavaScript কোড তৈরি করে। তাই যেসব টুল শুধু Type সরিয়ে দেয়, সেগুলো Enum চালাতে পারে না। সাধারণ অবস্থায় Node.js-ও পারে না। এ কারণেই এই প্রকল্পে `as const` ব্যবহার করা হয়েছে।

<!-- example -->
### বাস্তব উদাহরণ: মোবাইল পেমেন্ট সেবার তালিকা

```ts src/types/order.ts
export const MOBILE_PROVIDERS = ["bKash", "Nagad", "Rocket"] as const;
export type MobileProvider = (typeof MOBILE_PROVIDERS)[number];
```

এখন `MobileProvider` মানে `"bKash" | "Nagad" | "Rocket"`। তালিকায় নতুন সেবা যোগ করলে Type-ও নিজে থেকে বদলে যায়। বাইরে থেকে আসা পেমেন্টের তথ্য যাচাই করতেও একই তালিকা ব্যবহার করা হয়।

<!-- mistake -->
### সাধারণ ভুল: `as const` বাদ দেওয়া

এটি না থাকলে TypeScript একে সাধারণ `string[]` মনে করে। তখন `MobileProvider` হয়ে যায় `string`, আর যেকোনো ভুল বানানও মেনে নেওয়া হয়।

## keyof
<!-- id: keyof; level: intermediate -->

`keyof` একটি Type-এর সব Property-এর নাম Union আকারে দেয়। যেমন `keyof PublicUser` মানে `"id" | "name"`।

Generic-এর সঙ্গে ব্যবহার করলে Function-টি শুধু সত্যিকারের Property-এর নামই গ্রহণ করে।

Type-এর জায়গায় `typeof` লিখলে আগে থেকে থাকা একটি মানের Type পাওয়া যায়। তাই `keyof typeof STATUS_LABELS` মানে "`STATUS_LABELS` Object-এর ভেতরের নামগুলো"।

<!-- example -->
### বাস্তব উদাহরণ: যেকোনো তালিকা নিরাপদে সাজানো

```ts src/utils/sort-by.ts
export function sortBy<T, K extends keyof T>(records: readonly T[], key: K): T[] {
  return records.toSorted((a, b) => (a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0));
}
```

`sortBy(users, "name")` ঠিকভাবে কাজ করে। কিন্তু `sortBy(orders, "price")` লিখলে তখনই ত্রুটি দেখায়, কারণ অর্ডারে `price` নামে কিছু নেই।

<!-- mistake -->
### সাধারণ ভুল: Property-এর নাম হিসেবে যেকোনো `string` মেনে নেওয়া

`key: string` লিখলে কড়া নিয়মের TypeScript `a[key]` মেনে নেয় না, কারণ যেকোনো লেখাই Object-টির Key নয়। অনেকে তখন `any` লিখে আপত্তিটি থামিয়ে দেন, আর `"nmae"`-এর মতো বানান ভুল কারও চোখে পড়ে না। `keyof` শুধু আসল Key-গুলো মেনে নেয়, আর প্রোগ্রাম চালানোর আগেই ভুলটি ধরে।
