// Oral exam questions for each lesson, with an answer to say aloud.
export default {
  "nosql-document-model": [
    {
      q: ["What is MongoDB, and how does it differ from a SQL database?", "MongoDB কী, আর SQL ডেটাবেসের সঙ্গে এর পার্থক্য কোথায়?"],
      a: [
        "MongoDB is a NoSQL database that stores documents instead of rows. A document has named fields, and a field can hold a list or another document. In a SQL table, all rows have the same columns, but two documents in one collection can have different fields.",
        "MongoDB একটি NoSQL ডেটাবেস, যেখানে সারির বদলে Document রাখা হয়। একটি Document-এ নামসহ Field থাকে, আর Field-এর ভেতরে তালিকা বা আরেকটি Document-ও রাখা যায়। SQL টেবিলে সব সারির কলাম একই, কিন্তু একই Collection-এর দুটি Document-এর Field আলাদা হতে পারে।",
      ],
    },
    {
      q: ["When would you choose a SQL database instead of MongoDB?", "কখন MongoDB-র বদলে SQL ডেটাবেস বেছে নেবেন?"],
      a: [
        "I would choose SQL when the data has many links in all directions, for example students, courses, teachers and payments. Joins and foreign keys are made for that. MongoDB fits better when data that belongs together is also read together, such as a product with its details.",
        "তথ্যগুলোর মধ্যে চারদিকে অনেক সম্পর্ক থাকলে SQL বেছে নেব, যেমন শিক্ষার্থী, কোর্স, শিক্ষক ও পেমেন্ট। Join ও Foreign Key এ কাজের জন্যই তৈরি। আর যেসব তথ্য একসঙ্গেই পড়া হয়, যেমন বিবরণসহ একটি পণ্য, সেখানে MongoDB বেশি মানায়।",
      ],
    },
  ],
  "bson-vs-json": [
    {
      q: ["What is BSON, and why does MongoDB use it instead of JSON?", "BSON কী, আর MongoDB JSON-এর বদলে এটি ব্যবহার করে কেন?"],
      a: [
        "BSON is the binary format in which MongoDB stores documents. I write something that looks like JSON, but BSON knows more types, such as `Date`, `ObjectId` and `Decimal128`. In JSON, a date would only be text.",
        "BSON একটি Binary বিন্যাস, যাতে MongoDB Document জমা রাখে। আমরা JSON-এর মতোই লিখি, তবে BSON-এ তথ্যের ধরন আরও বেশি, যেমন `Date`, `ObjectId` ও `Decimal128`। JSON-এ তারিখ কেবল লেখা হিসেবেই থাকত।",
      ],
    },
    {
      q: ["What is an `ObjectId`, and can you use your own value as the `_id`?", "`ObjectId` কী, আর `_id` হিসেবে কি নিজের কোনো মান দেওয়া যায়?"],
      a: [
        "An `ObjectId` is a unique value that is created when I don't give an `_id` myself. It starts with the time when it was made, so newer documents usually have larger ids. I can use my own value instead, as long as no other document in the collection has the same one.",
        "নিজে `_id` না দিলে যে অনন্য মানটি তৈরি হয়, সেটিই `ObjectId`। এর শুরুতে থাকে তৈরির সময়, তাই নতুন Document-এর আইডি সাধারণত বড় হয়। চাইলে নিজের মানও দেওয়া যায়, তবে একই Collection-এর অন্য কোনো Document-এ সেই মান থাকা চলবে না।",
      ],
    },
  ],
  "collections-crud": [
    {
      q: ["What does CRUD stand for, and how do you do it with Mongoose?", "CRUD মানে কী, আর Mongoose দিয়ে তা কীভাবে করবেন?"],
      a: [
        "CRUD stands for create, read, update and delete. With Mongoose I use `Product.create`, `Product.find`, `Product.updateOne` and `Product.deleteOne`. For all except creating, a filter such as `{ slug: \"tote-bag\" }` says which documents I mean.",
        "CRUD মানে তৈরি করা, পড়া, বদলানো ও মুছে ফেলা। Mongoose-এ এর জন্য আছে `Product.create`, `Product.find`, `Product.updateOne` ও `Product.deleteOne`। তৈরি করা ছাড়া বাকিগুলোতে `{ slug: \"tote-bag\" }`-এর মতো Filter দিয়ে বলে দিতে হয় কোন Document-এর কথা হচ্ছে।",
      ],
    },
    {
      q: ["What does `lean()` do, and when shouldn't you use it?", "`lean()` কী করে, আর কখন এটি ব্যবহার করবেন না?"],
      a: [
        "With `lean()`, Mongoose returns a plain object instead of a full Mongoose document. That is faster when I only want to read. I leave it out when I want to change the document and call `save()`, because a plain object doesn't have this method.",
        "`lean()` দিলে Mongoose তার পূর্ণাঙ্গ Document-এর বদলে একটি সাধারণ Object দেয়। শুধু পড়ার কাজে এটি দ্রুততর। তবে Document বদলে `save()` চালাতে চাইলে এটি দিই না, কারণ সাধারণ Object-এ এই Method নেই।",
      ],
    },
  ],
  "connection-handling": [
    {
      q: ["What is a connection pool?", "Connection Pool কী?"],
      a: [
        "A pool is a group of open connections that the app keeps ready. Opening a connection takes time, so a query borrows one from the pool and gives it back afterwards. With Mongoose, I only connect once when the app starts, and it takes care of the pool.",
        "Pool হলো কয়েকটি খোলা Connection, যা অ্যাপ প্রস্তুত রাখে। নতুন Connection খুলতে সময় লাগে, তাই Query একটি Pool থেকে ধার নেয় এবং কাজ শেষে ফেরত দেয়। Mongoose-এ অ্যাপ চালু হওয়ার সময় একবার সংযোগ করলেই হয়, Pool সে নিজেই সামলায়।",
      ],
    },
    {
      q: ["What happens if an app opens a new connection in every request?", "প্রতিটি অনুরোধে নতুন Connection খুললে কী হয়?"],
      a: [
        "Every request gets slower, because it has to wait for the connection first. When many visitors come at once, the server reaches its limit and refuses new connections. So I connect at the start and disconnect only when the app stops.",
        "প্রতিটি অনুরোধ ধীর হয়ে যায়, কারণ আগে Connection-এর জন্য অপেক্ষা করতে হয়। একসঙ্গে অনেক দর্শক এলে সার্ভারের সীমা পেরিয়ে যায়, তখন সেটি আর নতুন Connection নেয় না। তাই শুরুতে একবার সংযোগ করি, আর অ্যাপ বন্ধ হওয়ার সময়ই তা বিচ্ছিন্ন করি।",
      ],
    },
  ],
  "pagination-filtering": [
    {
      q: ["What is pagination, and how do you build it with MongoDB?", "Pagination কী, আর MongoDB দিয়ে তা কীভাবে করবেন?"],
      a: [
        "Pagination sends a long list one page at a time. I use `sort` for a fixed order, `skip` to jump over the earlier pages and `limit` for the size of a page. With `countDocuments` and the same filter, I can also show how many pages there are.",
        "Pagination লম্বা একটি তালিকা এক পাতা এক পাতা করে পাঠায়। ক্রম ঠিক রাখতে `sort`, আগের পাতাগুলো বাদ দিতে `skip`, আর এক পাতায় কয়টি থাকবে তা ঠিক করতে `limit` ব্যবহার করি। একই Filter দিয়ে `countDocuments` চালালে মোট কত পাতা, তা-ও দেখানো যায়।",
      ],
    },
    {
      q: ["Why does `skip` get slow on a very long list, and what can you do instead?", "তালিকা খুব লম্বা হলে `skip` ধীর হয়ে যায় কেন, আর বিকল্প কী?"],
      a: [
        "MongoDB still has to walk past every document that it skips, so page 5,000 is a lot of work. Instead, I remember the last document that the visitor saw and ask for the ones after it, for example with `{ _id: { $gt: lastId } }`. This field always has an index, so every page is equally fast.",
        "যেগুলো বাদ দেওয়া হয়, MongoDB-কে সেগুলোও একে একে পেরিয়ে যেতে হয়। তাই ৫,০০০ নম্বর পাতায় অনেক কাজ লাগে। এর বদলে দর্শক সবশেষে যেটি দেখেছেন তা মনে রেখে পরেরগুলো চাই, যেমন `{ _id: { $gt: lastId } }` দিয়ে। এই Field-এ সব সময় Index থাকে, তাই সব পাতাই সমান দ্রুত আসে।",
      ],
    },
  ],
  "embedding-vs-referencing": [
    {
      q: ["What is the difference between embedding and referencing?", "Embedding ও Referencing-এর পার্থক্য কী?"],
      a: [
        "Embedding puts one document inside another, for example the customer's address inside an order. Referencing stores only the `_id` of a document that lives elsewhere. Embedded data comes with one read, but referenced data has to be loaded as well, for example with `populate`.",
        "Embedding মানে একটি Document-এর ভেতরেই আরেকটি রাখা, যেমন অর্ডারের ভেতরে ক্রেতার ঠিকানা। Referencing মানে অন্য জায়গায় থাকা Document-এর শুধু `_id` লিখে রাখা। ভেতরে রাখা তথ্য একবার পড়লেই আসে, কিন্তু অন্যটি আলাদা করে আনতে হয়, যেমন `populate` দিয়ে।",
      ],
    },
    {
      q: ["What is the disadvantage of copying the same data into many documents?", "একই তথ্যের অনুলিপি অনেক Document-এ রাখার অসুবিধা কী?"],
      a: [
        "When the original changes, the copies stay old until I update all of them. For an order this is exactly what I want, because it must show the price of that day. For data that must always be current, such as the stock, I store only the `_id`.",
        "মূল তথ্যটি বদলালে সব অনুলিপি নিজে না বদলানো পর্যন্ত সেগুলো পুরোনোই থেকে যায়। অর্ডারের জন্য এটিই দরকার, কারণ সেখানে সেই দিনের দাম থাকতে হবে। কিন্তু মজুতের মতো যে তথ্য সব সময় হালনাগাদ থাকা চাই, তার শুধু `_id` রাখি।",
      ],
    },
  ],
  "schema-validation": [
    {
      q: ["What is a schema in Mongoose, and why do you need one?", "Mongoose-এ Schema কী, আর এটি কেন দরকার?"],
      a: [
        "A schema lists the fields of a document, their types and their rules, such as `required`, `min` and `enum`. MongoDB alone would accept almost anything. With a schema, Mongoose checks each new document in my app and refuses, for example, a price of -5.",
        "Schema-তে লেখা থাকে একটি Document-এর Field, তাদের ধরন ও নিয়ম, যেমন `required`, `min` ও `enum`। MongoDB একা প্রায় যেকোনো কিছুই গ্রহণ করত। Schema থাকলে Mongoose অ্যাপের ভেতরেই প্রতিটি নতুন Document যাচাই করে এবং -5-এর মতো ভুল দাম ফিরিয়ে দেয়।",
      ],
    },
    {
      q: ["How do you write a rule that `min` and `enum` can't express?", "`min` বা `enum` দিয়ে যে নিয়ম লেখা যায় না, তা কীভাবে লিখবেন?"],
      a: [
        "I give the field a `validate` rule with my own function. It receives the value and returns true or false. For a price in whole taka I use `Number.isInteger`, and I add a message, so the user knows what to correct.",
        "Field-টিতে নিজের Function দিয়ে একটি `validate` নিয়ম দিই। Function-টি মানটি পায় এবং জানায় সেটি ঠিক কি না। দাম পূর্ণ টাকায় হতে হবে, এর জন্য `Number.isInteger` ব্যবহার করি। সঙ্গে একটি বার্তাও দিই, যাতে ব্যবহারকারী বোঝেন কী ঠিক করতে হবে।",
      ],
    },
  ],
  "indexing-performance": [
    {
      q: ["What is an index, and why does it make a search faster?", "Index কী, আর এতে খোঁজা দ্রুত হয় কেন?"],
      a: [
        "An index is a sorted list of values that points to the documents, like the index at the back of a book. Without it, MongoDB has to read every document in the collection. With it, MongoDB goes straight to the ones that match.",
        "Index হলো মানগুলোর একটি সাজানো তালিকা, যা বলে দেয় কোন Document কোথায় আছে। বইয়ের শেষের নির্ঘণ্টও এভাবেই কাজ করে। Index না থাকলে MongoDB-কে Collection-এর প্রতিটি Document পড়তে হয়। থাকলে সরাসরি মিলে যাওয়া Document-গুলোতে যেতে পারে।",
      ],
    },
    {
      q: ["Indexes make searches fast. Why don't you put one on every field?", "Index খোঁজা দ্রুত করে। তাহলে প্রতিটি Field-এ Index দেন না কেন?"],
      a: [
        "Each index takes space, and MongoDB has to update it whenever a document is saved, so writing gets slower. I add an index only for searches that the app really runs. Then I check with `explain()` whether it is used.",
        "প্রতিটি Index জায়গা নেয়, আর কোনো Document জমা হলেই MongoDB-কে সেটি হালনাগাদ করতে হয়, তাই লেখা ধীর হয়। অ্যাপে সত্যিই যেসব খোঁজ চলে, শুধু সেগুলোর জন্যই Index দিই। তারপর `explain()` দিয়ে দেখি সেটি ব্যবহার হচ্ছে কি না।",
      ],
    },
  ],
  "aggregation-pipeline": [
    {
      q: ["What is an aggregation pipeline?", "Aggregation Pipeline কী?"],
      a: [
        "It is a list of stages that turns many documents into an answer. Each stage passes its result to the next one. For the best-selling products, I filter the orders with `$match`, split the items with `$unwind`, add them up with `$group` and order them with `$sort`.",
        "এটি পরপর কয়েকটি ধাপের তালিকা, যা অনেক Document থেকে একটি উত্তর বের করে। প্রতিটি ধাপ তার ফল পরের ধাপকে দেয়। সবচেয়ে বেশি বিক্রি হওয়া পণ্য বের করতে `$match` দিয়ে অর্ডার বাছি, `$unwind` দিয়ে পণ্য আলাদা করি, `$group` দিয়ে যোগ করি, আর `$sort` দিয়ে সাজাই।",
      ],
    },
    {
      q: ["An id works in `find`, but finds nothing in the `$match` of an aggregation. Why?", "একটি আইডি `find`-এ কাজ করে, কিন্তু Aggregation-এর `$match`-এ কিছুই পায় না। কেন?"],
      a: [
        "In `find`, Mongoose turns the text of an id into an `ObjectId`. In an aggregation it doesn't, so MongoDB compares text with an `ObjectId`, and nothing matches. There isn't even an error. I solve it with `new mongoose.Types.ObjectId(id)`.",
        "`find`-এ Mongoose লেখা হিসেবে দেওয়া আইডিকে `ObjectId` বানিয়ে নেয়। Aggregation-এ তা করে না, তাই MongoDB লেখার সঙ্গে `ObjectId`-র তুলনা করে আর কিছুই মেলে না। কোনো ত্রুটিও দেখায় না। সমাধান হলো `new mongoose.Types.ObjectId(id)` লেখা।",
      ],
    },
  ],
  transactions: [
    {
      q: ["When do you need a transaction in MongoDB, and when not?", "MongoDB-তে কখন Transaction লাগে, আর কখন লাগে না?"],
      a: [
        "A change to one document happens completely or not at all, so it needs no transaction. I need one when several documents must change together. An order, for example, reduces the stock of two products and is saved itself.",
        "একটি Document-এর পরিবর্তন হয় পুরোটাই ঘটে, নয়তো একেবারেই ঘটে না, তাই সেখানে Transaction লাগে না। কয়েকটি Document একসঙ্গে বদলাতে হলে এটি দরকার। যেমন একটি অর্ডারে দুটি পণ্যের মজুত কমে, আবার অর্ডারটিও জমা হয়।",
      ],
    },
    {
      q: ["What is a replica set, and what does it have to do with transactions?", "Replica Set কী, আর Transaction-এর সঙ্গে এর সম্পর্ক কী?"],
      a: [
        "A replica set is a group of servers that hold the same data, so the database keeps working when one of them fails. MongoDB needs it for transactions. MongoDB Atlas always is one, and for practice I can start a single server as a replica set.",
        "Replica Set হলো একই তথ্য রাখা একদল সার্ভার, তাই একটি নষ্ট হলেও ডেটাবেস চলতে থাকে। Transaction-এর জন্য MongoDB-র এটি লাগে। MongoDB Atlas সব সময়ই এমন, আর অনুশীলনের জন্য একটিমাত্র সার্ভারকেও Replica Set হিসেবে চালানো যায়।",
      ],
    },
  ],
  "compound-indexes": [
    {
      q: ["What is the ESR rule?", "ESR নিয়ম কী?"],
      a: [
        "It is a rule for the order of the fields in a compound index: equality, sort, range. First come the fields that must have one exact value, then the ones I sort by, and last the ones with a condition such as `$gte`. In this order, MongoDB reads the entries already sorted. Otherwise it has to sort them in memory. I check it with `explain()`.",
        "এটি Compound Index-এ Field-এর ক্রম ঠিক করার নিয়ম: Equality, Sort, Range। প্রথমে থাকে যেসব Field-এর মান হুবহু মিলতে হবে, এরপর যেগুলো ধরে সাজাই, শেষে `$gte`-এর মতো শর্তের Field। এই ক্রমে MongoDB তথ্যগুলো সাজানো অবস্থাতেই পড়ে। নইলে মেমোরিতে সাজাতে হয়। `explain()` দিয়ে তা মিলিয়ে দেখি।",
      ],
    },
    {
      q: ["What is a covered query, and is it always a good goal?", "Covered Query কী, আর সব সময় কি এটিই লক্ষ্য হওয়া উচিত?"],
      a: [
        "A covered query finds everything it needs in the index, so MongoDB opens no documents. That is very fast. But I don't aim for it everywhere. Every extra field makes the index larger and writing slower. I use it for a query that runs very often and needs only a few small fields, such as a list of dates and totals.",
        "যে Query-র দরকারি সবকিছু Index-এই থাকে, সেটি Covered Query। MongoDB তখন কোনো Document খোলে না, তাই এটি খুব দ্রুত। তবে সবখানে এর পেছনে ছুটি না। প্রতিটি বাড়তি Field Index-কে বড় করে আর লেখার গতি কমায়। যে Query খুব ঘন ঘন চলে আর অল্প কয়েকটি ছোট Field চায়, যেমন তারিখ ও মোট দামের তালিকা, সেখানেই এটি কাজে লাগাই।",
      ],
    },
  ],
  "advanced-aggregation": [
    {
      q: ["What is the difference between `$group` and `$setWindowFields`?", "`$group` ও `$setWindowFields`-এর পার্থক্য কী?"],
      a: [
        "`$group` puts many documents together, and only the groups are left. `$setWindowFields` keeps every document and adds a value that depends on its neighbours, such as a running total, a rank or the average of the last seven days. I often use both: first I group the orders by day, then I add the running total to each day.",
        "`$group` অনেক Document এক করে, শেষে থাকে শুধু দলগুলো। `$setWindowFields` প্রতিটি Document রেখে দেয় এবং আশপাশের Document দেখে একটি মান যোগ করে, যেমন এ পর্যন্ত মোট, ক্রম বা শেষ সাত দিনের গড়। প্রায়ই দুটিই লাগে: আগে দিন ধরে অর্ডারগুলো এক করি, তারপর প্রতিটি দিনে এ পর্যন্ত মোট যোগ করি।",
      ],
    },
    {
      q: ["MongoDB has `$lookup`. Why don't you store everything in separate collections, as in SQL?", "MongoDB-তে তো `$lookup` আছে। তাহলে SQL-এর মতো সবকিছু আলাদা Collection-এ রাখেন না কেন?"],
      a: [
        "Because `$lookup` costs time in every query, once for each document that arrives. MongoDB is at its best when data that is read together is stored together. So I embed the items in the order. I use `$lookup` for reports, or for data that changes on its own, such as the current stock. The field on the other side needs an index.",
        "কারণ `$lookup` প্রতিটি Query-তেই সময় নেয়, আসা প্রতিটি Document-এর জন্য একবার করে। যে তথ্য একসঙ্গে পড়া হয় তা একসঙ্গে রাখলেই MongoDB সবচেয়ে ভালো চলে। তাই পণ্যগুলো অর্ডারের ভেতরেই রাখি। `$lookup` ব্যবহার করি প্রতিবেদনে, অথবা যে তথ্য আলাদাভাবে বদলায় তার জন্য, যেমন বর্তমান মজুত। অন্য পাশের Field-এ Index থাকতে হয়।",
      ],
    },
  ],
  "change-streams": [
    {
      q: ["What is a change stream, and what would you use it for?", "Change Stream কী, আর কী কাজে ব্যবহার করবেন?"],
      a: [
        "A change stream sends my program an event whenever data in a collection changes. I use it to react at once without asking the database again and again, for example to tell the owner that a product is sold out, to refresh a cache or to update a search index. It needs a replica set, because it reads the oplog.",
        "কোনো Collection-এর তথ্য বদলালে Change Stream আমার প্রোগ্রামে একটি খবর পাঠায়। ডেটাবেসকে বারবার জিজ্ঞেস না করে সঙ্গে সঙ্গে সাড়া দিতে এটি ব্যবহার করি। যেমন পণ্য শেষ হলে মালিককে জানানো, Cache নতুন করা বা খোঁজার Index হালনাগাদ করা। এর জন্য Replica Set লাগে, কারণ এটি Oplog পড়ে।",
      ],
    },
    {
      q: ["How do you make sure that no event is lost when your program restarts?", "প্রোগ্রাম আবার চালু হলে কোনো খবর যেন হারিয়ে না যায়, তা কীভাবে নিশ্চিত করেন?"],
      a: [
        "Every event has a resume token. After I have handled an event, I save its token in the database. When the program starts, it passes the last token as `resumeAfter` and gets everything after it. If it stops between the work and the saving, one event comes twice, so handling it twice must do no harm. And it mustn't be off for longer than the oplog reaches back.",
        "প্রতিটি খবরে একটি Resume Token থাকে। কাজ শেষ হলে সেটি ডেটাবেসে জমা রাখি। প্রোগ্রাম চালু হলে শেষ Token-টি `resumeAfter` হিসেবে দিই, তখন তার পরের সব খবর আসে। কাজ শেষ ও Token জমার মাঝখানে প্রোগ্রাম থামলে একটি খবর দুবার আসতে পারে, তাতে যেন ক্ষতি না হয় সেভাবে কোড লিখি। আর Oplog যত দূর পেছনের তথ্য রাখে, তার চেয়ে বেশি সময় বন্ধ থাকা চলবে না।",
      ],
    },
  ],
  "replication-and-concerns": [
    {
      q: ["What happens in a replica set when the primary fails?", "Replica Set-এ Primary নষ্ট হলে কী ঘটে?"],
      a: [
        "The other servers notice that the primary doesn't answer. If more than half of all servers are still there, they elect a new primary, usually within seconds. During that time nobody can write, but the driver tries most writes once more by itself. Changes that a majority had are kept. Changes that only the old primary had can be lost.",
        "বাকি সার্ভারগুলো টের পায় যে Primary আর সাড়া দিচ্ছে না। অর্ধেকের বেশি সার্ভার টিকে থাকলে তারা নতুন একটি Primary বেছে নেয়, সাধারণত কয়েক সেকেন্ডেই। ওই সময় কিছু লেখা যায় না, তবে Driver বেশির ভাগ লেখা নিজেই আরেকবার চেষ্টা করে। বেশির ভাগ সার্ভারে পৌঁছানো পরিবর্তন থেকে যায়। যা শুধু পুরোনো Primary-তে ছিল, তা হারিয়ে যেতে পারে।",
      ],
    },
    {
      q: ["When would you read from a secondary, and when not?", "কখন Secondary থেকে পড়বেন, আর কখন নয়?"],
      a: [
        "I read from a secondary for reports and statistics, where a few seconds of delay don't matter. That takes work off the primary. I don't do it for something that the customer has just changed, such as an order or a payment, because the secondary may not have it yet. Reads inside a transaction go to the primary anyway.",
        "প্রতিবেদন ও পরিসংখ্যান পড়ি Secondary থেকে, যেখানে কয়েক সেকেন্ড দেরিতে কিছু যায় আসে না। এতে Primary-র কাজ কমে। কিন্তু ক্রেতা এইমাত্র যা বদলেছেন, যেমন অর্ডার বা টাকা দেওয়া, তা সেখান থেকে পড়ি না, কারণ Secondary-তে সেটি তখনো না-ও পৌঁছাতে পারে। আর Transaction-এর ভেতরের পড়াগুলো এমনিতেই Primary-তে যায়।",
      ],
    },
  ],
  sharding: [
    {
      q: ["What is the difference between replication and sharding?", "Replication ও Sharding-এর পার্থক্য কী?"],
      a: [
        "Replication puts the same data on several servers, so that the database survives when one of them fails. Sharding puts different parts of the data on different servers, so that together they can hold more and do more. They belong together, because each shard is itself a replica set. Most shops need replication, and only few need sharding.",
        "Replication একই তথ্য কয়েকটি সার্ভারে রাখে, যাতে একটি নষ্ট হলেও ডেটাবেস টিকে থাকে। Sharding তথ্যের আলাদা আলাদা অংশ আলাদা সার্ভারে রাখে, যাতে সবাই মিলে বেশি তথ্য রাখা ও বেশি কাজ করা যায়। দুটি একসঙ্গেই চলে, কারণ প্রতিটি Shard নিজেই একটি Replica Set। বেশির ভাগ দোকানের Replication লাগে, Sharding লাগে অল্প কয়েকটির।",
      ],
    },
    {
      q: ["How do you choose a shard key for orders?", "অর্ডারের জন্য Shard Key কীভাবে বাছবেন?"],
      a: [
        "I look for many different values, no value that dominates, and no steady growth. The date fails because it only grows, and the status because it has five values. A hashed `_id` spreads the orders evenly, but then the orders of one customer are on all shards. So I take the phone number together with `_id`, because most queries ask for the orders of one customer.",
        "দেখি মান অনেক রকম কি না, কোনো একটি মান খুব বেশি আছে কি না, আর মান শুধু বাড়তেই থাকে কি না। তারিখ বাদ, কারণ তা কেবল বাড়ে। `status` বাদ, কারণ তার মান মাত্র পাঁচ রকম। `_id`-র Hash নিলে অর্ডারগুলো সমান ভাগ হয়, কিন্তু এক ক্রেতার অর্ডার ছড়িয়ে যায় সব Shard-এ। তাই ফোন নম্বর ও `_id` একসঙ্গে নিই, কারণ বেশির ভাগ Query এক ক্রেতার অর্ডারই খোঁজে।",
      ],
    },
  ],
};
