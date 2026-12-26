export default {
  "strict-tsconfig": {
    q: ["What happens to the types when your program runs?", "প্রোগ্রাম চলার সময় Type-গুলোর কী হয়?"],
    a: [["They have been removed", "আগেই মুছে ফেলা হয়"], ["They check every value", "প্রতিটি মান যাচাই করে"], ["They make it slower", "প্রোগ্রাম ধীর করে দেয়"]],
    why: ["Types exist only while you develop. They don't check anything at run time.", "Type থাকে শুধু কোড লেখার সময়। প্রোগ্রাম চলার সময় এগুলো কিছু যাচাই করে না।"],
  },
  "basic-types": {
    q: ["How do you write a list of texts as a type?", "লেখার তালিকার Type কীভাবে লেখে?"],
    a: ["`string[]`", "`String`", "`[string]`"],
    why: ["`[string]` is a tuple with exactly one text, and `String` is a wrapper object that you should avoid.", "`[string]` মানে ঠিক একটি লেখার Tuple। আর `String` হলো Wrapper Object, যা এড়িয়ে চলা উচিত।"],
  },
  "union-and-intersection-types": {
    q: ['Which values does `"cash" | "card"` allow?', '`"cash" | "card"` কোন মানগুলো নিতে পারে?'],
    a: [["Only these two words", "শুধু এই দুটি শব্দ"], ["Any text", "যেকোনো লেখা"], ["Both words together", "দুটি শব্দ একসঙ্গে"]],
    why: ["A union means “one of these”, so a spelling mistake is an error.", "Union মানে “এদের যেকোনো একটি”। তাই বানান ভুল হলেই ত্রুটি দেখায়।"],
  },
  "type-vs-interface": {
    q: ["What can only `type` do?", "কোন কাজটি শুধু `type` পারে?"],
    a: [["Name a union", "Union-এর নাম দেওয়া"], ["Describe an object", "Object-এর বর্ণনা দেওয়া"], ["Build on another type", "অন্য Type-এর ওপর ভিত্তি করে তৈরি হওয়া"]],
    why: ["Both describe objects and both can build on others. Unions and tuples need `type`.", "Object-এর বর্ণনা ও অন্যের ওপর ভিত্তি করা দুটিই পারে। Union ও Tuple-এর জন্য `type` লাগে।"],
  },
  "function-and-async-return-types": {
    q: ["An `async` function returns a `User`. What is its return type?", "একটি `async` Function `User` ফেরত দেয়। তার Return Type কী?"],
    a: ["`Promise<User>`", "`User`", "`async User`"],
    why: ["An `async` function always returns a Promise, so the caller needs `await`.", "`async` Function সব সময় Promise ফেরত দেয়, তাই যে ডাকে তার `await` লাগে।"],
  },
  generics: {
    q: ["What does `T extends Entity` mean?", "`T extends Entity` মানে কী?"],
    a: [["`T` must have everything an `Entity` has", "`Entity`-র সবকিছু `T`-তে থাকতে হবে"], ["`T` is exactly `Entity`", "`T` হুবহু `Entity`"], ["`T` adds something to `Entity`", "`T` নিজে থেকে `Entity`-তে কিছু যোগ করে"]],
    why: ["`extends` limits what may fill the blank, and TypeScript still remembers the exact type.", "`extends` ঠিক করে দেয় ফাঁকা জায়গায় কী বসতে পারে। তবু TypeScript আসল Type মনে রাখে।"],
  },
  "utility-types": {
    q: ['Which type is a `User` without the `email`?', '`email` ছাড়া `User` কোন Type?'],
    a: ['`Omit<User, "email">`', '`Pick<User, "email">`', "`Partial<User>`"],
    why: ["`Omit` leaves properties out. `Pick` keeps only the ones you name.", "`Omit` নাম বলা অংশ বাদ দেয়। `Pick` শুধু নাম বলা অংশ রাখে।"],
  },
  "narrowing-and-type-guards": {
    q: ['Inside `if (typeof value === "string")`, what does TypeScript know?', '`if (typeof value === "string")`-এর ভেতরে TypeScript কী জানে?'],
    a: [["`value` is a string", "`value` একটি string"], ["Nothing new", "নতুন কিছু না"], ["`value` isn't empty", "`value` ফাঁকা নয়"]],
    why: ["TypeScript follows your checks. This is called narrowing.", "TypeScript আপনার যাচাই অনুসরণ করে। একেই Narrowing বলে।"],
  },
  "discriminated-unions": {
    q: ["What do all members of a discriminated union share?", "Discriminated Union-এর সব সদস্যের মধ্যে কী মিল থাকে?"],
    a: [["One property with a different fixed value in each", "একটি Property, যার নির্দিষ্ট মান প্রতিটিতে আলাদা"], ["The same number of properties", "সমান সংখ্যক Property"], ["An `id`", "একটি `id`"]],
    why: ["Check that property, such as `method`, and TypeScript knows which object it has.", "`method`-এর মতো সেই Property দেখলেই TypeScript বোঝে, কোন Object-টি পাওয়া গেছে।"],
  },
  "unknown-vs-any": {
    q: ["Data comes from a file. Which type is safer for it?", "ফাইল থেকে তথ্য এসেছে। তার জন্য কোন Type বেশি নিরাপদ?"],
    a: ["`unknown`", "`any`", "`object`"],
    why: ["With `unknown`, you have to check the value before you use it. `any` turns all checks off.", "`unknown` হলে ব্যবহারের আগে মান যাচাই করতেই হয়। `any` সব যাচাই বন্ধ করে দেয়।"],
  },
  "as-const-and-enums": {
    q: ['Without `as const`, what type has `["bkash", "nagad"]`?', '`as const` না লিখলে `["bkash", "nagad"]`-এর Type কী হয়?'],
    a: ["`string[]`", '`"bkash" | "nagad"`', '`readonly ["bkash", "nagad"]`'],
    why: ["TypeScript then forgets the exact words, and any text would be accepted.", "তখন TypeScript ঠিক কোন শব্দ ছিল তা মনে রাখে না, আর যেকোনো লেখা মেনে নেয়।"],
  },
  keyof: {
    q: ["`User` has `id` and `name`. What is `keyof User`?", "`User`-এ আছে `id` ও `name`। `keyof User` কী?"],
    a: ['`"id" | "name"`', "`string`", '`["id", "name"]`'],
    why: ["`keyof` gives the property names as a union, so a function can refuse names that don't exist.", "`keyof` Property-র নামগুলো Union হিসেবে দেয়। তাই ভুল নাম দিলে Function তা নেয় না।"],
  },
};
