# Boilerplate

[English](README.md) | [বাংলা](README.bn.md)

এখানে ওয়েব, ব্যাকএন্ড, ডেটাবেস ও ডেভেলপমেন্ট টুল মিলিয়ে তেরোটি প্রযুক্তির জন্য প্রস্তুত প্রাথমিক প্রকল্প রয়েছে। প্রতিটি ধারণা ইংরেজি ও বাংলা দুই ভাষাতেই ব্যাখ্যা করা হয়েছে। উদাহরণগুলো বাস্তব কাজ থেকে নেওয়া: দোকানের পণ্যের পৃষ্ঠা ও অর্ডার ফর্ম, কেনাকাটার কার্ট, খরচের হিসাব এবং অর্ডার ব্যবস্থাপনার API।

এটি দুইভাবে ব্যবহার করা যায়:

- **নতুন প্রকল্প শুরু করতে:** পছন্দের প্রযুক্তির ফোল্ডারটি কপি করে তার ওপর কাজ শুরু করুন।
- **কোনো ধারণা শিখতে:** নির্দেশিকাটি পড়ুন এবং যেকোনো ব্যাখ্যা ইচ্ছেমতো ইংরেজি বা বাংলায় দেখুন।

## প্রযুক্তির তালিকা

আপনি নতুন হলে ক্রম অনুসারে এগিয়ে যান। প্রতিটি অংশ আগের অংশের ধারণার ওপর গড়ে উঠেছে। তবে Rattle (৮) এর ব্যতিক্রম। এটি অভিজ্ঞ পাঠকদের জন্য একটি গবেষণামূলক ভাষা, যা শুধু x86-64 Linux-এ চলে এবং বাস্তব ব্যবহারের জন্য তৈরি নয়। চাইলে এটি বাদ দিয়ে এগোতে পারেন।

| ক্রম | প্রযুক্তি | যা তৈরি হবে | ফোল্ডার |
|---|---|---|---|
| ১ | [Pure HTML](01-html/README.bn.md) | পণ্যের পৃষ্ঠা ও অর্ডার করার ফর্ম | `01-html` |
| ২ | [Pure CSS](02-css/README.bn.md) | সব মাপের পর্দার উপযোগী পণ্যের তালিকা ও ড্যাশবোর্ড | `02-css` |
| ৩ | [Pure JavaScript](03-javascript/README.bn.md) | API থেকে পণ্যের তথ্য আনা কেনাকাটার কার্ট | `03-javascript` |
| ৪ | [Pure TypeScript](04-typescript/README.bn.md) | অর্ডার ও ব্যবহারকারীর জন্য Type-Safe মডিউল | `04-typescript` |
| ৫ | [Pure Python](05-python/README.bn.md) | কমান্ড লাইনে খরচ ও মজুত পণ্যের হিসাব | `05-python` |
| ৬ | [Node.js + Express](06-node-express/README.bn.md) | অর্ডার ব্যবস্থাপনার API | `06-node-express` |
| ৭ | [Python + FastAPI](07-python-fastapi/README.bn.md) | পণ্য ও অর্ডারের async API | `07-python-fastapi` |
| ৮ | [Rattle](08-rattle/README.bn.md) | প্রমাণসহ অর্ডারের মোট দাম ও মজুতের হিসাব | `08-rattle` |
| ৯ | [MongoDB](09-mongodb/README.bn.md) | পণ্যের তালিকা ও অর্ডারের তথ্য রাখার ব্যবস্থা | `09-mongodb` |
| ১০ | [Prisma ORM](10-prisma-orm/README.bn.md) | দোকানের ব্যবহারকারী, পণ্য ও অর্ডারের ডেটাবেস স্তর | `10-prisma-orm` |
| ১১ | [Drizzle ORM](11-drizzle-orm/README.bn.md) | কোর্স ও অর্ডারের জন্য Type-Safe ডেটাবেস স্তর | `11-drizzle-orm` |
| ১২ | [Docker](12-docker/README.bn.md) | Container-এ চালানো ওয়েব API ও ডেটাবেস | `12-docker` |
| ১৩ | [Git ও GitHub](13-git-github/README.bn.md) | Branch, Pull Request ও CI দিয়ে দলগত কাজের পদ্ধতি | `13-git-github` |

## দ্রুত শুরু করুন

আপনার কম্পিউটারে [Git](https://git-scm.com/) এবং [Python](https://www.python.org/) 3.11+ অথবা [Node.js](https://nodejs.org/) 22+ থাকতে হবে।

```bash
git clone https://github.com/raselahmed2023/Boilerplate.git
cd Boilerplate
```

এরপর **রিপোজিটরির মূল ফোল্ডার থেকে** একটি লোকাল সার্ভার চালু করুন। নিচের যেকোনো একটি কমান্ড ব্যবহার করলেই চলবে:

```bash
# Python (on macOS and Linux, use python3)
python -m http.server 8000 --bind 127.0.0.1

# Node.js
npx http-server -a 127.0.0.1 -p 8000
```

এবার ব্রাউজারে <http://localhost:8000/docs/> ঠিকানাটি খুলুন।

`docs/index.html` ফাইলে দুইবার ক্লিক করে খুললে নির্দেশিকাটি কাজ করবে না। কারণ, এভাবে খোলা পৃষ্ঠাকে ব্রাউজার অন্য ফাইল পড়তে দেয় না।

## GitHub Pages-এ নির্দেশিকা প্রকাশ করুন

1. রিপোজিটরিতে গিয়ে **Settings → Pages** খুলুন।
2. **Source** অংশে **Deploy from a branch** বেছে নিন।
3. `main` ব্রাঞ্চ ও **`/docs`** ফোল্ডার নির্বাচন করে সংরক্ষণ করুন।

এক-দুই মিনিট পর সেই পৃষ্ঠাতেই আপনার ওয়েবসাইটের ঠিকানা দেখা যাবে।

## রিপোজিটরির বিন্যাস

```
├── docs/          The guide, published with GitHub Pages
│   ├── guide/     Getting started pages
│   └── content/   Copies of each stack's concepts (do not edit)
├── scripts/       sync-docs.mjs checks the concepts and copies them to docs/
└── 01-html/       One folder per stack
```

প্রতিটি প্রযুক্তির ফোল্ডারে আছে তার কোড, চালানোর নিয়ম (`README.bn.md`) এবং ধারণাগুলোর ব্যাখ্যা। ইংরেজি ব্যাখ্যা আছে `CONCEPTS.md` ফাইলে, আর বাংলা ব্যাখ্যা আছে `CONCEPTS.bn.md` ফাইলে।

## ব্যাখ্যা সম্পাদনা করুন

1. সংশ্লিষ্ট ফোল্ডারের `CONCEPTS.md` ও `CONCEPTS.bn.md` দুটি ফাইলই বদলান।
2. নিচের কমান্ডটি চালান। এটি দুই ভাষার মিল এবং কোডের নমুনাগুলো সঠিক আছে কি না যাচাই করে, তারপর নির্দেশিকাটি হালনাগাদ করে।

```bash
node scripts/sync-docs.mjs
```

## লাইসেন্স

[MIT](LICENSE)
