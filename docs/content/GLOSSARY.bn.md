# শব্দকোষ

[English](GLOSSARY.md) | [বাংলা](GLOSSARY.bn.md)

এই রিপোজিটরিতে যে শব্দগুলো সবচেয়ে বেশি পাবেন, সেগুলোর সহজ অর্থ এখানে দেওয়া হলো। আসল কোডসহ ব্যাখ্যা পড়তে শব্দের পাশের লিংকে যান।

## ওয়েব পৃষ্ঠা
<!-- id: web-pages -->

| শব্দ | সহজ অর্থ | বিস্তারিত |
|---|---|---|
| **HTML Element** | পৃষ্ঠার একটি অংশ, যেমন শিরোনাম, ছবি বা বোতাম। | [Element, Tag ও Attribute](01-html/CONCEPTS.bn.md#element-tag-ও-attribute) |
| **Attribute** | Tag-এর ভেতরে লেখা বাড়তি তথ্য, যেমন কোনো লিংকের ঠিকানা। | [Element, Tag ও Attribute](01-html/CONCEPTS.bn.md#element-tag-ও-attribute) |
| **Semantic HTML** | কোন অংশটি আসলে কী, তা বোঝায় এমন Tag বেছে নেওয়া। যেমন তালিকার জন্য `<nav>`। | [Semantic HTML](01-html/CONCEPTS.bn.md#semantic-html) |
| **CSS Selector** | CSS-এর নিয়মের যে অংশ বলে দেয়, কোন Element বদলাবে। | [Selector](02-css/CONCEPTS.bn.md#selector) |
| **Media Query** | বিশেষ অবস্থায় কার্যকর হয় এমন CSS, যেমন শুধু চওড়া পর্দায়। | [Mobile-First Media Query](02-css/CONCEPTS.bn.md#mobile-first-media-query) |
| **DOM** | ব্রাউজারের কাছে থাকা পৃষ্ঠার জীবন্ত প্রতিরূপ, যা JavaScript পড়তে ও বদলাতে পারে। | [DOM পরিবর্তন করা](03-javascript/CONCEPTS.bn.md#dom-পরিবর্তন-করা) |

## কোড
<!-- id: code -->

| শব্দ | সহজ অর্থ | বিস্তারিত |
|---|---|---|
| **Function** | নাম দেওয়া কিছু ধাপ, যা বারবার চালানো যায়। | [Function](03-javascript/CONCEPTS.bn.md#function) |
| **Module** | এমন একটি ফাইল, যা নিজের কিছু কোড অন্য ফাইলকে ব্যবহার করতে দেয়। | [ES Module](03-javascript/CONCEPTS.bn.md#es-module) |
| **Promise** | এমন একটি ফলাফল, যা পরে আসবে অথবা ব্যর্থ হবে। | [Promise](03-javascript/CONCEPTS.bn.md#promise) |
| **`async` ও `await`** | এই দুটি শব্দের সাহায্যে অপেক্ষার কোডও ওপর থেকে নিচে সহজভাবে লেখা যায়। | [fetch-এর সঙ্গে async/await](03-javascript/CONCEPTS.bn.md#fetch-এর-সঙ্গে-asyncawait) |
| **Type** | কোনো মানের ধরন, যেমন লেখা বা সংখ্যা। | [মৌলিক Type](04-typescript/CONCEPTS.bn.md#মৌলিক-type) |
| **Generic** | এমন Function বা Type, যা নানা ধরনের মান নিয়ে কাজ করে, আবার কোন ধরনটি পেয়েছে তা মনেও রাখে। | [Generics](04-typescript/CONCEPTS.bn.md#generics) |
| **Environment Variable** | কোডের বাইরে রাখা সেটিং, যেমন পাসওয়ার্ড বা পোর্ট নম্বর। | [Environment Variable](06-node-express/CONCEPTS.bn.md#environment-variable) |
| **Compiler** | এমন একটি প্রোগ্রাম, যা আপনার কোড যাচাই করে কম্পিউটারের চালানোর উপযোগী করে তোলে। | [Cargo ও Crate](17-rust/CONCEPTS.bn.md#cargo-ও-crate) |
| **Ownership** | Rust-এর নিয়ম: প্রতিটি মানের ঠিক একজন মালিক থাকে, তাই সঠিক সময়ে মেমোরি খালি হয়। | [Ownership](17-rust/CONCEPTS.bn.md#ownership) |
| **Dependency** | অন্যের লেখা যে কোড আপনার প্রকল্পের দরকার হয়। | [Virtual Environment](05-python/CONCEPTS.bn.md#virtual-environment) |
| **Goroutine** | Go-র এমন একটি Function, যা অন্য Function-এর সঙ্গে একই সময়ে চলে। | [Goroutine ও WaitGroup](23-go/CONCEPTS.bn.md#goroutine-ও-waitgroup) |

## API
<!-- id: apis -->

| শব্দ | সহজ অর্থ | বিস্তারিত |
|---|---|---|
| **API** | এক প্রোগ্রামের কাছে অন্য প্রোগ্রামের কিছু চাওয়ার উপায়। | [REST-এর মূল কথা](06-node-express/CONCEPTS.bn.md#rest-এর-মূল-কথা) |
| **REST** | API তৈরির একটি প্রচলিত রীতি। ঠিকানা বলে দেয় জিনিসটি কী, আর Method বলে দেয় সেটি নিয়ে কী করতে হবে। | [REST-এর মূল কথা](06-node-express/CONCEPTS.bn.md#rest-এর-মূল-কথা) |
| **Status Code** | প্রতিটি উত্তরের সঙ্গে থাকা একটি সংখ্যা, যা কাজের ফলাফল জানায়। যেমন `200` বা `404`। | [HTTP Status Code](06-node-express/CONCEPTS.bn.md#http-status-code) |
| **Route** | কোন ঠিকানার উত্তর কোন কোড দেবে, সেই নিয়ম। | [Express App ও Router](06-node-express/CONCEPTS.bn.md#express-app-ও-router) |
| **Middleware** | অনুরোধ আসা ও উত্তর যাওয়ার মাঝখানে চলা একটি ধাপ। | [নিজস্ব Middleware](06-node-express/CONCEPTS.bn.md#নিজস্ব-middleware) |
| **Service** | যে অংশে ব্যবসার নিয়মগুলো থাকে। এই অংশ ওয়েব সম্পর্কে কিছুই জানে না। | [Service Layer](06-node-express/CONCEPTS.bn.md#service-layer) |
| **Validation** | বাইরে থেকে আসা তথ্য ব্যবহারের আগে যাচাই করা। | [Zod দিয়ে অনুরোধ যাচাই](15-express-auth-api/CONCEPTS.bn.md#zod-দিয়ে-অনুরোধ-যাচাই) |
| **CORS** | কোন ওয়েবসাইট আপনার API-এর উত্তর পড়তে পারবে, সে বিষয়ে ব্রাউজারের নিয়ম। | [CORS](06-node-express/CONCEPTS.bn.md#cors) |
| **Pagination** | লম্বা তালিকা একবারে না পাঠিয়ে পৃষ্ঠায় ভাগ করে পাঠানো। | [Pagination](06-node-express/CONCEPTS.bn.md#pagination) |
| **GraphQL** | এক ধরনের API, যেখানে Client ঠিক কোন কোন Field চায় তা বলে দেয়। | [GraphQL কী](24-graphql/CONCEPTS.bn.md#graphql-কী) |
| **Resolver** | যে Function একটি GraphQL Field-এর মান এনে দেয়। | [Resolver](24-graphql/CONCEPTS.bn.md#resolver) |

## ডেটাবেস
<!-- id: databases -->

| শব্দ | সহজ অর্থ | বিস্তারিত |
|---|---|---|
| **SQL** | Relational ডেটাবেসের কাছে কিছু চাওয়ার ভাষা। | [টেবিল, সারি ও কলাম](14-postgresql/CONCEPTS.bn.md#টেবিল-সারি-ও-কলাম) |
| **Schema** | তথ্যের নকশা: কোন কোন টেবিল আছে এবং কোন কলামে কী থাকবে। | [Schema তৈরি করা](11-drizzle-orm/CONCEPTS.bn.md#schema-তৈরি-করা) |
| **Primary Key** | যে মান শুধু একটি সারিরই থাকে, সাধারণত তার `id`। | [Primary, Candidate ও Foreign Key](14-postgresql/CONCEPTS.bn.md#primary-candidate-ও-foreign-key) |
| **Foreign Key** | যে কলামে অন্য টেবিলের কোনো সারির Key লেখা থাকে। | [Primary, Candidate ও Foreign Key](14-postgresql/CONCEPTS.bn.md#primary-candidate-ও-foreign-key) |
| **Migration** | ডেটাবেসকে এক সংস্করণ থেকে পরের সংস্করণে নেওয়ার জন্য লিখে রাখা একটি ধাপ। | [Drizzle Kit ও Migration](11-drizzle-orm/CONCEPTS.bn.md#drizzle-kit-ও-migration) |
| **Query** | ডেটাবেসকে করা প্রশ্ন, অথবা কিছু বদলানোর নির্দেশ। | [SELECT, WHERE ও ORDER BY](14-postgresql/CONCEPTS.bn.md#select-where-ও-order-by) |
| **Join** | পরস্পর সম্পর্কিত দুটি টেবিলের সারি একসঙ্গে মেলানো। | [Join](14-postgresql/CONCEPTS.bn.md#join) |
| **Transaction** | কয়েকটি পরিবর্তন, যা হয় সবগুলো একসঙ্গে সফল হয়, নয়তো একটিও হয় না। | [Transaction ও Lock](14-postgresql/CONCEPTS.bn.md#transaction-ও-lock) |
| **Index** | সাজানো একটি তালিকা, যা দেখে ডেটাবেস দ্রুত তথ্য খুঁজে পায়। | [Index ও EXPLAIN](14-postgresql/CONCEPTS.bn.md#index-ও-explain) |
| **ORM** | এমন একটি লাইব্রেরি, যা টেবিলের সারিকে কোডের Object বানিয়ে দেয়। | [ORM কী](10-prisma-orm/CONCEPTS.bn.md#orm-কী) |
| **Document** | MongoDB-তে রাখা একটি তথ্য, যা দেখতে JavaScript-এর Object-এর মতো। | [NoSQL ও Document Model](09-mongodb/CONCEPTS.bn.md#nosql-ও-document-model) |
| **Seed** | নতুন ডেটাবেসে শুরুতেই রাখা নমুনা তথ্য। | [Seeding](10-prisma-orm/CONCEPTS.bn.md#seeding) |

## লগইন
<!-- id: logins -->

| শব্দ | সহজ অর্থ | বিস্তারিত |
|---|---|---|
| **Authentication** | একজন মানুষ আসলে কে, তা জেনে নেওয়া। | [Authentication বনাম Authorization](15-express-auth-api/CONCEPTS.bn.md#authentication-বনাম-authorization) |
| **Authorization** | সেই মানুষটি কী কী করতে পারবেন, তা ঠিক করা। | [Authentication বনাম Authorization](15-express-auth-api/CONCEPTS.bn.md#authentication-বনাম-authorization) |
| **Hash** | এমন একটি হিসাবের ফলাফল, যা থেকে আসল মান বের করা যায় না। পাসওয়ার্ড রাখতে এটি কাজে লাগে। | [পাসওয়ার্ড রাখা](15-express-auth-api/CONCEPTS.bn.md#পাসওয়ার্ড-রাখা) |
| **Token** | এমন একটি লেখা, যা আপনার পরিচয়ের প্রমাণ। ফলে প্রতিবার পাসওয়ার্ড পাঠাতে হয় না। | [JSON Web Token (JWT)](15-express-auth-api/CONCEPTS.bn.md#json-web-token-jwt) |
| **JWT** | এমন একটি Token, যার লেখা পড়া যায়, আর কেউ তা বদলালে স্বাক্ষর দেখে ধরা পড়ে। | [JSON Web Token (JWT)](15-express-auth-api/CONCEPTS.bn.md#json-web-token-jwt) |
| **Cookie** | ছোট একটি মান, যা ব্রাউজার জমা রাখে এবং একই ওয়েবসাইটে ফেরত পাঠায়। | [Token কোথায় রাখবেন](15-express-auth-api/CONCEPTS.bn.md#token-কোথায়-রাখবেন) |
| **Session** | একটি ডিভাইসে একবার লগইন করা থেকে লগআউট পর্যন্ত সময়টুকু। | [লগআউট ও অ্যাকাউন্ট বন্ধ করা](15-express-auth-api/CONCEPTS.bn.md#লগআউট-ও-অ্যাকাউন্ট-বন্ধ-করা) |
| **ভূমিকা (Role)** | একই অধিকার আছে এমন মানুষের দল, যেমন রোগী বা অ্যাডমিন। | [ভূমিকা অনুযায়ী অধিকার](15-express-auth-api/CONCEPTS.bn.md#ভূমিকা-অনুযায়ী-অধিকার) |
| **Rate Limit** | নির্দিষ্ট সময়ে একজন কতগুলো অনুরোধ পাঠাতে পারবেন, তার সীমা। | [অনুরোধের সীমা ও নিরাপত্তার Header](15-express-auth-api/CONCEPTS.bn.md#অনুরোধের-সীমা-ও-নিরাপত্তার-header) |

## দল ও Workspace
<!-- id: teams -->

| শব্দ | সহজ অর্থ | বিস্তারিত |
|---|---|---|
| **SaaS** | এমন প্রোগ্রাম, যা ইনস্টল না করে অনেক গ্রাহক ইন্টারনেটে ব্যবহার করেন এবং মাসে মাসে তার দাম দেন। | [SaaS, Tenant ও Workspace](16-team-workspaces/CONCEPTS.bn.md#saas-tenant-ও-workspace) |
| **Tenant** | এমন প্রোগ্রামের একজন গ্রাহক, সাধারণত একটি প্রতিষ্ঠান। তার তথ্য বাকি সবার থেকে আলাদা রাখতে হয়। | [SaaS, Tenant ও Workspace](16-team-workspaces/CONCEPTS.bn.md#saas-tenant-ও-workspace) |
| **Workspace** | একটি প্রতিষ্ঠানের কাজের জায়গা, যেখানে তার নিজের দল, প্রকল্প ও কাজ থাকে। | [SaaS, Tenant ও Workspace](16-team-workspaces/CONCEPTS.bn.md#saas-tenant-ও-workspace) |
| **আমন্ত্রণ (Invitation)** | গোপন একটি লিংকসহ বার্তা, যা দিয়ে একজন মানুষ কোনো দলে যোগ দিতে পারেন। | [আমন্ত্রণ পাঠানো](16-team-workspaces/CONCEPTS.bn.md#আমন্ত্রণ-পাঠানো) |
| **Row-Level Security** | PostgreSQL-এর ভেতরের একটি নিয়ম, যা ঠিক করে একটি Query আদৌ কোন সারিগুলো দেখতে পাবে। | [Row-Level Security](16-team-workspaces/CONCEPTS.bn.md#row-level-security) |

## সবার জন্য প্রকাশ
<!-- id: going-live -->

| শব্দ | সহজ অর্থ | বিস্তারিত |
|---|---|---|
| **Image** | আপনার প্রোগ্রাম ও তা চালাতে যা যা লাগে, সবকিছুর একটি প্যাকেট। | [Image বনাম Container](12-docker/CONCEPTS.bn.md#image-বনাম-container) |
| **Container** | কোনো Image-এর চলমান একটি কপি। | [Image বনাম Container](12-docker/CONCEPTS.bn.md#image-বনাম-container) |
| **Port** | কম্পিউটারের নম্বর দেওয়া একটি দরজা, যেখান দিয়ে প্রোগ্রাম অনুরোধ পায়। | [Port Mapping](12-docker/CONCEPTS.bn.md#port-mapping) |
| **Volume** | Container-এর বাইরে তথ্য রাখার জায়গা। তাই Container মুছে গেলেও তথ্য থেকে যায়। | [Volume](12-docker/CONCEPTS.bn.md#volume) |
| **Docker Compose** | একটি ফাইলে কয়েকটি Container-এর বর্ণনা লিখে সেগুলো একসঙ্গে চালু করার উপায়। | [Docker Compose](12-docker/CONCEPTS.bn.md#docker-compose) |
| **Healthcheck** | প্রোগ্রামটি এখনো ঠিকমতো চলছে কি না, তা জানতে Docker বারবার যে ছোট পরীক্ষা চালায়। | [Healthcheck](12-docker/CONCEPTS.bn.md#healthcheck) |
| **CI** | এমন একটি সার্ভার, যা প্রতিটি পরিবর্তন নিজে থেকেই পরীক্ষা করে। | [GitHub Actions দিয়ে CI](13-git-github/CONCEPTS.bn.md#github-actions-দিয়ে-ci) |

## সমস্যা সমাধান
<!-- id: problem-solving -->

| শব্দ | সহজ অর্থ | বিস্তারিত |
|---|---|---|
| **Algorithm** | কোনো সমস্যা সমাধানের ধাপগুলো। | [Big O ও কোডের সময়](18-dsa/CONCEPTS.bn.md#big-o-ও-কোডের-সময়) |
| **Data structure** | তথ্য এমনভাবে রাখার উপায়, যাতে একটি বিশেষ ধরনের প্রশ্নের উত্তর দ্রুত পাওয়া যায়। | [Array ও List](18-dsa/CONCEPTS.bn.md#array-ও-list) |
| **Big O** | তথ্য বাড়লে প্রোগ্রামের কাজ কতটা বাড়ে, তা লেখার উপায়। | [Big O ও কোডের সময়](18-dsa/CONCEPTS.bn.md#big-o-ও-কোডের-সময়) |
| **Hash map** | এমন একটি কাঠামো, যেখানে Key দিয়ে প্রায় সঙ্গে সঙ্গে মান পাওয়া যায়। Python-এ এর নাম `dict`। | [Hash Map](18-dsa/CONCEPTS.bn.md#hash-map) |
| **Recursion** | কোনো Function যখন আরও ছোট একটি সমস্যা নিয়ে নিজেকেই ডাকে। | [Recursion](18-dsa/CONCEPTS.bn.md#recursion) |
| **Graph** | কিছু বিন্দু ও তাদের মধ্যকার সংযোগ, যেমন জায়গা ও রাস্তা। | [Graph](18-dsa/CONCEPTS.bn.md#graph) |

## ডেটা ও AI
<!-- id: data-and-ai -->

| শব্দ | সহজ অর্থ | বিস্তারিত |
|---|---|---|
| **Array** | NumPy-তে একই ধরনের মানের একটি ছক, যার পুরোটা নিয়ে একবারে হিসাব করা যায়। | [Array ও Shape](19-numpy/CONCEPTS.bn.md#array-ও-shape) |
| **DataFrame** | pandas-এর টেবিল, যার প্রতিটি কলামের একটি নাম আছে। | [Series ও DataFrame](20-pandas/CONCEPTS.bn.md#series-ও-dataframe) |
| **Star schema** | এমন নকশা, যার মাঝখানে থাকে ঘটনার একটি টেবিল, আর চারপাশে সেগুলোর বর্ণনার ছোট ছোট টেবিল। | [Star Schema](21-power-bi/CONCEPTS.bn.md#star-schema) |
| **Measure** | Power BI-এর এমন একটি হিসাব, যা প্রতিটি Filter-এর জন্য নতুন করে করা হয়। | [Measure ও Calculated Column](21-power-bi/CONCEPTS.bn.md#measure-ও-calculated-column) |
| **Language model** | যে প্রোগ্রাম অসংখ্য লেখা থেকে শিখেছে একটি লেখার পরে কী আসে, আর তাই প্রশ্নের উত্তরও দিতে পারে। | [RAG কী](22-rag/CONCEPTS.bn.md#rag-কী) |
| **RAG** | আগে প্রশ্নের সঙ্গে মানানসই অংশগুলো খুঁজে আনা, তারপর সেগুলো থেকে Language Model-কে দিয়ে উত্তর লেখানো। | [RAG কী](22-rag/CONCEPTS.bn.md#rag-কী) |
| **Embedding** | সংখ্যার একটি তালিকা, যা কোনো লেখার অর্থ বোঝায়। | [Embedding](22-rag/CONCEPTS.bn.md#embedding) |
| **Prompt** | Language Model-কে যে লেখা দেওয়া হয়। | [উৎসসহ Prompt](22-rag/CONCEPTS.bn.md#উৎসসহ-prompt) |
| **Prompt injection** | বাইরে থেকে আসা এমন লেখা, যা Model-কে আদেশ দিতে চেষ্টা করে। | [Prompt Injection](22-rag/CONCEPTS.bn.md#prompt-injection) |

## দলগত কাজ
<!-- id: teamwork -->

| শব্দ | সহজ অর্থ | বিস্তারিত |
|---|---|---|
| **Repository** | প্রকল্পের এমন একটি ফোল্ডার, যার পুরো ইতিহাস Git মনে রাখে। | [Working Tree, Staging ও Commit](13-git-github/CONCEPTS.bn.md#working-tree-staging-ও-commit) |
| **Commit** | ছোট একটি বার্তাসহ সংরক্ষিত প্রকল্পের একটি সংস্করণ। | [Working Tree, Staging ও Commit](13-git-github/CONCEPTS.bn.md#working-tree-staging-ও-commit) |
| **Branch** | কাজের আলাদা একটি ধারা, যা অন্যদের কাজে বাধা দেয় না। | [Branch ও Merge](13-git-github/CONCEPTS.bn.md#branch-ও-merge) |
| **Merge** | এক Branch-এর কাজ আরেকটিতে মিলিয়ে দেওয়া। | [Branch ও Merge](13-git-github/CONCEPTS.bn.md#branch-ও-merge) |
| **Merge Conflict** | দুজন একই লাইন বদলেছেন, তাই কোনটি থাকবে তা Git আপনাকে ঠিক করতে বলে। | [Merge Conflict মেটানো](13-git-github/CONCEPTS.bn.md#merge-conflict-মেটানো) |
| **Pull Request** | মূল Branch-এ যোগ হওয়ার আগে নিজের কাজটি দলকে যাচাই করতে বলা। | [Pull Request ও Code Review](13-git-github/CONCEPTS.bn.md#pull-request-ও-code-review) |
