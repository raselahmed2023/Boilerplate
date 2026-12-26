export default {
  "nosql-document-model": {
    q: ["What is a row of a SQL table called in MongoDB?", "SQL টেবিলের একটি সারিকে MongoDB-তে কী বলে?"],
    a: ["Document", "Collection", "Field"],
    why: ["A collection matches a table, and a field matches a column.", "Collection হলো টেবিলের মতো, আর Field হলো কলামের মতো।"],
  },
  "bson-vs-json": {
    q: ["How should you store a date?", "তারিখ কীভাবে রাখা উচিত?"],
    a: [["As a real `Date`", "আসল `Date` হিসেবে"], ['As text, such as `"22/12/2026"`', '`"22/12/2026"`-এর মতো লেখা হিসেবে'], ["As an `ObjectId`", "`ObjectId` হিসেবে"]],
    why: ["Text sorts by its first characters and not by time. BSON has a real date type.", "লেখা সাজানো হয় প্রথম অক্ষর ধরে, সময় ধরে নয়। BSON-এ আসল Date আছে।"],
  },
  "collections-crud": {
    q: ["Two customers buy at the same moment. How do you lower the stock safely?", "দুজন একই মুহূর্তে কিনছেন। মজুত নিরাপদে কমাবেন কীভাবে?"],
    a: ["`$inc: { stock: -1 }`", ["Read it, subtract 1 and save", "পড়ে, ১ কমিয়ে আবার জমা করে"], "`$set: { stock: 1 }`"],
    why: ["`$inc` is one step in the database, so no change gets lost.", "`$inc` ডেটাবেসে এক ধাপেই হয়, তাই কোনো পরিবর্তন হারায় না।"],
  },
  "connection-handling": {
    q: ["When should an app connect to MongoDB?", "App কখন MongoDB-র সঙ্গে সংযোগ করবে?"],
    a: [["Once, when it starts", "একবার, চালু হওয়ার সময়"], ["In every request", "প্রতিটি অনুরোধে"], ["Before every query", "প্রতিটি Query-র আগে"]],
    why: ["The pool then lends open connections to your queries.", "এরপর Pool খোলা সংযোগগুলো Query-কে ধার দেয়।"],
  },
  "pagination-filtering": {
    q: ['A visitor sends `{"$ne": null}` as a category. How do you stay safe?', 'একজন দর্শক বিভাগের জায়গায় `{"$ne": null}` পাঠালেন। নিরাপদ থাকবেন কীভাবে?'],
    a: [["Turn the input into text first", "আগে মানটিকে লেখায় বদলে নিয়ে"], ["Use `limit`", "`limit` ব্যবহার করে"], ["Add an index", "Index যোগ করে"]],
    why: ["With `String(category)`, it is only a strange name and no longer an operator.", "`String(category)` লিখলে এটি শুধু অদ্ভুত একটি নাম হয়ে যায়, আর Operator থাকে না।"],
  },
  "embedding-vs-referencing": {
    q: ["When do you embed data in a document?", "কখন তথ্য Document-এর ভেতরেই রাখবেন?"],
    a: [["When you always read both together and the list stays short", "যখন দুটি সব সময় একসঙ্গে পড়েন, আর তালিকা ছোট থাকে"], ["When the list can grow without end", "যখন তালিকা অসীম বাড়তে পারে"], ["When many documents share it", "যখন অনেক Document একই তথ্য ব্যবহার করে"]],
    why: ["In the other two cases, store only the `_id`.", "বাকি দুই ক্ষেত্রে শুধু `_id` রাখুন।"],
  },
  "schema-validation": {
    q: ["`updateOne` saves a negative price, although the schema has `min: 0`. Why?", "Schema-তে `min: 0` আছে, তবু `updateOne` ঋণাত্মক দাম জমা করল। কেন?"],
    a: [["`runValidators: true` is missing", "`runValidators: true` দেওয়া হয়নি"], ["`min` works only for dates", "`min` শুধু তারিখের জন্য"], ["MongoDB has no numbers", "MongoDB-তে সংখ্যা নেই"]],
    why: ["Mongoose checks `create` and `save` by itself, but not updates.", "Mongoose নিজে থেকে `create` ও `save` যাচাই করে, Update নয়।"],
  },
  "indexing-performance": {
    q: ["Which search can use the index `{ category: 1, price: 1 }` best?", "`{ category: 1, price: 1 }` Index কোন খোঁজায় সবচেয়ে কাজে লাগে?"],
    a: [["By category and price", "বিভাগ ও দাম দিয়ে"], ["By price only", "শুধু দাম দিয়ে"], ["By name", "নাম দিয়ে"]],
    why: ["A compound index is sorted by its first field, so a search has to begin with it.", "Compound Index প্রথম ঘর ধরে সাজানো থাকে, তাই খোঁজাও সেখান থেকে শুরু হতে হয়।"],
  },
  "aggregation-pipeline": {
    q: ["Which stage adds up the sales of each product?", "প্রতিটি পণ্যের বিক্রি যোগ করে কোন Stage?"],
    a: ["`$group`", "`$match`", "`$unwind`"],
    why: ["`$match` filters, `$unwind` splits lists, and `$group` collects and adds.", "`$match` বাছে, `$unwind` তালিকা ভাঙে, আর `$group` দল করে যোগ করে।"],
  },
  transactions: {
    q: ["One query inside a transaction has no `{ session }`. What happens when the rest is undone?", "Transaction-এর একটি Query-তে `{ session }` নেই। বাকিগুলো বাতিল হলে কী হবে?"],
    a: [["Its change stays saved", "তার পরিবর্তন জমা থেকে যাবে"], ["It is undone too", "সেটিও বাতিল হবে"], ["The server stops", "সার্ভার থেমে যাবে"]],
    why: ["Without the session, the query runs outside the transaction.", "Session না দিলে Query-টি Transaction-এর বাইরে চলে।"],
  },
};
