# Git ও GitHub

[English](README.md) | [বাংলা](README.bn.md)

Feature Branch, Pull Request ও নিজে থেকে চলা পরীক্ষার সাহায্যে একটি দল কীভাবে একই প্রকল্পে কাজ করে, তা এখানে দেখানো হয়েছে। নতুন একটি Repository-তে যা যা লাগে, তার সবই আছে `starter/` ফোল্ডারে। আর অনুশীলনের Script-টি আপনার জন্য সত্যিকারের একটি Merge Conflict তৈরি করে দেয়।

**[শেখার পথের](../LEARNING-PATH.bn.md#ধাপ-১-ওয়েবের-ভিত্তি) প্রথম ধাপ।** আগে থেকে কিছু জানার দরকার নেই। অন্য যেকোনো প্রকল্পের পাশাপাশি এটি শিখতে পারেন।

## যেভাবে চালাবেন

[Git](https://git-scm.com/) ২.২৮ বা তার পরের এবং [Node.js](https://nodejs.org/) ২২ বা তার পরের সংস্করণ লাগবে।

**Merge Conflict মেটানোর অনুশীলন করুন:**

```bash
cd 13-git-github
node practice/make-conflict.mjs
```

Script-টি একটি অস্থায়ী ফোল্ডারে ছোট একটি Repository তৈরি করে এবং এরপর কী করতে হবে তা জানিয়ে দেয়। এটি আপনার নিজের কোনো Repository-তে হাত দেয় না।

**শুরুর প্রকল্পটি চালিয়ে দেখুন:**

```bash
cd 13-git-github/starter
npm test
```

## নিজের Repository তৈরি করা

1. `starter/`-এর ভেতরের সবকিছু নতুন একটি ফোল্ডারে কপি করুন, ডট দিয়ে শুরু হওয়া ফাইলগুলোসহ।
2. সেই ফোল্ডারে চালান:

   ```bash
   git init --initial-branch=main
   git add .
   git status
   git commit -m "chore: start the project"
   ```

3. GitHub-এ একটি খালি Repository তৈরি করে যুক্ত করুন। ঠিকানার জায়গায় নিজেরটি লিখুন:

   ```bash
   git remote add origin https://github.com/YOUR-NAME/YOUR-PROJECT.git
   git push -u origin main
   ```

4. GitHub-এ **Actions** অংশটি খুলুন। দেখবেন পরীক্ষাগুলো এরই মধ্যে চলতে শুরু করেছে।
5. **Settings → Rules → Rulesets** থেকে `main`-কে সুরক্ষিত করুন: Pull Request ও `test` নামের পরীক্ষাগুলো বাধ্যতামূলক করে দিন। বিনা মূল্যের অ্যাকাউন্টে এটি শুধু সবার জন্য উন্মুক্ত Repository-তে কাজ করে।

GitHub শুধু Repository-র একেবারে ওপরের `.github/` ফোল্ডারটিই দেখে। তাই এই ফোল্ডারের ভেতর থেকে Workflow-টি চলে না।

## দলের কাজের ধাপ

```bash
git switch main
git pull
git switch -c feat/free-delivery
# ...edit, then test with "npm test"...
git add src/delivery.js tests/delivery.test.js
git commit -m "feat: make delivery free from 3000 taka"
git push -u origin feat/free-delivery
```

এরপর GitHub-এ একটি Pull Request খুলুন, মন্তব্যগুলোর উত্তর দিন এবং সব পরীক্ষা সফল হলে Merge করুন।

## এই ক্রমে কোড পড়ুন

1. [`starter/CONTRIBUTING.md`](starter/CONTRIBUTING.md): দলের সবাই যে নিয়মগুলো মেনে চলেন।
2. [`starter/.github/pull_request_template.md`](starter/.github/pull_request_template.md): প্রতিটি Pull Request-এ যে প্রশ্নগুলোর উত্তর দিতে হয়।
3. [`starter/.github/workflows/ci.yml`](starter/.github/workflows/ci.yml): প্রতিটি পরিবর্তনের পর GitHub নিজে থেকে যে ধাপগুলো চালায়।
4. [`starter/src/delivery.js`](starter/src/delivery.js), [`starter/tests/delivery.test.js`](starter/tests/delivery.test.js): ছোট একটি প্রোগ্রাম ও তার পরীক্ষা, যা ওই ধাপগুলোতে যাচাই করা হয়।

## ফাইলের তালিকা

| ফাইল | যা আছে |
|---|---|
| `starter/.github/workflows/ci.yml` | Node.js ২২ ও ২৪ দিয়ে প্রতিটি Pull Request পরীক্ষা করে |
| `starter/.github/pull_request_template.md` | নতুন Pull Request-এর লেখার ছক |
| `starter/CONTRIBUTING.md` | Branch ও Commit নিয়ে দলের নিয়ম |
| `starter/.gitignore` | যেসব ফাইল Git উপেক্ষা করবে |
| `starter/.gitattributes` | সব কম্পিউটারে লাইনের শেষ একই রকম রাখে |
| `starter/src/`, `starter/tests/` | খুব ছোট একটি প্রোগ্রাম, যাতে CI-র পরীক্ষা করার মতো কিছু থাকে |
| `practice/make-conflict.mjs` | অনুশীলনের Repository তৈরি করে |
| `CONCEPTS.bn.md` | এখানে ব্যবহৃত Git-এর প্রতিটি ধারণার ব্যাখ্যা |

## নিজে পরীক্ষা করুন

1. Merge Conflict-টি মেটান। তারপর নতুন আরেকটি তৈরি করে `git merge --abort` দিয়ে বেরিয়ে আসুন।
2. আরেকটি অনুশীলনের Repository তৈরি করুন। Merge করার আগে সেখানে `git revert --no-edit HEAD` চালিয়ে `git log --oneline` দেখুন। খরচ আবার ৬০ হয়ে গেছে, আর দুটি Commit-ই ইতিহাসে আছে।
3. নিজের Repository-তে একটি Branch-এ ইচ্ছা করে কোনো পরীক্ষা ব্যর্থ করান এবং Pull Request খুলুন। দেখুন CI কীভাবে তা ধরে ফেলে।

---

**এরপর পড়ুন:** [TypeScript](../04-typescript/README.bn.md), অথবা [শেখার পথ](../LEARNING-PATH.bn.md) পৃষ্ঠায় ফিরে যান।
