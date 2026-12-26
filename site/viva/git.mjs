// Oral exam questions for each lesson, with an answer to say aloud.
export default {
  "working-tree-staging-commits": [
    {
      q: ["What is a commit?", "Commit কী?"],
      a: [
        "A commit is a snapshot of the whole project at one moment. It has an id, a message, an author and a link to the commit before it. So all commits together form the history, and I can always look at an earlier state or go back to it.",
        "Commit হলো পুরো প্রকল্পের একটি মুহূর্তের ছবি। এতে একটি id, একটি বার্তা, লেখকের নাম ও আগের Commit-এর পরিচয় থাকে। তাই সব Commit মিলে ইতিহাস তৈরি হয়, আর আমি যেকোনো সময় আগের অবস্থা দেখতে বা সেখানে ফিরতে পারি।",
      ],
    },
    {
      q: ["Why does Git have a staging area between your files and the history?", "আপনার ফাইল আর ইতিহাসের মাঝে Git-এর Staging Area কেন থাকে?"],
      a: [
        "So that I can choose what belongs together. If I changed the delivery charge and also fixed the README, I stage and commit them one after the other. Each commit then has one clear purpose, and it is easier to review or to undo.",
        "যাতে কোন পরিবর্তনগুলো একসঙ্গে যাবে, তা বেছে নিতে পারি। ধরুন ডেলিভারি খরচ বদলেছি, আবার README-ও ঠিক করেছি। তখন দুটি আলাদা করে Stage ও Commit করি। প্রতিটি Commit-এর একটিই স্পষ্ট উদ্দেশ্য থাকে, আর তা যাচাই বা বাতিল করা সহজ হয়।",
      ],
    },
  ],
  "core-commands": [
    {
      q: ["What is the difference between Git and GitHub?", "Git ও GitHub-এর পার্থক্য কী?"],
      a: [
        "Git is a program on my computer that remembers every version of a project. It also works without the internet. GitHub is a website that stores Git repositories, so a team can share them, review changes and run tests. I send my commits there with `git push`.",
        "Git হলো আমার কম্পিউটারের একটি প্রোগ্রাম, যা প্রকল্পের প্রতিটি সংস্করণ মনে রাখে। এটি ইন্টারনেট ছাড়াও চলে। GitHub হলো একটি ওয়েবসাইট, যেখানে Git Repository রাখা হয়, যাতে দল তা ভাগাভাগি, যাচাই ও পরীক্ষা করতে পারে। `git push` দিয়ে আমার Commit সেখানে পাঠাই।",
      ],
    },
    {
      q: ["What is the difference between `git pull` and `git fetch`?", "`git pull` ও `git fetch`-এর পার্থক্য কী?"],
      a: [
        "`git fetch` only downloads the new commits from GitHub, and my own branch stays as it is. `git pull` downloads them and also brings them into my current branch at once. I use `git fetch` when I want to look at the changes first.",
        "`git fetch` GitHub থেকে শুধু নতুন Commit-গুলো নামায়, আমার Branch যেমন ছিল তেমনই থাকে। `git pull` সেগুলো নামায় এবং সঙ্গে সঙ্গে আমার বর্তমান Branch-এ যুক্তও করে। আগে পরিবর্তনগুলো দেখে নিতে চাইলে আমি `git fetch` ব্যবহার করি।",
      ],
    },
  ],
  "branching-merging": [
    {
      q: ["What is a branch, and why do we use branches?", "Branch কী, আর আমরা এটি কেন ব্যবহার করি?"],
      a: [
        "A branch is a separate line of work. I can build a new feature there while `main` keeps working for everybody else. When the feature is ready, I merge the branch. If the idea was bad, I delete the branch, and `main` never noticed.",
        "Branch হলো কাজের আলাদা একটি ধারা। সেখানে আমি নতুন সুবিধা তৈরি করতে পারি, আর `main` অন্য সবার জন্য ঠিকঠাক চলতে থাকে। কাজ শেষ হলে Branch-টি Merge করি। ভাবনাটি ভালো না হলে Branch মুছে ফেলি, তাতে `main`-এর কিছুই হয় না।",
      ],
    },
    {
      q: ["Describe how you would build a new feature with a branch, from start to finish.", "একটি Branch দিয়ে নতুন সুবিধা তৈরির পুরো কাজটি শুরু থেকে শেষ পর্যন্ত বলুন।"],
      a: [
        "I switch to `main` and run `git pull`, so that I start from the newest state. Then I create a branch with `git switch -c feat/free-delivery` and commit in small steps. I push it, open a pull request, and after the review it is merged and the branch is deleted.",
        "প্রথমে `main`-এ গিয়ে `git pull` চালাই, যাতে সবশেষ অবস্থা থেকে শুরু হয়। এরপর `git switch -c feat/free-delivery` দিয়ে Branch তৈরি করি এবং ছোট ছোট ধাপে Commit করি। তারপর Push করে Pull Request খুলি। যাচাই শেষে সেটি Merge হয়, আর Branch-টি মুছে ফেলি।",
      ],
    },
  ],
  "conventional-commits": [
    {
      q: ["What are Conventional Commits?", "Conventional Commits কী?"],
      a: [
        "It is a simple pattern for commit messages: first a type, then a colon, then what the commit does. For example, `feat: add free delivery` is something new, and `fix: round the charge` corrects a mistake. So the history is easy to read, for people and for tools.",
        "এটি Commit-এর বার্তা লেখার একটি সহজ নিয়ম: আগে ধরন, তারপর কোলন, তারপর কী করা হলো। যেমন `feat: add free delivery` মানে নতুন কিছু, আর `fix: round the charge` মানে একটি ভুল ঠিক করা। এতে মানুষ ও টুল দুইয়ের জন্যই ইতিহাস পড়া সহজ হয়।",
      ],
    },
    {
      q: ["How can commit messages decide the next version number?", "Commit-এর বার্তা থেকে পরের সংস্করণের নম্বর কীভাবে ঠিক হয়?"],
      a: [
        "A tool reads the types since the last release. A `fix` raises the last number, a `feat` the middle one, and a breaking change with `!` the first one. So from version `1.4.2`, a new feature leads to `1.5.0`. The same messages can also fill the changelog.",
        "একটি টুল আগের সংস্করণের পর থেকে লেখা ধরনগুলো পড়ে। `fix` থাকলে শেষ সংখ্যাটি বাড়ে, `feat` থাকলে মাঝেরটি, আর আগের কিছু অচল করা পরিবর্তনে `!` থাকলে প্রথমটি। তাই `1.4.2`-এর পর নতুন সুবিধা এলে হয় `1.5.0`। একই বার্তা থেকে পরিবর্তনের তালিকাও লেখা যায়।",
      ],
    },
  ],
  "pull-requests-reviews": [
    {
      q: ["What is a pull request, and why do teams use it?", "Pull Request কী, আর দল এটি কেন ব্যবহার করে?"],
      a: [
        "With a pull request, I ask the team to merge my branch. GitHub shows every changed line, runs the tests and gives the others a place to comment. So mistakes are found before they reach `main`, and more than one person knows the new code.",
        "Pull Request দিয়ে আমি দলকে আমার Branch-টি Merge করার অনুরোধ জানাই। GitHub বদলানো প্রতিটি লাইন দেখায়, পরীক্ষাগুলো চালায় এবং অন্যদের মন্তব্য করার জায়গা দেয়। তাই `main`-এ যাওয়ার আগেই ভুল ধরা পড়ে, আর নতুন কোডটি একাধিক মানুষ চেনেন।",
      ],
    },
    {
      q: ["How do you give a good code review?", "ভালো Code Review কীভাবে করবেন?"],
      a: [
        "First I read why the change is needed. Then I look for real mistakes, such as a case that nobody thought of or a missing test, and I talk about style last. I ask questions instead of giving orders, for example: What happens if the cart is empty? I also say what I like.",
        "আগে পড়ি পরিবর্তনটি কেন দরকার। এরপর আসল ভুল খুঁজি, যেমন কেউ ভাবেনি এমন পরিস্থিতি বা বাদ পড়া পরীক্ষা। লেখার ধরন নিয়ে কথা বলি সবার শেষে। আদেশ না দিয়ে প্রশ্ন করি, যেমন: কার্ট ফাঁকা থাকলে কী হবে? যা ভালো লেগেছে, তা-ও জানাই।",
      ],
    },
  ],
  "merge-conflicts": [
    {
      q: ["How do you resolve a merge conflict, step by step?", "Merge Conflict ধাপে ধাপে কীভাবে মেটাবেন?"],
      a: [
        "I run `git status` to see which files are affected. In each file, I choose the right content, often something from both sides, and remove the lines with the markers. Then I run the tests, and finish with `git add` and `git commit`.",
        "`git status` চালিয়ে দেখি কোন কোন ফাইলে Conflict আছে। প্রতিটি ফাইলে সঠিক লেখাটি বেছে নিই, অনেক সময় দুই পাশ থেকেই কিছু কিছু, আর চিহ্ন দেওয়া লাইনগুলো মুছে ফেলি। এরপর পরীক্ষাগুলো চালাই এবং `git add` ও `git commit` দিয়ে শেষ করি।",
      ],
    },
    {
      q: ["How can a team have fewer merge conflicts?", "দলে Merge Conflict কমানোর উপায় কী?"],
      a: [
        "Keep branches small and merge them after a day or two. Bring the new commits of `main` into your branch often. Talk about who is working on which file, and don't reformat a whole file along the way, because that touches lines that others are changing too.",
        "Branch ছোট রাখা এবং এক-দুই দিনের মধ্যে Merge করা। `main`-এর নতুন Commit-গুলো ঘন ঘন নিজের Branch-এ আনা। কে কোন ফাইলে কাজ করছেন তা জানিয়ে রাখা। আর কাজের ফাঁকে পুরো ফাইল নতুন করে না সাজানো, কারণ তাতে অন্যদের লাইনও বদলে যায়।",
      ],
    },
  ],
  "merge-vs-rebase": [
    {
      q: ["What is the difference between a merge and a rebase?", "Merge ও Rebase-এর পার্থক্য কী?"],
      a: [
        "Both bring the new commits of `main` into my branch. A merge keeps my commits as they are and shows that two lines came together. A rebase writes my commits again on top of `main`, so the history is one straight line, but the commits get new ids.",
        "দুটিই `main`-এর নতুন Commit আমার Branch-এ আনে। Merge আমার Commit-গুলো যেমন ছিল তেমনই রাখে এবং দেখায় যে দুটি ধারা মিলেছে। Rebase আমার Commit-গুলো `main`-এর ওপর আবার লেখে। তাই ইতিহাস একটি সোজা রেখা হয়, তবে Commit-গুলো নতুন id পায়।",
      ],
    },
    {
      q: ["What exactly happens to your commits during a rebase?", "Rebase করার সময় আপনার Commit-গুলোর ঠিক কী হয়?"],
      a: [
        "Git takes my commits off, moves to the newest `main` and puts them back one by one. Each one now follows a different commit, so each gets a new id. That is why GitHub refuses a normal push afterwards, and why I never rebase a branch that others use.",
        "Git আমার Commit-গুলো খুলে রাখে, `main`-এর সবশেষ অবস্থায় যায়, তারপর একটি একটি করে আবার বসায়। এখন প্রতিটির আগের Commit আলাদা, তাই প্রতিটি নতুন id পায়। এ জন্যই পরে সাধারণ Push গ্রহণ করা হয় না, আর যে Branch অন্যরা ব্যবহার করেন তাতে আমি Rebase করি না।",
      ],
    },
  ],
  stash: [
    {
      q: ["What is `git stash`, and when do you need it?", "`git stash` কী, আর কখন দরকার হয়?"],
      a: [
        "It puts my unfinished changes aside and gives me a clean working tree. I need it when an urgent bug comes in while I am in the middle of something. I stash my work, fix the bug on another branch, come back and run `git stash pop`.",
        "এটি আমার অসমাপ্ত পরিবর্তনগুলো এক পাশে সরিয়ে রেখে Working Tree পরিষ্কার করে দেয়। কাজের মাঝপথে জরুরি কোনো ভুল ঠিক করতে হলে এটি দরকার হয়। কাজটি Stash করি, অন্য Branch-এ ভুলটি ঠিক করি, তারপর ফিরে এসে `git stash pop` চালাই।",
      ],
    },
    {
      q: ["What do you do if `git stash pop` causes a conflict?", "`git stash pop` চালিয়ে Conflict হলে কী করবেন?"],
      a: [
        "That happens when the same lines have changed in the meantime. I solve it like a merge conflict: choose the right content, remove the markers and run `git add`. Git keeps the stash in this case, so nothing is lost. When all is well, I delete it with `git stash drop`.",
        "এর মধ্যে একই লাইন বদলে গেলে এমন হয়। Merge Conflict-এর মতোই মেটাই: সঠিক লেখাটি বেছে নিই, চিহ্নগুলো মুছি এবং `git add` চালাই। এ ক্ষেত্রে Git Stash-টি রেখে দেয়, তাই কিছুই হারায় না। সব ঠিক হলে `git stash drop` দিয়ে সেটি মুছে ফেলি।",
      ],
    },
  ],
  "reset-vs-revert": [
    {
      q: ["What is the difference between `git reset` and `git revert`?", "`git reset` ও `git revert`-এর পার্থক্য কী?"],
      a: [
        "`git revert` adds a new commit that does the opposite of an old one, so the history stays complete. `git reset` moves the branch back, as if the commit had never existed. I use `git revert` for commits that others have, and `git reset` only for my own.",
        "`git revert` পুরোনো Commit-এর উল্টো কাজের একটি নতুন Commit যোগ করে, তাই ইতিহাস পুরোটাই থাকে। `git reset` Branch-কে পেছনে নিয়ে যায়, যেন Commit-টি কখনো ছিলই না। যে Commit অন্যদের কাছেও আছে তার জন্য `git revert`, আর শুধু নিজেরটির জন্য `git reset` ব্যবহার করি।",
      ],
    },
    {
      q: ["How do `git reset --soft`, `git reset` and `git reset --hard` differ?", "`git reset --soft`, `git reset` ও `git reset --hard`-এর মধ্যে তফাত কী?"],
      a: [
        "All three move the branch back, but they treat my changes differently. With `--soft`, the changes stay staged. Without an option, they stay in the files but are no longer staged. With `--hard`, they are deleted, so I look at `git status` first.",
        "তিনটিই Branch-কে পেছনে নেয়, তবে আমার পরিবর্তনগুলোর কী হয় তা আলাদা। `--soft` দিলে সেগুলো Stage করা অবস্থায় থাকে। কোনো অপশন না দিলে ফাইলে থাকে, কিন্তু Stage করা থাকে না। `--hard` দিলে মুছে যায়, তাই আগে `git status` দেখে নিই।",
      ],
    },
  ],
  "github-actions-ci": [
    {
      q: ["What is CI, and why do teams use it?", "CI কী, আর দল এটি কেন ব্যবহার করে?"],
      a: [
        "CI means continuous integration: a server tests every change by itself. Nobody can forget to run the tests, and they run on a fresh computer, not only on mine. If something breaks, we see a red cross on the pull request before the change reaches `main`.",
        "CI মানে Continuous Integration: একটি সার্ভার নিজে থেকেই প্রতিটি পরিবর্তন পরীক্ষা করে। তাই পরীক্ষা চালাতে কেউ ভুলে যান না, আর তা শুধু আমার নয়, নতুন একটি কম্পিউটারেও চলে। কিছু নষ্ট হলে `main`-এ যাওয়ার আগেই Pull Request-এ লাল ক্রসচিহ্ন দেখা যায়।",
      ],
    },
    {
      q: ["Explain workflow, job and step in GitHub Actions.", "GitHub Actions-এ Workflow, Job ও Step কী, বুঝিয়ে বলুন।"],
      a: [
        "A workflow is a YAML file in `.github/workflows/` that starts on an event, such as a pull request. It contains one or more jobs, and each job runs on its own fresh computer. A job consists of steps that run in order, for example get the code, install the packages and run the tests.",
        "Workflow হলো `.github/workflows/` ফোল্ডারের একটি YAML ফাইল, যা Pull Request-এর মতো কোনো ঘটনায় শুরু হয়। এতে এক বা একাধিক Job থাকে, আর প্রতিটি চলে নতুন একটি কম্পিউটারে। Job-এর Step-গুলো পরপর চলে, যেমন কোড আনা, প্যাকেজ ইনস্টল করা, পরীক্ষা চালানো।",
      ],
    },
  ],
};
