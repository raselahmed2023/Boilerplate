export default {
  "nosql-document-model": [
    {
      q: ["What is a row of a SQL table called in MongoDB?", "SQL টেবিলের একটি সারিকে MongoDB-তে কী বলে?"],
      a: ["Document", "Collection", "Field"],
      why: ["A collection matches a table, and a field matches a column.", "Collection হলো টেবিলের মতো, আর Field হলো কলামের মতো।"],
    },
    {
      q: ["A bag has a `size`, but coasters have a `shape`. How do you store both in one MongoDB collection?", "ব্যাগের আছে `size`, কিন্তু কোস্টারের আছে `shape`। একই Collection-এ দুটি কীভাবে রাখবেন?"],
      a: [["Each document gets only its own field", "প্রতিটি Document-এ শুধু তার নিজের Field থাকবে"], ["Every document gets both of the fields", "প্রতিটি Document-এ দুটি Field-ই থাকবে"], ["Each kind of product gets its own server", "প্রতি ধরনের পণ্যের আলাদা সার্ভার থাকবে"]],
      why: ["Documents in one collection can have different fields, so nobody needs an empty one.", "একই Collection-এর Document-গুলোর Field আলাদা হতে পারে, তাই কোথাও খালি Field রাখতে হয় না।"],
    },
    {
      q: ["MongoDB accepts almost any document. Why should you still decide on the fields first?", "MongoDB প্রায় যেকোনো Document গ্রহণ করে। তবু আগে Field ঠিক করে নেওয়া উচিত কেন?"],
      a: [["Otherwise `price` and `Price` may both be stored", "নইলে `price` ও `Price` দুটিই জমা হতে পারে"], ["Otherwise MongoDB stores every value as text", "নইলে MongoDB সব মান লেখা হিসেবে রাখবে"], ["Otherwise a document can't contain a list", "নইলে Document-এ তালিকা রাখা যাবে না"]],
      why: ["Then half of your searches miss them. A schema makes every part of the app use the same names.", "তখন খোঁজার সময় অর্ধেক তথ্য বাদ পড়ে। Schema থাকলে অ্যাপের সব অংশ একই নাম ব্যবহার করে।"],
    },
  ],
  "bson-vs-json": [
    {
      q: ["How should you store a date?", "তারিখ কীভাবে রাখা উচিত?"],
      a: [["As a real `Date`", "আসল `Date` হিসেবে"], ['As text, such as `"22/12/2026"`', '`"22/12/2026"`-এর মতো লেখা হিসেবে'], ["As an `ObjectId`", "`ObjectId` হিসেবে"]],
      why: ["Text sorts by its first characters and not by time. BSON has a real date type.", "লেখা সাজানো হয় প্রথম অক্ষর ধরে, সময় ধরে নয়। BSON-এ আসল Date আছে।"],
    },
    {
      q: ["You turn an order with a real `Date` into JSON and read it back. What is `typeof order.placedAt` now?", "আসল `Date` থাকা একটি অর্ডার JSON বানিয়ে আবার পড়লেন। এখন `typeof order.placedAt` কী হবে?"],
      a: ['`"string"`', '`"object"`', '`"number"`'],
      why: ["JSON has no type for dates, so the date comes back as text. BSON keeps it as a real date.", "JSON-এ তারিখের কোনো ধরন নেই, তাই তারিখ ফেরে লেখা হয়ে। BSON একে আসল তারিখ হিসেবেই রাখে।"],
    },
    {
      q: ["You save a document and forget the `_id`. What happens?", "একটি Document জমা দিলেন, কিন্তু `_id` দিতে ভুলে গেলেন। কী হবে?"],
      a: [["An `ObjectId` is created for you", "একটি `ObjectId` নিজে থেকেই তৈরি হবে"], ["The document is refused with an error", "ত্রুটি দেখিয়ে Document ফিরিয়ে দেওয়া হবে"], ["The document is stored without an id", "আইডি ছাড়াই Document জমা হবে"]],
      why: ["Every document needs an `_id`, so MongoDB never stores one without it.", "প্রতিটি Document-এ `_id` থাকতেই হয়, তাই এটি ছাড়া কিছু জমা হয় না।"],
    },
  ],
  "collections-crud": [
    {
      q: ["Two customers buy at the same moment. How do you lower the stock safely?", "দুজন একই মুহূর্তে কিনছেন। মজুত নিরাপদে কমাবেন কীভাবে?"],
      a: ["`$inc: { stock: -1 }`", ["Read it, subtract 1 and save", "পড়ে, ১ কমিয়ে আবার জমা করে"], "`$set: { stock: 1 }`"],
      why: ["`$inc` is one step in the database, so no change gets lost.", "`$inc` ডেটাবেসে এক ধাপেই হয়, তাই কোনো পরিবর্তন হারায় না।"],
    },
    {
      q: ['What does `Product.updateOne({ slug: "coasters" }, { $set: { price: 350 } })` do?', '`Product.updateOne({ slug: "coasters" }, { $set: { price: 350 } })` কী করে?'],
      a: [["It makes the price of the coasters 350", "কোস্টারের দাম ৩৫০ করে দেয়"], ["It adds 350 to the price of the coasters", "কোস্টারের দামের সঙ্গে ৩৫০ যোগ করে"], ["It makes the price of all products 350", "সব পণ্যের দাম ৩৫০ করে দেয়"]],
      why: ["The filter picks the product, and `$set` replaces the value. To add to a number, use `$inc`.", "Filter পণ্যটি বেছে নেয়, আর `$set` নতুন মান বসায়। সংখ্যার সঙ্গে যোগ করতে লাগে `$inc`।"],
    },
    {
      q: ['You change a price with `findOneAndUpdate`, but the answer shows the old price. What did you forget?', '`findOneAndUpdate` দিয়ে দাম বদলালেন, কিন্তু উত্তরে পুরোনো দাম দেখাচ্ছে। কী বাদ পড়েছে?'],
      a: ['`returnDocument: "after"`', "`runValidators: true`", "`.lean()`"],
      why: ["The new price is saved, but without this option you get the document as it was before.", "নতুন দাম ঠিকই জমা হয়েছে। তবে এটি না দিলে বদলানোর আগের Document ফেরত আসে।"],
    },
  ],
  "connection-handling": [
    {
      q: ["When should an app connect to MongoDB?", "App কখন MongoDB-র সঙ্গে সংযোগ করবে?"],
      a: [["Once, when it starts", "একবার, চালু হওয়ার সময়"], ["In every request", "প্রতিটি অনুরোধে"], ["Before every query", "প্রতিটি Query-র আগে"]],
      why: ["The pool then lends open connections to your queries.", "এরপর Pool খোলা সংযোগগুলো Query-কে ধার দেয়।"],
    },
    {
      q: ["The database can't be reached. What does `serverSelectionTimeoutMS: 5000` change?", "ডেটাবেসে পৌঁছানো যাচ্ছে না। `serverSelectionTimeoutMS: 5000` দিলে কী বদলায়?"],
      a: [["You see an error after 5 seconds", "৫ সেকেন্ড পরেই ত্রুটি দেখা যায়"], ["The app tries again 5,000 times", "অ্যাপ ৫,০০০ বার আবার চেষ্টা করে"], ["Each query may run for 5 seconds", "প্রতিটি Query ৫ সেকেন্ড চলতে পারে"]],
      why: ["The number is in milliseconds. Without it, you would wait about thirty seconds for the same error.", "সংখ্যাটি মিলিসেকেন্ডে। এটি না দিলে একই ত্রুটির জন্য প্রায় ত্রিশ সেকেন্ড অপেক্ষা করতে হতো।"],
    },
    {
      q: ["Where do you write the address of the database, and why?", "ডেটাবেসের ঠিকানা কোথায় লিখবেন, আর কেন?"],
      a: [["In `.env`, because it can contain a password", "`.env` ফাইলে, কারণ এতে পাসওয়ার্ড থাকতে পারে"], ["In the code, because every file needs to see it", "কোডে, কারণ সব ফাইলের এটি দেখা দরকার"], ["In the schema, because the models depend on it", "Schema-তে, কারণ Model এর ওপর নির্ভর করে"]],
      why: ["Other people can read your code. A password in it would open the database to all of them.", "আপনার কোড অন্যরাও পড়তে পারেন। তাতে পাসওয়ার্ড থাকলে সবার জন্যই ডেটাবেস খুলে যায়।"],
    },
  ],
  "pagination-filtering": [
    {
      q: ['A visitor sends `{"$ne": null}` as a category. How do you stay safe?', 'একজন দর্শক বিভাগের জায়গায় `{"$ne": null}` পাঠালেন। নিরাপদ থাকবেন কীভাবে?'],
      a: [["Turn the input into text first", "আগে মানটিকে লেখায় বদলে নিয়ে"], ["Use `limit`", "`limit` ব্যবহার করে"], ["Add an index", "Index যোগ করে"]],
      why: ["With `String(category)`, it is only a strange name and no longer an operator.", "`String(category)` লিখলে এটি শুধু অদ্ভুত একটি নাম হয়ে যায়, আর Operator থাকে না।"],
    },
    {
      q: ["A page shows 10 products. What do you write for page 4?", "এক পাতায় ১০টি পণ্য দেখানো হয়। চতুর্থ পাতার জন্য কী লিখবেন?"],
      a: ["`.skip(30).limit(10)`", "`.skip(40).limit(10)`", "`.skip(4).limit(10)`"],
      why: ["The first three pages hold 30 products, so jump over exactly those.", "প্রথম তিন পাতায় আছে ৩০টি পণ্য, তাই ঠিক সেগুলোই বাদ দিতে হবে।"],
    },
    {
      q: ["Why do you sort by `{ price: 1, _id: 1 }` and not only by the price?", "শুধু দাম ধরে না সাজিয়ে `{ price: 1, _id: 1 }` দিয়ে সাজানো হয় কেন?"],
      a: [["Products with the same price keep a fixed order", "সমান দামের পণ্যগুলোর ক্রম ঠিক থাকে"], ["Products with a high price come first in the list", "বেশি দামের পণ্য তালিকায় আগে আসে"], ["Products without a price are left out of the list", "দাম ছাড়া পণ্য তালিকা থেকে বাদ পড়ে"]],
      why: ["Without a fixed order, the same product can appear on two pages, and another one on none.", "ক্রম ঠিক না থাকলে একই পণ্য দুই পাতায় আসতে পারে, আবার কোনোটি একেবারেই বাদ পড়তে পারে।"],
    },
  ],
  "embedding-vs-referencing": [
    {
      q: ["When do you embed data in a document?", "কখন তথ্য Document-এর ভেতরেই রাখবেন?"],
      a: [["When you always read both together and the list stays short", "যখন দুটি সব সময় একসঙ্গে পড়েন, আর তালিকা ছোট থাকে"], ["When the list can grow without end", "যখন তালিকা অসীম বাড়তে পারে"], ["When many documents share it", "যখন অনেক Document একই তথ্য ব্যবহার করে"]],
      why: ["In the other two cases, store only the `_id`.", "বাকি দুই ক্ষেত্রে শুধু `_id` রাখুন।"],
    },
    {
      q: ["A popular product can get thousands of reviews. Where do you store them?", "জনপ্রিয় একটি পণ্যে হাজার হাজার মতামত আসতে পারে। সেগুলো কোথায় রাখবেন?"],
      a: [["In their own collection, with the product's `_id`", "আলাদা Collection-এ, পণ্যের `_id` সহ"], ["In a list inside the document of the product", "পণ্যের Document-এর ভেতরে একটি তালিকায়"], ["In one large document with all reviews of the shop", "দোকানের সব মতামত নিয়ে একটি বড় Document-এ"]],
      why: ["A list that grows without end makes the document larger and larger, and 16 MB is the limit.", "যে তালিকা বাড়তেই থাকে, তা Document-কে বড় করতেই থাকে। অথচ সর্বোচ্চ সীমা ১৬ MB।"],
    },
    {
      q: ["An order line stores the `_id` of the product and also a copy of its price. Why the copy?", "অর্ডারের লাইনে পণ্যের `_id` আছে, আবার দামের একটি অনুলিপিও আছে। অনুলিপিটি কেন?"],
      a: [["The order must keep the price of that day", "অর্ডারে সেই দিনের দামটিই থাকতে হবে"], ["The order can't be linked to a product", "অর্ডারকে পণ্যের সঙ্গে যুক্ত করা যায় না"], ["The price must change with the product", "পণ্যের সঙ্গে দামটিও বদলাতে হবে"]],
      why: ["If the shop raises its prices later, an old order must still show what the customer paid.", "পরে দোকান দাম বাড়ালেও পুরোনো অর্ডারে ক্রেতা যা দিয়েছেন, সেটিই থাকা দরকার।"],
    },
  ],
  "schema-validation": [
    {
      q: ["`updateOne` saves a negative price, although the schema has `min: 0`. Why?", "Schema-তে `min: 0` আছে, তবু `updateOne` ঋণাত্মক দাম জমা করল। কেন?"],
      a: [["`runValidators: true` is missing", "`runValidators: true` দেওয়া হয়নি"], ["`min` works only for dates", "`min` শুধু তারিখের জন্য"], ["MongoDB has no numbers", "MongoDB-তে সংখ্যা নেই"]],
      why: ["Mongoose checks `create` and `save` by itself, but not updates.", "Mongoose নিজে থেকে `create` ও `save` যাচাই করে, Update নয়।"],
    },
    {
      q: ["The `enum` of `category` allows only bags, home and kitchen. You create a product with the category `toys`. What happens?", "`category`-র `enum`-এ আছে শুধু bags, home ও kitchen। বিভাগ `toys` দিয়ে একটি পণ্য তৈরি করলেন। কী হবে?"],
      a: [["You get a `ValidationError`", "একটি `ValidationError` আসবে"], ["The new category is added", "নতুন বিভাগটি যোগ হয়ে যাবে"], ["The product gets no category", "পণ্যটি বিভাগ ছাড়াই জমা হবে"]],
      why: ["`enum` lists the values that are allowed. Mongoose checks this before it saves, so nothing is stored.", "`enum`-এ অনুমোদিত মানগুলো লেখা থাকে। জমা দেওয়ার আগেই Mongoose তা যাচাই করে, তাই কিছুই জমা হয় না।"],
    },
    {
      q: ["Two programs write to the same collection, and only one of them uses Mongoose. How do you check both?", "দুটি প্রোগ্রাম একই Collection-এ তথ্য লেখে, কিন্তু Mongoose ব্যবহার করে শুধু একটি। দুটিকেই যাচাই করবেন কীভাবে?"],
      a: [["With a `$jsonSchema` rule on the collection", "Collection-এ `$jsonSchema` নিয়ম বসিয়ে"], ["With more rules in the Mongoose schema", "Mongoose-এর Schema-তে আরও নিয়ম দিয়ে"], ["With `runValidators: true` in each update", "প্রতিটি পরিবর্তনে `runValidators: true` দিয়ে"]],
      why: ["Mongoose checks only inside its own app. A rule on the collection is checked by MongoDB itself.", "Mongoose শুধু নিজের অ্যাপের ভেতরে যাচাই করে। Collection-এর নিয়ম যাচাই করে MongoDB নিজেই।"],
    },
  ],
  "indexing-performance": [
    {
      q: ["Which search can use the index `{ category: 1, price: 1 }` best?", "`{ category: 1, price: 1 }` Index কোন খোঁজায় সবচেয়ে কাজে লাগে?"],
      a: [["By category and price", "বিভাগ ও দাম দিয়ে"], ["By price only", "শুধু দাম দিয়ে"], ["By name", "নাম দিয়ে"]],
      why: ["A compound index is sorted by its first field, so a search has to begin with it.", "Compound Index প্রথম ঘর ধরে সাজানো থাকে, তাই খোঁজাও সেখান থেকে শুরু হতে হয়।"],
    },
    {
      q: ["`explain()` shows `COLLSCAN` for your search by name. What does this tell you?", "নাম দিয়ে খোঁজায় `explain()` দেখাল `COLLSCAN`। এর মানে কী?"],
      a: [["MongoDB read every document", "MongoDB সব Document পড়েছে"], ["MongoDB used the best index", "MongoDB সেরা Index ব্যবহার করেছে"], ["MongoDB found no documents", "MongoDB কোনো Document পায়নি"]],
      why: ["No index covers names, so MongoDB had to look at everything. With an index you would see `IXSCAN`.", "নামের জন্য কোনো Index নেই, তাই সবকিছু পড়তে হয়েছে। Index থাকলে দেখা যেত `IXSCAN`।"],
    },
    {
      q: ["The `slug` is `unique`, and you save a second product with the same one. What do you get?", "`slug`-এ `unique` দেওয়া আছে, তবু একই মান দিয়ে দ্বিতীয় একটি পণ্য জমা দিলেন। কী পাবেন?"],
      a: [["An error with the code `11000`", "`11000` কোডের একটি ত্রুটি"], ["An error called `ValidationError`", "`ValidationError` নামের একটি ত্রুটি"], ["No error, and the first is replaced", "ত্রুটি নেই, প্রথমটি বদলে যাবে"]],
      why: ["`unique` is an index, so the database refuses the product, not Mongoose. Handle this error separately.", "`unique` আসলে একটি Index, তাই পণ্যটি ফিরিয়ে দেয় ডেটাবেস, Mongoose নয়। এই ত্রুটি আলাদাভাবে সামলান।"],
    },
  ],
  "aggregation-pipeline": [
    {
      q: ["Which stage adds up the sales of each product?", "প্রতিটি পণ্যের বিক্রি যোগ করে কোন Stage?"],
      a: ["`$group`", "`$match`", "`$unwind`"],
      why: ["`$match` filters, `$unwind` splits lists, and `$group` collects and adds.", "`$match` বাছে, `$unwind` তালিকা ভাঙে, আর `$group` দল করে যোগ করে।"],
    },
    {
      q: ['An order has 3 items. What does `{ $unwind: "$items" }` make of it?', 'একটি অর্ডারে ৩টি পণ্য আছে। `{ $unwind: "$items" }` তা থেকে কী তৈরি করে?'],
      a: [["3 documents with one item each", "৩টি Document, প্রতিটিতে একটি পণ্য"], ["1 document with the number 3", "১টি Document, যাতে ৩ সংখ্যাটি আছে"], ["1 document without any items", "১টি Document, যাতে কোনো পণ্য নেই"]],
      why: ["After that, `$group` can add up the items of all orders product by product.", "এরপর `$group` সব অর্ডারের পণ্যগুলো আলাদা আলাদা করে যোগ করতে পারে।"],
    },
    {
      q: ["Why do you put `$match` at the start of the pipeline?", "Pipeline-এর শুরুতেই `$match` রাখা হয় কেন?"],
      a: [["The later stages have less to do", "পরের ধাপগুলোর কাজ কমে যায়"], ["The other stages need its result", "অন্য ধাপগুলো এটি ছাড়া চলে না"], ["The results are then sorted", "ফলাফল তখন সাজানো থাকে"]],
      why: ["Documents that you don't need are left out early. At the start, `$match` can also use an index.", "অপ্রয়োজনীয় Document শুরুতেই বাদ পড়ে। শুরুতে থাকলে `$match` একটি Index-ও ব্যবহার করতে পারে।"],
    },
  ],
  transactions: [
    {
      q: ["One query inside a transaction has no `{ session }`. What happens when the rest is undone?", "Transaction-এর একটি Query-তে `{ session }` নেই। বাকিগুলো বাতিল হলে কী হবে?"],
      a: [["Its change stays saved", "তার পরিবর্তন জমা থেকে যাবে"], ["It is undone too", "সেটিও বাতিল হবে"], ["The server stops", "সার্ভার থেমে যাবে"]],
      why: ["Without the session, the query runs outside the transaction.", "Session না দিলে Query-টি Transaction-এর বাইরে চলে।"],
    },
    {
      q: ["The second product of an order is sold out, so the transaction fails. What happens to the stock of the first product?", "অর্ডারের দ্বিতীয় পণ্যটি শেষ, তাই Transaction ব্যর্থ হলো। প্রথম পণ্যের মজুতের কী হবে?"],
      a: [["It goes back to what it was", "আগের অবস্থায় ফিরে যাবে"], ["It stays lower than before", "আগের চেয়ে কমই থেকে যাবে"], ["It is set to 0 as well", "সেটিও শূন্য হয়ে যাবে"]],
      why: ["All changes in a transaction succeed or fail together, so nothing is left half done.", "Transaction-এর সব পরিবর্তন একসঙ্গে সফল বা বাতিল হয়, তাই কিছুই অর্ধেক হয়ে থাকে না।"],
    },
    {
      q: ["Why shouldn't you send an email from inside the transaction function?", "Transaction-এর Function-এর ভেতর থেকে ইমেইল পাঠানো উচিত নয় কেন?"],
      a: [["The function may run more than once", "Function-টি একাধিকবার চলতে পারে"], ["The function can't use the network", "Function-টি নেটওয়ার্ক ব্যবহার করতে পারে না"], ["The function has no customer data", "Function-টিতে ক্রেতার তথ্য থাকে না"]],
      why: ["When two orders collide, MongoDB may start it again. The customer would then get the email twice.", "দুটি অর্ডারে সংঘাত হলে MongoDB এটি আবার চালাতে পারে। তখন ক্রেতা একই ইমেইল দুবার পাবেন।"],
    },
  ],
  "compound-indexes": [
    {
      q: ["`find({ status: \"shipped\", total: { $gte: 5000 } }).sort({ createdAt: -1 })` Which index fits best?", "`find({ status: \"shipped\", total: { $gte: 5000 } }).sort({ createdAt: -1 })` এর জন্য কোন Index সবচেয়ে মানানসই?"],
      a: ["`{ status: 1, createdAt: -1, total: 1 }`", "`{ status: 1, total: 1, createdAt: -1 }`", "`{ total: 1, createdAt: -1, status: 1 }`"],
      why: ["Equality, sort, range. If `total` stands before `createdAt`, MongoDB has to sort in memory.", "Equality, Sort, Range। `createdAt`-এর আগে `total` থাকলে MongoDB-কে মেমোরিতে সাজাতে হয়।"],
    },
    {
      q: ["`explain(\"executionStats\")` shows `totalDocsExamined: 0`, but 42 results. How is this possible?", "`explain(\"executionStats\")` দেখাচ্ছে `totalDocsExamined: 0`, অথচ ফলাফল ৪২টি। কীভাবে সম্ভব?"],
      a: [["Everything needed was in the index", "দরকারি সবকিছু Index-এই ছিল"], ["The results came from an earlier query", "ফলাফল এসেছে আগের একটি Query থেকে"], ["The collection was read from the end", "Collection-টি শেষ দিক থেকে পড়া হয়েছে"]],
      why: ["This is a covered query. MongoDB answers from the index and doesn't open any document.", "এটি Covered Query। MongoDB Index থেকেই উত্তর দেয়, কোনো Document খোলে না।"],
    },
    {
      q: ["You have separate indexes on `status`, on `createdAt` and on `total`. How does a query with all three fields use them?", "`status`, `createdAt` ও `total`-এর তিনটি আলাদা Index আছে। তিনটি Field-ই আছে এমন Query সেগুলো কীভাবে ব্যবহার করে?"],
      a: [["It normally uses only one of them", "সাধারণত একটিই ব্যবহার করে"], ["It joins them into a compound index", "সেগুলো জুড়ে একটি Compound Index বানায়"], ["It always uses all three in order", "সব সময় পরপর তিনটিই ব্যবহার করে"]],
      why: ["The other two only cost space and time when you write. One compound index serves the whole query.", "বাকি দুটি শুধু জায়গা নেয় আর লেখার সময় বাড়ায়। একটি Compound Index-ই পুরো Query-র কাজে লাগে।"],
    },
  ],
  "advanced-aggregation": [
    {
      q: ["You want the revenue of each day and, next to it, the total up to that day. Which stage adds the second value?", "প্রতিদিনের বিক্রি আর তার পাশে সেদিন পর্যন্ত মোট বিক্রি দেখাতে চান। দ্বিতীয় মানটি যোগ করবে কোন ধাপ?"],
      a: ["`$setWindowFields`", "`$group`", "`$facet`"],
      why: ["It keeps one document for each day and adds the running total to it. A second `$group` would merge the days.", "এটি প্রতিটি দিনের Document রেখে দিয়ে তাতে এ পর্যন্ত মোট যোগ করে। আরেকটি `$group` দিনগুলোকেই এক করে ফেলত।"],
    },
    {
      q: ["`$lookup` with `as: \"product\"` finds exactly one product. What is in the field `product`?", "`as: \"product\"` দিয়ে `$lookup` ঠিক একটি পণ্য পেল। `product` Field-এ কী থাকবে?"],
      a: [["A list with one product", "একটি পণ্যের তালিকা"], ["The product itself", "পণ্যটি নিজেই"], ["The `_id` of the product", "পণ্যটির `_id`"]],
      why: ["The result is always a list. `{ $first: \"$product.stock\" }` takes the value out of it.", "ফলাফল সব সময় তালিকা। `{ $first: \"$product.stock\" }` দিয়ে তার ভেতর থেকে মানটি নেওয়া যায়।"],
    },
    {
      q: ["A page shows ten products and the number of all matches. What does `$facet` help with?", "একটি পাতায় দশটি পণ্য আর মোট কয়টি মিলেছে তা দেখানো হয়। এখানে `$facet` কী কাজে লাগে?"],
      a: [["Both answers come from one query", "দুটি উত্তরই আসে এক Query থেকে"], ["Both answers come without an index", "দুটি উত্তরই আসে Index ছাড়া"], ["Both answers come as one number", "দুটি উত্তরই আসে একটি সংখ্যা হয়ে"]],
      why: ["One pipeline inside `$facet` takes the page, the other one counts. Both get the same documents.", "`$facet`-এর ভেতরে একটি Pipeline পাতাটি নেয়, অন্যটি গোনে। দুটিই একই Document-গুলো পায়।"],
    },
  ],
  "change-streams": [
    {
      q: ["Your program was off for ten minutes. How does it get the changes from that time?", "আপনার প্রোগ্রাম দশ মিনিট বন্ধ ছিল। ওই সময়ের পরিবর্তনগুলো কীভাবে পাবে?"],
      a: [["With the last resume token that it saved", "জমা রাখা শেষ Resume Token দিয়ে"], ["With a second change stream on the same collection", "একই Collection-এ দ্বিতীয় একটি Change Stream খুলে"], ["With `fullDocument: \"updateLookup\"`", "`fullDocument: \"updateLookup\"` দিয়ে"]],
      why: ["`resumeAfter` continues behind that event. It works as long as the oplog still holds the changes.", "`resumeAfter` ওই খবরের পর থেকে শুরু করে। Oplog-এ পরিবর্তনগুলো থাকা পর্যন্ত এটি কাজ করে।"],
    },
    {
      q: ["`Product.watch()` gives an error on a single MongoDB server that isn't a replica set. Why?", "Replica Set নয় এমন একটিমাত্র MongoDB সার্ভারে `Product.watch()` ত্রুটি দেয়। কেন?"],
      a: [["Change streams read the oplog, which is missing there", "Change Stream পড়ে Oplog, যা সেখানে নেই"], ["Change streams need a database with three collections", "Change Stream-এর জন্য অন্তত তিনটি Collection লাগে"], ["Change streams work in the browser, not in Node.js", "Change Stream চলে ব্রাউজারে, Node.js-এ নয়"]],
      why: ["The oplog exists so that servers can copy changes from each other. One server can be a replica set of its own.", "সার্ভারগুলো যাতে একে অপরের পরিবর্তন কপি করতে পারে, সে জন্যই Oplog। একটিমাত্র সার্ভারও Replica Set হতে পারে।"],
    },
    {
      q: ["Three copies of your app each open the same change stream and send an email. How many emails does one event cause?", "আপনার অ্যাপের তিনটি কপি একই Change Stream খুলে ইমেইল পাঠায়। একটি ঘটনায় কয়টি ইমেইল যাবে?"],
      a: [["3", "৩টি"], ["1", "১টি"], ["0", "০টি"]],
      why: ["Every open stream gets every event. Let one program listen, or save which events are done.", "খোলা প্রতিটি Stream সব খবরই পায়। একটি প্রোগ্রামকে শুনতে দিন, অথবা কোন কাজ শেষ তা জমা রাখুন।"],
    },
  ],
  "replication-and-concerns": [
    {
      q: ["What does `writeConcern: { w: \"majority\" }` wait for?", "`writeConcern: { w: \"majority\" }` কিসের জন্য অপেক্ষা করে?"],
      a: [["More than half of the servers have the change", "অর্ধেকের বেশি সার্ভারে পরিবর্তনটি পৌঁছানোর জন্য"], ["Every single server has the change", "প্রতিটি সার্ভারে পরিবর্তনটি পৌঁছানোর জন্য"], ["Most of the customers have seen the change", "বেশির ভাগ ক্রেতা পরিবর্তনটি দেখার জন্য"]],
      why: ["Then the change survives, even if the primary fails right after it.", "তাহলে ঠিক এর পরেই Primary নষ্ট হলেও পরিবর্তনটি টিকে থাকে।"],
    },
    {
      q: ["Saving an order ends with a `MongoWriteConcernError` after two seconds. What do you know?", "একটি অর্ডার জমা দিতে গিয়ে দুই সেকেন্ড পর এল `MongoWriteConcernError`। এ থেকে কী বোঝা যায়?"],
      a: [["The order may well be saved", "অর্ডারটি জমা হয়ে থাকতে পারে"], ["The order was surely undone", "অর্ডারটি নিশ্চয়ই বাতিল হয়েছে"], ["The order had invalid fields", "অর্ডারের কোনো Field ভুল ছিল"]],
      why: ["Only the waiting ended. The primary already has the change, so look before you save it a second time.", "শেষ হয়েছে শুধু অপেক্ষা। Primary-তে পরিবর্তনটি আছে, তাই আবার জমা দেওয়ার আগে দেখে নিন।"],
    },
    {
      q: ["A customer pays and then opens the order page. Why shouldn't this page read with `secondaryPreferred`?", "ক্রেতা টাকা দিয়ে সঙ্গে সঙ্গে অর্ডারের পাতাটি খুললেন। এই পাতায় `secondaryPreferred` দিয়ে পড়া ঠিক নয় কেন?"],
      a: [["The secondary may not have the payment yet", "Secondary-তে টাকা দেওয়ার তথ্য তখনো না-ও থাকতে পারে"], ["The secondary can't answer any reads", "Secondary কোনো পড়ার অনুরোধের উত্তর দিতে পারে না"], ["The secondary would delete the payment", "Secondary টাকা দেওয়ার তথ্য মুছে ফেলবে"]],
      why: ["Secondaries copy a moment later. That is fine for a report, but not for something that was just changed.", "Secondary একটু পরে কপি করে। প্রতিবেদনের জন্য তা ঠিক আছে, কিন্তু এইমাত্র বদলানো তথ্যের জন্য নয়।"],
    },
  ],
  sharding: [
    {
      q: ["When does a shop need sharding?", "একটি দোকানের কখন Sharding লাগে?"],
      a: [["When one server can't do the work any more", "যখন একটি সার্ভারে আর কাজ কুলায় না"], ["When the data must survive a broken server", "যখন সার্ভার নষ্ট হলেও তথ্য রক্ষা করতে হয়"], ["When a collection has more than one index", "যখন কোনো Collection-এ একাধিক Index থাকে"]],
      why: ["For safety against a broken server, a replica set is enough. Try better indexes before you use shards.", "সার্ভার নষ্ট হওয়া থেকে বাঁচতে Replica Set-ই যথেষ্ট। Sharding-এর আগে ভালো Index দিয়ে চেষ্টা করুন।"],
    },
    {
      q: ["The shard key is `createdAt`. Where do today's new orders go?", "Shard Key হলো `createdAt`। আজকের নতুন অর্ডারগুলো কোথায় যাবে?"],
      a: [["All to the same shard", "সবগুলো একই Shard-এ"], ["Evenly to all shards", "সমান ভাগে সব Shard-এ"], ["To the emptiest shard", "সবচেয়ে খালি Shard-এ"]],
      why: ["The latest dates belong to one range, and one shard holds it. The other shards have nothing to do.", "সবচেয়ে নতুন তারিখগুলো একই সীমার মধ্যে পড়ে, আর সেটি থাকে একটি Shard-এ। বাকিগুলো বসে থাকে।"],
    },
    {
      q: ["The shard key begins with `customer.phone`. Which query has to ask every shard?", "Shard Key শুরু হয়েছে `customer.phone` দিয়ে। কোন Query-তে সব Shard-কে জিজ্ঞেস করতে হবে?"],
      a: ["`find({ status: \"pending\" })`", "`find({ \"customer.phone\": \"01712345678\" })`", "`find({ \"customer.phone\": \"01712345678\", status: \"pending\" })`"],
      why: ["Without the beginning of the key, `mongos` can't know where the documents are.", "Shard Key-র শুরুর অংশ না থাকলে Document-গুলো কোথায় আছে, `mongos` তা জানতে পারে না।"],
    },
  ],
};
