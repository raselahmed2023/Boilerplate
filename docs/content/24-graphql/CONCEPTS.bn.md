# GraphQL-এর ধারণাসমূহ

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

GraphQL হলো API-এর কাছে তথ্য চাওয়ার একটি ভাষা। কোন কোন Field দরকার, Client তা লিখে পাঠায়, আর উত্তর আসে ঠিক সেই গঠনেই। এখানকার ধারণাগুলো ঢাকার একটি বইয়ের দোকানের API থেকে নেওয়া হয়েছে, যেখানে আছে বই, রিভিউ ও অর্ডার।

<!-- contents -->
**প্রাথমিক স্তর:** [GraphQL কী](#graphql-কী) · [Schema ও Type](#schema-ও-type) · [Query](#query) · [Argument ও Variable](#argument-ও-variable) · [Alias ও Fragment](#alias-ও-fragment) · [Resolver](#resolver) · [Mutation](#mutation)

**মধ্যম স্তর:** [তালিকা ও Null](#তালিকা-ও-null) · [Input Type ও Enum](#input-type-ও-enum) · [Interface ও Union](#interface-ও-union) · [ত্রুটি (Errors)](#ত্রুটি-errors) · [Pagination](#pagination) · [Context ও অনুমতি](#context-ও-অনুমতি) · [ব্রাউজার থেকে ব্যবহার](#ব্রাউজার-থেকে-ব্যবহার)

**উচ্চতর স্তর:** [N+1 সমস্যা ও DataLoader](#n1-সমস্যা-ও-dataloader) · [Subscription](#subscription) · [সীমা ও নিরাপত্তা](#সীমা-ও-নিরাপত্তা) · [Schema-র পরিবর্তন](#schema-র-পরিবর্তন) · [পরীক্ষা (Testing)](#পরীক্ষা-testing)
<!-- /contents -->

## GraphQL কী
<!-- id: what-graphql-is; level: beginner -->

REST API-তে প্রতিটি ঠিকানার উত্তর আগে থেকেই ঠিক করা থাকে। একটি বই, তার লেখক ও তিনটি রিভিউ দেখাতে তাই তিনটি অনুরোধ লাগতে পারে। আবার প্রতিটি উত্তরে এমন তথ্যও আসে, যা কেউ দেখায় না। সমস্যা দুটির নাম আছে: দরকারের চেয়ে কম পাওয়া হলো **Under-fetching**, আর বেশি পাওয়া হলো **Over-fetching**।

**GraphQL** হলো এমন অনুরোধ লেখার একটি ভাষা। Client একটি **Query** পাঠায়, যেখানে দরকারি Field-গুলোর নাম থাকে। সার্ভার একই গঠনের JSON ফেরত দেয়। ঠিকানা সাধারণত একটিই, `/graphql`, আর Query সেখানে যায় `POST` অনুরোধের ভেতরে সাধারণ লেখা হিসেবে।

| | REST | GraphQL |
|---|---|---|
| ঠিকানা | প্রতিটি জিনিসের আলাদা | সবকিছুর জন্য একটি |
| কোন Field আসবে তা ঠিক করে | সার্ভার | Client |
| API-এর বর্ণনা | আলাদা করে লিখতে হয় | ভেতরেই থাকে, নাম **Schema** |

GraphQL কোনো ডেটাবেস নয়, Library-ও নয়। এটি একটি নিয়মের বিবরণ, যা মেনে অনেক ভাষায় সার্ভার তৈরি হয়েছে। এই প্রকল্পে আছে JavaScript ও GraphQL Yoga।

<!-- example -->
### বাস্তব উদাহরণ: একটি বই, তার লেখক ও একটি রিভিউ

```graphql GraphiQL
{
  book(id: "ferry") {
    title
    author { name }
    reviews(first: 1) { stars text }
  }
}
```

```json Answer
{
  "data": {
    "book": {
      "title": "The Ferry to Barishal",
      "author": { "name": "Farhana Kabir" },
      "reviews": [{ "stars": 4, "text": "A slow start and a wonderful end." }]
    }
  }
}
```

একটি অনুরোধেই তিন ধরনের তথ্য চলে এল। উত্তরে দাম নেই, কারণ কেউ তা চায়নি।

<!-- mistake -->
### সাধারণ ভুল: সব REST API বদলে GraphQL বসানো

GraphQL-এ Schema ও Resolver লিখতে হয়, আবার বড় Query আটকানোর সীমাও ঠিক করতে হয়। ছোট API-তে Client একটি হলে বা ফাইল ডাউনলোডের কাজে REST-এ সাধারণত খাটুনি কম। ওয়েবসাইট ও ফোনের অ্যাপের মতো একাধিক Client যখন একই তথ্যের আলাদা আলাদা অংশ চায়, তখনই GraphQL কাজে লাগে।

## Schema ও Type
<!-- id: schema-and-types; level: beginner -->

একটি Client যা যা চাইতে পারে, তার সব লেখা থাকে **Schema**-তে। এটি লেখা হয় **Schema Definition Language** বা সংক্ষেপে SDL দিয়ে। সার্ভার যে ভাষাতেই লেখা হোক, SDL দেখতে একই রকম।

`Author`-এর মতো একটি **Object Type**-এর কয়েকটি **Field** থাকে, আর প্রতিটি Field-এর একটি Type থাকে। প্রতিটি Query শেষ পর্যন্ত গিয়ে পৌঁছায় সরল মানে। এগুলোকে বলে **Scalar**:

| Scalar | মান |
|---|---|
| `Int`, `Float` | পূর্ণসংখ্যা, দশমিকসহ সংখ্যা |
| `String`, `Boolean` | লেখা, সত্য বা মিথ্যা |
| `ID` | কোনো জিনিসকে চেনার লেখা বা সংখ্যা, সব সময় লেখা হিসেবে যায় |

নিজের Scalar-ও যোগ করা যায়। তারিখের জন্য GraphQL-এ কোনো Type নেই, তাই এই প্রকল্পে `DateTime` বানানো হয়েছে।

`!` মানে মানটি কখনো null হবে না, আর `[Book!]!` মানে বইয়ের তালিকা। তিনটি Type আলাদা গুরুত্ব পায়: `Query`, `Mutation` ও `Subscription`। প্রতিটি অনুরোধ এর একটি থেকে শুরু হয়। Field-এর ওপরে উদ্ধৃতি চিহ্নের ভেতরের লেখাটি তার বর্ণনা, GraphiQL-এর মতো টুল সেটি দেখায়।

<!-- example -->
### বাস্তব উদাহরণ: একজন লেখক ও তাঁর বই

```graphql src/schema.graphql
type Author {
  id: ID!
  name: String!
  "Where the author lives, if we know it"
  city: String
  books: [Book!]!
}
```

`books` Field-টি নিয়ে যায় আরেকটি Type-এ, আর `Book`-এর `author` Field আবার ফিরিয়ে আনে। এই সংযোগগুলো মিলেই তৈরি হয় **Graph**, যা GraphQL নামটির ভেতরে আছে। `city`-তে `!` নেই, কারণ সব লেখকের শহর দোকানের জানা নেই।

<!-- mistake -->
### সাধারণ ভুল: ডেটাবেসের টেবিল হুবহু তুলে দেওয়া

`author_id` কলামটি ডেটাবেসের কাজে লাগে, কিন্তু Client চায় লেখককে। তাই `authorId: ID!` না লিখে লিখুন `author: Author!`। যাঁরা API ব্যবহার করবেন তাঁদের কথা ভেবে Schema সাজান, আর তাঁদের যা দেখা উচিত নয় তা বাদ দিন।

## Query
<!-- id: queries; level: beginner -->

**Query** দিয়ে তথ্য পড়া হয়। শুরু করতে হয় `Query` Type-এর একটি Field থেকে। যা পাওয়া যাবে তার কোন কোন Field চাই, তা লিখতে হয় দ্বিতীয় বন্ধনীর ভেতরে। এই বাছাইকে বলে **Selection Set**। প্রতিটি শাখা সরল মানে গিয়ে শেষ হওয়া পর্যন্ত বাছাই চলতে থাকে। শুধু `author` লিখলে হবে না, কারণ লেখক একটি Object। তাঁর কোন Field চান তা-ও বলতে হবে: `author { name }`।

Query-র একটি নাম দেওয়া যায়: `query BookPage { … }`। Log ও ত্রুটির বিবরণে নামটি দেখা যায়, তাই আসল প্রোগ্রামে প্রতিটি Query-র নাম দিন। নাম না থাকলে সহজ Query-তে `query` শব্দটিও বাদ দেওয়া যায়।

উত্তরে থাকে `data`। কোনো সমস্যা হলে `errors`-ও থাকে। কাজ শুরু করার আগেই সার্ভার Schema-র সঙ্গে Query মিলিয়ে দেখে। তাই যে Field নেই তা চাইলে ফাঁকা মান নয়, ত্রুটি আসে, আর তখন `data` থাকেই না।

**GraphiQL** হলো Query লিখে পরীক্ষা করার পৃষ্ঠা। এই প্রকল্পে এটি খোলে `http://localhost:4000/graphql` ঠিকানায়। লেখার সময় এটি নামগুলো পূরণ করে দেয়, আর পুরো Schema-ও দেখায়।

<!-- example -->
### বাস্তব উদাহরণ: সব লেখক ও তাঁদের বই

```graphql GraphiQL
query AuthorList {
  authors {
    name
    city
    books {
      title
      price
    }
  }
}
```

প্রত্যেক লেখকের সঙ্গে তাঁর বইয়ের তালিকা আসে। যাঁর শহর জানা নেই, তাঁর `city` হয় `null`। REST-এ এই পৃষ্ঠার জন্য লেখকদের একটি অনুরোধ, তারপর প্রত্যেকের বইয়ের জন্য আরও একটি করে অনুরোধ লাগতে পারত।

<!-- mistake -->
### সাধারণ ভুল: "সব Field দাও" লেখার উপায় খোঁজা

SQL-এ `SELECT *` আছে, GraphQL-এ তেমন কিছু নেই। ইচ্ছা করেই রাখা হয়নি। এতে সার্ভার জানতে পারে কোন Field সত্যিই ব্যবহৃত হচ্ছে, আর নতুন Field যোগ হলেও পুরোনো উত্তরগুলো বড় হয় না। GraphiQL-এ আরও Field যোগ করা সহজ হলেও পৃষ্ঠায় যা দেখাবেন শুধু সেটুকুই চান।

## Argument ও Variable
<!-- id: arguments-and-variables; level: beginner -->

Function-এর মতো Field-ও গোল বন্ধনীর ভেতরে **Argument** নিতে পারে: `book(id: "ferry")`। যেকোনো Field-এ Argument থাকতে পারে, Query-র গভীরেও, যেমন `reviews(first: 3)`। কোন Argument আছে, তার Type কী, আর না দিলে কী হবে, সবই Schema-তে লেখা থাকে। যেমন `first: Int! = 5` মানে কিছু না দিলে মান হবে ৫। একে বলে **Default Value**।

প্রোগ্রামে প্রতিটি অনুরোধে মান বদলায়। এর জন্যই **Variable**। Query-র লেখা একই থাকে, মানগুলো পাশাপাশি JSON হিসেবে যায়। কাজটি তিন ধাপে হয়:

1. Query-র নামের পরে Variable ও তার Type জানিয়ে দিন: `query BookPage($id: ID!)`।
2. Query-র ভেতরে সেটি ব্যবহার করুন: `book(id: $id)`।
3. মানগুলো পাঠান: `{ "id": "ferry" }`।

সার্ভার মিলিয়ে দেখে মানগুলো জানানো Type-এর সঙ্গে মেলে কি না। `$id: ID!` পাঠাতেই হবে। `$count: Int = 3` না পাঠালেও চলে, তখন মান হয় ৩।

<!-- example -->
### বাস্তব উদাহরণ: সব বইয়ের পৃষ্ঠার জন্য একটিই Query

```graphql GraphiQL
query BookPage($id: ID!, $count: Int! = 3) {
  book(id: $id) {
    title
    reviews(first: $count) {
      stars
      text
    }
  }
}
```

```json Variables
{ "id": "ferry" }
```

ওয়েবসাইট সব বইয়ের জন্য এই একই Query পাঠায়, বদলায় শুধু Variable। GraphiQL-এ এগুলো লিখতে হয় Query-র নিচের "Variables" ঘরে।

<!-- mistake -->
### সাধারণ ভুল: Query-র লেখার ভেতরে মান বসিয়ে দেওয়া

`` `{ book(id: "${id}") { title } }` `` ঠিকই চলে, যতক্ষণ না কেউ একটি উদ্ধৃতি চিহ্ন লেখেন। তখন Query ভেঙে যায়, অথবা কেউ নিজের ইচ্ছামতো Field ঢুকিয়ে দেন। SQL-এর মতো এখানেও একে বলে **Injection**। Variable দিয়ে পাঠানো জিনিস সব সময় শুধু মান হিসেবেই থাকে। তা ছাড়া Query-র লেখা না বদলালে সার্ভার সেটি Cache-এ রেখে দিতে পারে।

## Alias ও Fragment
<!-- id: aliases-and-fragments; level: beginner -->

উত্তরের Key হয় Field-এর নাম দিয়ে। আলাদা id দিয়ে `book` দুবার চাইলে দুটিই একই Key চায়, তাই সার্ভার Query-টি ফিরিয়ে দেয়। **Alias** দিয়ে উত্তরে Field-এর অন্য নাম দেওয়া যায়: `left: book(id: "ferry")`।

**Fragment** হলো নাম দেওয়া কয়েকটি Field-এর দল, যা একাধিক জায়গায় ব্যবহার করা যায়। এটি একটি Type-এর জন্য লেখা হয়, `on`-এর পরে সেই Type-এর নাম থাকে। তিনটি বিন্দু দিয়ে একে বসাতে হয়: `...BookCard`। কার্ডে আরও একটি Field লাগলে এক জায়গায় বদলালেই চলে। অনেক দল প্রতিটি Fragment সেই Component-এর পাশেই রাখে, যেটি ওই তথ্য দেখায়।

দুটি **Directive** দিয়ে Variable অনুযায়ী Field চালু বা বন্ধ করা যায়: `reviews @include(if: $withReviews)` ও `reviews @skip(if: $short)`। Query-র লেখা একই থাকে।

<!-- example -->
### বাস্তব উদাহরণ: দুটি বইয়ের তুলনা

```graphql GraphiQL
query Compare($left: ID!, $right: ID!) {
  left: book(id: $left) { ...BookCard }
  right: book(id: $right) { ...BookCard }
}

fragment BookCard on Book {
  title
  price
  author { name }
}
```

```json Variables
{ "left": "ferry", "right": "letters" }
```

উত্তরে `left` ও `right` নামে দুটি Key থাকে, আর দুটিতেই একই Field। Fragment না থাকলে Field-এর তালিকা দুবার লিখতে হতো, আর একদিন না একদিন দুটি আলাদা হয়ে যেত।

<!-- mistake -->
### সাধারণ ভুল: সবকিছুর জন্য বিশাল একটি Fragment

সব পৃষ্ঠায় `AllBookFields` নামের একটি Fragment ব্যবহার করলে আবার সেই বাড়তি তথ্য আনার সমস্যা ফিরে আসে। বইয়ের তালিকায় শুধু নাম দেখালেও তখন সব রিভিউ লোড হয়। পৃষ্ঠার একেকটি অংশের সঙ্গে মিলিয়ে ছোট ছোট Fragment লিখুন।

## Resolver
<!-- id: resolvers; level: beginner -->

কী কী আছে তা বলে Schema। আর একটি Field-এর মান যে Function এনে দেয়, সেটিই **Resolver**। GraphQL শুরু করে `Query` থেকে। Resolver-টি চালায়, তারপর ফলাফলের ভেতরের Field-গুলোতে যায়, এভাবে সরল মান পাওয়া পর্যন্ত চলতে থাকে।

প্রতিটি Resolver চারটি Argument পায়:

| Argument | যা থাকে |
|---|---|
| `parent` | ওপরের Field-এর ফলাফল, যেমন বইটি |
| `args` | এই Field-এর Argument |
| `context` | পুরো অনুরোধের জন্য দরকারি জিনিস, যেমন কে অনুরোধ করছেন |
| `info` | Query সম্পর্কে বিস্তারিত তথ্য, খুব কমই লাগে |

সব Field-এর জন্য Resolver লিখতে হয় না। না থাকলে GraphQL একই নামের Property নেয়, যেমন `title`-এর জন্য `book.title`। মানটি খুঁজে আনতে বা হিসাব করতে হলে তবেই লিখুন। Resolver একটি Promise ফেরত দিতে পারে, GraphQL তার জন্য অপেক্ষা করে। Query যে Field চায়, শুধু তার Resolver-ই চলে।

<!-- example -->
### বাস্তব উদাহরণ: লেখক থেকে তাঁর বই

```js src/resolvers/query.js
authors: (parent, args, { catalog }) => catalog.listAuthors(),

book: (parent, { id }, { load }) => load.book.load(id),
```

```js src/resolvers/types.js
Author: {
  books: (author, args, { load }) => load.booksByAuthor.load(author.id),
},
```

`{ authors { name books { title } } }` পাঠালে `authors`-এর Resolver একবার চলে। এরপর প্রত্যেক লেখকের জন্য `books` চলে, আর সেই লেখক থাকেন `parent`-এ। `name` ও `title`-এর জন্য কোনো কোড লাগে না।

<!-- mistake -->
### সাধারণ ভুল: প্রথম Resolver-এই সবকিছু লোড করা

`authors` যদি সব বইও লোড করে, তাহলে Client শুধু নাম চাইলেও সেই কাজ হয়। প্রতিটি Resolver-এ শুধু নিজের Field-এর জন্য যা লাগে তা লোড করুন। বাকিটা কেউ চাইলে পরের Resolver করবে।

## Mutation
<!-- id: mutations; level: beginner -->

**Mutation** তথ্য বদলায়, যেমন অর্ডার দেয় বা রিভিউ যোগ করে। এটি দেখতে Query-র মতোই, তবে শুরু হয় `mutation` শব্দ দিয়ে, আর এর Field-গুলো আসে `Mutation` Type থেকে। ব্যবহারকারী যা করছেন সেই অনুযায়ী নাম দিন, যেমন `placeOrder`। `updateOrdersTable`-এর মতো নাম দেবেন না।

Mutation-ও তথ্য ফেরত দেয়। যেসব Field বদলেছে সেগুলো চেয়ে নিন। তাহলে আর কোনো অনুরোধ ছাড়াই পৃষ্ঠায় নতুন অবস্থা দেখানো যাবে।

চলার নিয়মে একটি পার্থক্য আছে। Query-র Field-গুলো একই সময়ে চলতে পারে। কিন্তু `mutation`-এর ঠিক নিচের Field-গুলো চলে **একটির পর একটি**, যে ক্রমে লেখা হয়েছে সেই ক্রমে। প্রথমটি ব্যর্থ হলেও দ্বিতীয়টি চলে, যদি প্রথমটির Type-এর শেষে `!` না থাকে। অর্থাৎ এগুলো Transaction নয়।

অনেক Mutation-এ `input` নামে একটিই Argument থাকে, যার ভেতরে সব মান থাকে। তখন Client-এর Variable হয় একটি Object, আর পরে ঐচ্ছিক কোনো মান যোগ করলে নতুন Argument লাগে না।

<!-- example -->
### বাস্তব উদাহরণ: একটি রিভিউ যোগ করা

```graphql GraphiQL
mutation Review($input: AddReviewInput!) {
  addReview(input: $input) {
    stars
    book { rating }
  }
}
```

```json Variables
{ "input": { "bookId": "ferry", "stars": 5, "text": "Read it on a boat." } }
```

বইটির নতুন গড় উত্তরেই চলে আসে। এই Mutation-এর জন্য Key লাগে। GraphiQL-এর "Headers" ঘরে লিখুন `{ "Authorization": "Bearer nusrat-change-this-to-a-long-random-value" }`।

<!-- mistake -->
### সাধারণ ভুল: Query দিয়ে তথ্য বদলানো

`Query.markAsRead`-এর মতো Field পরীক্ষার সময় ঠিকই চলে। কিন্তু ব্রাউজার বা Cache একই Query আবার পাঠাতে পারে, আবার না-ও পাঠাতে পারে। তা ছাড়া Yoga `GET` অনুরোধেও Query নেয়। তথ্য বদলায় এমন সবকিছু `Mutation`-এর ভেতরে রাখুন।

## তালিকা ও Null
<!-- id: lists-and-null; level: intermediate -->

GraphQL-এ `!` না দিলে যেকোনো Field null হতে পারে। তালিকার বেলায় `!` বসতে পারে দুই জায়গায়:

| Type | পুরো তালিকা null হতে পারে | ভেতরের কোনো মান null হতে পারে |
|---|---|---|
| `[Book]` | হ্যাঁ | হ্যাঁ |
| `[Book!]` | হ্যাঁ | না |
| `[Book!]!` | না | না |

সাধারণত `[Book!]!` লেখা হয়। কোনো বই না থাকলে তালিকাটি ফাঁকা হয়, null নয়।

`!` দেওয়া কোনো Field-এর Resolver ব্যর্থ হলে বা null ফেরত দিলে কী হয়? সেখানে null পাঠানো নিষেধ, তাই GraphQL ওপরের Field-টিকে null করে দেয়। সেটিতেও `!` থাকলে আরও ওপরে যায়, একেবারে `data` পর্যন্তও পৌঁছাতে পারে। এভাবে একটি Field-এর সমস্যায় পুরো উত্তর হারিয়ে যেতে পারে।

তাই `!` হলো একটি প্রতিশ্রুতি। যা সব সময় থাকে, যেমন id বা নাম, সেখানে এটি দিন। যা আলাদাভাবে ব্যর্থ হতে পারে বা সবার দেখার অনুমতি নেই, যেমন `orders`, সেখানে দেবেন না। Argument-এ `!`-এর অর্থ আলাদা: Schema-তে Default Value না থাকলে Client-কে মানটি পাঠাতেই হবে।

<!-- example -->
### বাস্তব উদাহরণ: কোন Field null হতে পারে

```graphql src/schema.graphql
  "One book, or null if no book has this id"
  book(id: ID!): Book
  "Books in alphabetical order, one page at a time"
  books(filter: BookFilter, first: Int! = 10, after: String): BookConnection!
```

কেউ Key ছাড়া একসঙ্গে `me`, `orders` ও একটি বই চাইলে `orders` হয় null, সঙ্গে একটি ত্রুটি আসে, তবু বইটি ঠিকই পাওয়া যায়। `orders: OrderConnection!` লেখা থাকলে তিনি কোনো তথ্যই পেতেন না।

<!-- mistake -->
### সাধারণ ভুল: নিরাপদ মনে করে সবখানে `!` দেওয়া

উত্তরের কোনো Field-এ পরে `!` যোগ করা সহজ, কারণ যে Client null-এর জন্য তৈরি ছিল তার কোনো সমস্যা হয় না। কিন্তু `!` তুলে নিলে যেসব Client মানটির ওপর ভরসা করে, সেগুলো অচল হয়ে যায়। নিশ্চিত না হলে `!` ছাড়াই শুরু করুন।

## Input Type ও Enum
<!-- id: input-types-and-enums; level: intermediate -->

একটি Argument পুরো একটি Object-ও হতে পারে। তার Type লিখতে `type`-এর বদলে `input` লেখা হয়। দুটিকে ইচ্ছা করেই আলাদা রাখা হয়েছে। **Input Type**-এ Resolver থাকে না, সাধারণ Object Type-ও রাখা যায় না। তাই বই বোঝাতে Client পুরো `Book` নয়, `bookId` পাঠায়।

Input-এর যে Field-এ `!` আছে, সেটি পাঠাতেই হয়। তবে `quantity: Int! = 1`-এর মতো Default Value থাকলে না পাঠালেও চলে। ঐচ্ছিক Field-এর বেলায় "পাঠানো হয়নি" আর "null" এক কথা নয়। `{}` মানে `genre` নিয়ে কিছু বলা হয়নি, আর `{ "genre": null }` মানে স্পষ্ট করে বলা হয়েছে যে কোনো মান নেই। আপনার কোডে দুটিই সামলান।

**Enum** হলো নির্দিষ্ট কয়েকটি নামের তালিকা, যেমন `NOVEL` বা `COOKING`। অন্য কিছু এলে আপনার কোড চলার আগেই সার্ভার তা ফিরিয়ে দেয়, আর GraphiQL নামগুলো দেখিয়ে সাহায্য করে। Query-তে নামগুলো উদ্ধৃতি চিহ্ন ছাড়া লিখতে হয়, Variable-এর JSON-এ উদ্ধৃতি চিহ্নসহ।

কয়েকটি Field-এর মধ্যে ঠিক একটি পাঠাতে হলে Input-এ `@oneOf` যোগ করুন: `input BookBy @oneOf { id: ID, title: String }`।

<!-- example -->
### বাস্তব উদাহরণ: বইয়ের তালিকা বাছাই করা

```graphql src/schema.graphql
"Conditions for the list of books. A book must meet all of them."
input BookFilter {
  genre: Genre
  maxPrice: Int
  titleContains: String
}
```

```js src/services/catalog.js
return this.#books.filter((book) =>
  (genre == null || book.genre === genre) &&
  (maxPrice == null || book.price <= maxPrice) &&
  contains(book.title, titleContains ?? ""));
```

`== null` শর্তটি `null` ও `undefined` দুটির বেলাতেই মেলে। তাই কোনো শর্ত না দিলে বা null দিলে সেটি কিছুই বাদ দেয় না।

<!-- mistake -->
### সাধারণ ভুল: মান যাচাইয়ের ভার Type-এর ওপর ছেড়ে দেওয়া

`stars: Int!`-এ ৬ দেওয়া যায়, -1000-ও দেওয়া যায়। Schema শুধু Type যাচাই করে, অর্থ নয়। "১ থেকে ৫ তারকা" বা "সর্বোচ্চ ১০ কপি"-র মতো নিয়ম আপনার কোডেই লিখতে হবে, যেমনটি `addReview`-এ আছে।

## Interface ও Union
<!-- id: interfaces-and-unions; level: intermediate -->

কিছু Field থেকে একাধিক ধরনের জিনিস আসতে পারে। দোকানে ছাপা বই আছে, অডিও বইও আছে। দুটিরই নাম ও দাম থাকে। কিন্তু পৃষ্ঠার সংখ্যা থাকে শুধু ছাপা বইয়ের, আর যিনি পড়ে শোনান তাঁর নাম থাকে শুধু অডিও বইয়ের।

কয়েকটি Type-এর যেসব Field একই, সেগুলোর বর্ণনা থাকে **Interface**-এ। প্রতিটি Type `implements Book` লেখে এবং Field-গুলো আবার উল্লেখ করে। বইটি কোন ধরনের তা না জেনেই Client এগুলো সরাসরি চাইতে পারে।

**Union** এমন কয়েকটি Type-কে এক করে, যাদের মধ্যে হয়তো কোনো মিলই নেই: `union SearchResult = PrintedBook | AudioBook | Author`।

যে Field শুধু একটি Type-এ আছে, তার জন্য Client লেখে **Inline Fragment**: `... on PrintedBook { pages }`। `__typename` Field-টি সব Type-এই থাকে এবং Type-এর নাম জানায়। তা দেখে ওয়েবসাইট বুঝে নেয় কোন কার্ড দেখাতে হবে।

কোন Object কোন Type-এর, সার্ভারকে তা বের করতে হয়। এই প্রকল্পে কাজটি করে `__resolveType` নামের একটি Function।

<!-- example -->
### বাস্তব উদাহরণ: বই ও লেখক একসঙ্গে খোঁজা

```graphql GraphiQL
{
  search(text: "ferry") {
    __typename
    ... on Book { title price }
    ... on PrintedBook { pages }
    ... on AudioBook { minutes narrator }
    ... on Author { name }
  }
}
```

```js src/resolvers/types.js
const bookType = ({ format }) => (format === "audio" ? "AudioBook" : "PrintedBook");
```

`... on Book` দুই ধরনের বইয়ের জন্যই কাজ করে, কারণ দুটিই Interface-টি মেনে চলে। `on`-এর পরে Object Type, Interface বা Union, যেকোনোটির নাম লেখা যায়।

<!-- mistake -->
### সাধারণ ভুল: অনেক ফাঁকা Field নিয়ে একটিমাত্র Type

`pages`, `minutes` ও `narrator` সব একটি `Book` Type-এ রাখলে কাজ সহজ মনে হয়, যদিও অর্ধেক Field সব সময় null থাকে। কিন্তু তখন কোন Field কোনটির সঙ্গে যায় তা বোঝা যায় না, প্রতিটি Client-কে আন্দাজ করতে হয়। দুটি Type থাকলে তা স্পষ্ট হয়ে যায়।

## ত্রুটি (Errors)
<!-- id: errors; level: intermediate -->

সমস্যা তিন রকমের হয়, আর প্রতিটি সামলাতে হয় আলাদাভাবে:

| সমস্যা | উদাহরণ | উত্তর |
|---|---|---|
| অনুরোধেই ভুল | Field-এর বানান ভুল | শুধু `errors`, কোনো `data` নেই |
| একটি Field ব্যর্থ | `orders` দেখার অনুমতি নেই | `data`-র ওই জায়গায় null, সঙ্গে `errors` |
| স্বাভাবিক একটি ফলাফল | বইটি শেষ হয়ে গেছে | `data`, Schema-তেই যার বর্ণনা আছে |

প্রতিটি ত্রুটিতে থাকে একটি `message`, কোন Field-এ সমস্যা তার `path` আর `extensions`। প্রোগ্রামের বোঝার জন্য সার্ভার `extensions`-এ একটি `code` রাখে। একই উত্তরে তথ্য ও ত্রুটি দুটিই থাকতে পারে, তবু HTTP Status বলে অনুরোধটি সফল, Yoga-তে তা 200। তাই Client-কে শুধু Status নয়, `errors`-ও দেখতে হবে।

"বই শেষ" কোনো ব্যর্থতা নয়। এটি শুধু ত্রুটির একটি লেখা হয়ে থাকলে Schema দেখে কেউ তা জানতে পারেন না। ফলাফলের Type একটি Union হলে তা চোখে পড়ে। Client তখন `... on OutOfStock` লিখে জেনে নেয় আর কয়টি কপি আছে।

অপ্রত্যাশিত ত্রুটি থেকে গোপন তথ্য ফাঁস হতে পারে। Yoga তার বদলে পাঠায় "Unexpected error.", আর বিস্তারিত লিখে রাখে নিজের Log-এ। `NODE_ENV=development` দিলে Client-কেও বিস্তারিত পাঠায়, তাই সবার জন্য খোলা সার্ভারে কখনো তা দেবেন না। শুধু `GraphQLError` অবিকল Client-এর কাছে যায়।

<!-- example -->
### বাস্তব উদাহরণ: যে অর্ডার নেওয়া সম্ভব নয়

```graphql src/schema.graphql
union PlaceOrderResult = Order | OutOfStock
```

```js src/resolvers/mutation.js
if (missing) {
  return { __typename: "OutOfStock", message: `Only ${missing.stock} of "${missing.title}" left.`, book: missing };
}
return { __typename: "Order", ...order };
```

Key না থাকলে বা বইটি না পাওয়া গেলে কোড `src/errors.js` থেকে `problem("NOT_FOUND", …)` তৈরি করে `throw` করে। সেটি একটি `code`-সহ `GraphQLError`।

<!-- mistake -->
### সাধারণ ভুল: একটি ত্রুটির জন্য সব তথ্য ফেলে দেওয়া

`errors`-এ কিছু দেখলেই থেমে গেলে পৃষ্ঠা ফাঁকা থাকে, অথচ হয়তো শুধু রিভিউগুলো আসেনি। যা এসেছে তা দেখান, আর কোন অংশ বাদ পড়েছে তা `path` দেখে বের করুন।

## Pagination
<!-- id: pagination; level: intermediate -->

যে তালিকা বড় হতে পারে, তা পৃষ্ঠায় ভাগ করতে হয়। পৃষ্ঠার নম্বর দিলে সার্ভার প্রথম কয়েকটি বাদ দিয়ে গোনে। কেউ পড়ার মাঝখানে নতুন একটি অর্ডার এলে সবকিছু এক ঘর সরে যায়, আর পরের পৃষ্ঠায় একটি অর্ডার আবার দেখা যায়।

**Cursor** দিয়ে Client বলে "এটির পরের ১০টি দাও"। Cursor অনেকটা বইয়ের পাতায় রাখা চিহ্নের মতো। তালিকায় একটি জিনিসের অবস্থান এতে লেখা হিসেবে মোড়ানো থাকে। Client সেটি না পড়েই ফেরত পাঠাবে।

অনেক GraphQL API একই গঠন ব্যবহার করে, যার নাম **Connection**। এটি এসেছে Facebook-এর Client Relay থেকে:

- `edges` হলো তালিকাটি। প্রতিটি Edge-এ থাকে `node`, অর্থাৎ আসল জিনিসটি, আর তার `cursor`।
- `pageInfo` জানায় আরও আছে কি না (`hasNextPage`) এবং কোথা থেকে শুরু করতে হবে (`endCursor`)।
- `first` ও `after` হলো Argument।

Client Library-গুলো এই গঠন চেনে, তাই নিজেরাই পৃষ্ঠাগুলো জোড়া দিতে পারে। Cursor-এর একটি অসুবিধা আছে: সরাসরি ৭ নম্বর পৃষ্ঠায় যাওয়া যায় না।

<!-- example -->
### বাস্তব উদাহরণ: বইয়ের একটি পৃষ্ঠা

```js src/pagination.js
const last = after == null ? null : fromCursor(after);
const rest = last === null ? items : items.filter((item) => positionOf(item) > last);
const edges = rest.slice(0, first).map((node) => ({ node, cursor: toCursor(positionOf(node)) }));
```

পরের পৃষ্ঠা পেতে `endCursor`-এর মানটি `after`-এ পাঠান। Cursor-এ সারির নম্বর নয়, অবস্থান থাকে। তাই শেষ অর্ডারটি এর মধ্যে তালিকা থেকে চলে গেলেও এটি কাজ করে। SQL-এ একই কাজ হয় `WHERE (title, id) > (…) ORDER BY title, id LIMIT 10` দিয়ে।

<!-- mistake -->
### সাধারণ ভুল: সীমা ছাড়া তালিকা

প্রথম সপ্তাহে `orders: [Order!]!` দিয়ে ভালোই চলে। এক বছর পরে একটি Query-ই সব অর্ডার লোড করে, আর তখন Type বদলালে সব Client অচল হয়ে যায়। যে তালিকা বড় হতে পারে, তাতে শুরু থেকেই Connection দিন এবং পৃষ্ঠার সর্বোচ্চ আকার ঠিক করুন। এখানে তা ৫০।

## Context ও অনুমতি
<!-- id: context-and-authorization; level: intermediate -->

**Context** এমন একটি Object, যা প্রতিটি Resolver তৃতীয় Argument হিসেবে পায়। সার্ভার প্রতিটি অনুরোধের জন্য এটি নতুন করে তৈরি করে। এর ভেতরে থাকে কে অনুরোধ করছেন, Service-গুলো ও Loader-গুলো।

কে অনুরোধ করছেন তা বের করার কাজকে বলে **Authentication**। Context তৈরির সময় এটি একবারই হয়। `Authorization` Header-এর Key-টি কারও হলে তাঁকে চেনা যায়, না হলে অনুরোধটি ফিরিয়ে দেওয়া হয়। Key না পাঠালে সার্ভার আপনাকে অচেনা কেউ ধরে নেয়।

তিনি কী কী করতে পারবেন তা ঠিক করার কাজ হলো **Authorization**। Graph-এ এখানে সাবধান হতে হয়, কারণ একই তথ্যে পৌঁছানোর অনেক পথ আছে। `Query.orders` আটকালেন, কিন্তু রিভিউ থেকে রিভিউদাতার কাছে যাওয়া যায়, আর তাঁরও অর্ডার আছে। তাই যাচাই থাকবে Field-এ, অথবা যে Service তথ্যটি দেয় তার ভেতরে। শুধু ঢোকার দরজায় রাখলে হবে না।

Client কী জানতে পারবে, তা-ও ভাবুন। `FORBIDDEN` বললে বোঝা যায় জিনিসটি আছে। গোপন কিছুর বেলায় এমনভাবে উত্তর দিন, যেন তা নেই।

এই প্রকল্পে প্রত্যেকের একটি করে Key আছে। আসল লগইন দেখতে পাবেন [লগইনসহ Express API](../15-express-auth-api/README.bn.md) প্রকল্পে।

<!-- example -->
### বাস্তব উদাহরণ: যে পথেই আসুন, অর্ডার গোপন

```js src/resolvers/types.js
Person: {
  // Reviews lead to people as well, so the check belongs here and not only at `me`.
  async orders(person, page, { viewer, orders }) {
    if (requireViewer(viewer).id !== person.id) requireStaff(viewer);
    return paginate(await orders.list({ customerId: person.id }), newestFirst, page);
  },
},
```

নুসরাত `{ me { orders { totalCount } } }` পাঠালে উত্তর পান। অন্য কোনো রিভিউদাতার অর্ডার চাইলে সেই Field হয় null, সঙ্গে আসে `FORBIDDEN`। কর্মীরা দুটিই দেখতে পারেন।

<!-- mistake -->
### সাধারণ ভুল: ব্যবহারকারীর id Argument থেকে নেওয়া

`placeOrder(customerId: "nusrat")` থাকলে যে কেউ নুসরাতের নামে অর্ডার দিতে পারবেন, কারণ Client যা খুশি পাঠাতে পারে। id নিন Context থেকে, সেখানে সার্ভার আগেই তা যাচাই করেছে।

## ব্রাউজার থেকে ব্যবহার
<!-- id: calling-from-the-browser; level: intermediate -->

GraphQL API ব্যবহার করতে কোনো Library লাগে না। এটি একটি `POST` অনুরোধ, যার JSON-এ থাকে `query` ও `variables`। তাই `fetch`-ই যথেষ্ট।

`Accept: application/graphql-response+json` Header দিলে উত্তর আসে নতুন নিয়মে। সার্ভার যে Query চালাতে পারে না, তার Status তখন ত্রুটি বোঝায়, Yoga-তে তা 400। শুধু `application/json` চাইলে একই উত্তর 200 নিয়েও আসতে পারে।

পেজ ও API-এর ঠিকানা আলাদা হলে [CORS](../06-node-express/CONCEPTS.bn.md#cors) দিয়ে API-কে অনুমতি দিতে হয়।

বড় প্রকল্পে Apollo Client, urql বা Relay-এর মতো **Client Library** আরও কিছু কাজ করে দেয়:

- উত্তরগুলো Cache-এ রাখে। Apollo Client `__typename` ও `id` দেখে প্রতিটি Object একবারই জমা রাখে। তাই নতুন দাম এলে পেজের সব জায়গায় তা বদলে যায়।
- Query-কে Component-এর সঙ্গে যুক্ত করে এবং অপেক্ষা ও ত্রুটির অবস্থা দেখায়।
- Connection-এর পৃষ্ঠাগুলো জোড়া দেয়।

GraphQL Code Generator-এর মতো টুল Schema পড়ে আপনার Query-র জন্য TypeScript-এর Type তৈরি করে।

<!-- example -->
### বাস্তব উদাহরণ: সব Query-র জন্য ছোট একটি Function

```js web/ask.js
  const { data, errors = [] } = await response.json();
  for (const { message, path } of errors) console.warn(path?.join(".") ?? "query", message);
  if (!data) throw new Error(errors[0]?.message ?? "The shop doesn't answer.");
  return data;
```

```js web/shop.js
const { books } = await ask(BOOKS, { after });
```

কোনো একটি Field-এ ত্রুটি হলে Function-টি শুধু সতর্ক করে, তথ্য ঠিকই ফেরত দেয়। কোনো তথ্যই না এলে তবে `throw` করে। এটি ব্যবহার করা পেজটি দেখতে `http://localhost:4000` খুলুন।

<!-- mistake -->
### সাধারণ ভুল: শুধু `response.ok` দেখা

REST-এ 200 মানে কাজ সফল। GraphQL-এ অনুরোধ সফল হলেও ভেতরের একটি Field ব্যর্থ হতে পারে। তখন `if (response.ok) show(data.orders.edges)` লিখলে প্রোগ্রাম থেমে যায়, কারণ `orders` হলো null। সব সময় `errors`-ও দেখুন।

## N+1 সমস্যা ও DataLoader
<!-- id: n-plus-one-and-dataloader; level: advanced -->

`{ books { edges { node { author { name } } } } }` পাঠালে প্রতিটি বইয়ের জন্য `author`-এর Resolver চলে। প্রতিবার ডেটাবেসে গেলে ৫০টি বইয়ের জন্য প্রশ্ন করতে হয় ৫১টি: তালিকার জন্য ১টি আর লেখকদের জন্য N-টি। এটিই **N+1 সমস্যা**। GraphQL-এ এটি সহজেই তৈরি হয়, কারণ প্রতিটি Resolver শুধু নিজের বইটিকেই চেনে।

**DataLoader** দুটি উপায়ে এর সমাধান করে:

- **Batching**: `load(id)` সঙ্গে সঙ্গে প্রশ্ন করে না। একই মুহূর্তে Resolver-গুলো যত id চায় সব জড়ো করে, তারপর পুরো তালিকা দিয়ে আপনার Function একবার চালায়।
- **Caching**: একই id দিয়ে আবার `load` করলে আগের Promise-টিই পাওয়া যায়।

আপনার Function একটি id-র তালিকা পায়। তাকে সমান দৈর্ঘ্যের একটি তালিকা ফেরত দিতে হয়, একই ক্রমে। ডেটাবেস এর কোনোটির নিশ্চয়তা দেয় না। তাই সারিগুলো নিজে সাজাতে হয়, আর যেটি পাওয়া যায়নি তার জায়গায় null দিতে হয়।

এই Cache-এর কোনো মেয়াদ নেই। প্রতিটি অনুরোধের জন্য নতুন Loader বানান। নইলে মানুষ পুরোনো তথ্য দেখবেন, এমনকি অন্য কারও তথ্যও দেখে ফেলতে পারেন।

<!-- example -->
### বাস্তব উদাহরণ: প্রতি id-র জন্য একটি জিনিস আনা

```js src/loaders.js
const one = (find) => new DataLoader(async (ids) => {
  const found = new Map((await find(ids)).map((item) => [item.id, item]));
  return ids.map((id) => found.get(id) ?? null);
});
```

সার্ভার প্রতিটি খোঁজ টার্মিনালে লিখে রাখে। সব বইয়ের গড় রেটিং, লেখক ও রিভিউ চাইলে তিনটি লাইন দেখা যায়: `a list of books`, `reviews of books` ও `authors`। বই ৭টি হোক বা ৫০টি, সংখ্যাটি একই থাকে।

<!-- mistake -->
### সাধারণ ভুল: পুরো সার্ভারের জন্য একটিই Loader

ফাইলের শুরুতে Loader তৈরি করলে সে কিছুই ভোলে না। এক ঘণ্টা আগে বদলানো দামও পুরোনোটাই দেখায়, আর মেমোরি ভরতে থাকে। Context যেখানে তৈরি হয়, Loader-ও সেখানে তৈরি করুন। একই অনুরোধে কিছু বদলালে তারপর `clear(id)` ডাকুন, যেমনটি এখানে `addReview` করে।

## Subscription
<!-- id: subscriptions; level: advanced -->

**Subscription** এমন একটি অনুরোধ, যার উত্তর আসতেই থাকে। Client একবার চায়, এরপর কিছু ঘটলেই সার্ভার নতুন ফলাফল পাঠায়। ফলাফলের গঠন বরাবরের মতোই Query-র সঙ্গে মেলে।

সার্ভারে একটি Subscription Field-এর দুটি Function থাকে। `subscribe` একবার চলে এবং Event-এর একটি ধারা ফেরত দেয়, যাকে বলে **Async Iterator**। `resolve` চলে প্রতিটি Event-এর জন্য এবং সেটিকে উত্তরে রূপ দেয়।

Mutation ও এই ধারার মাঝখানে থাকে **PubSub**। এক পাশ একটি বিষয়ে খবর পাঠায়, অন্য পাশ তা শোনে। এই প্রকল্পের PubSub একটিমাত্র Process-এর মেমোরিতে থাকে। সার্ভার একাধিক হলে সবার জন্য একটি লাগবে, যেমন Redis দিয়ে।

Event-গুলো কীভাবে যাবে, GraphQL-এর নিয়মে তা বলা নেই। Yoga ব্যবহার করে **Server-Sent Events**, অর্থাৎ এমন একটি HTTP উত্তর যা খোলাই থাকে। অন্যরা WebSocket ব্যবহার করে।

যে ছোট ছোট পরিবর্তন ঘন ঘন হয় এবং মানুষ যার জন্য অপেক্ষা করেন, সেখানে Subscription ব্যবহার করুন। এক মিনিট পুরোনো তথ্যে কাজ চললে প্রতি মিনিটে আবার চেয়ে নিন। সেটি চালানো অনেক সহজ।

<!-- example -->
### বাস্তব উদাহরণ: একটি বইয়ের মজুত, সঙ্গে সঙ্গে

```js src/resolvers/subscription.js
    // Runs once and gives back the stream of events for this book.
    async subscribe(parent, { bookId }, { load, pubSub }) {
      const book = await load.book.load(bookId);
      if (book?.format !== "print") throw problem("NOT_FOUND", `There is no printed book "${bookId}".`);
      return pubSub.subscribe("stockChanged", bookId);
    },

    // Runs for each event. New loaders, because the old ones remember the old stock.
    resolve(bookId, args, context) {
      context.load = createLoaders(context.catalog);
      return context.load.book.load(bookId);
    },
```

ব্রাউজারে শোনার জন্য `new EventSource(url)`-ই যথেষ্ট, `web/ask.js` ফাইলে তা দেখানো হয়েছে। দুটি উইন্ডোতে দোকান খুলে একটিতে বই অর্ডার করুন। দুটিতেই মজুতের সংখ্যা বদলে যাবে।

<!-- mistake -->
### সাধারণ ভুল: অনুমতি শুধু শুরুতে যাচাই করা

একটি Subscription কয়েক ঘণ্টা খোলা থাকতে পারে। এর মধ্যে কারও চাকরি বা অনুমতি চলে যেতে পারে। গোপন তথ্যের বেলায় `resolve`-এও প্রতিটি Event-এর জন্য যাচাই করুন, আর লগইনের মেয়াদ শেষ হলে সংযোগ বন্ধ করে দিন।

## সীমা ও নিরাপত্তা
<!-- id: limits-and-safety; level: advanced -->

GraphQL-এ Query লেখে Client, তাই সে খুব খারাপ Query-ও লিখতে পারে। বইয়ের লেখক আছে, লেখকের বই আছে, এভাবে ২০ ধাপ নিচে যাওয়া যায়। ছোট একটি লেখাই সার্ভারকে কয়েক মিনিট ব্যস্ত রাখতে পারে। শুধু অনুরোধ গুনলে চলে না, কারণ একটি অনুরোধই হাজারটির সমান ভারী হতে পারে।

কয়েকটি সীমা একসঙ্গে কাজ করে। এই প্রকল্পে প্রথম চারটি আছে:

- **আকার**: অনুরোধ সর্বোচ্চ 20 KB।
- **গভীরতা**: সর্বোচ্চ ১০ ধাপ।
- **খরচ**: সর্বোচ্চ ২,০০০ পয়েন্ট। প্রতিটি Field এক পয়েন্ট, আর তা যে তালিকার ভেতরে থাকে তার আনুমানিক আকার দিয়ে গুণ হয়। Alias দিয়ে একটি Field বারবার লিখলে প্রতিবারই গোনা হয়।
- **পৃষ্ঠার আকার**: সর্বোচ্চ ৫০টি।
- **সময় ও অনুরোধ**: ডেটাবেসের ধীর Query কয়েক সেকেন্ড পরে থামিয়ে দিন, আর একজন কতগুলো অনুরোধ পাঠাতে পারবেন তার সীমা ঠিক করুন।

API যদি শুধু আপনার নিজের ওয়েবসাইট ব্যবহার করে, তাহলে আরও শক্ত উপায় আছে: **Trusted Document**। ওয়েবসাইট তৈরির সময় তার Query-গুলো সার্ভারে জমা রাখা হয়। আসল ব্যবহারে সার্ভার শুধু সেগুলোই নেয়।

GraphiQL ও Introspection বন্ধ করলে Schema শুধু আড়ালে যায়। তাতে সীমা বা অনুমতি যাচাইয়ের কাজ হয় না।

<!-- example -->
### বাস্তব উদাহরণ: সব Resolver-এর আগে চলে এমন একটি নিয়ম

```js src/limits.js
OperationDefinition(operation) {
  const { depth, cost } = measure(operation.selectionSet, schema.getRootType(operation.operation));
  const refuse = (message) => context.reportError(new GraphQLError(message, { nodes: operation, extensions: { code: "QUERY_TOO_LARGE" } }));
  if (depth > maxDepth) refuse(`This query is ${depth} levels deep. The limit is ${maxDepth}.`);
  if (cost > maxCost) refuse(`This query costs ${cost} points. The limit is ${maxCost}.`);
},
```

এটি GraphQL-এর নিজের যাচাইয়ের একটি নিয়ম, ঠিক যেমন আরেকটি নিয়ম বানান ভুল ধরে। তাই অতিরিক্ত বড় Query একটি বইও লোড হওয়ার আগে ফেরত যায়।

<!-- mistake -->
### সাধারণ ভুল: লগইনের সময় শুধু অনুরোধ গোনা

মিনিটে পাঁচবার লগইনের চেষ্টা করা যাবে, এই সীমা অনুরোধ গোনে। কিন্তু Alias দিয়ে একটি অনুরোধেই ১,০০০ পাসওয়ার্ড পরীক্ষা করা যায়: `a1: login(…) a2: login(…)`। তাই বাইরে অনুরোধ না গুনে Resolver-এর ভেতরে চেষ্টা গুনুন।

## Schema-র পরিবর্তন
<!-- id: schema-evolution; level: advanced -->

REST API-তে প্রায়ই নতুন সংস্করণ আসে, যেমন `/v2`। GraphQL API সাধারণত একটিই Schema রাখে এবং সেটিকেই বড় করতে থাকে। তা সম্ভব হয়, কারণ Client শুধু যার নাম লেখে সেটিই পায়। নতুন Field যোগ হলে কারও কোনো অসুবিধা হয় না।

| পরিবর্তন | Client-এর ওপর প্রভাব |
|---|---|
| নতুন Type, Field বা ঐচ্ছিক Argument | নিরাপদ |
| Enum বা Union-এ নতুন মান | ঝুঁকি আছে, পুরোনো Client এটি চেনে না |
| Field মুছে ফেলা বা নাম বদলানো | অচল করে দেয় |
| নতুন বাধ্যতামূলক Argument, উত্তরের Field থেকে `!` তুলে নেওয়া | অচল করে দেয় |

কোনো Field বদলাতে হলে ধীরে এগোন:

1. পুরোনো Field-এর পাশে নতুনটি যোগ করুন।
2. পুরোনোটিতে `@deprecated(reason: "…")` লিখুন এবং বদলে কী ব্যবহার করতে হবে তা জানান। Editor তখন নামটির ওপর দাগ টেনে দেখায়, তবে Field-টি আগের মতোই কাজ করে।
3. কে এখনো সেটি ব্যবহার করছে তা দেখুন। Query-তে প্রতিটি Field-এর নাম থাকে, তাই সার্ভার গুনতে পারে।
4. কেউ আর না চাইলে মুছে ফেলুন।

প্রতিবার প্রকাশের আগে একটি প্রোগ্রাম দিয়ে এগুলো যাচাই করুন, কারণ মানুষের চোখ এড়িয়ে যায়।

<!-- example -->
### বাস্তব উদাহরণ: শেষ Commit-এর সঙ্গে Schema মেলানো

```graphql src/schema.graphql
isAvailable: Boolean! @deprecated(reason: "Use `stock`. It also says how many are left.")
```

```js tools/check-schema.js
const changes = findSchemaChanges(buildSchema(before), buildSchema(after));
return {
  breaking: changes.filter(({ type }) => Object.hasOwn(BreakingChangeType, type)).map(({ description }) => description),
  other: changes.filter(({ type }) => !Object.hasOwn(BreakingChangeType, type)).map(({ description }) => description),
};
```

`schema.graphql` থেকে একটি Field মুছে `npm run check:schema` চালান। এটি দেখাবে `BREAKS CLIENTS: Field … was removed.` এবং ত্রুটি দিয়ে শেষ হবে। GitHub-এ স্বয়ংক্রিয় পরীক্ষা থাকলে সেটিও তাই এখানেই থেমে যাবে।

<!-- mistake -->
### সাধারণ ভুল: ফোনের অ্যাপের কথা ভুলে যাওয়া

ওয়েবসাইট এক মিনিটেই বদলে ফেলা যায়। কিন্তু কারও কারও ফোনে একটি অ্যাপ বছরের পর বছর থেকে যায়, ভেতরে থাকে পুরোনো Query। কোনো Field মোছার আগে শুধু নিজের কোড নয়, আসলে কারা সেটি ব্যবহার করছে তা দেখুন।

## পরীক্ষা (Testing)
<!-- id: testing; level: advanced -->

বেশির ভাগ পরীক্ষার জন্য সবচেয়ে ভালো জায়গা API নিজেই: একটি Query পাঠান, উত্তর মিলিয়ে দেখুন। এতে Schema, Resolver, Context ও Service সব একসঙ্গে পরীক্ষা হয়ে যায়। ভেতরের কোড নতুন করে লিখলেও পরীক্ষাটি একই থাকে।

এর জন্য সার্ভার বা Port লাগে না। Yoga-র `fetch` নামে একটি Method আছে, যা অনুরোধ নিয়ে উত্তর দেয়, সবই মেমোরিতে। প্রতিটি পরীক্ষা নিজের জন্য নতুন একটি দোকান তৈরি করে, তাই একটির প্রভাব আরেকটির ওপর পড়ে না।

Schema যেসব বিষয়ের নিশ্চয়তা দেয় না, সেগুলোই বেশি করে পরীক্ষা করুন:

- **অনুমতি**: গোপন Field চেয়ে দেখুন অচেনা মানুষ, ক্রেতা ও কর্মী হিসেবে, Graph-এর ঘুরপথেও।
- **ত্রুটি**: ভুল মান, না থাকা বই, আর এমন Query যেখানে একটি Field ব্যর্থ হয় কিন্তু বাকিগুলো আসে।
- **কতবার খোঁজা হলো**: তালিকার জন্য এটি গুনুন, যাতে N+1 সমস্যা চুপিচুপি ফিরে আসতে না পারে।
- **সীমা**: অতিরিক্ত গভীর Query ফেরত যেতে হবে।

দামের মতো Service-এর নিয়মগুলোর জন্য GraphQL ছাড়াই আলাদা ছোট পরীক্ষা রাখা যায়।

<!-- example -->
### বাস্তব উদাহরণ: কতবার খোঁজা হলো তা গোনা

```js tests/server.test.js
test("many books need one lookup for each kind of data", async () => {
  const { ask, lookups } = openShop();
  const { data } = await ask("{ books { edges { node { title rating author { name } reviews { text } } } } }");

  assert.equal(data.books.edges.length, 7);
  assert.deepEqual(lookups, ["a list of books", "reviews of books", "authors"]);
});
```

`tests/helpers.js` ফাইলের `openShop` নতুন একটি দোকান তৈরি করে এবং প্রতিটি খোঁজ লিখে রাখে। কেউ Loader ছাড়া লেখকের তথ্য আনলে `lookups` লম্বা হয়ে যায়, আর পরীক্ষাটি ব্যর্থ হয়।

<!-- mistake -->
### সাধারণ ভুল: শুধু `data` মিলিয়ে দেখা

উত্তরে তিনটি ত্রুটি থাকলেও `data.book.title` মেলানো পরীক্ষাটি পাস করতে পারে। যেখানে সব ঠিক হওয়ার কথা, সেখানে দেখুন `errors` যেন `undefined` হয়। যেখানে ব্যর্থ হওয়ার কথা, সেখানে পুরো বার্তা নয়, `code` মেলান, কারণ বার্তার লেখা বেশি বদলায়।
