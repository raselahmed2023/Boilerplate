// Oral exam questions for each lesson, with an answer to say aloud.
export default {
  "strict-tsconfig": [
    {
      q: ['What is `tsconfig.json`, and what does `"strict": true` do in it?', '`tsconfig.json` কী, আর এতে `"strict": true` লিখলে কী হয়?'],
      a: ['It tells TypeScript which files to check and how carefully. `"strict": true` turns on a whole group of checks at once. One of them warns me when a value may be `null` or `undefined`.', 'TypeScript কোন ফাইল যাচাই করবে এবং কতটা খুঁটিয়ে করবে, তা এই ফাইলে লেখা থাকে। `"strict": true` একসঙ্গে অনেকগুলো যাচাই চালু করে। যেমন কোনো মান `null` বা `undefined` হতে পারলে এটি আমাকে সতর্ক করে।'],
    },
    {
      q: ["How would you turn on `strict` in a large, old project?", "বড় ও পুরোনো একটি প্রকল্পে আপনি `strict` কীভাবে চালু করবেন?"],
      a: ["I wouldn't switch everything on at once, because hundreds of errors could appear. I would turn on one check at a time, fix its errors and then go on to the next. In a new project, I would use `strict` from the first day.", "সব একসঙ্গে চালু করব না, কারণ তাতে শত শত ত্রুটি দেখা দিতে পারে। একটি করে যাচাই চালু করব, তার ত্রুটিগুলো ঠিক করব, তারপর পরেরটিতে যাব। নতুন প্রকল্প হলে প্রথম দিন থেকেই `strict` রাখব।"],
    },
  ],
  "basic-types": [
    {
      q: ["What is type inference?", "Type Inference কী?"],
      a: ["Inference means that TypeScript works out a type by itself. If I write `const price = 850`, it already knows that the value is a number. So I write types for function parameters and shared data, and leave the rest to inference.", "Inference মানে TypeScript নিজেই Type বুঝে নেয়। যেমন `const price = 850` লিখলেই সে জানে যে মানটি সংখ্যা। তাই আমি Function-এর Parameter ও একাধিক জায়গায় ব্যবহৃত তথ্যের Type লিখি, বাকিটা Inference-এর ওপর ছেড়ে দিই।"],
    },
    {
      q: ["How does a tuple differ from an ordinary array type?", "সাধারণ Array-এর Type-এর সঙ্গে Tuple-এর পার্থক্য কী?"],
      a: ["An array such as `string[]` holds any number of values of one type. A tuple such as `[string, number]` has a fixed length and a fixed order. So `[\"Floor rug\", 2400]` fits this tuple, but `[2400, \"Floor rug\"]` doesn't.", '`string[]`-এর মতো Array-তে একই ধরনের যত খুশি মান রাখা যায়। `[string, number]`-এর মতো Tuple-এ কয়টি মান থাকবে ও কোনটির পরে কোনটি, তা নির্দিষ্ট। তাই `["Floor rug", 2400]` এই Tuple-এর সঙ্গে মেলে, কিন্তু `[2400, "Floor rug"]` মেলে না।'],
    },
  ],
  "union-and-intersection-types": [
    {
      q: ["What is a union type, and when is it useful?", "Union Type কী, আর কখন কাজে লাগে?"],
      a: ['A union type means that a value is one of several types or fixed words. For example, `"customer" | "staff"` allows only these two roles. It is useful for a fixed set of choices, because TypeScript catches spelling mistakes and suggests the valid values.', 'Union Type মানে মানটি কয়েকটি Type বা নির্দিষ্ট শব্দের যেকোনো একটি। যেমন `"customer" | "staff"` লিখলে শুধু এই দুটি ভূমিকাই চলে। নির্দিষ্ট কয়েকটি বিকল্প থাকলে এটি কাজে লাগে, কারণ TypeScript বানান ভুল ধরে আর সঠিক মানগুলোর পরামর্শ দেয়।'],
    },
    {
      q: ["What is the difference between `|` and `&` in a type?", "Type-এ `|` আর `&`-এর পার্থক্য কী?"],
      a: ["`|` makes a union, which means one of these. `&` makes an intersection, which means all of these together. For example, `Order & { customer: PublicUser }` is a complete order that also has its customer.", "`|` দিয়ে হয় Union, মানে এগুলোর যেকোনো একটি। `&` দিয়ে হয় Intersection, মানে সবগুলো একসঙ্গে। যেমন `Order & { customer: PublicUser }` হলো একটি পুরো অর্ডার, যার সঙ্গে ক্রেতার তথ্যও আছে।"],
    },
  ],
  "type-vs-interface": [
    {
      q: ["When do you use `interface`, and when do you use `type`?", "কখন `interface` আর কখন `type` ব্যবহার করবেন?"],
      a: ["To describe an object, either one is fine. My simple rule is `interface` for the shape of objects and `type` for everything else, such as unions and tuples. A union like `\"customer\" | \"staff\"` can't be written as an interface.", 'Object-এর গঠন বর্ণনায় যেকোনোটি চলে। আমার সহজ নিয়ম হলো, Object-এর গঠনের জন্য `interface`, আর Union ও Tuple-এর মতো বাকি সবকিছুর জন্য `type`। যেমন `"customer" | "staff"` Union-টি `interface` দিয়ে লেখা যায় না।'],
    },
    {
      q: ["How do you build one object type on another, with `interface` and with `type`?", "একটি Object-এর Type আরেকটির ওপর ভিত্তি করে কীভাবে তৈরি করবেন, `interface` দিয়ে আর `type` দিয়ে?"],
      a: ["With `interface` I write `extends`, and with `type` I write `&`. For example, `User` and `Order` both build on `Entity`, so each of them has an `id` and a creation date. The shared part is written only once.", "`interface` হলে `extends` লিখি, আর `type` হলে `&`। যেমন `User` ও `Order` দুটিই `Entity`-র ওপর তৈরি, তাই প্রতিটিতে `id` ও তৈরির তারিখ থাকে। সবার জন্য একই অংশটি একবার লিখলেই চলে।"],
    },
  ],
  "function-and-async-return-types": [
    {
      q: ["What do the return types `void` and `never` mean?", "Return Type হিসেবে `void` ও `never` মানে কী?"],
      a: ["`void` means that the function returns nothing useful, for example one that only prints a message. `never` means that it never finishes normally, for example because it always throws an error.", "`void` মানে Function-টি কাজের কিছু ফেরত দেয় না, যেমন যেটি শুধু একটি বার্তা দেখায়। `never` মানে Function-টি স্বাভাবিকভাবে কখনো শেষ হয় না, যেমন যেটি সব সময় ত্রুটি দেয়।"],
    },
    {
      q: ["A function returns `Promise<PublicUser | undefined>`. What does that tell you as its user?", "একটি Function ফেরত দেয় `Promise<PublicUser | undefined>`। যিনি এটি ব্যবহার করবেন, তিনি এ থেকে কী বুঝবেন?"],
      a: ["It tells me two things. I have to wait for the result with `await`, and there may be no such user. So I check for `undefined` before I use the name.", "দুটি কথা বোঝা যায়। ফলাফলের জন্য `await` দিয়ে অপেক্ষা করতে হবে, আর এমন ব্যবহারকারী না-ও থাকতে পারে। তাই নাম ব্যবহার করার আগে ফলাফলটি `undefined` কি না দেখে নেব।"],
    },
  ],
  generics: [
    {
      q: ["What are generics, and why do we use them?", "Generics কী, আর কেন ব্যবহার করি?"],
      a: ["A generic is a type with a blank that is filled in later, usually called `T`. One piece of code then works with many types and stays fully checked. For example, `Repository<User>` keeps only users and `Repository<Order>` keeps only orders, but the class is written once.", "Generic হলো এমন Type, যার একটি অংশ ফাঁকা থাকে এবং পরে পূরণ করা হয়। ফাঁকা অংশটির নাম সাধারণত `T`। এতে একই কোড নানা Type-এর সঙ্গে কাজ করে, যাচাইও ঠিক থাকে। যেমন `Repository<User>` শুধু ব্যবহারকারী আর `Repository<Order>` শুধু অর্ডার রাখে, অথচ Class লেখা হয় একবার।"],
    },
    {
      q: ["`any` also accepts every type. Why is a generic better?", "`any`-ও তো সব Type মেনে নেয়। তাহলে Generic ভালো কেন?"],
      a: ["`any` turns checking off, so TypeScript forgets what I put in. A generic remembers it. If I save a `User` in a `Repository<User>`, I get a `User` back, and a spelling mistake in a property name is still an error.", "`any` যাচাই বন্ধ করে দেয়, তাই কী রাখা হয়েছিল TypeScript তা আর জানে না। Generic সেটি মনে রাখে। `Repository<User>`-এ একটি `User` রাখলে `User`-ই ফেরত পাই, আর Property-এর নামে বানান ভুল হলে তখনো ত্রুটি দেখায়।"],
    },
  ],
  "utility-types": [
    {
      q: ["What are utility types? Name three of them.", "Utility Type কী? তিনটির নাম বলুন।"],
      a: ["They are built-in types that make a new type from one I already have. `Partial` makes all properties optional, `Pick` keeps only the ones I name, and `Omit` leaves out the ones I name.", "এগুলো TypeScript-এর তৈরি ব্যবস্থা, যা দিয়ে আগের Type থেকে নতুন Type বানানো যায়। `Partial` দিলে কোনো Property আর বাধ্যতামূলক থাকে না, `Pick` শুধু নাম বলা Property রাখে, আর `Omit` নাম বলা Property বাদ দেয়।"],
    },
    {
      q: ['Why is `Omit<User, "id">` better than writing a second `interface` by hand?', 'হাতে আরেকটি `interface` লেখার চেয়ে `Omit<User, "id">` ভালো কেন?'],
      a: ["Because the details of a user are then written in only one place. When `User` gets a new property, the other type changes with it. With two copies, I would have to keep them in step by hand and could easily forget one.", "কারণ তখন ব্যবহারকারীর তথ্যের গঠন শুধু এক জায়গায় লেখা থাকে। `User`-এ নতুন Property যোগ হলে অন্য Type-টিও সঙ্গে সঙ্গে বদলে যায়। দুটি কপি থাকলে হাতে মিলিয়ে রাখতে হতো, আর একটি বদলাতে ভুলে যাওয়া খুব সহজ।"],
    },
  ],
  "narrowing-and-type-guards": [
    {
      q: ["What does narrowing mean in TypeScript?", "TypeScript-এ Narrowing মানে কী?"],
      a: ["Narrowing means that TypeScript follows my checks and makes a type more exact. If a value is `string | null` and I return early when it is `null`, TypeScript treats it as a `string` from there on. `typeof`, `instanceof` and `Array.isArray()` narrow types too.", "Narrowing মানে TypeScript আমার যাচাই অনুসরণ করে Type-টিকে আরও নির্দিষ্ট করে নেয়। কোনো মান `string | null` হলে আর `null` পেলে আগেই ফিরে গেলে, এরপর থেকে TypeScript তাকে `string` ধরে। `typeof`, `instanceof` ও `Array.isArray()` দিয়েও এটি হয়।"],
    },
    {
      q: ["How do you write your own type guard, and what must you be careful about?", "নিজের Type Guard কীভাবে লিখবেন, আর কোন দিকে খেয়াল রাখবেন?"],
      a: ["I write a function that checks the value, and its return type is something like `value is OrderItem`. When it returns `true`, TypeScript treats the value as an `OrderItem`. It believes me without question, so I have to check every property.", "এমন একটি Function লিখব, যা মানটি যাচাই করে এবং যার Return Type `value is OrderItem`-এর মতো। এটি `true` দিলে TypeScript মানটিকে `OrderItem` ধরে নেয়। সে কোনো প্রশ্ন ছাড়াই আমাকে বিশ্বাস করে, তাই প্রতিটি Property যাচাই করতে হবে।"],
    },
  ],
  "discriminated-unions": [
    {
      q: ["What is a discriminated union, and when do you use it?", "Discriminated Union কী, আর কখন ব্যবহার করেন?"],
      a: ["It is a union of objects for something that has several forms, each with its own details. Payments are a good example: only a card has four last digits, and only a mobile payment has a transaction number. The property `method` says which form it is.", "এটি কয়েকটি Object-এর Union। যে জিনিসের কয়েকটি রূপ আছে এবং প্রতিটিতে আলাদা তথ্য লাগে, তার জন্য এটি ব্যবহার করি। যেমন পেমেন্ট: শুধু কার্ডে শেষ চার অঙ্ক থাকে, আর শুধু মোবাইল পেমেন্টে থাকে লেনদেনের নম্বর। কোনটি কোন রূপ, তা বলে দেয় `method`।"],
    },
    {
      q: ["Why not use one object with many optional properties instead?", "এর বদলে অনেকগুলো ঐচ্ছিক Property-সহ একটি Object ব্যবহার করলে সমস্যা কী?"],
      a: ["Then impossible combinations are allowed, such as a cash payment with card digits, or a card payment without them. In a discriminated union, each form lists exactly what it needs. TypeScript rejects every wrong combination before the program runs.", "তখন অসম্ভব মিশ্রণও মেনে নেওয়া হয়। যেমন নগদ পেমেন্টে কার্ডের অঙ্ক, কিংবা অঙ্ক ছাড়াই কার্ডের পেমেন্ট। Discriminated Union-এ প্রতিটি রূপে ঠিক যা লাগে তা-ই লেখা থাকে। তাই ভুল মিশ্রণ হলে প্রোগ্রাম চালানোর আগেই TypeScript ত্রুটি দেখায়।"],
    },
  ],
  "unknown-vs-any": [
    {
      q: ["What is the difference between `any` and `unknown`?", "`any` ও `unknown`-এর পার্থক্য কী?"],
      a: ["Both can hold any value. `any` turns checking off, so I can do anything with the value and TypeScript stays silent. `unknown` keeps checking on, so I must first find out what the value is, for example with `typeof`.", "দুটিই যেকোনো মান রাখতে পারে। `any` যাচাই বন্ধ করে দেয়, তাই মানটি নিয়ে যা খুশি করা যায় আর TypeScript চুপ থাকে। `unknown` যাচাই চালু রাখে, তাই মানটি আসলে কী তা আগে দেখে নিতে হয়, যেমন `typeof` দিয়ে।"],
    },
    {
      q: ["Your program reads an order from a JSON file. How do you handle the data safely?", "আপনার প্রোগ্রাম JSON ফাইল থেকে একটি অর্ডার পড়ে। তথ্যটি নিরাপদে কীভাবে ব্যবহার করবেন?"],
      a: ["`JSON.parse` returns `any`, so I store the result as `unknown`. Then I check every part of it, and only after that do I use it as an order. If something is wrong, I get a clear message at once, not a strange failure later.", "`JSON.parse` ফেরত দেয় `any`, তাই ফলাফলটি `unknown` হিসেবে রাখব। এরপর প্রতিটি অংশ যাচাই করে তবেই সেটিকে অর্ডার হিসেবে ব্যবহার করব। কিছু ভুল থাকলে তখনই স্পষ্ট বার্তা পাওয়া যাবে, পরে অদ্ভুত কোনো সমস্যা হবে না।"],
    },
  ],
  "as-const-and-enums": [
    {
      q: ["What does `as const` do?", "`as const` কী করে?"],
      a: ['It makes TypeScript remember the exact values and treat them as read-only. From `["bKash", "Nagad"] as const`, TypeScript knows these two words, not just any text. I can then create a type from the list, so I write the list only once.', 'এটি লিখলে TypeScript হুবহু মানগুলো মনে রাখে এবং সেগুলো বদলাতে দেয় না। `["bKash", "Nagad"] as const` লিখলে সে ঠিক এই দুটি শব্দই জানে, যেকোনো লেখা নয়। এরপর তালিকা থেকেই Type তৈরি করা যায়, তাই তালিকাটি একবার লিখলেই চলে।'],
    },
    {
      q: ["Would you choose an enum or `as const` for a fixed set of values? Why?", "নির্দিষ্ট কয়েকটি মানের জন্য Enum নেবেন, নাকি `as const`? কেন?"],
      a: ["I would choose `as const` in a new project. An enum creates extra JavaScript code, so tools that only remove types can't run it. A list with `as const` is ordinary JavaScript, and I can also use it to fill a menu. I still need to know enums, because many projects use them.", "নতুন প্রকল্পে `as const` নেব। Enum বাড়তি JavaScript কোড তৈরি করে, তাই যেসব টুল শুধু Type সরায়, সেগুলো এটি চালাতে পারে না। `as const`-এর তালিকা সাধারণ JavaScript, মেনুতেও ব্যবহার করা যায়। তবে অনেক প্রকল্পে Enum আছে, তাই সেটিও জানা দরকার।"],
    },
  ],
  keyof: [
    {
      q: ["What does `keyof` give you?", "`keyof` থেকে কী পাওয়া যায়?"],
      a: ['It gives the property names of a type as a union. If a `Product` has a name and a price, `keyof Product` is `"name" | "price"`. A function can use this to accept only names that really exist.', 'একটি Type-এর সব Property-এর নাম Union আকারে পাওয়া যায়। `Product`-এ নাম ও দাম থাকলে `keyof Product` মানে `"name" | "price"`। এটি ব্যবহার করে একটি Function শুধু সত্যিকারের নামগুলোই গ্রহণ করতে পারে।'],
    },
    {
      q: ["How do you read the type `keyof typeof STATUS_LABELS`?", "`keyof typeof STATUS_LABELS` Type-টি কীভাবে পড়বেন?"],
      a: ["I read it from right to left. `typeof STATUS_LABELS` is the type of an object that already exists, and `keyof` takes its property names. The result is a union of all names in that object, and it stays correct when I add a new one.", "ডান দিক থেকে বাঁ দিকে পড়ব। `typeof STATUS_LABELS` হলো আগে থেকে থাকা একটি Object-এর Type, আর `keyof` তার Property-গুলোর নাম নেয়। ফলে ওই Object-এর সব নামের একটি Union পাওয়া যায়, নতুন নাম যোগ করলেও যা ঠিক থাকে।"],
    },
  ],
  "mapped-types": [
    {
      q: ["What is a mapped type?", "Mapped Type কী?"],
      a: ["It makes a new object type by going through the property names of another one. I write `[K in keyof T]`, then the type that each property should have. I can also make the properties optional or read-only. `Partial` and `Readonly` are built like this, so I use mapped types often without writing one.", "এটি একটি Type-এর Property-গুলোর নাম ধরে ধরে নতুন Object Type তৈরি করে। আমি লিখি `[K in keyof T]`, তারপর প্রতিটি Property-র Type কী হবে তা। Property-গুলো ঐচ্ছিক করা বা বদলানো বন্ধ করাও যায়। `Partial` ও `Readonly` এভাবেই তৈরি, তাই নিজে না লিখলেও আমি প্রায়ই Mapped Type ব্যবহার করি।"],
    },
    {
      q: ["What can you do with `as` inside a mapped type?", "Mapped Type-এর ভেতরে `as` দিয়ে কী করা যায়?"],
      a: ["I can give each property a new name, for example `onName` and `onPhone` from `name` and `phone`, with a template literal type. I can also leave properties out: if the new name is `never`, the property disappears. This `as` belongs to the mapped type. It has nothing to do with `as` after a value.", "প্রতিটি Property-র নতুন নাম দেওয়া যায়। যেমন Template Literal Type দিয়ে `name` ও `phone` থেকে `onName` ও `onPhone`। Property বাদও দেওয়া যায়: নতুন নাম `never` হলে সেটি আর থাকে না। এই `as` Mapped Type-এরই অংশ। মানের পরে যে `as` লেখা হয়, তার সঙ্গে এর কোনো সম্পর্ক নেই।"],
    },
  ],
  "conditional-types": [
    {
      q: ["Explain `infer` with an example.", "একটি উদাহরণ দিয়ে `infer` বুঝিয়ে বলুন।"],
      a: ["`infer` stands in a conditional type and gives a name to a part of the type that I check. In `T extends Promise<infer Value> ? Value : T`, I ask whether `T` is a Promise. If it is, `Value` is the type inside, and I get that as the result. If not, `T` stays as it is.", "`infer` থাকে Conditional Type-এর ভেতরে, আর যে Type যাচাই করছি তার একটি অংশের নাম দেয়। `T extends Promise<infer Value> ? Value : T` লিখে জানতে চাই, `T` একটি Promise কি না। হলে তার ভেতরের Type-টির নাম হয় `Value`, আর ফলাফল হিসেবে সেটিই পাই। না হলে `T` যেমন ছিল তেমনই থাকে।"],
    },
    {
      q: ["What happens when you give a union to a conditional type?", "Conditional Type-এ একটি Union দিলে কী হয়?"],
      a: ["TypeScript splits the union, checks each member on its own and joins the results. This is useful for removing members, as `Exclude` does. But it can surprise me: `T extends string ? true : false` gives `boolean` for `string | number`. If I want to check the union as a whole, I put both sides in square brackets.", "TypeScript Union-টি ভেঙে প্রতিটি সদস্য আলাদা করে যাচাই করে, তারপর ফলাফলগুলো জুড়ে দেয়। সদস্য বাদ দিতে এটি কাজে লাগে, যেমনটি `Exclude` করে। তবে মাঝে মাঝে অবাক হতে হয়: `string | number` দিলে `T extends string ? true : false` থেকে আসে `boolean`। পুরো Union একসঙ্গে যাচাই করতে চাইলে দুই পাশে `[ ]` বন্ধনী দিই।"],
    },
  ],
  "template-literal-types": [
    {
      q: ["What is a template literal type, and where is it useful?", "Template Literal Type কী, আর কোথায় কাজে লাগে?"],
      a: ["It is a type for texts that follow a pattern. I write it with backticks, as in JavaScript, but the parts are types. From two products and three sizes, TypeScript makes the six allowed stock codes. I use it for event names, stock codes or addresses of pages. A spelling mistake then shows up while I type.", "যেসব লেখা একটি নির্দিষ্ট ছাঁচ মেনে চলে, এটি সেগুলোর Type। JavaScript-এর মতোই Backtick দিয়ে লিখি, তবে অংশগুলো হয় Type। দুটি পণ্য ও তিনটি মাপ থেকে TypeScript মজুতের ছয়টি সঠিক কোড তৈরি করে। ঘটনার নাম, মজুতের কোড বা পৃষ্ঠার ঠিকানার জন্য এটি ব্যবহার করি। তখন লেখার সময়ই বানান ভুল ধরা পড়ে।"],
    },
    {
      q: ["What are the limits of template literal types?", "Template Literal Type-এর সীমাবদ্ধতা কী?"],
      a: ["They check only what TypeScript can see in my code. A text from a form is just a `string`, so I still have to check it while the program runs. The number of combinations is another limit. Several long unions together can give so many texts that TypeScript reports an error. I keep the unions small.", "TypeScript আমার কোডে যা দেখতে পায়, এগুলো শুধু সেটুকুই যাচাই করে। ফর্ম থেকে আসা লেখা শুধু একটি `string`, তাই প্রোগ্রাম চলার সময় সেটি আলাদা করে যাচাই করতে হয়। আরেকটি সীমা হলো মিলের সংখ্যা। কয়েকটি বড় Union একসঙ্গে জুড়লে এত লেখা তৈরি হয় যে TypeScript ত্রুটি দেখায়। তাই Union ছোট রাখি।"],
    },
  ],
  "branded-types": [
    {
      q: ["What problem do branded types solve?", "Branded Type কোন সমস্যার সমাধান করে?"],
      a: ["TypeScript looks at what a type contains, not at its name. So a user id and an order id are the same for it if both are a `string`. I could swap them in a call and see no error. With a brand, each id has its own mark in the type, and TypeScript refuses the wrong one.", "TypeScript নাম দেখে না, দেখে Type-এর ভেতরে কী আছে। তাই ব্যবহারকারীর id ও অর্ডারের id দুটিই `string` হলে তার কাছে এগুলো একই জিনিস। Function চালানোর সময় দুটি উল্টে দিলেও কোনো ত্রুটি দেখা যেত না। Brand দিলে প্রতিটি id-র Type-এ আলাদা চিহ্ন থাকে, আর TypeScript ভুলটি নেয় না।"],
    },
    {
      q: ["Does a brand slow the program down or change the data?", "Brand দিলে কি প্রোগ্রাম ধীর হয়, বা তথ্য বদলে যায়?"],
      a: ["No. The brand exists only in the type, and all types are removed before the code runs. The value is still a normal text, so I can save it or put it into JSON as before. The only real code is the function that checks the text once and returns it with `as OrderId`.", "না। Brand শুধু Type-এর ভেতরে থাকে, আর কোড চালানোর আগেই সব Type সরিয়ে ফেলা হয়। মানটি সাধারণ লেখাই থাকে, তাই আগের মতোই জমা রাখা বা JSON-এ লেখা যায়। আসল কোড বলতে শুধু সেই Function, যা লেখাটি একবার যাচাই করে `as OrderId` দিয়ে ফেরত দেয়।"],
    },
  ],
  satisfies: [
    {
      q: ["How does `satisfies` differ from a type annotation?", "Type Annotation-এর সঙ্গে `satisfies`-এর পার্থক্য কী?"],
      a: ["Both check the value. With an annotation, the variable then has the type that I wrote, and details are lost, such as the exact names in a `Record<string, Area>`. With `satisfies`, the value keeps its own type. I use `satisfies` for fixed settings, and an annotation when the value may change later.", "দুটিই মান যাচাই করে। Annotation দিলে এরপর Variable-টির Type হয় আমি যা লিখেছি তা-ই, আর কিছু তথ্য হারিয়ে যায়। যেমন `Record<string, Area>` লিখলে হুবহু নামগুলো আর জানা থাকে না। `satisfies` দিলে মানটির নিজের Type থাকে। নির্দিষ্ট সেটিংয়ের জন্য `satisfies` লিখি, আর মান পরে বদলাতে পারলে Annotation।"],
    },
    {
      q: ["Why is `as` more dangerous than `satisfies`?", "`satisfies`-এর চেয়ে `as` বেশি বিপজ্জনক কেন?"],
      a: ["With `as`, I tell TypeScript what to believe. It accepts an object even if a required property is missing, and the program fails later. `satisfies` really compares the value with the type and reports what is missing or misspelled. I use `as` only right after my own check, for example when I create a branded id.", "`as` লিখে আমি TypeScript-কে বলে দিই কী বিশ্বাস করতে হবে। দরকারি একটি Property না থাকলেও সে Object-টি মেনে নেয়, আর সমস্যা হয় পরে। `satisfies` সত্যিই মানটিকে Type-এর সঙ্গে মেলায়, আর কী বাদ পড়েছে বা কোন বানান ভুল তা জানায়। `as` লিখি শুধু নিজে যাচাই করার ঠিক পরে, যেমন Brand দেওয়া id তৈরির সময়।"],
    },
  ],
};
