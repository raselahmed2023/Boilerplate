export default {
  "strict-tsconfig": [
    {
      q: ["What happens to the types when your program runs?", "প্রোগ্রাম চলার সময় Type-গুলোর কী হয়?"],
      a: [["They have been removed", "আগেই মুছে ফেলা হয়"], ["They check every value", "প্রতিটি মান যাচাই করে"], ["They make it slower", "প্রোগ্রাম ধীর করে দেয়"]],
      why: ["Types exist only while you develop. They don't check anything at run time.", "Type থাকে শুধু কোড লেখার সময়। প্রোগ্রাম চলার সময় এগুলো কিছু যাচাই করে না।"],
    },
    {
      q: ['`"strict": true` is on, and `rug` may be `undefined`. You write `rug.price`. What happens?', '`"strict": true` চালু আছে, আর `rug` হতে পারে `undefined`। আপনি লিখলেন `rug.price`। কী হবে?'],
      a: [["`tsc` reports an error", "`tsc` ত্রুটি দেখাবে"], ["`tsc` accepts the line", "`tsc` লাইনটি মেনে নেবে"], ["The price becomes `0`", "দাম হয়ে যাবে `0`"]],
      why: ["One of the strict checks looks for values that may be `null` or `undefined`. Make sure that `rug` exists first.", "কঠোর যাচাইগুলোর একটি দেখে কোনো মান `null` বা `undefined` হতে পারে কি না। আগে নিশ্চিত হোন যে `rug` আছে।"],
    },
    {
      q: ["Which setting reminds you that `items[0]` may be `undefined`?", "`items[0]` যে `undefined` হতে পারে, কোন সেটিং তা মনে করিয়ে দেয়?"],
      a: ["`noUncheckedIndexedAccess`", "`noFallthroughCasesInSwitch`", "`strict`"],
      why: ["The list could be empty. `strict` doesn't include this check, so you have to add it yourself.", "তালিকাটি ফাঁকা হতে পারে। `strict`-এর মধ্যে এই যাচাইটি নেই, তাই আলাদা করে লিখতে হয়।"],
    },
  ],
  "basic-types": [
    {
      q: ["How do you write a list of texts as a type?", "লেখার তালিকার Type কীভাবে লেখে?"],
      a: ["`string[]`", "`String`", "`[string]`"],
      why: ["`[string]` is a tuple with exactly one text, and `String` is a wrapper object that you should avoid.", "`[string]` মানে ঠিক একটি লেখার Tuple। আর `String` হলো Wrapper Object, যা এড়িয়ে চলা উচিত।"],
    },
    {
      q: ['You write `let city = "Dhaka"` without a type. What does TypeScript think `city` is?', 'Type না দিয়ে লিখলেন `let city = "Dhaka"`। TypeScript `city`-কে কী ধরে নেবে?'],
      a: ["`string`", "`any`", "`String`"],
      why: ["TypeScript works out the type from the value. This is called inference.", "মান দেখেই TypeScript এর Type বুঝে নেয়। একে বলে Inference।"],
    },
    {
      q: ["A `User` has `phone?: string`. Why is `user.phone.trim()` an error?", "`User`-এ আছে `phone?: string`। তাহলে `user.phone.trim()` লিখলে ত্রুটি দেখায় কেন?"],
      a: [["The phone may be missing", "ফোন নম্বর না-ও থাকতে পারে"], ["The phone may be a number", "ফোন নম্বর একটি সংখ্যা হতে পারে"], ["The phone can't be changed", "ফোন নম্বর বদলানো যায় না"]],
      why: ["The `?` makes the property optional, so you have to check it before you use it.", "`?` থাকায় Property-টি না থাকলেও চলে। তাই ব্যবহারের আগে সেটি আছে কি না দেখে নিতে হয়।"],
    },
  ],
  "union-and-intersection-types": [
    {
      q: ['Which values does `"cash" | "card"` allow?', '`"cash" | "card"` কোন মানগুলো নিতে পারে?'],
      a: [["Only these two words", "শুধু এই দুটি শব্দ"], ["Any text", "যেকোনো লেখা"], ["Both words together", "দুটি শব্দ একসঙ্গে"]],
      why: ["A union means “one of these”, so a spelling mistake is an error.", "Union মানে “এদের যেকোনো একটি”। তাই বানান ভুল হলেই ত্রুটি দেখায়।"],
    },
    {
      q: ["`Saved` has an `id`. What does a `Saved & { total: number }` need?", "`Saved`-এ আছে `id`। তাহলে `Saved & { total: number }`-এ কী কী থাকতে হবে?"],
      a: [["Both `id` and `total`", "`id` ও `total` দুটিই"], ["Either `id` or `total`", "`id` বা `total`-এর একটি"], ["Only `total`, not `id`", "শুধু `total`, `id` নয়"]],
      why: ["`&` means “all of these together”. “One of these” would be `|`.", "`&` মানে “সবগুলো একসঙ্গে”। “যেকোনো একটি” বোঝাতে লাগে `|`।"],
    },
    {
      q: ["`code` is a `string | number`. Why is `code.toUpperCase()` an error?", "`code`-এর Type `string | number`। তাহলে `code.toUpperCase()` লিখলে ত্রুটি দেখায় কেন?"],
      a: [["`code` might be a number", "`code` সংখ্যাও হতে পারে"], ["`code` might be empty", "`code` ফাঁকা হতে পারে"], ["`code` can't be changed", "`code` বদলানো যায় না"]],
      why: ["Only texts have `toUpperCase`. Check with `typeof` first.", "`toUpperCase` শুধু লেখার থাকে। আগে `typeof` দিয়ে যাচাই করুন।"],
    },
  ],
  "type-vs-interface": [
    {
      q: ["What can only `type` do?", "কোন কাজটি শুধু `type` পারে?"],
      a: [["Name a union", "Union-এর নাম দেওয়া"], ["Describe an object", "Object-এর বর্ণনা দেওয়া"], ["Build on another type", "অন্য Type-এর ওপর ভিত্তি করে তৈরি হওয়া"]],
      why: ["Both describe objects and both can build on others. Unions and tuples need `type`.", "Object-এর বর্ণনা ও অন্যের ওপর ভিত্তি করা দুটিই পারে। Union ও Tuple-এর জন্য `type` লাগে।"],
    },
    {
      q: ["A `User` needs everything from `Entity` and also a `name`. Which line is right?", "`User`-এ `Entity`-র সবকিছু আর সঙ্গে `name` লাগবে। কোন লাইনটি সঠিক?"],
      a: ["`interface User extends Entity { name: string }`", "`interface User = Entity & { name: string }`", "`interface User includes Entity { name: string }`"],
      why: ["An `interface` builds on another one with `extends`. `=` and `&` belong to `type`.", "`interface` অন্যটির ওপর তৈরি হয় `extends` দিয়ে। `=` ও `&` ব্যবহার হয় `type`-এর সঙ্গে।"],
    },
    {
      q: ["By mistake, a file has two `interface` blocks called `User` with different properties. What happens?", "ভুল করে এক ফাইলে `User` নামে দুটি `interface` লেখা হয়েছে, দুটির Property আলাদা। কী হবে?"],
      a: [["They are merged without an error", "ত্রুটি ছাড়াই দুটি মিশে যাবে"], ["TypeScript reports the second one", "দ্বিতীয়টিতে ত্রুটি দেখাবে"], ["The second one replaces the first", "দ্বিতীয়টি প্রথমটির জায়গা নেবে"]],
      why: ["`User` then has the properties of both. With `type`, the repeated name would be an error.", "তখন `User`-এ দুটিরই Property থাকে। `type` হলে একই নাম দুবার লেখায় ত্রুটি দেখাত।"],
    },
  ],
  "function-and-async-return-types": [
    {
      q: ["An `async` function returns a `User`. What is its return type?", "একটি `async` Function `User` ফেরত দেয়। তার Return Type কী?"],
      a: ["`Promise<User>`", "`User`", "`async User`"],
      why: ["An `async` function always returns a Promise, so the caller needs `await`.", "`async` Function সব সময় Promise ফেরত দেয়, তাই যে ডাকে তার `await` লাগে।"],
    },
    {
      q: ["`findUser(1)` returns a `Promise<User>`. What is missing in `const user = findUser(1); user.name`?", "`findUser(1)` ফেরত দেয় `Promise<User>`। `const user = findUser(1); user.name` কোডে কী বাদ পড়েছে?"],
      a: [["`await` before the call", "Function ডাকার আগে `await`"], ["`void` after the call", "Function ডাকার পরে `void`"], ["`async` before `user`", "`user`-এর আগে `async`"]],
      why: ["Without `await`, `user` is still a `Promise`, and a `Promise` has no `name`.", "`await` না থাকলে `user` তখনো একটি `Promise`, আর `Promise`-এর কোনো `name` নেই।"],
    },
    {
      q: ["You wrote the return type of a shared function, but it returns the wrong thing. Where is the error?", "একাধিক জায়গায় ব্যবহৃত একটি Function-এর Return Type লেখা আছে, কিন্তু সেটি ভুল কিছু ফেরত দিচ্ছে। ত্রুটি কোথায় দেখাবে?"],
      a: [["Inside the function itself", "সেই Function-এর ভেতরেই"], ["At every place that uses it", "যেখানে যেখানে সেটি ব্যবহৃত হয়েছে"], ["Only in the running program", "শুধু প্রোগ্রাম চলার সময়"]],
      why: ["TypeScript compares the result with the type you wrote, so you find the mistake where it was made.", "আপনার লেখা Type-এর সঙ্গে TypeScript ফলাফল মিলিয়ে দেখে। তাই ভুল যেখানে হয়েছে, সেখানেই ধরা পড়ে।"],
    },
  ],
  generics: [
    {
      q: ["What does `T extends Entity` mean?", "`T extends Entity` মানে কী?"],
      a: [["`T` must have everything an `Entity` has", "`Entity`-র সবকিছু `T`-তে থাকতে হবে"], ["`T` is exactly `Entity`", "`T` হুবহু `Entity`"], ["`T` adds something to `Entity`", "`T` নিজে থেকে `Entity`-তে কিছু যোগ করে"]],
      why: ["`extends` limits what may fill the blank, and TypeScript still remembers the exact type.", "`extends` ঠিক করে দেয় ফাঁকা জায়গায় কী বসতে পারে। তবু TypeScript আসল Type মনে রাখে।"],
    },
    {
      q: ["`users` is a `new Repository<User>()`. What happens if you save an `Order` in it?", "`users` হলো `new Repository<User>()`। এতে একটি `Order` জমা রাখতে গেলে কী হবে?"],
      a: [["TypeScript reports an error", "TypeScript ত্রুটি দেখাবে"], ["The order is saved as usual", "অর্ডারটি স্বাভাবিকভাবেই জমা হবে"], ["The order becomes a `User`", "অর্ডারটি `User` হয়ে যাবে"]],
      why: ["The blank `T` is filled with `User` here, so this repository accepts only users.", "এখানে ফাঁকা জায়গা `T`-তে বসেছে `User`। তাই এই Repository শুধু ব্যবহারকারীর তথ্য নেয়।"],
    },
    {
      q: ["What is a clearer way to write `function printName<T extends User>(user: T): void`?", "`function printName<T extends User>(user: T): void` আরও পরিষ্কারভাবে কীভাবে লেখা যায়?"],
      a: ["`function printName(user: User): void`", "`function printName(user: any): void`", "`function printName<T>(user: T): void`"],
      why: ["`T` is used for only one parameter, so it adds nothing. The plain type says the same.", "`T` মাত্র একটি Parameter-এ ব্যবহৃত হয়েছে, তাই এতে কোনো লাভ নেই। সাধারণ Type দিয়েই একই কথা বলা যায়।"],
    },
  ],
  "utility-types": [
    {
      q: ['Which type is a `User` without the `email`?', '`email` ছাড়া `User` কোন Type?'],
      a: ['`Omit<User, "email">`', '`Pick<User, "email">`', "`Partial<User>`"],
      why: ["`Omit` leaves properties out. `Pick` keeps only the ones you name.", "`Omit` নাম বলা অংশ বাদ দেয়। `Pick` শুধু নাম বলা অংশ রাখে।"],
    },
    {
      q: ["Someone may change their name, their phone number or both. Which type fits?", "কেউ নিজের নাম, ফোন নম্বর বা দুটিই বদলাতে পারেন। কোন Type মানানসই?"],
      a: ['`Partial<Pick<User, "name" | "phone">>`', '`Required<Pick<User, "name" | "phone">>`', '`Readonly<Omit<User, "name" | "phone">>`'],
      why: ["`Pick` keeps the two properties, and `Partial` makes both of them optional.", "`Pick` Property দুটি বেছে নেয়, আর `Partial` থাকায় কোনোটিই বাধ্যতামূলক থাকে না।"],
    },
    {
      q: ["A function returns a full user as a `PublicUser`, which has only `id` and `name`. What happens to the email?", "`PublicUser`-এ আছে শুধু `id` ও `name`। একটি Function পুরো ব্যবহারকারীর তথ্যই `PublicUser` হিসেবে ফেরত দিল। ইমেইলের কী হবে?"],
      a: [["It is still in the data", "তথ্যের ভেতরে থেকেই যাবে"], ["TypeScript deletes it", "TypeScript তা মুছে দেবে"], ["It becomes an empty text", "সেটি ফাঁকা লেখা হয়ে যাবে"]],
      why: ["A type never changes the data. Build a new object with only the parts you want to show.", "Type কখনো আসল তথ্য বদলায় না। যতটুকু দেখাতে চান, শুধু ততটুকু নিয়ে নতুন Object তৈরি করুন।"],
    },
  ],
  "narrowing-and-type-guards": [
    {
      q: ['Inside `if (typeof value === "string")`, what does TypeScript know?', '`if (typeof value === "string")`-এর ভেতরে TypeScript কী জানে?'],
      a: [["`value` is a string", "`value` একটি string"], ["Nothing new", "নতুন কিছু না"], ["`value` isn't empty", "`value` ফাঁকা নয়"]],
      why: ["TypeScript follows your checks. This is called narrowing.", "TypeScript আপনার যাচাই অনুসরণ করে। একেই Narrowing বলে।"],
    },
    {
      q: ["`value` is `unknown`. After which check may you use `value.length`?", "`value`-এর Type `unknown`। কোন যাচাইয়ের পর `value.length` ব্যবহার করা যাবে?"],
      a: ["`Array.isArray(value)`", "`value !== undefined`", '`typeof value === "object"`'],
      why: ["Every array has a `length`. The other two checks say too little about the value.", "প্রতিটি Array-এর `length` থাকে। অন্য দুটি যাচাই থেকে মানটি সম্পর্কে যথেষ্ট জানা যায় না।"],
    },
    {
      q: ["Your type guard `isOrderItem` forgets to check `quantity`. What does TypeScript do?", "আপনার Type Guard `isOrderItem`-এ `quantity` যাচাই করা হয়নি। TypeScript কী করবে?"],
      a: [["It believes the guard anyway", "তবু Guard-কে বিশ্বাস করবে"], ["It reports the missing check", "বাদ পড়া যাচাইটি ধরিয়ে দেবে"], ["It checks `quantity` by itself", "নিজেই `quantity` যাচাই করবে"]],
      why: ["Broken data then passes as valid. That is why you should test guards with wrong data too.", "তখন ভুল তথ্যও সঠিক হিসেবে পার হয়ে যায়। তাই ভুল তথ্য দিয়েও Guard পরীক্ষা করা উচিত।"],
    },
  ],
  "discriminated-unions": [
    {
      q: ["What do all members of a discriminated union share?", "Discriminated Union-এর সব সদস্যের মধ্যে কী মিল থাকে?"],
      a: [["One property with a different fixed value in each", "একটি Property, যার নির্দিষ্ট মান প্রতিটিতে আলাদা"], ["The same number of properties", "সমান সংখ্যক Property"], ["An `id`", "একটি `id`"]],
      why: ["Check that property, such as `method`, and TypeScript knows which object it has.", "`method`-এর মতো সেই Property দেখলেই TypeScript বোঝে, কোন Object-টি পাওয়া গেছে।"],
    },
    {
      q: ['Only a card payment has `lastFourDigits`. You use it inside `case "cash":`. What happens?', 'শুধু কার্ডের পেমেন্টেই `lastFourDigits` থাকে। আপনি তা `case "cash":`-এর ভেতরে ব্যবহার করলেন। কী হবে?'],
      a: [["TypeScript reports an error", "TypeScript ত্রুটি দেখাবে"], ["You get an empty text", "একটি ফাঁকা লেখা পাবেন"], ["You get the last card's digits", "আগের কার্ডের অঙ্কগুলো পাবেন"]],
      why: ["In this `case`, TypeScript knows that the payment is cash, and cash has no card digits.", "এই `case`-এর ভেতরে TypeScript জানে যে পেমেন্টটি নগদ, আর নগদে কার্ডের কোনো অঙ্ক থাকে না।"],
    },
    {
      q: ["Why does the `switch` end with `return payment satisfies never`?", "`switch`-এর শেষে `return payment satisfies never` লেখা হয় কেন?"],
      a: [["So `tsc` finds a forgotten payment method", "যাতে বাদ পড়া কোনো উপায় `tsc` ধরিয়ে দেয়"], ["So the program accepts any payment method", "যাতে প্রোগ্রাম যেকোনো উপায় মেনে নেয়"], ["So the customer can't pay the same bill twice", "যাতে ক্রেতা এক বিল দুবার দিতে না পারেন"]],
      why: ["If someone adds a new way to pay and forgets this function, the line becomes an error.", "কেউ দাম পরিশোধের নতুন উপায় যোগ করে এই Function বদলাতে ভুলে গেলে লাইনটিতে ত্রুটি দেখা দেয়।"],
    },
  ],
  "unknown-vs-any": [
    {
      q: ["Data comes from a file. Which type is safer for it?", "ফাইল থেকে তথ্য এসেছে। তার জন্য কোন Type বেশি নিরাপদ?"],
      a: ["`unknown`", "`any`", "`object`"],
      why: ["With `unknown`, you have to check the value before you use it. `any` turns all checks off.", "`unknown` হলে ব্যবহারের আগে মান যাচাই করতেই হয়। `any` সব যাচাই বন্ধ করে দেয়।"],
    },
    {
      q: ["`data` is `any` and has a `price`. You write `data.prise` by mistake. What happens?", "`data`-এর Type `any`, আর তাতে আছে `price`। আপনি ভুল করে লিখলেন `data.prise`। কী হবে?"],
      a: [["TypeScript says nothing", "TypeScript কিছুই বলবে না"], ["TypeScript marks the mistake", "TypeScript ভুলটি দেখিয়ে দেবে"], ["TypeScript corrects the name", "TypeScript নামটি ঠিক করে নেবে"]],
      why: ["`any` turns checking off for this value, so even a spelling mistake goes unnoticed.", "`any` এই মানের সব যাচাই বন্ধ করে দেয়। তাই বানান ভুলও চোখ এড়িয়ে যায়।"],
    },
    {
      q: ["Which part of the file does `JSON.parse(file) as Order` check?", "`JSON.parse(file) as Order` ফাইলের কোন অংশটি যাচাই করে?"],
      a: [["No part of it", "কোনো অংশই না"], ["Every property", "প্রতিটি Property"], ["Only the names", "শুধু নামগুলো"]],
      why: ["`as` only asks TypeScript to believe you. A wrong file then causes trouble later, far from the real cause.", "`as` লিখে TypeScript-কে শুধু আপনার কথা বিশ্বাস করতে বলা হয়। ফাইলে ভুল থাকলে সমস্যা দেখা দেয় পরে, আসল কারণ থেকে দূরে।"],
    },
  ],
  "as-const-and-enums": [
    {
      q: ['Without `as const`, what type has `["bkash", "nagad"]`?', '`as const` না লিখলে `["bkash", "nagad"]`-এর Type কী হয়?'],
      a: ["`string[]`", '`"bkash" | "nagad"`', '`readonly ["bkash", "nagad"]`'],
      why: ["TypeScript then forgets the exact words, and any text would be accepted.", "তখন TypeScript ঠিক কোন শব্দ ছিল তা মনে রাখে না, আর যেকোনো লেখা মেনে নেয়।"],
    },
    {
      q: ['You have `const AREAS = ["dhaka", "sylhet"] as const`. What is `(typeof AREAS)[number]`?', 'আপনার আছে `const AREAS = ["dhaka", "sylhet"] as const`। তাহলে `(typeof AREAS)[number]` কী?'],
      a: ['`"dhaka" | "sylhet"`', "`string | number`", "`readonly string[]`"],
      why: ["It is the type of every value in the list. Add an area to the list, and the type follows.", "এটি তালিকার সব মান থেকে তৈরি Type। তালিকায় নতুন এলাকা যোগ করলে Type-ও বদলে যায়।"],
    },
    {
      q: ["Why can't Node.js run a `.ts` file with an `enum` by default?", "যে `.ts` ফাইলে `enum` আছে, সাধারণ অবস্থায় Node.js তা চালাতে পারে না কেন?"],
      a: [["An enum needs real JavaScript code", "Enum-এর জন্য আসল JavaScript কোড লাগে"], ["An enum works only in a browser", "Enum শুধু ব্রাউজারে কাজ করে"], ["An enum may contain only numbers", "Enum-এ শুধু সংখ্যা রাখা যায়"]],
      why: ["Node.js only removes the types. An enum can't just be removed, it has to be turned into code first.", "Node.js শুধু Type সরিয়ে দেয়। Enum সরিয়ে দিলেই চলে না, আগে তা থেকে কোড তৈরি করতে হয়।"],
    },
  ],
  keyof: [
    {
      q: ["`User` has `id` and `name`. What is `keyof User`?", "`User`-এ আছে `id` ও `name`। `keyof User` কী?"],
      a: ['`"id" | "name"`', "`string`", '`["id", "name"]`'],
      why: ["`keyof` gives the property names as a union, so a function can refuse names that don't exist.", "`keyof` Property-র নামগুলো Union হিসেবে দেয়। তাই ভুল নাম দিলে Function তা নেয় না।"],
    },
    {
      q: ['In `sortBy`, the `key` must be a `keyof` the records. Orders have no `price`. What happens with `sortBy(orders, "price")`?', '`sortBy`-তে `key` হতে হয় তথ্যগুলোর `keyof`। অর্ডারে `price` নেই। তাহলে `sortBy(orders, "price")` লিখলে কী হবে?'],
      a: [["You see an error while you type", "লেখার সময়ই ত্রুটি দেখাবে"], ["You get back an empty list", "একটি ফাঁকা তালিকা ফেরত আসবে"], ["The orders are sorted by date", "অর্ডারগুলো তারিখ অনুযায়ী সাজানো হবে"]],
      why: ["`keyof` allows only property names that really exist, so the mistake never reaches the running program.", "`keyof` শুধু সত্যিকারের Property-এর নাম মেনে নেয়। তাই প্রোগ্রাম চালানোর আগেই ভুলটি ধরা পড়ে।"],
    },
    {
      q: ["What is the problem with `key: string` for the name of a property?", "Property-এর নামের জন্য `key: string` লিখলে সমস্যা কোথায়?"],
      a: [['Even `"nmae"` is accepted', '`"nmae"`-ও মেনে নেওয়া হয়'], ["Only short names work", "শুধু ছোট নাম চলে"], ["The name can't be read", "নামটি পড়া যায় না"]],
      why: ["Any text is a `string`, so a typing mistake goes unnoticed.", "যেকোনো লেখাই তো `string`। তাই বানান ভুল কারও চোখে পড়ে না।"],
    },
  ],
  "mapped-types": [
    {
      q: ["`type Flags<T> = { [K in keyof T]: boolean };` A `Product` has `name` and `price`. What is `Flags<Product>`?", "`type Flags<T> = { [K in keyof T]: boolean };` লেখা আছে, আর `Product`-এ আছে `name` ও `price`। `Flags<Product>` কী?"],
      a: ["`{ name: boolean; price: boolean }`", '`{ name: "boolean"; price: "boolean" }`', '`{ boolean: "name" | "price" }`'],
      why: ["The names stay, and each property gets the type after the colon.", "নামগুলো একই থাকে, আর প্রতিটি Property পায় কোলনের পরে লেখা Type।"],
    },
    {
      q: ["What does `-?` do in a mapped type?", "Mapped Type-এ `-?` লিখলে কী হয়?"],
      a: [["Makes every property required", "সব Property বাধ্যতামূলক হয়"], ["Removes the optional properties", "ঐচ্ছিক Property-গুলো বাদ পড়ে"], ["Makes every property optional", "সব Property ঐচ্ছিক হয়"]],
      why: ["The minus takes the question mark away, but the properties stay. The built-in `Required` works like this.", "বিয়োগ চিহ্নটি শুধু `?` তুলে নেয়, Property থেকেই যায়। TypeScript-এর নিজের `Required` এভাবেই কাজ করে।"],
    },
    {
      q: ["`order` is a `Readonly<Order>`, and `items` is a normal array. Which line does TypeScript accept?", "`order`-এর Type `Readonly<Order>`, আর `items` একটি সাধারণ Array। কোন লাইনটি TypeScript মেনে নেবে?"],
      a: ["`order.items.push(rug)`", "`order.items = [rug, bag]`", "`order.id = \"ORD-7\"`"],
      why: ["A mapped type changes only the first level. The list inside may still change.", "Mapped Type শুধু প্রথম স্তর বদলায়। ভেতরের তালিকাটি তখনো বদলানো যায়।"],
    },
  ],
  "conditional-types": [
    {
      q: ["`type ItemOf<T> = T extends (infer Item)[] ? Item : never;` What is `ItemOf<string[]>`?", "`type ItemOf<T> = T extends (infer Item)[] ? Item : never;` লেখা আছে। `ItemOf<string[]>` কী?"],
      a: ["`string`", "`string[]`", "`never`"],
      why: ["`string[]` is an array, and `infer Item` gives a name to the type of its items.", "`string[]` একটি Array, আর `infer Item` তার ভেতরের মানগুলোর Type-কে একটি নাম দেয়।"],
    },
    {
      q: ["`T extends \"cancelled\" ? never : T` is used on `\"paid\" | \"sent\" | \"cancelled\"`. What comes out?", "`\"paid\" | \"sent\" | \"cancelled\"`-এর ওপর `T extends \"cancelled\" ? never : T` চালানো হলো। ফলাফল কী?"],
      a: ['`"paid" | "sent"`', '`"paid" | "sent" | "cancelled"`', '`"cancelled"`'],
      why: ["TypeScript checks each member on its own, and `never` disappears from a union.", "TypeScript প্রতিটি সদস্য আলাদা করে যাচাই করে, আর Union থেকে `never` মুছে যায়।"],
    },
    {
      q: ["Where may you write `infer`?", "`infer` কোথায় লেখা যায়?"],
      a: [["After `extends` in a conditional type", "Conditional Type-এ `extends`-এর পরে"], ["Before the name of a variable", "Variable-এর নামের আগে"], ["In front of a parameter of a function", "যেকোনো Function-এর Parameter-এর ঠিক আগে"]],
      why: ["It names a part of the type that is being checked, and you can use this name in the result.", "যে Type যাচাই হচ্ছে, এটি তার একটি অংশের নাম দেয়। ফলাফলে সেই নাম ব্যবহার করা যায়।"],
    },
  ],
  "template-literal-types": [
    {
      q: ["`Kind` is `\"order\" | \"payment\"`, and `Event` is `\"created\" | \"failed\"`. How many texts does `` `${Kind}.${Event}` `` allow?", "`Kind` মানে `\"order\" | \"payment\"`, আর `Event` মানে `\"created\" | \"failed\"`। `` `${Kind}.${Event}` `` কয়টি লেখা মেনে নেয়?"],
      a: [["Four", "চারটি"], ["Two", "দুটি"], ["Any number", "যত খুশি"]],
      why: ["TypeScript makes every combination: two times two.", "TypeScript সব রকম মিল তৈরি করে: দুই গুণ দুই।"],
    },
    {
      q: ["Which value fits the type `` `INV-${number}` ``?", "`` `INV-${number}` `` Type-এর সঙ্গে কোন মানটি মেলে?"],
      a: ['`"INV-2041"`', '`"INV-new"`', '`"inv-2041"`'],
      why: ["The text must begin with exactly `INV-`, and a number must follow. Capital and small letters count as different.", "লেখাটির শুরুতে হুবহু `INV-` থাকতে হবে, তারপর একটি সংখ্যা। বড় ও ছোট হাতের অক্ষর আলাদা ধরা হয়।"],
    },
    {
      q: ["A customer types a stock code into a form. What makes sure that it is valid?", "একজন ক্রেতা ফর্মে মজুতের কোড লিখলেন। সেটি সঠিক কি না, তা কীভাবে নিশ্চিত হয়?"],
      a: [["A check while the program runs", "প্রোগ্রাম চলার সময় একটি যাচাই"], ["The type `StockCode` alone", "শুধু `StockCode` Type-টিই"], ["Writing `as StockCode` after it", "লেখাটির শেষে `as StockCode` বসানো"]],
      why: ["Types are gone when the program runs. Compare the text with your list first.", "প্রোগ্রাম চলার সময় Type আর থাকে না। আগে লেখাটি আপনার তালিকার সঙ্গে মিলিয়ে নিন।"],
    },
  ],
  "branded-types": [
    {
      q: ["`type UserId = string; type OrderId = string;` You pass a `UserId` where an `OrderId` is expected. What happens?", "`type UserId = string; type OrderId = string;` লেখা আছে। `OrderId`-এর জায়গায় একটি `UserId` দিলেন। কী হবে?"],
      a: [["TypeScript accepts it", "TypeScript মেনে নেবে"], ["TypeScript reports an error", "TypeScript ত্রুটি দেখাবে"], ["The program stops at this line", "প্রোগ্রাম এই লাইনে থেমে যাবে"]],
      why: ["Both are only other names for `string`. A brand makes them different.", "দুটিই `string`-এর আরেক নাম মাত্র। Brand দিলে তবেই এগুলো আলাদা হয়।"],
    },
    {
      q: ["What is in the `__brand` property of a branded id when the program runs?", "প্রোগ্রাম চলার সময় Brand দেওয়া একটি id-র `__brand` Property-তে কী থাকে?"],
      a: [["Nothing at all", "কিছুই না"], ["The name of the type as a text", "Type-এর নাম, লেখা হিসেবে"], ["The id without its letters", "অক্ষর বাদে id-র বাকি অংশ"]],
      why: ["The brand exists only in the type, and all types are removed before the code runs. The value is a normal text.", "Brand থাকে শুধু Type-এ, আর কোড চালানোর আগেই সব Type সরিয়ে ফেলা হয়। মানটি সাধারণ একটি লেখা।"],
    },
    {
      q: ["Where does `as OrderId` belong?", "`as OrderId` কোথায় লেখা উচিত?"],
      a: [["In one function that checks the text", "লেখা যাচাই করে এমন একটি Function-এ"], ["In every call of `cancelOrder`", "`cancelOrder` চালানোর প্রতিটি জায়গায়"], ["In every file that works with order ids", "অর্ডারের id আছে এমন প্রতিটি ফাইলে"]],
      why: ["`as` checks nothing by itself. In one place, right after a real check, it is safe.", "`as` নিজে কিছুই যাচাই করে না। এক জায়গায়, সত্যিকারের যাচাইয়ের ঠিক পরে লিখলে তা নিরাপদ।"],
    },
  ],
  satisfies: [
    {
      q: ["`const SIZES = { small: 1 } satisfies Record<string, number>;` What happens with `SIZES.large`?", "`const SIZES = { small: 1 } satisfies Record<string, number>;` লেখা আছে। `SIZES.large` লিখলে কী হবে?"],
      a: [["TypeScript reports an error", "TypeScript ত্রুটি দেখাবে"], ["TypeScript gives it the type `number`", "TypeScript এর Type ধরবে `number`"], ["TypeScript gives it the type `any`", "TypeScript এর Type ধরবে `any`"]],
      why: ["The value keeps its own type, which has only `small`. An annotation would allow any name.", "মানটির নিজের Type থেকে যায়, আর তাতে আছে শুধু `small`। Annotation দিলে যেকোনো নাম চলত।"],
    },
    {
      q: ["An `Area` needs `label` and `charge`. Which line does TypeScript accept?", "`Area`-তে `label` ও `charge` থাকতেই হয়। কোন লাইনটি TypeScript মেনে নেবে?"],
      a: ['`const a = { label: "Sylhet" } as Area;`', '`const a = { label: "Sylhet" } satisfies Area;`', '`const a: Area = { label: "Sylhet" };`'],
      why: ["That is the danger of `as`: the charge is missing, and nobody tells you.", "`as`-এর বিপদ এখানেই: খরচটি নেই, অথচ কেউ তা জানায় না।"],
    },
    {
      q: ["A cart starts with `coupon: null` and gets a code later. What do you write?", "একটি কার্ট শুরু হয় `coupon: null` দিয়ে, পরে তাতে একটি কোড বসে। কী লিখবেন?"],
      a: ["`const cart: Cart = { … }`", "`const cart = { … } satisfies Cart`", "`const cart = { … } as const`"],
      why: ["With `satisfies`, the type of `coupon` would be only `null`. `as const` makes everything read-only.", "`satisfies` লিখলে `coupon`-এর Type হতো শুধু `null`। আর `as const` দিলে কিছুই বদলানো যায় না।"],
    },
  ],
};
