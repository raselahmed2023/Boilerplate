# Git ও GitHub-এর ধারণাসমূহ

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

Git আপনার প্রকল্পের প্রতিটি সংস্করণ মনে রাখে, আর GitHub-এ পুরো দল একসঙ্গে সেই প্রকল্পে কাজ করতে পারে। এখানকার ধারণাগুলোতে একটি ছোট দলকে অনুসরণ করা হয়েছে, যারা একটি অনলাইন দোকানের ডেলিভারি খরচের নিয়ম বদলাচ্ছে।

<!-- contents -->
**প্রাথমিক স্তর:** [Working Tree, Staging ও Commit](#working-tree-staging-ও-commit) · [মূল কমান্ডগুলো](#মূল-কমান্ডগুলো) · [Branch ও Merge](#branch-ও-merge) · [Conventional Commits](#conventional-commits) · [Pull Request ও Code Review](#pull-request-ও-code-review)

**মধ্যম স্তর:** [Merge Conflict মেটানো](#merge-conflict-মেটানো) · [merge বনাম rebase](#merge-বনাম-rebase) · [stash](#stash) · [reset বনাম revert](#reset-বনাম-revert) · [GitHub Actions দিয়ে CI](#github-actions-দিয়ে-ci)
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
