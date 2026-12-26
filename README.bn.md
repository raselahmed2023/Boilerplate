# Boilerplate

[English](README.md) | [বাংলা](README.bn.md)

সতেরোটি ছোট কিন্তু বাস্তব প্রকল্পের মাধ্যমে এখানে ধাপে ধাপে ওয়েব ডেভেলপমেন্ট শেখানো হয়েছে: পৃষ্ঠা, সার্ভার, ডেটাবেস, লগইন, Container ও দলগত কাজ। প্রতিটি ধারণা ইংরেজি ও বাংলা দুই ভাষাতেই ব্যাখ্যা করা। উদাহরণের কোড নেওয়া হয়েছে সচল প্রকল্প থেকে, যেমন অনলাইন দোকানের কার্ট বা তার অর্ডারের API।

**ওয়েবসাইটে শিখুন: <https://boilerplate-tutorials.vercel.app/bn>।** সেখানে প্রাথমিক থেকে উচ্চতর স্তর পর্যন্ত প্রতিটি পাঠের আলাদা পৃষ্ঠা, ব্রাউজারেই কোড চালানোর এডিটর, কুইজ ও Viva-র প্রশ্ন আছে। প্রতিটি পাঠে একটি ইংরেজি ভিডিওও আছে, যা ওই পৃষ্ঠাতেই চলে। কোনো অ্যাকাউন্ট লাগে না।

## কোথা থেকে শুরু করবেন

| আপনি যা চান | যা খুলবেন |
|---|---|
| ব্রাউজারে পাঠ পড়তে, উদাহরণ চালাতে ও কুইজ দিতে | [ওয়েবসাইট](https://boilerplate-tutorials.vercel.app/bn) |
| শুরু থেকে সঠিক ক্রমে শিখতে | [শেখার পথ](LEARNING-PATH.bn.md) |
| Programming Hero-র Next Level কোর্সের কোনো বিষয় খুঁজতে | [কোর্সের প্রতিটি মডিউল](LEARNING-PATH.bn.md#কোর্সের-প্রতিটি-মডিউল) |
| কোনো শব্দের অর্থ জানতে | [শব্দকোষ](GLOSSARY.bn.md) |
| একটি ধারণা খুঁজে বাংলা বা ইংরেজিতে পড়তে | ব্রাউজারে [নির্দেশিকাটি](#নিজের-কম্পিউটারে-নির্দেশিকাটি-খুলুন) |
| নিজের প্রকল্প শুরু করতে | নিচের যেকোনো প্রকল্প। ফোল্ডারটি কপি করে তার ওপর কাজ শুরু করুন। |

## প্রকল্পগুলো

ওপর থেকে নিচের দিকে শিখুন। প্রতিটি প্রকল্পে তার ওপরের প্রকল্পগুলোর ধারণা কাজে লাগে।

| ধাপ | প্রকল্প | যা তৈরি হবে | ফোল্ডার |
|---|---|---|---|
| ১. ওয়েবের ভিত্তি | [HTML](01-html/README.bn.md) | পণ্যের পৃষ্ঠা ও অর্ডার করার ফর্ম | `01-html` |
| | [CSS](02-css/README.bn.md) | সব মাপের পর্দার উপযোগী পণ্যের তালিকা ও ড্যাশবোর্ড | `02-css` |
| | [JavaScript](03-javascript/README.bn.md) | পণ্যের তথ্য এনে দেখায় এমন কেনাকাটার কার্ট | `03-javascript` |
| | [Git ও GitHub](13-git-github/README.bn.md) | Branch, যাচাই ও পরীক্ষা দিয়ে দলগত কাজের পদ্ধতি | `13-git-github` |
| ২. TypeScript ও API | [TypeScript](04-typescript/README.bn.md) | দোকানের ব্যবহারকারী ও অর্ডারের জন্য নিরাপদ কোড | `04-typescript` |
| | [Node.js + Express](06-node-express/README.bn.md) | অর্ডার নেওয়া ও সামলানোর API | `06-node-express` |
| ৩. ডেটাবেস | [PostgreSQL](14-postgresql/README.bn.md) | সাধারণ SQL-এ একটি গ্রন্থাগারের বই, সদস্য ও ধারের হিসাব | `14-postgresql` |
| | [Drizzle ORM](11-drizzle-orm/README.bn.md) | PostgreSQL-এ একটি স্কুলের কোর্স ও অর্ডার | `11-drizzle-orm` |
| | [Prisma ORM](10-prisma-orm/README.bn.md) | SQLite-এ দোকানের ব্যবহারকারী, পণ্য ও অর্ডার | `10-prisma-orm` |
| | [MongoDB](09-mongodb/README.bn.md) | দোকানের পণ্য, অর্ডার ও বিক্রির হিসাব | `09-mongodb` |
| ৪. একটি পূর্ণাঙ্গ ব্যাকএন্ড | [লগইনসহ Express API](15-express-auth-api/README.bn.md) | অ্যাকাউন্ট ও ভূমিকাসহ একটি ক্লিনিকের সময়সূচি | `15-express-auth-api` |
| | [দলের Workspace](16-team-workspaces/README.bn.md) | অনেক প্রতিষ্ঠানের জন্য কাজের একটি বোর্ড, সঙ্গে ভূমিকা ও আমন্ত্রণ | `16-team-workspaces` |
| ৫. সবার জন্য প্রকাশ | [Docker](12-docker/README.bn.md) | এক কমান্ডে চালু হওয়া API ও তার ডেটাবেস | `12-docker` |
| বাড়তি পথ | [Python](05-python/README.bn.md) | কমান্ড লাইনে খরচ ও মজুত পণ্যের হিসাব | `05-python` |
| | [Python + FastAPI](07-python-fastapi/README.bn.md) | অর্ডারের একই API, Python-এ লেখা | `07-python-fastapi` |
| | [Rust](17-rust/README.bn.md) | টিকিট কাউন্টারের প্রোগ্রাম, যা বাসের এক আসন দুবার বিক্রি করে না | `17-rust` |
| | [Rattle](08-rattle/README.bn.md) | প্রমাণসহ দামের হিসাব, Linux ব্যবহারকারী অভিজ্ঞ পাঠকদের জন্য | `08-rattle` |

ফোল্ডারের নম্বর দেখে বোঝা যায় কোন প্রকল্প কখন যোগ হয়েছে। শেখার ক্রম এই নম্বর অনুযায়ী নয়।

## প্রতিটি ফোল্ডারে যা আছে

সব ফোল্ডার একইভাবে সাজানো, তাই কোন জিনিস কোথায় আছে তা সহজেই বুঝবেন:

1. **`README.bn.md`** সবার আগে পড়ুন। প্রকল্পটি কীভাবে চালাবেন, কোন ক্রমে কোড পড়বেন এবং কী কী পরীক্ষা করে দেখবেন, সব এখানে লেখা আছে।
2. **কোড।** বেশির ভাগ ফাইলের প্রথম লাইনেই লেখা আছে ফাইলটি কী কাজের জন্য।
3. **`CONCEPTS.bn.md`** ফাইলে প্রাথমিক, মধ্যম ও উচ্চতর স্তরে সাজানো প্রতিটি ধারণার ব্যাখ্যা আছে: বিষয়টি কী, কেন গুরুত্বপূর্ণ, একটি বাস্তব উদাহরণ ও একটি সাধারণ ভুল।

যে ফাইলের নামের শেষে `.bn.md` আছে, সেটি বাংলায় লেখা। ইংরেজি ফাইলের নামের শেষে শুধু `.md` থাকে।

## নিজের কম্পিউটারে নির্দেশিকাটি খুলুন

এই নির্দেশিকায় সব ব্যাখ্যা একটি ওয়েবসাইটে একসঙ্গে পাওয়া যায়। সেখানে খোঁজার সুবিধা এবং ভাষা বদলানোর বোতামও আছে। এর জন্য [Git](https://git-scm.com/) এবং [Python](https://www.python.org/) 3.11+ অথবা [Node.js](https://nodejs.org/) 22+ থাকতে হবে।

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

## যাঁরা এই রিপোজিটরি সম্পাদনা করবেন

### কোনো ব্যাখ্যা বদলানো

1. ইংরেজি ও বাংলা দুটি ফাইলই বদলান, যেমন `CONCEPTS.md` ও `CONCEPTS.bn.md`।
2. নিচের কমান্ডটি চালান। এটি দেখে নেয় দুই ভাষার মিল আছে কি না, কোডের নমুনাগুলো এখনো সঠিক কি না এবং কোনো লিংক অকেজো হয়ে গেছে কি না। এরপর নির্দেশিকাটি হালনাগাদ করে।

```bash
node scripts/sync-docs.mjs
```

### ওয়েবসাইট নিয়ে কাজ করা

ওয়েবসাইটের পাঠগুলো `CONCEPTS` ফাইল থেকেই আসে। তাই কোনো ব্যাখ্যা বদলালে পরের বিল্ডেই ওয়েবসাইটে তা দেখা যায়। বাকি সব আছে `site/` ফোল্ডারে:

| ফোল্ডার | যা আছে |
|---|---|
| `site/practice/` | প্রতিটি পাঠের তিনটি কুইজের প্রশ্ন। প্রথম উত্তরটিই সঠিক |
| `site/viva/` | প্রতিটি পাঠের দুটি Viva-র প্রশ্ন, সঙ্গে উত্তর |
| `site/videos/` | প্রতিটি পাঠের জন্য একটি ইংরেজি YouTube ভিডিও। ভিডিওর id যোগ করে `npm run videos` চালান |
| `site/examples/` | এডিটরের উদাহরণ |

এর জন্য Node.js 24 লাগবে।

```bash
npm install
npm run dev      # http://localhost:4173, builds again after a change
npm run build    # writes the website to dist/
npm run check    # languages, code samples and links
npm test         # runs every example of the editor
npm run videos   # looks up the titles of new videos, and finds dead links
```

আপনার কম্পিউটারে Rust ইনস্টল করা থাকলে তবেই `npm test` দিয়ে Rust-এর উদাহরণগুলো যাচাই করা যায়।

### Vercel-এ ওয়েবসাইট প্রকাশ করা

ওয়েবসাইটটি শুধু কিছু সাধারণ ফাইল। এর কোনো ডেটাবেস বা গোপন সেটিং লাগে না। মূল ফোল্ডার থেকে প্রকাশ করুন:

```bash
npx vercel deploy --prod
```

এডিটরের কোড চলে পাঠকের নিজের ব্রাউজারেই। শুধু Rust আলাদা: সেই কোড যায় Rust-এর নিজস্ব [Rust Playground](https://play.rust-lang.org/)-এ, আর সেখানে চলার পর ফলাফল ফেরত আসে। YouTube থেকে ভিডিও আসে শুধু ক্লিক করার পর।

### GitHub Pages-এ নির্দেশিকা প্রকাশ করা

1. রিপোজিটরিতে গিয়ে **Settings → Pages** খুলুন।
2. **Source** অংশে **Deploy from a branch** বেছে নিন।
3. `main` Branch ও **`/docs`** ফোল্ডার নির্বাচন করে সংরক্ষণ করুন।

এক-দুই মিনিট পর সেই পৃষ্ঠাতেই আপনার ওয়েবসাইটের ঠিকানা দেখা যাবে।

### কোন জিনিস কোথায় আছে

```
├── LEARNING-PATH.md   What to learn, and in which order
├── GLOSSARY.md        Short meanings of common words
├── 01-html/ …         One folder per project
├── site/              The website: templates, styles, examples, quizzes, viva questions and videos
├── docs/              The guide, published with GitHub Pages
│   ├── guide/         Its first page
│   └── content/       Copies made by the script (do not edit)
├── scripts/           Build, serve and check the website, and update the guide
└── vercel.json        How Vercel builds and serves the website
```

## লাইসেন্স

[MIT](LICENSE)
