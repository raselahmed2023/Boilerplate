# শেখার পথ

[English](LEARNING-PATH.md) | [বাংলা](LEARNING-PATH.bn.md)

কোন বিষয়টি আগে শিখবেন, কোন প্রকল্প থেকে শিখবেন এবং কখন পরের ধাপে যাবেন, তা এই পৃষ্ঠায় বলা আছে।

প্রথম পাঁচটি ধাপ Programming Hero-র [Next Level কোর্সের](https://next.programming-hero.com/) অষ্টম ব্যাচের প্রকাশিত সূচি অনুসরণ করে সাজানো। ষষ্ঠ ও সপ্তম ধাপে আছে Python, ডেটা ও AI। এই রিপোজিটরি সেই কোর্সের অংশ নয়, আর এখানে কোর্সের সব বিষয়ও নেই। কোন কোন মডিউল এখানে শেখা যাবে, তা [শেষ অংশে](#কোর্সের-প্রতিটি-মডিউল) দেখুন।

## এই পথ যেভাবে ব্যবহার করবেন
<!-- id: how-to-use -->

মোট সাতটি ধাপ আছে। প্রতিটি ধাপে এই রিপোজিটরির কয়েকটি প্রকল্প কাজে লাগবে:

| ধাপ | যা শিখবেন | প্রকল্প | কোর্সের মডিউল |
|---|---|---|---|
| [১](#ধাপ-১-ওয়েবের-ভিত্তি) | মানুষের ব্যবহারের উপযোগী একটি পৃষ্ঠা তৈরি | [HTML](01-html/README.bn.md), [CSS](02-css/README.bn.md), [JavaScript](03-javascript/README.bn.md), [Git ও GitHub](13-git-github/README.bn.md) | প্রথম মডিউলের আগে |
| [২](#ধাপ-২-typescript-ও-api) | আরও নিরাপদ কোড লেখা ও সার্ভার তৈরি | [TypeScript](04-typescript/README.bn.md), [Node.js + Express](06-node-express/README.bn.md), [GraphQL](24-graphql/README.bn.md) | ১ থেকে ১০ |
| [৩](#ধাপ-৩-ডেটাবেস) | তথ্য জমা রাখা ও আবার খুঁজে আনা | [PostgreSQL](14-postgresql/README.bn.md), [Drizzle ORM](11-drizzle-orm/README.bn.md), [Prisma ORM](10-prisma-orm/README.bn.md), [MongoDB](09-mongodb/README.bn.md) | ১১ থেকে ১৯ |
| [৪](#ধাপ-৪-একটি-পূর্ণাঙ্গ-ব্যাকএন্ড) | সবকিছু একসঙ্গে জোড়া দেওয়া এবং কে কী করতে পারবেন তা ঠিক করা | [লগইনসহ Express API](15-express-auth-api/README.bn.md), [দলের Workspace](16-team-workspaces/README.bn.md) | ২০ থেকে ২৭ |
| [৫](#ধাপ-৫-সবার-জন্য-প্রকাশ) | সব জায়গায় একইভাবে চালানো ও পরীক্ষা করা | [Docker](12-docker/README.bn.md), [Git ও GitHub](13-git-github/README.bn.md) | ৩৮ থেকে ৪৪ |
| [৬](#ধাপ-৬-python-ও-সমস্যা-সমাধান) | দ্বিতীয় একটি ভাষা শেখা ও দ্রুত সমস্যার সমাধান করা | [Python](05-python/README.bn.md), [Data Structure ও Algorithm](18-dsa/README.bn.md), [Python + FastAPI](07-python-fastapi/README.bn.md) | কোর্সে নেই |
| [৭](#ধাপ-৭-ডেটা-ও-ai) | তথ্য ও নথি থেকে উত্তর বের করা | [NumPy](19-numpy/README.bn.md), [pandas](20-pandas/README.bn.md), [Power BI](21-power-bi/README.bn.md), [RAG](22-rag/README.bn.md) | ৪৫ থেকে ৫২-এর কিছু অংশ |

প্রথম পাঁচটি ধাপ একটির পর একটি এগোয়। ষষ্ঠ ও সপ্তম ধাপ আলাদা একটি পথ, যা প্রথম ধাপের পরেই শুরু করতে পারেন।

প্রতিটি প্রকল্পে এই চারটি কাজ করুন:

1. **চালিয়ে দেখুন।** প্রকল্পের `README.bn.md` ফাইলে "যেভাবে চালাবেন" অংশটি অনুসরণ করুন।
2. **কোডের পথ ধরে এগোন।** একই ফাইলে "এই ক্রমে কোড পড়ুন" নামে একটি ছোট তালিকা আছে।
3. **ধারণাগুলো পড়ুন।** `CONCEPTS.bn.md` ফাইলের প্রাথমিক স্তরের বিষয়গুলো দিয়ে শুরু করুন, তারপর মধ্যম স্তরে যান। নিজে কিছু একটা তৈরি করার পর উচ্চতর স্তরের বিষয়গুলো পড়ুন।
4. **কিছু একটা বদলান।** "নিজে পরীক্ষা করুন" অংশে কয়েকটি ছোট পরীক্ষার কথা বলা আছে।

কোনো শব্দ অচেনা লাগলে [শব্দকোষ](GLOSSARY.bn.md) থেকে তার অর্থ দেখে নিন।

<!-- mistake -->
### সাধারণ ভুল: শুধু পড়ে যাওয়া

পড়ার সময় সবকিছু সহজ মনে হয়, কিন্তু ফাঁকা ফাইলের সামনে বসলে হাত থেমে যায়। তাই প্রকল্পটি চালু রেখে পড়ুন। একটি লাইন বদলান এবং ফলাফল দেখার আগে নিজেই অনুমান করুন কী ঘটবে।

## ধাপ ১: ওয়েবের ভিত্তি
<!-- id: web-basics -->

কোর্সটি TypeScript দিয়ে শুরু হয়, তাই তার আগে এই বিষয়গুলো শিখে নিন। এগুলো আগে থেকেই জানা থাকলে সরাসরি দ্বিতীয় ধাপে চলে যান।

| ক্রম | প্রকল্প | যে ধারণাগুলো আগে শিখবেন |
|---|---|---|
| ১ | [HTML](01-html/README.bn.md) | [Element, Tag ও Attribute](01-html/CONCEPTS.bn.md#element-tag-ও-attribute), [Semantic HTML](01-html/CONCEPTS.bn.md#semantic-html), [ফর্ম](01-html/CONCEPTS.bn.md#ফর্ম) |
| ২ | [CSS](02-css/README.bn.md) | [Box Model](02-css/CONCEPTS.bn.md#box-model), [Flexbox](02-css/CONCEPTS.bn.md#flexbox), [CSS Grid](02-css/CONCEPTS.bn.md#css-grid), [Mobile-First Media Query](02-css/CONCEPTS.bn.md#mobile-first-media-query) |
| ৩ | [JavaScript](03-javascript/README.bn.md) | [Function](03-javascript/CONCEPTS.bn.md#function), [Array Method](03-javascript/CONCEPTS.bn.md#array-method), [DOM পরিবর্তন করা](03-javascript/CONCEPTS.bn.md#dom-পরিবর্তন-করা), [Promise](03-javascript/CONCEPTS.bn.md#promise), [fetch-এর সঙ্গে async/await](03-javascript/CONCEPTS.bn.md#fetch-এর-সঙ্গে-asyncawait) |
| ৪ | [Git ও GitHub](13-git-github/README.bn.md) | [Working Tree, Staging ও Commit](13-git-github/CONCEPTS.bn.md#working-tree-staging-ও-commit), [Branch ও Merge](13-git-github/CONCEPTS.bn.md#branch-ও-merge), [Pull Request ও Code Review](13-git-github/CONCEPTS.bn.md#pull-request-ও-code-review) |

Git শেখার জন্য শেষ পর্যন্ত অপেক্ষা করার দরকার নেই। প্রথম পৃষ্ঠা বানানোর সময় থেকেই এটি ব্যবহার করুন।

**দ্বিতীয় ধাপে যাওয়ার আগে নিশ্চিত হোন, আপনি:**

- এমন একটি ফর্মসহ পৃষ্ঠা বানাতে পারেন, যা ফোনেও ঠিকমতো কাজ করে
- `fetch` দিয়ে তথ্য এনে পৃষ্ঠায় দেখাতে পারেন
- `await` কিসের জন্য অপেক্ষা করে, তা বলতে পারেন
- একটি Branch তৈরি করে তাতে Commit করতে এবং Pull Request খুলতে পারেন

## ধাপ ২: TypeScript ও API
<!-- id: typescript-and-apis -->

প্রথমে শিখবেন Type দিয়ে নিজের তথ্যের গঠন কীভাবে বর্ণনা করতে হয়। এরপর এমন একটি সার্ভার তৈরি করবেন, যার সঙ্গে অন্য প্রোগ্রাম কথা বলতে পারে।

| ক্রম | প্রকল্প | যে ধারণাগুলো আগে শিখবেন |
|---|---|---|
| ১ | [TypeScript](04-typescript/README.bn.md) | [মৌলিক Type](04-typescript/CONCEPTS.bn.md#মৌলিক-type), [Union ও Intersection Type](04-typescript/CONCEPTS.bn.md#union-ও-intersection-type), [Generics](04-typescript/CONCEPTS.bn.md#generics), [Utility Type](04-typescript/CONCEPTS.bn.md#utility-type) |
| ২ | [Node.js + Express](06-node-express/README.bn.md) | [REST-এর মূল কথা](06-node-express/CONCEPTS.bn.md#rest-এর-মূল-কথা), [নিজস্ব Middleware](06-node-express/CONCEPTS.bn.md#নিজস্ব-middleware), [Service Layer](06-node-express/CONCEPTS.bn.md#service-layer), [এক জায়গায় ত্রুটি সামলানোর Middleware](06-node-express/CONCEPTS.bn.md#এক-জায়গায়-ত্রুটি-সামলানোর-middleware) |
| ৩ | [GraphQL](24-graphql/README.bn.md) | [GraphQL কী](24-graphql/CONCEPTS.bn.md#graphql-কী), [Schema ও Type](24-graphql/CONCEPTS.bn.md#schema-ও-type), [Resolver](24-graphql/CONCEPTS.bn.md#resolver), [N+1 সমস্যা ও DataLoader](24-graphql/CONCEPTS.bn.md#n1-সমস্যা-ও-dataloader) |

Express প্রকল্পটি JavaScript-এ লেখা, যাতে আপনি শুধু সার্ভারের দিকেই মনোযোগ দিতে পারেন। কোর্সে এই কাজে TypeScript ব্যবহার করা হয়। চতুর্থ ধাপে দুটি একসঙ্গে পাবেন। তার আগে অনুশীলন করতে চাইলে এই প্রকল্পটি নিজেই TypeScript-এ আবার লিখুন।

GraphQL হলো API তৈরির আরেকটি উপায়, যা কোর্সে নেই। কোনো প্রকল্পের একেক পৃষ্ঠায় একই তথ্যের একেক অংশ দরকার হলে এটি পড়ে নিন।

**তৃতীয় ধাপে যাওয়ার আগে নিশ্চিত হোন, আপনি:**

- `any` ছাড়াই একটি Function-এর Parameter ও ফলাফলের Type লিখতে পারেন
- Generic কী, তা নিজের একটি উদাহরণ দিয়ে বোঝাতে পারেন
- একটি অনুরোধ Route থেকে Service পর্যন্ত গিয়ে কীভাবে ফিরে আসে, তা অনুসরণ করতে পারেন
- "পাওয়া যায়নি" ও "ভুল মান", এই দুই অবস্থার জন্য সঠিক Status Code বেছে নিতে পারেন

## ধাপ ৩: ডেটাবেস
<!-- id: databases -->

সরাসরি SQL লেখা দিয়ে শুরু করুন। পরে Drizzle ও Prisma-র মতো টুল আপনার হয়ে SQL লিখে দেবে, তবে তারা কী লিখছে তা আপনাকে বুঝতে হবে।

| ক্রম | প্রকল্প | যে ধারণাগুলো আগে শিখবেন |
|---|---|---|
| ১ | [PostgreSQL](14-postgresql/README.bn.md) | [টেবিল, সারি ও কলাম](14-postgresql/CONCEPTS.bn.md#টেবিল-সারি-ও-কলাম), [Primary, Candidate ও Foreign Key](14-postgresql/CONCEPTS.bn.md#primary-candidate-ও-foreign-key), [SELECT, WHERE ও ORDER BY](14-postgresql/CONCEPTS.bn.md#select-where-ও-order-by), [ER Diagram](14-postgresql/CONCEPTS.bn.md#er-diagram), [Join](14-postgresql/CONCEPTS.bn.md#join) |
| ২ | [Drizzle ORM](11-drizzle-orm/README.bn.md) | [Schema তৈরি করা](11-drizzle-orm/CONCEPTS.bn.md#schema-তৈরি-করা), [Drizzle Kit ও Migration](11-drizzle-orm/CONCEPTS.bn.md#drizzle-kit-ও-migration), [Join ও Aggregation](11-drizzle-orm/CONCEPTS.bn.md#join-ও-aggregation), [Transaction](11-drizzle-orm/CONCEPTS.bn.md#transaction) |
| ৩ | [Prisma ORM](10-prisma-orm/README.bn.md) | [ORM কী](10-prisma-orm/CONCEPTS.bn.md#orm-কী), [One-to-One, One-to-Many ও Many-to-Many Relation](10-prisma-orm/CONCEPTS.bn.md#one-to-one-one-to-many-ও-many-to-many-relation), [include ও select](10-prisma-orm/CONCEPTS.bn.md#include-ও-select) |
| ৪ | [MongoDB](09-mongodb/README.bn.md) | [NoSQL ও Document Model](09-mongodb/CONCEPTS.bn.md#nosql-ও-document-model), [Embedding বনাম Referencing](09-mongodb/CONCEPTS.bn.md#embedding-বনাম-referencing), [Aggregation Pipeline](09-mongodb/CONCEPTS.bn.md#aggregation-pipeline) |

কোর্সে SQL-এর পরে Drizzle ব্যবহার করা হয়। নিজের কোনো প্রকল্পে দরকার হলে Prisma বা MongoDB পড়ে নিন।

**চতুর্থ ধাপে যাওয়ার আগে নিশ্চিত হোন, আপনি:**

- পরস্পর সম্পর্কিত দুটি টেবিলের নকশা করতে এবং Foreign Key কী কাজ করে তা বোঝাতে পারেন
- প্রতিটি কোর্সের বিক্রির তালিকা বানাতে পারেন, যেখানে একটিও বিক্রি না হওয়া কোর্সও থাকবে
- কোনো তথ্য না হারিয়ে Migration দিয়ে নতুন কলাম যোগ করতে পারেন
- অর্ডার নেওয়ার সময় Transaction কেন দরকার, তা বলতে পারেন
- কোনো Query কেন ধীর, তা `EXPLAIN` দিয়ে খুঁজে বের করতে পারেন

## ধাপ ৪: একটি পূর্ণাঙ্গ ব্যাকএন্ড
<!-- id: complete-backend -->

এবার সব অংশ একসঙ্গে জোড়া লাগবে। TypeScript-এ লেখা এই API-এর একটি ডেটাবেস আছে, আর এখানে প্রত্যেকে শুধু নিজের জন্য নির্ধারিত তথ্যটুকুই দেখতে পান।

| ক্রম | প্রকল্প | যে ধারণাগুলো আগে শিখবেন |
|---|---|---|
| ১ | [লগইনসহ Express API](15-express-auth-api/README.bn.md) | [ফোল্ডার ও স্তর](15-express-auth-api/CONCEPTS.bn.md#ফোল্ডার-ও-স্তর), [Authentication বনাম Authorization](15-express-auth-api/CONCEPTS.bn.md#authentication-বনাম-authorization), [নিবন্ধন ও লগইন](15-express-auth-api/CONCEPTS.bn.md#নিবন্ধন-ও-লগইন), [JSON Web Token (JWT)](15-express-auth-api/CONCEPTS.bn.md#json-web-token-jwt), [সুরক্ষিত Route](15-express-auth-api/CONCEPTS.bn.md#সুরক্ষিত-route), [তথ্যটি কার?](15-express-auth-api/CONCEPTS.bn.md#তথ্যটি-কার) |
| ২ | [দলের Workspace](16-team-workspaces/README.bn.md) | [SaaS, Tenant ও Workspace](16-team-workspaces/CONCEPTS.bn.md#saas-tenant-ও-workspace), [সদস্যপদ](16-team-workspaces/CONCEPTS.bn.md#সদস্যপদ), [Workspace-এর Guard](16-team-workspaces/CONCEPTS.bn.md#workspace-এর-guard), [প্রতিটি Query-তে Workspace-এর নাম](16-team-workspaces/CONCEPTS.bn.md#প্রতিটি-query-তে-workspace-এর-নাম), [Row-Level Security](16-team-workspaces/CONCEPTS.bn.md#row-level-security), [আমন্ত্রণ পাঠানো](16-team-workspaces/CONCEPTS.bn.md#আমন্ত্রণ-পাঠানো) |

এখানকার সবচেয়ে বড় প্রকল্প এই দুটিই, তাই সময় নিয়ে পড়ুন। পরীক্ষাগুলোও পড়ুন। একজন আক্রমণকারী কী কী চেষ্টা করতে পারেন, তা সেখানে দেখা যায়।

**পঞ্চম ধাপে যাওয়ার আগে নিশ্চিত হোন, আপনি:**

- একটি অনুরোধ Guard ও Service পার হয়ে কীভাবে SQL পর্যন্ত যায়, তা অনুসরণ করতে পারেন
- `401` ও `403`-এর পার্থক্য বোঝাতে পারেন
- ডেটাবেসে পাসওয়ার্ড না রেখে তার Hash রাখা হয় কেন, তা বলতে পারেন
- চুরি করা একটি Access Token দিয়ে কী করা যায় এবং কতক্ষণ, তা বলতে পারেন
- একজন যে অন্যজনের তথ্য খুলতে পারেন না, তা একটি পরীক্ষা লিখে প্রমাণ করতে পারেন
- একই ডেটাবেসে দুটি প্রতিষ্ঠানকে আলাদা রাখার তিনটি দেয়ালের নাম বলতে পারেন
- কেউ দল ছেড়ে গেলে তাঁর কাজ ও পাঠানো আমন্ত্রণগুলোর কী হওয়া উচিত, তা বলতে পারেন

## ধাপ ৫: সবার জন্য প্রকাশ
<!-- id: going-live -->

আপনার প্রোগ্রাম নিজের কম্পিউটারে চলছে। এবার সেটি অন্য সব কম্পিউটারেও একইভাবে চলা দরকার, আর প্রতিটি পরিবর্তনের পর তার প্রমাণও পাওয়া দরকার।

| ক্রম | প্রকল্প | যে ধারণাগুলো আগে শিখবেন |
|---|---|---|
| ১ | [Docker](12-docker/README.bn.md) | [Image বনাম Container](12-docker/CONCEPTS.bn.md#image-বনাম-container), [Dockerfile-এর গঠন](12-docker/CONCEPTS.bn.md#dockerfile-এর-গঠন), [Volume](12-docker/CONCEPTS.bn.md#volume), [Docker Compose](12-docker/CONCEPTS.bn.md#docker-compose) |
| ২ | [Git ও GitHub](13-git-github/README.bn.md) | [GitHub Actions দিয়ে CI](13-git-github/CONCEPTS.bn.md#github-actions-দিয়ে-ci) |

আসল সার্ভারে তোলার আগেই এই ধাপ শেষ হয়। NGINX, ভাড়া করা সার্ভার ও নিজে থেকে প্রকাশ হওয়ার ব্যবস্থা এখনো এই রিপোজিটরিতে নেই।

**ওয়েবের অংশটি তখনই শেষ হবে, যখন আপনি:**

- একটি কমান্ডেই API ও তার ডেটাবেস চালু করতে পারেন
- তথ্য না হারিয়ে একটি Container বদলে ফেলতে পারেন
- প্রতিটি Pull Request-এ পরীক্ষাগুলো নিজে থেকে চলতে দেখেন

## ধাপ ৬: Python ও সমস্যা সমাধান
<!-- id: python-and-algorithms -->

এই ধাপটি কোর্সের অংশ নয়। দ্বিতীয় ভাষা হিসেবে Python খুব ভালো: অল্প কয়েক লাইনে অনেক কাজ হয়, আর ডেটা ও AI-এর বেশির ভাগ কাজ এতেই করা হয়। এখানে ওয়েবের প্রকল্পগুলো লাগে না, তাই প্রথম ধাপের পরেই শুরু করতে পারেন।

| ক্রম | প্রকল্প | যে ধারণাগুলো আগে শিখবেন |
|---|---|---|
| ১ | [Python](05-python/README.bn.md) | [Virtual Environment](05-python/CONCEPTS.bn.md#virtual-environment), [Collection](05-python/CONCEPTS.bn.md#collection), [List ও Dict Comprehension](05-python/CONCEPTS.bn.md#list-ও-dict-comprehension), [JSON ও CSV ফাইল](05-python/CONCEPTS.bn.md#json-ও-csv-ফাইল), [OOP ও @dataclass](05-python/CONCEPTS.bn.md#oop-ও-dataclass) |
| ২ | [Data Structure ও Algorithm](18-dsa/README.bn.md) | [Big O ও কোডের সময়](18-dsa/CONCEPTS.bn.md#big-o-ও-কোডের-সময়), [Hash Map](18-dsa/CONCEPTS.bn.md#hash-map), [Recursion](18-dsa/CONCEPTS.bn.md#recursion), [Binary Search](18-dsa/CONCEPTS.bn.md#binary-search), [BFS ও DFS](18-dsa/CONCEPTS.bn.md#bfs-ও-dfs) |
| ৩ | [Python + FastAPI](07-python-fastapi/README.bn.md) | [FastAPI App ও APIRouter](07-python-fastapi/CONCEPTS.bn.md#fastapi-app-ও-apirouter), [Response Model](07-python-fastapi/CONCEPTS.bn.md#response-model), [Pydantic v2 দিয়ে তথ্য যাচাই](07-python-fastapi/CONCEPTS.bn.md#pydantic-v2-দিয়ে-তথ্য-যাচাই), [Dependency Injection](07-python-fastapi/CONCEPTS.bn.md#dependency-injection) |

চাকরির সাক্ষাৎকারে প্রায়ই Algorithm নিয়ে প্রশ্ন আসে। তাই আমাদের কোড দেখার আগে প্রতিটি সমস্যা নিজে সমাধানের চেষ্টা করুন।

FastAPI প্রকল্পে Express প্রকল্পের দোকানের API-টিই Python-এ লেখা। দুটি পাশাপাশি খুলে তুলনা করুন। সপ্তম ধাপের জন্য এটি লাগবে না।

**সপ্তম ধাপে যাওয়ার আগে নিশ্চিত হোন, আপনি:**

- একটি Virtual Environment-এ Package ইনস্টল করতে পারেন
- একটি CSV ফাইল পড়ে তার কোনো কলামের যোগফল বের করতে পারেন
- তথ্য দ্বিগুণ হলে লুপের ভেতরের লুপে কত গুণ সময় লাগে, তা বলতে পারেন
- List, Dict ও Set-এর মধ্যে কোনটি কখন ব্যবহার করবেন, তা কারণসহ বলতে পারেন

## ধাপ ৭: ডেটা ও AI
<!-- id: data-and-ai -->

এবার একটি একটি মান নয়, পুরো টেবিল নিয়ে একসঙ্গে কাজ করবেন। সেখান থেকে উত্তর বের করবেন, রিপোর্টে তা দেখাবেন, আর নিজের নথি থেকে প্রশ্নের উত্তর দিতে Language Model ব্যবহার করবেন। এর মধ্যে কোর্সে আছে শুধু শেষ বিষয়টি, RAG।

| ক্রম | প্রকল্প | যে ধারণাগুলো আগে শিখবেন |
|---|---|---|
| ১ | [NumPy](19-numpy/README.bn.md) | [Array ও Shape](19-numpy/CONCEPTS.bn.md#array-ও-shape), [Vectorized হিসাব](19-numpy/CONCEPTS.bn.md#vectorized-হিসাব), [Aggregation ও Axis](19-numpy/CONCEPTS.bn.md#aggregation-ও-axis), [Broadcasting](19-numpy/CONCEPTS.bn.md#broadcasting) |
| ২ | [pandas](20-pandas/README.bn.md) | [Series ও DataFrame](20-pandas/CONCEPTS.bn.md#series-ও-dataframe), [সারি বাছাই](20-pandas/CONCEPTS.bn.md#সারি-বাছাই), [দল ধরে হিসাব (groupby)](20-pandas/CONCEPTS.bn.md#দল-ধরে-হিসাব-groupby), [টেবিল জোড়া দেওয়া (merge)](20-pandas/CONCEPTS.bn.md#টেবিল-জোড়া-দেওয়া-merge), [তথ্য পরিষ্কার করা](20-pandas/CONCEPTS.bn.md#তথ্য-পরিষ্কার-করা) |
| ৩ | [Power BI](21-power-bi/README.bn.md) | [Power Query দিয়ে তথ্য পরিষ্কার](21-power-bi/CONCEPTS.bn.md#power-query-দিয়ে-তথ্য-পরিষ্কার), [Star Schema](21-power-bi/CONCEPTS.bn.md#star-schema), [Relationship-এর খুঁটিনাটি](21-power-bi/CONCEPTS.bn.md#relationship-এর-খুঁটিনাটি), [Measure ও Calculated Column](21-power-bi/CONCEPTS.bn.md#measure-ও-calculated-column) |
| ৪ | [RAG](22-rag/README.bn.md) | [RAG কী](22-rag/CONCEPTS.bn.md#rag-কী), [Embedding](22-rag/CONCEPTS.bn.md#embedding), [Chunking](22-rag/CONCEPTS.bn.md#chunking), [উৎসসহ Prompt](22-rag/CONCEPTS.bn.md#উৎসসহ-prompt), [Retrieval মূল্যায়ন](22-rag/CONCEPTS.bn.md#retrieval-মূল্যায়ন) |

Power BI Desktop শুধু Windows-এ চলে। আপনার কম্পিউটারে অন্য কোনো সিস্টেম থাকলে pandas শেষ করে সরাসরি RAG-এ চলে যান।

**পুরো পথটি তখনই শেষ হবে, যখন আপনি:**

- সংখ্যার ওপর চালানো একটি লুপের বদলে NumPy-র এক লাইন লিখতে পারেন
- একটি অগোছালো টেবিল পরিষ্কার করতে এবং কোন সারি কেন বাদ দিলেন তা বলতে পারেন
- রিপোর্টের মোট সংখ্যাটি অন্য উপায়ে হিসাব করে মিলিয়ে নিতে পারেন
- AI ভুল উত্তর দিলে সমস্যাটি খোঁজার অংশে, নাকি Model-এ, তা ধরতে পারেন

### পেছনের গণিত

এই গণিত ছাড়াই শুরু করতে পারেন। কোনো পাঠের একটি ধারণা কঠিন লাগলে যে উৎসটি মানানসই, সেটি খুলুন। পাঁচটিই ইংরেজিতে, আর বিনা মূল্যে। কোনটির পরে কোনটি দেখবেন, তা ছোট ছোট পরীক্ষাসহ লেখা আছে এই ব্লগে: [ডেটা ও AI-এর পেছনের গণিত](site/blog/math-for-data-and-ai.bn.md)।

| উৎস | যে কাজে সবচেয়ে ভালো | যেখান থেকে শুরু করবেন |
|---|---|---|
| [3Blue1Brown](https://www.3blue1brown.com/?topic=linear-algebra) | Vector ও Matrix আসলে কী করে, তা চোখে দেখা | [Vectors](https://www.3blue1brown.com/lessons/vectors) |
| [StatQuest](https://statquest.org/video_index.html#stats_fundamentals) | সহজ ভাষায় পরিসংখ্যান, একবারে একটি করে ছোট ধারণা | তালিকার "Histograms, Clearly Explained" |
| [Seeing Theory](https://seeing-theory.brown.edu/) | কয়েন ছুড়ে ও ছক্কা চেলে সম্ভাবনা বোঝা | [Basic Probability](https://seeing-theory.brown.edu/basic-probability/index.html) |
| Gilbert Strang-এর [MIT 18.06](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/) | বিশ্ববিদ্যালয়ের পুরো একটি Linear Algebra কোর্স, সঙ্গে অনুশীলনী ও সমাধান | [The Geometry of Linear Equations](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/the-geometry-of-linear-equations/) |
| [Mathematics for Machine Learning](https://mml-book.github.io/) | ভিত্তি মজবুত করা, যদি নিজেই Model বানাতে চান | বিনা মূল্যের PDF-এর দ্বিতীয় অধ্যায়, Linear Algebra |

## বাড়তি পথ
<!-- id: side-routes -->

এই প্রকল্পগুলো কোর্সের অংশ নয়, তাই চাইলে বাদ দিতে পারেন:

- [Go](23-go/README.bn.md): ছোট একটি ভাষা, যা একসঙ্গে অনেক কাজ করে এমন সার্ভার ও টার্মিনালের টুল বানাতে উপযোগী। আগে অন্য একটি ভাষা ভালো করে শিখে নিন। দ্বিতীয় ধাপের পরে শুরু করতে পারেন।
- [Rust](17-rust/README.bn.md): দ্রুত একটি ভাষা, যার Compiler প্রোগ্রাম চলার আগেই অনেক ভুল ধরে ফেলে। আগে অন্য একটি ভাষা ভালো করে শিখে নিন। দ্বিতীয় ধাপের পরে শুরু করতে পারেন।
- [Rattle](08-rattle/README.bn.md): কোড যে সঠিক, তা প্রমাণ করার জন্য Anthropic-এর একটি গবেষণামূলক ভাষা। এটি Rust-এ অভিজ্ঞ ও কৌতূহলী ডেভেলপারদের জন্য, বাস্তব পণ্যে ব্যবহারের জন্য নয়।

## কোর্সের প্রতিটি মডিউল
<!-- id: course-modules -->

কোর্সের কোনো বিষয় এই রিপোজিটরির কোথায় আছে, তা এই তালিকা থেকে খুঁজে নিন। কোর্সে মোট ৫৮টি মডিউল আছে। এর মধ্যে ছয়টিতে (৪, ১০, ১৭, ২৮, ৩৭ ও ৫৩) নতুন কিছু শেখানো হয় না, নিজে কাজ করে জমা দিতে হয়। বাকি ৫২টির মধ্যে ২৬টি এখানে ভালোভাবে ব্যাখ্যা করা হয়েছে, ১২টি আংশিকভাবে আছে এবং ১৪টি এখনো নেই।

- **আছে:** মূল ধারণাগুলো এখানে ব্যাখ্যা করা হয়েছে।
- **আংশিক:** কিছু ধারণা আছে। কী বাকি, তা শেষ কলামে লেখা আছে।
- **এখনো নেই:** এখানে কিছু লেখা হয়নি। পড়ার মতো ভালো কোনো উৎস থাকলে তার লিংক শেষ কলামে দেওয়া আছে।

### প্রথম মিশন: TypeScript

| মডিউল | এখানে আছে? | যা পড়বেন | যা এখানে নেই |
|---|---|---|---|
| ১. Type-এর শুরু | আছে | [কঠোর tsconfig](04-typescript/CONCEPTS.bn.md#কঠোর-tsconfig), [মৌলিক Type](04-typescript/CONCEPTS.bn.md#মৌলিক-type), [Union ও Intersection Type](04-typescript/CONCEPTS.bn.md#union-ও-intersection-type), [unknown বনাম any](04-typescript/CONCEPTS.bn.md#unknown-বনাম-any), [Destructuring](03-javascript/CONCEPTS.bn.md#destructuring), [Spread ও Rest](03-javascript/CONCEPTS.bn.md#spread-ও-rest), [Optional Chaining](03-javascript/CONCEPTS.bn.md#optional-chaining) | – |
| ২. উন্নত Type | আছে | [type বনাম interface](04-typescript/CONCEPTS.bn.md#type-বনাম-interface), [Generics](04-typescript/CONCEPTS.bn.md#generics), [keyof](04-typescript/CONCEPTS.bn.md#keyof), [as const ও Enum](04-typescript/CONCEPTS.bn.md#as-const-ও-enum), [Utility Type](04-typescript/CONCEPTS.bn.md#utility-type), [Mapped Type](04-typescript/CONCEPTS.bn.md#mapped-type), [Conditional Type](04-typescript/CONCEPTS.bn.md#conditional-type), [Template Literal Type](04-typescript/CONCEPTS.bn.md#template-literal-type) | – |
| ৩. Object-Oriented Programming | আংশিক | [Prototype ও Class](03-javascript/CONCEPTS.bn.md#prototype-ও-class), [Narrowing ও Type Guard](04-typescript/CONCEPTS.bn.md#narrowing-ও-type-guard) | Abstract Class, `private` ও `protected`: [Class নিয়ে TypeScript-এর নির্দেশিকা](https://www.typescriptlang.org/docs/handbook/2/classes.html) |

### দ্বিতীয় মিশন: ব্যাকএন্ড

| মডিউল | এখানে আছে? | যা পড়বেন | যা এখানে নেই |
|---|---|---|---|
| ৫. Node.js যেভাবে কাজ করে | আংশিক | [REST-এর মূল কথা](06-node-express/CONCEPTS.bn.md#rest-এর-মূল-কথা), [Event Loop](03-javascript/CONCEPTS.bn.md#event-loop), [Promise](03-javascript/CONCEPTS.bn.md#promise), [fetch-এর সঙ্গে async/await](03-javascript/CONCEPTS.bn.md#fetch-এর-সঙ্গে-asyncawait), [try/catch দিয়ে ত্রুটি সামলানো](03-javascript/CONCEPTS.bn.md#trycatch-দিয়ে-ত্রুটি-সামলানো), [ES Module](03-javascript/CONCEPTS.bn.md#es-module) | CommonJS, npm ও `package.json`: [Node.js-এর নির্দেশিকা](https://nodejs.org/learn) |
| ৬. Framework ছাড়া সার্ভার | আংশিক | [Environment Variable](06-node-express/CONCEPTS.bn.md#environment-variable), [Stream ও বড় উত্তর](06-node-express/CONCEPTS.bn.md#stream-ও-বড়-উত্তর) | ফাইল, সাধারণ HTTP সার্ভার, ত্রুটি খোঁজা: [Node.js-এর নির্দেশিকা](https://nodejs.org/learn) |
| ৭. Express | আছে | [Express App ও Router](06-node-express/CONCEPTS.bn.md#express-app-ও-router), [Route Params, Query ও Body](06-node-express/CONCEPTS.bn.md#route-params-query-ও-body), [নিজস্ব Middleware](06-node-express/CONCEPTS.bn.md#নিজস্ব-middleware), [HTTP Status Code](06-node-express/CONCEPTS.bn.md#http-status-code), [API পরীক্ষা](06-node-express/CONCEPTS.bn.md#api-পরীক্ষা), [সব উত্তরের একই গঠন](15-express-auth-api/CONCEPTS.bn.md#সব-উত্তরের-একই-গঠন) | – |
| ৮. Node.js থেকে PostgreSQL | আছে | [টেবিল, সারি ও কলাম](14-postgresql/CONCEPTS.bn.md#টেবিল-সারি-ও-কলাম), [Data Type](14-postgresql/CONCEPTS.bn.md#data-type), [SELECT, WHERE ও ORDER BY](14-postgresql/CONCEPTS.bn.md#select-where-ও-order-by), [INSERT, UPDATE ও DELETE](14-postgresql/CONCEPTS.bn.md#insert-update-ও-delete), [Node.js থেকে Pool ও নিরাপদ Query](14-postgresql/CONCEPTS.bn.md#nodejs-থেকে-pool-ও-নিরাপদ-query), [লগইনসহ Express API](15-express-auth-api/README.bn.md) | – |
| ৯. গোছানো কোডের গঠন | আছে | [ফোল্ডার ও স্তর](15-express-auth-api/CONCEPTS.bn.md#ফোল্ডার-ও-স্তর), [SOLID ও Dependency Injection](15-express-auth-api/CONCEPTS.bn.md#solid-ও-dependency-injection), [Zod দিয়ে অনুরোধ যাচাই](15-express-auth-api/CONCEPTS.bn.md#zod-দিয়ে-অনুরোধ-যাচাই), [API-এর নথি](15-express-auth-api/CONCEPTS.bn.md#api-এর-নথি), [Service Layer](06-node-express/CONCEPTS.bn.md#service-layer), [এক জায়গায় ত্রুটি সামলানোর Middleware](06-node-express/CONCEPTS.bn.md#এক-জায়গায়-ত্রুটি-সামলানোর-middleware) | – |

### তৃতীয় মিশন: ডেটাবেসের নকশা

| মডিউল | এখানে আছে? | যা পড়বেন | যা এখানে নেই |
|---|---|---|---|
| ১১. Relational Model | আছে | [টেবিল, সারি ও কলাম](14-postgresql/CONCEPTS.bn.md#টেবিল-সারি-ও-কলাম), [Primary, Candidate ও Foreign Key](14-postgresql/CONCEPTS.bn.md#primary-candidate-ও-foreign-key), [ER Diagram](14-postgresql/CONCEPTS.bn.md#er-diagram) | – |
| ১২. Normalization | আছে | [Normalization](14-postgresql/CONCEPTS.bn.md#normalization), [ER Diagram](14-postgresql/CONCEPTS.bn.md#er-diagram), [PostgreSQL ও psql](14-postgresql/CONCEPTS.bn.md#postgresql-ও-psql) | – |
| ১৩. টেবিল ও তার নিয়ম | আছে | [PostgreSQL ও psql](14-postgresql/CONCEPTS.bn.md#postgresql-ও-psql), [Data Type](14-postgresql/CONCEPTS.bn.md#data-type), [Constraint](14-postgresql/CONCEPTS.bn.md#constraint), [Role ও Privilege](14-postgresql/CONCEPTS.bn.md#role-ও-privilege) | ধাপে ধাপে pgAdmin-এর ব্যবহার: [pgAdmin-এর নির্দেশিকা](https://www.pgadmin.org/docs/pgadmin4/latest/getting_started.html) |
| ১৪. তথ্য পড়া ও বদলানো | আছে | [SELECT, WHERE ও ORDER BY](14-postgresql/CONCEPTS.bn.md#select-where-ও-order-by), [NULL ও COALESCE](14-postgresql/CONCEPTS.bn.md#null-ও-coalesce), [INSERT, UPDATE ও DELETE](14-postgresql/CONCEPTS.bn.md#insert-update-ও-delete), [ALTER TABLE](14-postgresql/CONCEPTS.bn.md#alter-table) | – |
| ১৫. Join ও দলভিত্তিক হিসাব | আছে | [তারিখ ও Time Zone](14-postgresql/CONCEPTS.bn.md#তারিখ-ও-time-zone), [GROUP BY ও HAVING](14-postgresql/CONCEPTS.bn.md#group-by-ও-having), [সম্পর্কযুক্ত সারি মোছা](14-postgresql/CONCEPTS.bn.md#সম্পর্কযুক্ত-সারি-মোছা), [Join](14-postgresql/CONCEPTS.bn.md#join) | – |
| ১৬. উন্নত SQL | আছে | [Subquery ও WITH](14-postgresql/CONCEPTS.bn.md#subquery-ও-with), [View](14-postgresql/CONCEPTS.bn.md#view), [Function ও Procedure](14-postgresql/CONCEPTS.bn.md#function-ও-procedure), [Trigger](14-postgresql/CONCEPTS.bn.md#trigger), [Index ও EXPLAIN](14-postgresql/CONCEPTS.bn.md#index-ও-explain), [Window Function](14-postgresql/CONCEPTS.bn.md#window-function), [Recursive Query](14-postgresql/CONCEPTS.bn.md#recursive-query) | – |

### চতুর্থ মিশন: একটি পূর্ণাঙ্গ পণ্য

| মডিউল | এখানে আছে? | যা পড়বেন | যা এখানে নেই |
|---|---|---|---|
| ১৮. Drizzle ORM | আছে | [SQL-কে প্রাধান্য দেওয়া](11-drizzle-orm/CONCEPTS.bn.md#sql-কে-প্রাধান্য-দেওয়া), [Schema তৈরি করা](11-drizzle-orm/CONCEPTS.bn.md#schema-তৈরি-করা), [Drizzle Kit ও Migration](11-drizzle-orm/CONCEPTS.bn.md#drizzle-kit-ও-migration), [Type-সহ Query](11-drizzle-orm/CONCEPTS.bn.md#type-সহ-query) | Drizzle Studio |
| ১৯. Relation ও বড় Query | আছে | [Relation তৈরি করা](11-drizzle-orm/CONCEPTS.bn.md#relation-তৈরি-করা), [Relational Query API](11-drizzle-orm/CONCEPTS.bn.md#relational-query-api), [Join ও Aggregation](11-drizzle-orm/CONCEPTS.bn.md#join-ও-aggregation), [Transaction](11-drizzle-orm/CONCEPTS.bn.md#transaction), [Cursor দিয়ে পাতা ভাগ করা](11-drizzle-orm/CONCEPTS.bn.md#cursor-দিয়ে-পাতা-ভাগ-করা) | – |
| ২০. Multi-tenant নকশা | আছে | [SaaS, Tenant ও Workspace](16-team-workspaces/CONCEPTS.bn.md#saas-tenant-ও-workspace), [চাহিদা থেকে টেবিল](16-team-workspaces/CONCEPTS.bn.md#চাহিদা-থেকে-টেবিল), [তথ্য আলাদা রাখার তিন উপায়](16-team-workspaces/CONCEPTS.bn.md#তথ্য-আলাদা-রাখার-তিন-উপায়), [প্রতিটি Query-তে Workspace-এর নাম](16-team-workspaces/CONCEPTS.bn.md#প্রতিটি-query-তে-workspace-এর-নাম), [Workspace-সহ Key](16-team-workspaces/CONCEPTS.bn.md#workspace-সহ-key), [Row-Level Security](16-team-workspaces/CONCEPTS.bn.md#row-level-security) | প্রতিটি প্রতিষ্ঠানের জন্য আলাদা ডেটাবেস: [Microsoft-এর নির্দেশিকা](https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/overview) |
| ২১. প্রকল্প সাজানো ও তথ্য যাচাই | আছে | [Environment Variable](06-node-express/CONCEPTS.bn.md#environment-variable), [ফোল্ডার ও স্তর](15-express-auth-api/CONCEPTS.bn.md#ফোল্ডার-ও-স্তর), [Zod দিয়ে অনুরোধ যাচাই](15-express-auth-api/CONCEPTS.bn.md#zod-দিয়ে-অনুরোধ-যাচাই), [সব উত্তরের একই গঠন](15-express-auth-api/CONCEPTS.bn.md#সব-উত্তরের-একই-গঠন), [Async ত্রুটির Wrapper](06-node-express/CONCEPTS.bn.md#async-ত্রুটির-wrapper), [এক জায়গায় ত্রুটি সামলানোর Middleware](06-node-express/CONCEPTS.bn.md#এক-জায়গায়-ত্রুটি-সামলানোর-middleware) | – |
| ২২. JWT দিয়ে লগইন | আছে | [Authentication বনাম Authorization](15-express-auth-api/CONCEPTS.bn.md#authentication-বনাম-authorization), [পাসওয়ার্ড রাখা](15-express-auth-api/CONCEPTS.bn.md#পাসওয়ার্ড-রাখা), [নিবন্ধন ও লগইন](15-express-auth-api/CONCEPTS.bn.md#নিবন্ধন-ও-লগইন), [JSON Web Token (JWT)](15-express-auth-api/CONCEPTS.bn.md#json-web-token-jwt), [Token কোথায় রাখবেন](15-express-auth-api/CONCEPTS.bn.md#token-কোথায়-রাখবেন) | – |
| ২৩. ভূমিকা ও সুরক্ষিত Route | আছে | [সুরক্ষিত Route](15-express-auth-api/CONCEPTS.bn.md#সুরক্ষিত-route), [ভূমিকা অনুযায়ী অধিকার](15-express-auth-api/CONCEPTS.bn.md#ভূমিকা-অনুযায়ী-অধিকার), [তথ্যটি কার?](15-express-auth-api/CONCEPTS.bn.md#তথ্যটি-কার), [Refresh Token বদলানো](15-express-auth-api/CONCEPTS.bn.md#refresh-token-বদলানো), [লগআউট ও অ্যাকাউন্ট বন্ধ করা](15-express-auth-api/CONCEPTS.bn.md#লগআউট-ও-অ্যাকাউন্ট-বন্ধ-করা), [ভুলে যাওয়া পাসওয়ার্ড](15-express-auth-api/CONCEPTS.bn.md#ভুলে-যাওয়া-পাসওয়ার্ড), [লগইনের পরীক্ষা](15-express-auth-api/CONCEPTS.bn.md#লগইনের-পরীক্ষা) | – |
| ২৪. দল ও Workspace | আছে | [সদস্যপদ](16-team-workspaces/CONCEPTS.bn.md#সদস্যপদ), [Workspace-এর Guard](16-team-workspaces/CONCEPTS.bn.md#workspace-এর-guard), [Workspace-এর ভেতরের ভূমিকা](16-team-workspaces/CONCEPTS.bn.md#workspace-এর-ভেতরের-ভূমিকা), [আমন্ত্রণ পাঠানো](16-team-workspaces/CONCEPTS.bn.md#আমন্ত্রণ-পাঠানো), [সদস্য বাদ দেওয়া](16-team-workspaces/CONCEPTS.bn.md#সদস্য-বাদ-দেওয়া), [মালিকানা হস্তান্তর](16-team-workspaces/CONCEPTS.bn.md#মালিকানা-হস্তান্তর) | – |
| ২৫. ফাইল | এখনো নেই | – | আপলোড ও অনলাইনে ফাইল রাখা: [OWASP-এর নির্দেশিকা](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html) |
| ২৬. খোঁজা, বাছাই ও পৃষ্ঠা ভাগ | আছে | [Pagination](06-node-express/CONCEPTS.bn.md#pagination), [Type-সহ Query](11-drizzle-orm/CONCEPTS.bn.md#type-সহ-query), [Filtering, Sorting ও Pagination](10-prisma-orm/CONCEPTS.bn.md#filtering-sorting-ও-pagination), [Index ও EXPLAIN](14-postgresql/CONCEPTS.bn.md#index-ও-explain), [Full-Text Search](14-postgresql/CONCEPTS.bn.md#full-text-search) | – |
| ২৭. বাস্তব ব্যবহারের ব্যাকএন্ড | আছে | [Transaction ও Lock](14-postgresql/CONCEPTS.bn.md#transaction-ও-lock), [একই মুহূর্তে দুটি অনুরোধ](15-express-auth-api/CONCEPTS.bn.md#একই-মুহূর্তে-দুটি-অনুরোধ), [অনুরোধের সীমা ও নিরাপত্তার Header](15-express-auth-api/CONCEPTS.bn.md#অনুরোধের-সীমা-ও-নিরাপত্তার-header), [CORS](06-node-express/CONCEPTS.bn.md#cors), [Log, অবস্থা যাচাই ও ঠিকভাবে থামা](15-express-auth-api/CONCEPTS.bn.md#log-অবস্থা-যাচাই-ও-ঠিকভাবে-থামা), [API-এর নথি](15-express-auth-api/CONCEPTS.bn.md#api-এর-নথি) | API-এর ওপর নজর রেখে সতর্কবার্তা পাঠানোর ব্যবস্থা |
| ২৯ থেকে ৩৬. Next.js দিয়ে ফ্রন্টএন্ড | এখনো নেই | – | পৃষ্ঠা, লগইন, ড্যাশবোর্ড, ফর্ম, টেবিল, চার্ট: [Next.js-এর কোর্স](https://nextjs.org/learn) |

### পঞ্চম মিশন: সবার জন্য প্রকাশ

| মডিউল | এখানে আছে? | যা পড়বেন | যা এখানে নেই |
|---|---|---|---|
| ৩৮. Docker-এর শুরু | আছে | [Image বনাম Container](12-docker/CONCEPTS.bn.md#image-বনাম-container) | – |
| ৩৯. Image ও Container | আছে | [Dockerfile-এর গঠন](12-docker/CONCEPTS.bn.md#dockerfile-এর-গঠন), [Layer Caching](12-docker/CONCEPTS.bn.md#layer-caching), [Multi-Stage Build](12-docker/CONCEPTS.bn.md#multi-stage-build), [Log](12-docker/CONCEPTS.bn.md#log) | Docker Hub-এ Image প্রকাশ করা |
| ৪০. Volume ও তথ্য | আছে | [Volume](12-docker/CONCEPTS.bn.md#volume), [Environment Variable](12-docker/CONCEPTS.bn.md#environment-variable), [.dockerignore](12-docker/CONCEPTS.bn.md#dockerignore) | – |
| ৪১. Network | আছে | [Docker Network](12-docker/CONCEPTS.bn.md#docker-network), [Port Mapping](12-docker/CONCEPTS.bn.md#port-mapping) | – |
| ৪২ ও ৪৩. একাধিক Container | আছে | [Docker Compose](12-docker/CONCEPTS.bn.md#docker-compose), [Healthcheck](12-docker/CONCEPTS.bn.md#healthcheck) | Next.js-এর Container, Makefile |
| ৪৪. নিজের সার্ভার | আংশিক | [GitHub Actions দিয়ে CI](13-git-github/CONCEPTS.bn.md#github-actions-দিয়ে-ci) | ভাড়া করা সার্ভার, নিজে থেকে প্রকাশ, NGINX: [NGINX-এর নির্দেশিকা](https://nginx.org/en/docs/beginners_guide.html) |

### ষষ্ঠ মিশন: AI-এর সুবিধা

| মডিউল | এখানে আছে? | যা পড়বেন | যা এখানে নেই |
|---|---|---|---|
| ৪৫ থেকে ৫২. Language Model, RAG ও Agent | আংশিক | [RAG কী](22-rag/CONCEPTS.bn.md#rag-কী), [Embedding](22-rag/CONCEPTS.bn.md#embedding), [Chunking](22-rag/CONCEPTS.bn.md#chunking), [Vector Index](22-rag/CONCEPTS.bn.md#vector-index), [উৎসসহ Prompt](22-rag/CONCEPTS.bn.md#উৎসসহ-prompt), [উত্তর মূল্যায়ন](22-rag/CONCEPTS.bn.md#উত্তর-মূল্যায়ন), [Prompt Injection](22-rag/CONCEPTS.bn.md#prompt-injection) | LangChain ও Agent, PostgreSQL-এ Vector রাখা: [LangChain-এর নির্দেশিকা](https://docs.langchain.com/oss/javascript/langchain/overview), [pgvector](https://github.com/pgvector/pgvector) |
| ৫৪ থেকে ৫৮. পণ্যের ভেতরে AI | এখনো নেই | – | API Gateway, নেপথ্যের কাজ, চ্যাটের পৃষ্ঠা, Redis: [Redis-এর নির্দেশিকা](https://redis.io/docs/latest/develop/get-started/) |

### বাড়তি কোর্স

| বিষয় | এখানে আছে? | যা পড়বেন | যা এখানে নেই |
|---|---|---|---|
| AI Agent দিয়ে কোড লেখা | এখনো নেই | – | [Claude Code-এর নির্দেশিকা](https://code.claude.com/docs/en/overview) |
| System Design | এখনো নেই | – | [Microsoft-এর নির্দেশিকা](https://learn.microsoft.com/en-us/azure/architecture/guide/) |
| NestJS | এখনো নেই | – | [NestJS-এর নির্দেশিকা](https://docs.nestjs.com/first-steps) |
| Testing | আংশিক | [API পরীক্ষা](06-node-express/CONCEPTS.bn.md#api-পরীক্ষা), [লগইনের পরীক্ষা](15-express-auth-api/CONCEPTS.bn.md#লগইনের-পরীক্ষা), [API পরীক্ষা](07-python-fastapi/CONCEPTS.bn.md#api-পরীক্ষা) | নকল অংশ দিয়ে পরীক্ষা, TDD, [Vitest](https://vitest.dev/guide/) |
| AWS | এখনো নেই | – | [Amazon-এর EC2 নির্দেশিকা](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html) |
