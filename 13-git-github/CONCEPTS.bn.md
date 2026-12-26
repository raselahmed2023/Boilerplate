# Git ও GitHub-এর ধারণাসমূহ

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

Git আপনার প্রকল্পের প্রতিটি সংস্করণ মনে রাখে, আর GitHub-এ পুরো দল একসঙ্গে সেই প্রকল্পে কাজ করতে পারে। এখানকার ধারণাগুলোতে একটি ছোট দলকে অনুসরণ করা হয়েছে, যারা একটি অনলাইন দোকানের ডেলিভারি খরচের নিয়ম বদলাচ্ছে।

<!-- contents -->
**প্রাথমিক স্তর:** [Working Tree, Staging ও Commit](#working-tree-staging-ও-commit) · [মূল কমান্ডগুলো](#মূল-কমান্ডগুলো) · [Branch ও Merge](#branch-ও-merge) · [Conventional Commits](#conventional-commits) · [Pull Request ও Code Review](#pull-request-ও-code-review)

**মধ্যম স্তর:** [Merge Conflict মেটানো](#merge-conflict-মেটানো) · [merge বনাম rebase](#merge-বনাম-rebase) · [stash](#stash) · [reset বনাম revert](#reset-বনাম-revert) · [GitHub Actions দিয়ে CI](#github-actions-দিয়ে-ci)

**উচ্চতর স্তর:** [Git-এর ভেতরের কথা](#git-এর-ভেতরের-কথা) · [Interactive Rebase](#interactive-rebase) · [Cherry-pick](#cherry-pick) · [reflog ও হারানো Commit উদ্ধার](#reflog-ও-হারানো-commit-উদ্ধার) · [bisect](#bisect)
<!-- /contents -->

## Working Tree, Staging ও Commit
<!-- id: working-tree-staging-commits; level: beginner -->

ইতিহাসে জায়গা পাওয়ার আগে একটি পরিবর্তন তিনটি জায়গা পার হয়:

| জায়গা | যা থাকে | যেভাবে পৌঁছায় |
|---|---|---|
| Working Tree | যে ফাইলগুলো আপনি দেখেন ও বদলান | ফাইল সংরক্ষণ করে |
| Staging Area | পরের Commit-এর জন্য বেছে নেওয়া পরিবর্তন | `git add` |
| Repository | সব Commit | `git commit` |

**Commit** হলো পুরো প্রকল্পের একটি মুহূর্তের ছবি। এতে একটি বার্তা, লেখকের নাম ও আগের Commit-এর পরিচয় থাকে। Staging Area থাকায় শুধু পরস্পর সম্পর্কিত পরিবর্তনগুলো একসঙ্গে Commit করা যায়।

<!-- example -->
### বাস্তব উদাহরণ: দুটি পরিবর্তনের মধ্যে একটি Commit করা

```bash Terminal
git status
git add src/delivery.js tests/delivery.test.js
git diff --staged
git commit -m "feat: make delivery free from 3000 taka"
```

হয়তো আপনি README-ও বদলেছেন। `git add` না করা পর্যন্ত সেটি Working Tree-তেই থাকবে।

<!-- mistake -->
### সাধারণ ভুল: `git add .` দিয়ে সবকিছু যোগ করা

এতে সহজেই পাসওয়ার্ডের ফাইল কিংবা অপ্রাসঙ্গিক কিছু ঢুকে পড়ে। আগে `git status` দেখুন, আর গোপন তথ্য `.gitignore` দিয়ে দূরে রাখুন। কোনো পাসওয়ার্ড একবার Push হয়ে গেলে পাসওয়ার্ডটিই বদলে ফেলুন। শুধু ফাইল মুছলে হবে না, কারণ পুরোনো Commit-এ তা থেকেই যায়।

## মূল কমান্ডগুলো
<!-- id: core-commands; level: beginner -->

বেশির ভাগ দিনের কাজ এই কমান্ডগুলো দিয়েই হয়ে যায়:

| কমান্ড | যা করে |
|---|---|
| `git init` | এই ফোল্ডারে নতুন Repository শুরু করে |
| `git clone <address>` | GitHub থেকে একটি Repository কপি করে |
| `git status` | কী কী বদলেছে তা দেখায় |
| `git diff` | এখনো Stage না করা পরিবর্তনগুলো দেখায় |
| `git add`, `git commit` | পরিবর্তন ইতিহাসে জমা রাখে |
| `git log --oneline --graph` | সংক্ষেপে ইতিহাস দেখায় |
| `git pull`, `git push` | GitHub থেকে Commit আনে, অথবা আপনারগুলো পাঠায় |

`git help <command>` লিখলে যেকোনো কমান্ডের পুরো বর্ণনা পাওয়া যায়।

<!-- example -->
### বাস্তব উদাহরণ: যেসব ফাইল Git উপেক্ষা করবে

```bash starter/.gitignore
# Secrets: commit .env.example, never the real values
.env
.env.*
!.env.example

# Installed packages and build output
node_modules/
dist/
coverage/
```

শুরুতে `!` থাকলে সেই লাইনটি ব্যতিক্রম বোঝায়, তাই `.env.example` ঠিকই জমা হয়।

<!-- mistake -->
### সাধারণ ভুল: আগেই জমা হওয়া ফাইল উপেক্ষা করতে চাওয়া

`.gitignore` শুধু সেসব ফাইলের ক্ষেত্রে কাজ করে, যেগুলো Git এখনো চেনে না। Repository-তে আগে থেকেই থাকা ফাইলের জন্য `git rm --cached <file>` চালিয়ে Commit করুন। ফাইলটি আপনার কম্পিউটারে থেকে যাবে।

## Branch ও Merge
<!-- id: branching-merging; level: beginner -->

**Branch** হলো কাজের আলাদা একটি ধারা। `main` সব সময় ঠিকঠাক চলার কথা, আর Branch থাকায় সেটিতে হাত না দিয়েই নতুন কিছু চেষ্টা করা যায়। কাজ শেষ হলে **Merge** সেই Branch-কে মূল ধারায় ফিরিয়ে আনে।

- এর মধ্যে `main` না বদলালে Git সেটিকে শুধু সামনে এগিয়ে দেয়। একে বলে **Fast-forward**।
- দুটিই বদলে থাকলে Git একটি **Merge Commit** তৈরি করে, যা দুই ধারাকে জুড়ে দেয়।

<!-- example -->
### বাস্তব উদাহরণ: একটি নতুন সুবিধার জন্য একটি Branch

```bash Terminal
git switch main
git pull
git switch -c feat/free-delivery
# ...edit, add, commit...
git push -u origin feat/free-delivery
```

`-c` নতুন Branch তৈরি করে, আর `-u` মনে রাখে সেটি কোথায় Push হবে। এরপর থেকে শুধু `git push` লিখলেই চলে।

<!-- mistake -->
### সাধারণ ভুল: সপ্তাহের পর সপ্তাহ একটি Branch চালিয়ে যাওয়া

Branch যত বেশি দিন থাকে, `main` থেকে তত দূরে সরে যায়, আর Merge করাও তত কঠিন হয়। বড় কাজকে ছোট ছোট Branch-এ ভাগ করুন, যেগুলো এক-দুই দিনে শেষ করা যায়।

## Conventional Commits
<!-- id: conventional-commits; level: beginner -->

স্পষ্ট বার্তা থাকলে আপনার দল, এমনকি ছয় মাস পরের আপনিও বুঝতে পারবেন কেন কিছু বদলানো হয়েছিল। **Conventional Commits** এর জন্য একটি সহজ নিয়ম: `type: what the commit does`, অর্থাৎ আগে ধরন, তারপর কী করা হলো।

`feat!:`-এর মতো ধরনের পরে `!` থাকলে বোঝায়, এই পরিবর্তনে ব্যবহারকারীদের আগের কিছু অচল হয়ে যাবে। এমন বার্তা থেকে কিছু টুল নিজেই পরিবর্তনের তালিকা লিখতে এবং পরের সংস্করণের নম্বর ঠিক করতে পারে।

<!-- example -->
### বাস্তব উদাহরণ: দলের ঠিক করা ধরনগুলো

```markdown starter/CONTRIBUTING.md
| Type | Use it for |
|---|---|
| `feat` | Something new for the user |
| `fix` | A corrected mistake |
| `docs` | Only documentation |
| `refactor` | Better code with the same behavior |
| `test` | Only tests |
| `chore` | Packages, settings and other upkeep |
```

`update` বা `final fix 2`-এর চেয়ে `fix: charge 120 taka outside Dhaka` অনেক বেশি কিছু জানায়।

<!-- mistake -->
### সাধারণ ভুল: এক Commit-এ কয়েকটি আলাদা পরিবর্তন রাখা

বার্তায় "এবং" লিখতে হলে সম্ভবত সেখানে আসলে দুটি Commit আছে। ছোট Commit যাচাই করা সহজ, আর একটি বাতিল করলেও অন্যটি থেকে যায়।

## Pull Request ও Code Review
<!-- id: pull-requests-reviews; level: beginner -->

**Pull Request** (PR) মানে আপনার Branch-টি Merge করার জন্য দলকে অনুরোধ জানানো। GitHub প্রতিটি লাইনের পরিবর্তন দেখায়, পরীক্ষাগুলো চালায় এবং সবাইকে মন্তব্য করার জায়গা দেয়।

- **লেখক হিসেবে:** ছোট রাখুন, কেন বদলালেন তা বলুন এবং কীভাবে পরীক্ষা করতে হবে লিখে দিন।
- **যাচাইকারী হিসেবে:** আগে ভুল খুঁজুন, লেখার ধরন নিয়ে কথা বলুন সবার শেষে। প্রশ্ন করুন, আর সদয় থাকুন।

Repository-র সেটিং থেকে `main`-কে সুরক্ষিত করা যায়। তখন যাচাই ও সফল পরীক্ষা ছাড়া কিছুই সেখানে ঢুকতে পারে না।

<!-- example -->
### বাস্তব উদাহরণ: প্রতিটি Pull Request-এর জন্য একটি ছক

```markdown starter/.github/pull_request_template.md
## Before you ask for a review

- [ ] I read my own changes once more
- [ ] The tests pass, and new behavior has a test
- [ ] There are no passwords, keys or personal data in the changes
```

নতুন কোনো Pull Request খুললেই GitHub নিজে থেকে এই লেখাটি বসিয়ে দেয়।

<!-- mistake -->
### সাধারণ ভুল: ৫০টি ফাইল বদলানো একটি Pull Request

এত কিছু কেউ মন দিয়ে পড়তে পারে না, তাই ভুল চোখ এড়িয়ে যায়। কয়েকটি ছোট Pull Request পাঠান, আর কোড সাজানোর পরিবর্তনকে কাজের পরিবর্তন থেকে আলাদা রাখুন।

## Merge Conflict মেটানো
<!-- id: merge-conflicts; level: intermediate -->

দুটি Branch-এ একই লাইন বদলালে কোনটি ঠিক, তা Git-এর পক্ষে জানা সম্ভব নয়। তখন সে থেমে আপনাকে জিজ্ঞেস করে। একে বলে **Conflict**। এটি কোনো ত্রুটি নয়।

1. `git status` যেসব ফাইলের নাম দেখায় সেগুলো খুলুন।
2. সঠিক লেখাটি বেছে নিন। অনেক সময় দুই পাশ থেকেই কিছু কিছু নিতে হয়।
3. `<<<<<<<`, `=======` ও `>>>>>>>` লেখা লাইনগুলো মুছে ফেলুন।
4. পরীক্ষাগুলো চালান, তারপর `git add` ও `git commit` করুন।

<!-- example -->
### বাস্তব উদাহরণ: ডেলিভারির নিয়মে দুজনের দুটি পরিবর্তন

```js
<<<<<<< HEAD
export const DELIVERY_CHARGE = 70;
export const FREE_FROM = 5000;
=======
export const DELIVERY_CHARGE = 60;
export const FREE_FROM = 3000;
>>>>>>> feat/free-delivery
```

ওপরের অংশটি আপনার বর্তমান Branch-এর, আর নিচের অংশটি যে Branch আপনি Merge করছেন তার। এখানে একজন খরচ বাড়িয়েছেন, আরেকজন সীমা কমিয়েছেন। তাই সঠিক উত্তর হলো প্রথমটি থেকে ৭০ আর দ্বিতীয়টি থেকে ৩০০০ নেওয়া। নিজে চেষ্টা করতে `node practice/make-conflict.mjs` চালান।

<!-- mistake -->
### সাধারণ ভুল: সব সময় নিজের অংশটিই রেখে দেওয়া

তাতে সহকর্মীর কাজ সবার অজান্তে হারিয়ে যায়। অন্য লাইনটি কেন বদলানো হয়েছে তা জেনে নিন, আর নিশ্চিত না হলে জিজ্ঞেস করুন। `git merge --abort` দিয়ে আবার শুরুর অবস্থায় ফেরা যায়।

## merge বনাম rebase
<!-- id: merge-vs-rebase; level: intermediate -->

দুটি দিয়েই `main`-এর নতুন Commit-গুলো নিজের Branch-এ আনা যায়।

| প্রশ্ন | `git merge main` | `git rebase main` |
|---|---|---|
| ইতিহাস কেমন হয়? | দুটি ধারা এসে মিলেছে, তা দেখা যায় | একটি সোজা রেখার মতো দেখায় |
| আপনার Commit-গুলোর কী হয়? | যেমন ছিল তেমনই থাকে | নতুন পরিচয় নিয়ে আবার লেখা হয় |
| যে Branch অনেকে ব্যবহার করে, তাতে কি নিরাপদ? | হ্যাঁ | না |

Rebase আপনার Commit-গুলো খুলে রাখে, `main`-এর সবশেষ অবস্থায় যায়, তারপর একটি একটি করে আবার বসায়।

<!-- example -->
### বাস্তব উদাহরণ: নিজের Branch হালনাগাদ করা

```bash Terminal
git switch feat/free-delivery
git fetch origin
git rebase origin/main
git push --force-with-lease
```

আপনার Commit-গুলোর পরিচয় বদলে যাওয়ায় সাধারণ Push গ্রহণ করা হয় না। GitHub-এর Branch-এ এমন Commit থাকলে, যা আপনি এখনো নামাননি, `--force-with-lease` থেমে যায়। তাই Push করার আগে দেখে নিন, `git fetch` নতুন কী এনেছে। শুধু `--force` দিলে অন্যের কাজ মুছে যেত।

<!-- mistake -->
### সাধারণ ভুল: `main` বা সবার ব্যবহৃত Branch-এ Rebase করা

সহকর্মীদের কাছে তখনো পুরোনো Commit-গুলোই থাকে, তাই তাঁরা একই পরিবর্তন দুবার দেখতে পান। যে Branch শুধু আপনিই ব্যবহার করেন, কেবল সেটিতেই Rebase করুন।

## stash
<!-- id: stash; level: intermediate -->

আপনি একটি কাজের মাঝপথে, এমন সময় জরুরি একটি ভুল ঠিক করতে হবে। `git stash` আপনার অসমাপ্ত পরিবর্তনগুলো এক পাশে সরিয়ে রেখে Working Tree পরিষ্কার করে দেয়। পরে `git stash pop` সেগুলো ফিরিয়ে আনে।

| কমান্ড | যা করে |
|---|---|
| `git stash push -u -m "message"` | নতুন ফাইলসহ পরিবর্তনগুলো সরিয়ে রাখে |
| `git stash list` | সরিয়ে রাখা সবকিছু দেখায় |
| `git stash pop` | সবশেষটি ফিরিয়ে আনে ও তালিকা থেকে বাদ দেয় |
| `git stash drop` | ব্যবহার না করেই সবশেষটি মুছে ফেলে |

<!-- example -->
### বাস্তব উদাহরণ: মাঝখানে জরুরি একটি সংশোধন

```bash Terminal
git stash push -u -m "half-finished discount form"
git switch main
git switch -c fix/wrong-charge
# ...fix, commit, push...
git switch feat/discount-form
git stash pop
```

`-u` না দিলে যেসব নতুন ফাইল Git এখনো চেনে না, সেগুলো Working Tree-তেই পড়ে থাকে।

<!-- mistake -->
### সাধারণ ভুল: Stash-কে জমা রাখার জায়গা বানানো

Stash শুধু আপনার কম্পিউটারেই থাকে, আর এর কথা ভুলে যাওয়াও সহজ। কয়েক ঘণ্টার বেশি রাখতে হলে বরং কাজটি নিজের Branch-এ Commit করে রাখুন।

## reset বনাম revert
<!-- id: reset-vs-revert; level: intermediate -->

দুটিই Commit বাতিল করে, তবে সম্পূর্ণ ভিন্ন উপায়ে। `git revert` উল্টো কাজের একটি নতুন Commit যোগ করে। আর `git reset` Branch-কে পেছনে নিয়ে যায়, যেন Commit-টি কখনো ছিলই না।

| কমান্ড | Commit-এর কী হয় | আপনার পরিবর্তনের কী হয় |
|---|---|---|
| `git revert <id>` | থেকে যায়, নতুন আরেকটি তা বাতিল করে | বাতিল হয় |
| `git reset --soft HEAD~1` | Branch থেকে সরে যায় | Stage করা অবস্থায় থাকে |
| `git reset HEAD~1` | Branch থেকে সরে যায় | ফাইলেই থেকে যায় |
| `git reset --hard HEAD~1` | Branch থেকে সরে যায় | মুছে যায় |

<!-- example -->
### বাস্তব উদাহরণ: সঠিক উপায়ে বাতিল করা

```bash Terminal
# Already on GitHub: undo it with a new commit
git revert --no-edit HEAD
git push

# Only on your computer: take the last commit apart and do it again
git reset --soft HEAD~1
git commit -m "fix: charge 120 taka outside Dhaka"
```

সহজ নিয়ম: যে Commit অন্যদের কাছেও আছে তার জন্য `revert`, আর যেটি শুধু আপনার কাছেই আছে তার জন্য `reset`।

<!-- mistake -->
### সাধারণ ভুল: Commit না করা কাজ রেখেই `git reset --hard` চালানো

যে পরিবর্তন কখনো Commit করা হয়নি, তা চিরতরে হারিয়ে যায়। তবে হারানো *Commit* সাধারণত উদ্ধার করা যায়: `git reflog` থেকে তার পরিচয় খুঁজে নিয়ে `git switch -c rescue <id>` চালান।

## GitHub Actions দিয়ে CI
<!-- id: github-actions-ci; level: intermediate -->

**CI** (Continuous Integration) মানে একটি সার্ভার নিজে থেকেই প্রতিটি পরিবর্তন পরীক্ষা করে দেখে। GitHub-এ এর বর্ণনা লেখা হয় `.github/workflows/` ফোল্ডারের একটি YAML ফাইলে।

- **Workflow** শুরু হয় কোনো একটি ঘটনায়, যেমন নতুন Pull Request এলে।
- এতে এক বা একাধিক **Job** থাকে, আর প্রতিটি চলে নতুন একটি কম্পিউটারে।
- Job-এর ভেতরে থাকে **Step**: তৈরি করা Action (`uses`) অথবা কমান্ড (`run`)।

<!-- example -->
### বাস্তব উদাহরণ: Node.js-এর দুটি সংস্করণে পরীক্ষা চালানো

```yaml starter/.github/workflows/ci.yml
jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    strategy:
      matrix:
        node: [22, 24]
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: ${{ matrix.node }}
          cache: npm
      - run: npm ci
      - run: npm test
```

`matrix` থাকায় প্রতিটি সংস্করণের জন্য Job-টি একবার করে চলে। একটি ব্যর্থ হলেই Pull Request-এ লাল ক্রসচিহ্ন দেখা যায়।

<!-- mistake -->
### সাধারণ ভুল: Workflow ফাইলে গোপন Key লিখে রাখা

Repository যে দেখতে পায়, সে-ই তা পড়তে পারে। Key রাখুন সেটিং-এর **Secrets and variables** অংশে, আর ব্যবহার করুন `${{ secrets.NAME }}` লিখে। সেই সঙ্গে `permissions` ঠিক করে দিন, যাতে Job প্রয়োজনের বেশি কিছু করতে না পারে।

## Git-এর ভেতরের কথা
<!-- id: git-internals; level: advanced -->

Git আসলে **Object**-এর ছোট একটি ডেটাবেজ। প্রতিটি Object-এর id হিসাব করা হয় তার ভেতরের তথ্য থেকে। তাই তথ্য একই হলে id-ও সব সময় একই হয়।

| Object | যা থাকে |
|---|---|
| **Blob** | একটি ফাইলের ভেতরের লেখা, ফাইলের নাম ছাড়া |
| **Tree** | একটি ফোল্ডার: নামের তালিকা, সঙ্গে Blob ও অন্য Tree-র id |
| **Commit** | একটি Tree-র id, আগের Commit, লেখক, তারিখ ও বার্তা |

**Ref** হলো একটি id-র ডাকনাম। `main` Branch-ও একটি Ref, যা তার সবশেষ Commit-কে দেখায়। নতুন Commit হলেই সেটি সামনে এগিয়ে যায়। আর `HEAD` সাধারণত দেখায়, আপনি এখন কোন Branch-এ আছেন।

এ থেকে অনেক কিছু পরিষ্কার হয়। Branch তৈরিতে প্রায় কোনো খরচ নেই, কারণ সেটি শুধু একটি নাম। আর কোনো Commit বদলালে তার id-ও বদলাতে বাধ্য।

<!-- example -->
### বাস্তব উদাহরণ: Commit থেকে ফাইল পর্যন্ত পৌঁছানো

```bash Terminal
git cat-file -p HEAD
# tree 26fa17f1b4972697c72339693df6805b8ca9fff7
# parent a78d83bd59099bef29fdb25620d465d1bcf69674
# author Nusrat Jahan <nusrat@example.com> 1798283308 +0600
# committer Nusrat Jahan <nusrat@example.com> 1798283308 +0600
#
# fix: raise delivery charge to 70 taka

git cat-file -p "HEAD^{tree}"
# 100644 blob 51b5181f9ca402b90e387db2fcea1eba733b7eb7	README.md
# 040000 tree 11781e6d64231b3764acb8fa41da8c64750a8195	src

git cat-file -p HEAD:src/delivery.js
# export const DELIVERY_CHARGE = 70;
```

`-p` একটি Object-কে পড়ার মতো করে দেখায়। Commit থেকে পাওয়া যায় Tree, Tree থেকে `src`, আর সেই ফোল্ডার থেকে ফাইলটি। এই Commit-এ `README.md` বদলায়নি, তাই তার Blob আগেরটিই আছে। Git সেটি একবারই জমা রেখেছে।

<!-- mistake -->
### সাধারণ ভুল: Commit-এ শুধু পরিবর্তনটুকু থাকে ভাবা

প্রতিটি Commit থেকে পুরো প্রকল্পেই পৌঁছানো যায়। কী বদলেছে, `git show` তা বের করে আগের Commit-এর সঙ্গে মিলিয়ে। তাই ফাইল থেকে একটি পাসওয়ার্ড মুছে ফেললেও পুরোনো Blob থেকে যায়, আর পুরোনো Commit ধরে সেখানে পৌঁছানোও যায়।

## Interactive Rebase
<!-- id: interactive-rebase; level: advanced -->

কাজ করতে করতে `typo` বা `try again`-এর মতো Commit জমে যায়। **Interactive Rebase** দিয়ে যাচাইয়ের আগে সেগুলো গুছিয়ে নেওয়া যায়। `git rebase -i main` চালালে এডিটরে আপনার Commit-গুলোর তালিকা খোলে, সবচেয়ে পুরোনোটি সবার ওপরে। লাইনের শুরুর শব্দটি বদলে দিতে হয়:

| শব্দ | Commit-এর কী হয় |
|---|---|
| `pick` | যেমন আছে তেমনই থাকে |
| `reword` | নতুন বার্তা পায় |
| `squash` | ওপরের Commit-এর সঙ্গে মিশে যায়, দুটির জন্য একটি বার্তা লিখতে হয় |
| `fixup` | ওপরের Commit-এর সঙ্গে মিশে যায়, নিজের বার্তা বাদ পড়ে |
| `drop` | মুছে যায় |

লাইন ওপরে-নিচে সরিয়ে Commit-এর ক্রমও বদলানো যায়। তালিকাটি সংরক্ষণ করে বন্ধ করলে Git বদলানো Commit-গুলো নতুন id দিয়ে আবার লেখে। তাই যে Branch আর কেউ ব্যবহার করে না, শুধু সেখানেই এটি করুন।

<!-- example -->
### বাস্তব উদাহরণ: যে বানান ভুল যাচাইকারীর চোখেই পড়বে না

```bash Terminal
git log --oneline main..
# 0064b2b typo
# 913c622 test: cover free delivery
# 128b940 feat: make delivery free from 3000 taka

git rebase -i main
# In the editor, move the last line up and change its first word:
# pick 128b940 feat: make delivery free from 3000 taka
# fixup 0064b2b typo
# pick 913c622 test: cover free delivery

git log --oneline main..
# 71ab2ed test: cover free delivery
# 6b23a68 feat: make delivery free from 3000 taka

git push --force-with-lease
```

বানান ভুলটি এখন প্রথম Commit-এর ভেতরেই ঠিক হয়ে গেছে, আর যাচাইকারী দেখবেন পরিষ্কার দুটি ধাপ। একটি সহজ পথও আছে: সংশোধনটি `git commit --fixup 128b940` দিয়ে Commit করুন। এরপর `git rebase -i --autosquash main` চালালে সেটি নিজে থেকেই ঠিক জায়গায় বসে যায়।

<!-- mistake -->
### সাধারণ ভুল: Commit যেমন আছে তেমন রাখতে তার লাইন মুছে ফেলা

তালিকায় যে Commit-এর লাইন নেই, সেটি `drop` লেখার মতোই মুছে যায়। তাই লাইনটির শুরুতে `pick` রেখে দিন। মাঝপথে সব গুলিয়ে গেলে `git rebase --abort` চালান, তাহলে শুরুর অবস্থায় ফিরে যাবেন।

## Cherry-pick
<!-- id: cherry-pick; level: advanced -->

আপনি যে Branch-এ আছেন, `git cherry-pick <id>` সেখানে অন্য একটি Commit-এর পরিবর্তন কপি করে আনে। কপিটি নিজস্ব id-সহ নতুন একটি Commit, আর মূলটি নিজের জায়গাতেই থাকে।

একটি Commit দরকার, কিন্তু তার Branch-এর বাকিটা নয়, এমন সময়ে এটি কাজে লাগে:

- ক্রেতারা যে সংস্করণ ব্যবহার করছেন তাতে একটি সংশোধন দিতে হবে, কিন্তু `main`-এর অসমাপ্ত সুবিধাগুলো নয়।
- ভুল করে অন্য Branch-এ Commit করে ফেলেছেন।

পরিবর্তনটি না মিললে Conflict হয়। Merge-এর মতোই তা মেটান, `git add` চালান, তারপর `git cherry-pick --continue`। `git cherry-pick --abort` দিয়ে আগের অবস্থায় ফেরা যায়। `-x` দিলে মূল Commit-এর id-ও বার্তায় লেখা থাকে।

<!-- example -->
### বাস্তব উদাহরণ: চালু সংস্করণের জন্য একটি সংশোধন

```bash Terminal
git log --oneline main
# 423a7e7 feat: add a ribbon
# 5ceb553 fix: charge 120 taka outside Dhaka
# 435888b feat: offer gift wrap
# 82999d2 feat: add delivery charge

git switch release/1.4
git cherry-pick -x 5ceb553
git log --oneline
# 66801c1 fix: charge 120 taka outside Dhaka
# 82999d2 feat: add delivery charge
```

এখন `release/1.4`-এ সঠিক খরচটি আছে, কিন্তু উপহারের মোড়ক বা ফিতা কোনোটিই আসেনি। Push করার আগে পরীক্ষাগুলো চালিয়ে নিন, কারণ সংশোধনটির এমন কিছু লাগতে পারে যা শুধু `main`-এ আছে।

<!-- mistake -->
### সাধারণ ভুল: Merge না করে একটি একটি করে অনেক Commit আনা

Git-এর কাছে কপি ও মূলটি আলাদা Commit। তাই ইতিহাসে একই পরিবর্তন দুবার দেখা যায়, আর পরে ওই লাইনগুলোতে কাজ করলে Conflict হতে পারে। Branch-এর সবকিছুই দরকার হলে Merge করুন।

## reflog ও হারানো Commit উদ্ধার
<!-- id: reflog-and-recovery; level: advanced -->

কোনো Branch থেকে একটি Commit-এ আর পৌঁছানো না গেলেও Git সেটি সঙ্গে সঙ্গে মুছে ফেলে না। শুধু তার id জানা দরকার, আর সেটি থাকে **Reflog**-এ। এটি একটি দিনলিপির মতো। Commit, Branch বদল, Reset বা Rebase, `HEAD` যতবার সরে ততবার Git এতে লিখে রাখে। এক ধাপ আগে `HEAD` যেখানে ছিল, তা হলো `HEAD@{1}`।

| যা ঘটেছে | যেভাবে ফিরবেন |
|---|---|
| `git reset --hard` বেশি পেছনে নিয়ে গেছে | `git reset --hard "HEAD@{1}"` |
| একটি Branch মুছে গেছে | `git branch <name> <id>` |
| Rebase করে সব এলোমেলো হয়ে গেছে | `git reset --hard "<branch>@{1}"` |

`--hard` দিলে Commit না করা পরিবর্তনও মুছে যায়, তাই আগে `git status` দেখে নিন। হারানো Commit Git সাধারণত অন্তত ৩০ দিন রেখে দেয়।

<!-- example -->
### বাস্তব উদাহরণ: মুছে ফেলা Branch ফিরিয়ে আনা

```bash Terminal
git branch -D feat/discount
# Deleted branch feat/discount (was 9fd788b).

git reflog -4
# 58fd49e HEAD@{0}: checkout: moving from feat/discount to main
# 9fd788b HEAD@{1}: commit: feat: limit the discount to 500 taka
# ce1a08e HEAD@{2}: commit: feat: add discount code
# 58fd49e HEAD@{3}: checkout: moving from main to feat/discount

git branch feat/discount 9fd788b
git log --oneline feat/discount
# 9fd788b feat: limit the discount to 500 taka
# ce1a08e feat: add discount code
# 58fd49e feat: add delivery charge
```

সবশেষ Commit-টি পেলেই চলে, কারণ আগের সবগুলোতে সেটি ধরেই পৌঁছানো যায়। id লেখা বার্তাটি টার্মিনাল থেকে হারিয়ে গেলেও Reflog-এ তা পাওয়া যাবে।

<!-- mistake -->
### সাধারণ ভুল: অন্য কম্পিউটারে খোঁজা

Reflog শুধু Repository-র একটি কপির নিজস্ব। Git এটি Push করে না, আর নতুন Clone-এ এর শুরুই হয় Clone করার মুহূর্ত থেকে। তাই যে কম্পিউটারে Commit-টি করা হয়েছিল, সেখানেই খুঁজুন। যে পরিবর্তন কখনো Commit করা হয়নি, তা Reflog-এও নেই।

## bisect
<!-- id: bisect; level: advanced -->

গত মাসে যা ঠিকঠাক চলত, আজ তা নষ্ট, আর এর মধ্যে হয়েছে ৩৯টি Commit। কোনটিতে সমস্যা শুরু, তা খুঁজে দেয় `git bisect`। আপনি একটি খারাপ ও একটি ভালো সংস্করণের নাম বলে দেন। Git মাঝামাঝি একটি Commit-এ যায়, আর আপনি জানান সেটি ভালো না খারাপ। প্রতিটি উত্তরে বাকিগুলোর প্রায় অর্ধেক বাদ পড়ে। একে বলে **Binary Search**। তাই ৩৯টি Commit-এর জন্য প্রায় ছয়টি পরীক্ষা লাগে, আর ১০০০টির জন্য প্রায় দশটি।

- `git bisect good` ও `git bisect bad` দিয়ে নিজে উত্তর দেওয়া যায়।
- `git bisect run <command>` দিলে উত্তর দেয় একটি কমান্ড। কমান্ডটি সফল হলে Commit-টি ভালো।
- `git bisect reset` আপনাকে নিজের Branch-এ ফিরিয়ে আনে।

<!-- example -->
### বাস্তব উদাহরণ: বিনা খরচের ডেলিভারি নষ্ট হলো কোথায়?

৳৩০০০ থেকে ডেলিভারি বিনা খরচে হওয়ার কথা, অথচ ঠিক ৳৩০০০-এর অর্ডারে একজন ক্রেতাকে খরচ দিতে হয়েছে। আগে এমন একটি পরীক্ষা লিখুন যাতে ভুলটি ধরা পড়ে, তবে সেটি Commit করবেন না। নতুন ফাইল বলে Git এক Commit থেকে অন্যটিতে গেলেও সেটি ফোল্ডারেই থেকে যায়:

```bash Terminal
git status --short
# ?? tests/limit.test.js

git bisect start
git bisect bad
git bisect good v1.3
git bisect run npm test
# 3491d47dd702da29d1605f17ba88ea6d5806192f is the first bad commit
# ...
#     refactor: tidy the delivery rules

git bisect reset
```

কোড গোছাতে গিয়ে কেউ `>=` বদলে `>` লিখে ফেলেছিলেন। Commit ছোট হলে এখানে সুবিধা হয়, কারণ যেটি পাওয়া গেল তাতে পড়ার মতো কোড থাকে অল্প।

<!-- mistake -->
### সাধারণ ভুল: অচল Commit-কে খারাপ বলে ধরা

পুরোনো কোনো Commit-এ প্রোগ্রাম যদি চালুই না হয়, সেখানেও `npm test` ব্যর্থ হয়, আর bisect ভুল Commit-কে দায়ী করে। নিজে উত্তর দিলে সেখানে `git bisect skip` লিখুন। `run` ব্যবহার করলে এমন একটি ছোট স্ক্রিপ্ট দিন, যা ওই Commit-এ 125 কোড দিয়ে শেষ হয়। এই কোডের মানে "পরীক্ষা করা সম্ভব নয়"।
