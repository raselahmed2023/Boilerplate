export default {
  "working-tree-staging-commits": [
    {
      q: ["What does `git add` do?", "`git add` কী করে?"],
      a: [["Chooses changes for the next commit", "পরের Commit-এর জন্য পরিবর্তন বেছে নেয়"], ["Saves the changes in the history", "পরিবর্তন ইতিহাসে জমা করে"], ["Sends the changes to GitHub", "পরিবর্তন GitHub-এ পাঠায়"]],
      why: ["It moves changes to the staging area. `git commit` saves them, and `git push` sends them.", "এটি পরিবর্তনকে Staging Area-তে নেয়। জমা করে `git commit`, আর পাঠায় `git push`।"],
    },
    {
      q: ["You changed `delivery.js` and `README.md`, but ran `git add` only for `delivery.js`. What does `git commit` save?", "আপনি `delivery.js` ও `README.md` বদলেছেন, কিন্তু `git add` দিয়েছেন শুধু `delivery.js`-এর জন্য। `git commit` কী জমা করবে?"],
      a: [["Only the change in `delivery.js`", "শুধু `delivery.js`-এর পরিবর্তন"], ["Only the change in `README.md`", "শুধু `README.md`-এর পরিবর্তন"], ["The changes in both files", "দুটি ফাইলেরই পরিবর্তন"]],
      why: ["A commit takes what is in the staging area. The other change stays in the working tree.", "Commit শুধু Staging Area-র পরিবর্তন নেয়। অন্যটি Working Tree-তেই থাকে।"],
    },
    {
      q: ["You pushed a password by mistake. What must you do first?", "ভুল করে একটি পাসওয়ার্ড Push করে ফেলেছেন। সবার আগে কী করতে হবে?"],
      a: [["Change the password itself", "পাসওয়ার্ডটিই বদলে ফেলা"], ["Delete the file and commit again", "ফাইলটি মুছে আবার Commit করা"], ["Add the file to `.gitignore`", "ফাইলটি `.gitignore`-এ যোগ করা"]],
      why: ["The old commit still contains the password, so everyone who has it can still read it.", "পুরোনো Commit-এ পাসওয়ার্ডটি থেকেই যায়, তাই যাঁর কাছে সেটি আছে তিনি তা পড়তে পারেন।"],
    },
  ],
  "core-commands": [
    {
      q: ["`.env` is already in the repository, and now you add it to `.gitignore`. What does Git do?", "`.env` আগেই Repository-তে আছে, এখন `.gitignore`-এ যোগ করলেন। Git কী করবে?"],
      a: [["It still tracks the file", "ফাইলটির হিসাব রাখতেই থাকবে"], ["It forgets the file", "ফাইলটি ভুলে যাবে"], ["It deletes the file", "ফাইলটি মুছে ফেলবে"]],
      why: ["`.gitignore` works only for files Git doesn't know yet. Run `git rm --cached .env` first.", "Git যে ফাইল এখনো চেনে না, `.gitignore` শুধু সেগুলোর জন্য। আগে `git rm --cached .env` চালান।"],
    },
    {
      q: ["You want to look at your changes before you stage them. Which command fits?", "Stage করার আগে নিজের পরিবর্তনগুলো দেখতে চান। কোন কমান্ড মানায়?"],
      a: ["`git diff`", "`git log`", "`git pull`"],
      why: ["`git diff` shows the changes that aren't staged yet. `git log` shows only commits.", "এখনো Stage না করা পরিবর্তন দেখায় `git diff`। `git log` দেখায় শুধু Commit।"],
    },
    {
      q: ["What is the difference between `git init` and `git clone`?", "`git init` ও `git clone`-এর পার্থক্য কী?"],
      a: [["`init` starts a new repository, `clone` copies one", "`init` নতুন Repository শুরু করে, `clone` একটি কপি করে"], ["`init` copies a repository, `clone` starts a new one", "`init` একটি Repository কপি করে, `clone` নতুন শুরু করে"], ["`init` sends your commits, `clone` gets new ones", "`init` আপনার Commit পাঠায়, `clone` নতুনগুলো আনে"]],
      why: ["Use `git clone` with an address when the project is already on GitHub.", "প্রকল্পটি আগে থেকেই GitHub-এ থাকলে তার ঠিকানা দিয়ে `git clone` চালান।"],
    },
  ],
  "branching-merging": [
    {
      q: ["`main` hasn't changed since you made your branch. What kind of merge do you get?", "Branch তৈরির পর `main` বদলায়নি। কী ধরনের Merge হবে?"],
      a: ["Fast-forward", ["A merge commit", "Merge Commit"], ["A conflict", "Conflict"]],
      why: ["Git just moves `main` forward to your last commit.", "Git শুধু `main`-কে আপনার শেষ Commit পর্যন্ত এগিয়ে নেয়।"],
    },
    {
      q: ["What does `git switch -c fix/price` do?", "`git switch -c fix/price` কী করে?"],
      a: [["Creates a branch and moves to it", "Branch তৈরি করে সেটিতে চলে যায়"], ["Merges a branch and deletes it", "Branch Merge করে মুছে ফেলে"], ["Commits a change and pushes it", "পরিবর্তন Commit করে Push করে"]],
      why: ["`-c` stands for create. Without it, `git switch` only moves to a branch that already exists.", "`-c` মানে তৈরি করা। এটি না দিলে `git switch` শুধু আগে থেকে থাকা Branch-এ যায়।"],
    },
    {
      q: ["Why is a branch that lives for weeks a problem?", "একটি Branch কয়েক সপ্তাহ ধরে চললে সমস্যা কী?"],
      a: [["It drifts away from `main`, so merging gets harder", "`main` থেকে দূরে সরে যায়, তাই Merge কঠিন হয়"], ["Git deletes branches that are older than a month, even `main`", "এক মাসের পুরোনো Branch Git মুছে ফেলে, `main`-ও"], ["Its commits can't be pushed to `main` or GitHub", "এর Commit আর `main` বা GitHub-এ Push করা যায় না"]],
      why: ["Meanwhile others keep changing `main`. Small branches that take a day or two are easier to merge.", "এর মধ্যে অন্যরা `main` বদলাতে থাকেন। এক-দুই দিনের ছোট Branch সহজে Merge করা যায়।"],
    },
  ],
  "conventional-commits": [
    {
      q: ["Which message follows Conventional Commits?", "কোন বার্তাটি Conventional Commits মেনে লেখা?"],
      a: ["`fix: round the delivery charge`", "`Fixed some stuff`", "`delivery.js`"],
      why: ["First the type, then what the commit does.", "আগে ধরন, তারপর Commit-টি কী করে।"],
    },
    {
      q: ["You only rewrote a part of the README. Which type fits?", "আপনি শুধু README-র একটি অংশ নতুন করে লিখেছেন। কোন ধরনটি মানায়?"],
      a: ["`docs`", "`feat`", "`refactor`"],
      why: ["`docs` is for changes that touch only documentation. `refactor` is for better code with the same behavior.", "শুধু বর্ণনা বা নির্দেশিকা বদলালে `docs`। কাজ একই রেখে কোড ভালো করলে `refactor`।"],
    },
    {
      q: ["What does the `!` in `feat!: remove the old login` tell you?", "`feat!: remove the old login` বার্তায় `!` কী বোঝায়?"],
      a: [["The change breaks something for users", "ব্যবহারকারীদের আগের কিছু অচল হয়ে যাবে"], ["The change must be merged today", "পরিবর্তনটি আজই Merge করতে হবে"], ["The change isn't finished yet", "পরিবর্তনটির কাজ এখনো শেষ হয়নি"]],
      why: ["It warns people before they update. Tools can also use it to choose the next version number.", "হালনাগাদ করার আগেই এটি সবাইকে সতর্ক করে। পরের সংস্করণের নম্বর ঠিক করতেও টুল এটি ব্যবহার করে।"],
    },
  ],
  "pull-requests-reviews": [
    {
      q: ["Which pull request gets the best review?", "কোন Pull Request-এর সবচেয়ে ভালো Review হয়?"],
      a: [["A small one that explains why", "ছোট, আর কেন দরকার তা লেখা আছে"], ["One with 50 changed files", "যেটিতে ৫০টি ফাইল বদলেছে"], ["One without a description", "যেটিতে কোনো বর্ণনা নেই"]],
      why: ["Nobody can read a very large change carefully.", "খুব বড় পরিবর্তন কেউ মন দিয়ে পড়তে পারে না।"],
    },
    {
      q: ["`main` is protected, and one test fails in your pull request. What happens?", "`main` সুরক্ষিত, আর আপনার Pull Request-এ একটি পরীক্ষা ব্যর্থ হয়েছে। কী হবে?"],
      a: [["It can't be merged yet", "এখনো Merge করা যাবে না"], ["It is closed right away", "সঙ্গে সঙ্গে বন্ধ হয়ে যাবে"], ["It is merged with a warning", "সতর্কবার্তাসহ Merge হয়ে যাবে"]],
      why: ["Fix the problem and push again. The tests then run once more in the same pull request.", "সমস্যাটি ঠিক করে আবার Push করুন। তখন একই Pull Request-এ পরীক্ষাগুলো আবার চলবে।"],
    },
    {
      q: ["Why should a change of formatting get its own pull request?", "কোড সাজানোর পরিবর্তন আলাদা Pull Request-এ পাঠানো উচিত কেন?"],
      a: [["It would hide the changes that matter", "নইলে আসল পরিবর্তন চোখে পড়ে না"], ["It needs a different kind of commit", "এর জন্য অন্য রকম Commit লাগে"], ["It can't be tested by GitHub", "GitHub এটি পরীক্ষা করতে পারে না"]],
      why: ["Among hundreds of changed spaces, a reviewer easily misses the one line that changes behavior.", "শত শত ফাঁকা জায়গার পরিবর্তনের ভিড়ে আসল লাইনটি সহজেই চোখ এড়িয়ে যায়।"],
    },
  ],
  "merge-conflicts": [
    {
      q: ["What does a merge conflict mean?", "Merge Conflict মানে কী?"],
      a: [["Both branches changed the same lines", "দুটি Branch একই লাইন বদলেছে"], ["Git is broken", "Git নষ্ট হয়ে গেছে"], ["You aren't allowed to merge", "আপনার Merge করার অনুমতি নেই"]],
      why: ["Git can't know which version is right, so it asks you to choose.", "কোন সংস্করণ ঠিক, Git তা জানে না। তাই আপনাকে বেছে নিতে বলে।"],
    },
    {
      q: ["You are merging a branch and get a conflict. What stands between `<<<<<<< HEAD` and `=======`?", "একটি Branch Merge করতে গিয়ে Conflict হলো। `<<<<<<< HEAD` ও `=======`-এর মাঝে কী থাকে?"],
      a: [["The lines of your current branch", "আপনার বর্তমান Branch-এর লাইন"], ["The lines of the branch you merge", "যে Branch Merge করছেন তার লাইন"], ["The lines that Git suggests", "Git যে লাইনগুলোর পরামর্শ দেয়"]],
      why: ["The other side stands below `=======`. Often the right answer takes something from both.", "অন্য পাশটি থাকে `=======`-এর নিচে। অনেক সময় দুই পাশ থেকেই কিছু কিছু নিতে হয়।"],
    },
    {
      q: ["Why is it a mistake to always keep your own side of a conflict?", "Conflict হলে সব সময় নিজের অংশটি রেখে দেওয়া ভুল কেন?"],
      a: [["A colleague's work disappears unnoticed", "সহকর্মীর কাজ অজান্তেই হারিয়ে যায়"], ["Git refuses to save the commit", "Git সেই Commit জমা করে না"], ["The conflict comes back every time", "Conflict প্রতিবার আবার ফিরে আসে"]],
      why: ["Git accepts whatever you choose. Find out why the other line changed before you delete it.", "আপনি যা-ই বাছুন, Git তা মেনে নেয়। তাই অন্য লাইনটি মোছার আগে জেনে নিন কেন সেটি বদলানো হয়েছে।"],
    },
  ],
  "merge-vs-rebase": [
    {
      q: ["When is a rebase safe?", "কখন Rebase নিরাপদ?"],
      a: [["On a branch that only you use", "যে Branch শুধু আপনি ব্যবহার করেন"], ["On `main`", "`main`-এ"], ["On every branch", "সব Branch-এ"]],
      why: ["A rebase writes your commits again with new ids. Others would still have the old ones.", "Rebase করলে Commit-গুলো নতুন id দিয়ে আবার লেখা হয়। অন্যদের কাছে পুরোনোগুলোই থেকে যায়।"],
    },
    {
      q: ["After a rebase of your own branch, a normal `git push` is refused. What is the safe way to send it?", "নিজের Branch Rebase করার পর সাধারণ `git push` গ্রহণ করা হলো না। সেটি পাঠানোর নিরাপদ উপায় কোনটি?"],
      a: ["`git push --force-with-lease`", "`git push --force`", "`git push origin main`"],
      why: ["It stops if GitHub has commits that you haven't fetched yet. A plain `--force` would delete them.", "GitHub-এ এমন Commit থাকলে এটি থেমে যায়, যা আপনি এখনো আনেননি। শুধু `--force` দিলে সেগুলো মুছে যেত।"],
    },
    {
      q: ["How does a rebase change the look of the history, compared with a merge?", "Merge-এর তুলনায় Rebase করলে ইতিহাস কেমন দেখায়?"],
      a: [["It looks like one straight line", "একটি সোজা রেখার মতো দেখায়"], ["It shows two lines that join", "দুটি ধারা মিলেছে, তা দেখা যায়"], ["It shows only the last commit", "শুধু শেষ Commit দেখা যায়"]],
      why: ["Your commits are put on top of the newest `main`. A merge shows where two lines came together.", "আপনার Commit-গুলো `main`-এর সবশেষ অবস্থার ওপর বসে। Merge করলে দুই ধারার মিলনস্থল দেখা যায়।"],
    },
  ],
  stash: [
    {
      q: ["What does `git stash pop` do?", "`git stash pop` কী করে?"],
      a: [["Brings the changes back and removes them from the stash", "পরিবর্তন ফিরিয়ে আনে ও Stash থেকে সরায়"], ["Deletes the changes", "পরিবর্তন মুছে ফেলে"], ["Shows the list of stashes", "Stash-এর তালিকা দেখায়"]],
      why: ["`git stash list` shows them. A stash is only for a short time.", "তালিকা দেখায় `git stash list`। Stash শুধু অল্প সময়ের জন্য।"],
    },
    {
      q: ["You ran `git stash push`, but a brand-new file is still in the folder. Which option was missing?", "`git stash push` চালালেন, কিন্তু একেবারে নতুন একটি ফাইল ফোল্ডারেই রয়ে গেল। কোন অপশনটি বাদ পড়েছিল?"],
      a: ["`-u`", "`-m`", "`-c`"],
      why: ["Without `-u`, the stash leaves out files that Git doesn't know yet. `-m` only adds a message.", "`-u` না দিলে Git যেসব ফাইল এখনো চেনে না, সেগুলো বাদ পড়ে। `-m` শুধু একটি বার্তা যোগ করে।"],
    },
    {
      q: ["Why is the stash a bad place for a week of work?", "এক সপ্তাহের কাজ Stash-এ রাখা ঠিক নয় কেন?"],
      a: [["It exists only on your computer", "সেটি শুধু আপনার কম্পিউটারে থাকে"], ["It can hold only one change", "সেখানে মাত্র একটি পরিবর্তন রাখা যায়"], ["It is emptied when you push", "Push করলেই সেটি খালি হয়ে যায়"]],
      why: ["It is also easy to forget. Commit the work to your branch, and push it.", "এর কথা ভুলে যাওয়াও সহজ। কাজটি নিজের Branch-এ Commit করে Push করুন।"],
    },
  ],
  "reset-vs-revert": [
    {
      q: ["A bad commit is already on GitHub, and others use it. How do you undo it?", "একটি ভুল Commit GitHub-এ আছে, অন্যরাও ব্যবহার করছে। কীভাবে ফেরাবেন?"],
      a: ["`git revert`", "`git reset --hard`", "`git stash`"],
      why: ["`revert` adds a new commit that undoes the old one, so nobody's history breaks.", "`revert` নতুন একটি Commit দিয়ে আগেরটি ফেরায়। তাই কারও ইতিহাস নষ্ট হয় না।"],
    },
    {
      q: ["Your last commit is only on your computer. You want to take it apart and keep the changes staged. What do you run?", "শেষ Commit-টি শুধু আপনার কম্পিউটারে আছে। সেটি খুলে পরিবর্তনগুলো Stage করা অবস্থায় রাখতে চান। কী চালাবেন?"],
      a: ["`git reset --soft HEAD~1`", "`git reset --hard HEAD~1`", "`git revert --no-edit HEAD`"],
      why: ["`--soft` keeps the changes, so you can commit them again. `--hard` would delete them.", "`--soft` পরিবর্তনগুলো রেখে দেয়, তাই আবার Commit করা যায়। `--hard` দিলে সেগুলো মুছে যেত।"],
    },
    {
      q: ["You lost a commit with `git reset --hard`. Which command helps you find its id?", "`git reset --hard` চালিয়ে একটি Commit হারিয়ে ফেলেছেন। তার id খুঁজে পেতে কোন কমান্ড সাহায্য করে?"],
      a: ["`git reflog`", "`git status`", "`git stash list`"],
      why: ["Then `git switch -c rescue <id>` brings it back. Changes that were never committed are gone.", "এরপর `git switch -c rescue <id>` চালালে সেটি ফিরে আসে। যা কখনো Commit করা হয়নি, তা আর পাওয়া যায় না।"],
    },
  ],
  "github-actions-ci": [
    {
      q: ["Where does a secret key for a workflow belong?", "Workflow-এর গোপন Key কোথায় রাখা উচিত?"],
      a: [["In the repository's secrets", "Repository-র Secrets-এ"], ["In the YAML file", "YAML ফাইলে"], ["In the commit message", "Commit-এর বার্তায়"]],
      why: ["Everyone who sees the repository can read the YAML file. Use `${{ secrets.NAME }}` there.", "যে কেউ Repository দেখতে পারে, সে YAML ফাইলও পড়তে পারে। সেখানে লিখুন `${{ secrets.NAME }}`।"],
    },
    {
      q: ["The `matrix` of a job contains `node: [22, 24]`. How often does the job run?", "একটি Job-এর `matrix`-এ আছে `node: [22, 24]`। Job-টি কতবার চলবে?"],
      a: [["Twice, once for each version", "দুবার, প্রতি সংস্করণে একবার"], ["Once, with the newer version", "একবার, নতুন সংস্করণটিতে"], ["Once, with both versions mixed", "একবার, দুই সংস্করণ মিলিয়ে"]],
      why: ["If one of the two fails, a red cross appears on the pull request.", "দুটির একটি ব্যর্থ হলেই Pull Request-এ লাল ক্রসচিহ্ন দেখা যায়।"],
    },
    {
      q: ["What is the difference between `uses` and `run` in a step?", "একটি Step-এ `uses` ও `run`-এর পার্থক্য কী?"],
      a: [["`uses` takes a ready-made action, `run` a command", "`uses` তৈরি করা Action নেয়, `run` নেয় কমান্ড"], ["`uses` takes a command, `run` a ready-made action", "`uses` নেয় কমান্ড, `run` তৈরি করা Action নেয়"], ["`uses` starts a workflow, `run` a new job in it", "`uses` Workflow শুরু করে, `run` নতুন Job শুরু করে"]],
      why: ["For example, `uses: actions/checkout@v7` gets your code, and `run: npm test` tests it.", "যেমন `uses: actions/checkout@v7` আপনার কোড আনে, আর `run: npm test` তা পরীক্ষা করে।"],
    },
  ],
  "git-internals": [
    {
      q: ["Which object contains the names of the files in a folder?", "একটি ফোল্ডারের ফাইলগুলোর নাম কোন Object-এ থাকে?"],
      a: [["The tree", "Tree"], ["The blob", "Blob"], ["The commit", "Commit"]],
      why: ["A blob holds only the content of a file. The tree connects a name with a blob.", "Blob-এ থাকে শুধু ফাইলের ভেতরের লেখা। নামের সঙ্গে Blob-কে যুক্ত করে Tree।"],
    },
    {
      q: ["A project has 200 files. You change one of them and commit. What happens to the other 199 blobs?", "একটি প্রকল্পে ২০০টি ফাইল আছে। একটি বদলে Commit করলেন। বাকি ১৯৯টি Blob-এর কী হবে?"],
      a: [["The new commit uses them again", "নতুন Commit সেগুলোই আবার ব্যবহার করবে"], ["Git copies them for the new commit", "নতুন Commit-এর জন্য Git সেগুলো কপি করবে"], ["The new commit leaves them out", "নতুন Commit-এ সেগুলো থাকবে না"]],
      why: ["The same content has the same id, so Git stores it only once.", "একই লেখার id-ও একই, তাই Git তা একবারই জমা রাখে।"],
    },
    {
      q: ["What is a branch inside Git?", "Git-এর ভেতরে Branch আসলে কী?"],
      a: [["A name that points to a commit", "একটি Commit-কে দেখায় এমন একটি নাম"], ["A copy of all files in the project", "প্রকল্পের সব ফাইলের একটি কপি"], ["A list of changes since `main`", "`main`-এর পর থেকে সব পরিবর্তনের তালিকা"]],
      why: ["Such a name is called a ref. That is why a new branch takes no time and almost no space.", "এমন নামকে বলে Ref। তাই নতুন Branch তৈরি করতে সময় লাগে না, জায়গাও প্রায় লাগে না।"],
    },
  ],
  "interactive-rebase": [
    {
      q: ["The commit `typo` should disappear into the commit above it, together with its message. Which word do you write?", "`typo` নামের Commit-টি ওপরের Commit-এর সঙ্গে মিশে যাবে, তার বার্তাও থাকবে না। কোন শব্দটি লিখবেন?"],
      a: ["`fixup`", "`reword`", "`drop`"],
      why: ["`drop` would also remove the correction itself. `reword` changes only a message.", "`drop` দিলে সংশোধনটিও মুছে যেত। `reword` শুধু বার্তা বদলায়।"],
    },
    {
      q: ["In the list, you delete the line of a commit and save. What happens to this commit?", "তালিকা থেকে একটি Commit-এর লাইন মুছে সংরক্ষণ করলেন। Commit-টির কী হবে?"],
      a: [["It is removed from the branch", "Branch থেকে সরে যাবে"], ["It stays exactly as it is now", "যেমন ছিল তেমনই থাকবে"], ["It moves to the end", "সবার শেষে চলে যাবে"]],
      why: ["No line means the same as `drop`. Write `pick` for commits that should stay.", "লাইন না থাকা আর `drop` লেখা একই কথা। যেগুলো রাখতে চান, সেগুলোর শুরুতে `pick` রাখুন।"],
    },
    {
      q: ["You are in the middle of an interactive rebase and want to be back at the start. What do you run?", "Interactive Rebase-এর মাঝপথে আছেন, কিন্তু শুরুর অবস্থায় ফিরতে চান। কী চালাবেন?"],
      a: ["`git rebase --abort`", "`git rebase --continue`", "`git rebase --skip`"],
      why: ["`--continue` goes on to the next step, and `--skip` leaves out the current commit.", "`--continue` পরের ধাপে যায়, আর `--skip` বর্তমান Commit-টি বাদ দেয়।"],
    },
  ],
  "cherry-pick": [
    {
      q: ["A fix is on `main`, together with unfinished features. Customers use `release/1.4`. How do they get only the fix?", "`main`-এ একটি সংশোধন আছে, সঙ্গে কিছু অসমাপ্ত সুবিধাও। ক্রেতারা ব্যবহার করেন `release/1.4`। শুধু সংশোধনটি সেখানে নেবেন কীভাবে?"],
      a: [["Cherry-pick the fix onto `release/1.4`", "`release/1.4`-এ সংশোধনটি Cherry-pick করে"], ["Merge `main` into `release/1.4`", "`release/1.4`-এ `main` Merge করে"], ["Rebase `release/1.4` onto the newest `main`", "`main`-এর সবশেষ অবস্থার ওপর `release/1.4` Rebase করে"]],
      why: ["A merge or a rebase would bring the unfinished features as well.", "Merge বা Rebase করলে অসমাপ্ত সুবিধাগুলোও চলে আসত।"],
    },
    {
      q: ["Which id does the copied commit have?", "কপি করা Commit-টির id কী হয়?"],
      a: [["A new one of its own", "নিজস্ব নতুন একটি"], ["The one of the original", "মূল Commit-এরটিই"], ["None until you push it", "Push না করা পর্যন্ত থাকে না"]],
      why: ["It follows a different commit, so its content and its id are different. `-x` writes the old id into the message.", "এর আগের Commit আলাদা, তাই ভেতরের তথ্য ও id দুটিই আলাদা। `-x` দিলে পুরোনো id বার্তায় লেখা থাকে।"],
    },
    {
      q: ["A cherry-pick stops with a conflict. You have corrected the file and run `git add`. What comes next?", "Cherry-pick করতে গিয়ে Conflict হলো। ফাইলটি ঠিক করে `git add` চালিয়েছেন। এরপর কী?"],
      a: ["`git cherry-pick --continue`", "`git cherry-pick --abort`", "`git commit --amend --no-edit`"],
      why: ["`--abort` would throw your solution away and take you back.", "`--abort` চালালে আপনার সমাধানটি বাদ দিয়ে আগের অবস্থায় ফিরে যেত।"],
    },
  ],
  "reflog-and-recovery": [
    {
      q: ["What does `HEAD@{1}` mean?", "`HEAD@{1}` মানে কী?"],
      a: [["Where `HEAD` was one move ago", "এক ধাপ আগে `HEAD` যেখানে ছিল"], ["The first commit of the branch", "এই Branch-এর একেবারে প্রথম Commit"], ["The newest commit on GitHub", "GitHub-এর সবশেষ Commit"]],
      why: ["It is an entry of the reflog. After a wrong reset, it is the place where you were before.", "এটি Reflog-এর একটি লাইন। ভুল Reset-এর পর এটিই আপনার আগের জায়গা।"],
    },
    {
      q: ["You see `Deleted branch feat/discount (was 9fd788b).` and want the branch back. What do you run?", "টার্মিনালে দেখলেন `Deleted branch feat/discount (was 9fd788b).`। Branch-টি ফেরত চান। কী চালাবেন?"],
      a: ["`git branch feat/discount 9fd788b`", "`git revert 9fd788b`", "`git restore feat/discount 9fd788b`"],
      why: ["The commits are still there. They only need a name again.", "Commit-গুলো এখনো আছে। শুধু আবার একটি নাম দরকার।"],
    },
    {
      q: ["You lost a commit on your laptop. Why can't you find it with `git reflog` in a new clone?", "ল্যাপটপে একটি Commit হারিয়েছেন। নতুন Clone-এ `git reflog` চালিয়ে সেটি পাওয়া যায় না কেন?"],
      a: [["The reflog isn't pushed", "Reflog Push করা হয় না"], ["The reflog shows only merges", "Reflog শুধু Merge দেখায়"], ["The reflog needs a tag first", "Reflog-এর জন্য আগে Tag লাগে"]],
      why: ["Every copy of a repository has its own reflog. Look on the laptop.", "Repository-র প্রতিটি কপির Reflog আলাদা। ল্যাপটপেই খুঁজুন।"],
    },
  ],
  bisect: [
    {
      q: ["About how many tests does `git bisect` need for 1,000 commits?", "১০০০টি Commit-এর জন্য `git bisect`-এর প্রায় কয়টি পরীক্ষা লাগে?"],
      a: [["10", "১০টি"], ["100", "১০০টি"], ["500", "৫০০টি"]],
      why: ["Each answer rules out half of the rest, and after ten steps only one commit is left.", "প্রতিটি উত্তরে বাকিগুলোর অর্ধেক বাদ পড়ে। দশ ধাপ পরে থাকে একটিমাত্র Commit।"],
    },
    {
      q: ["When does `git bisect run npm test` count a commit as good?", "`git bisect run npm test` কখন একটি Commit-কে ভালো ধরে?"],
      a: [["When the command succeeds", "কমান্ডটি সফল হলে"], ["When the command prints `good`", "কমান্ডটি `good` লিখলে"], ["When the command fails", "কমান্ডটি ব্যর্থ হলে"]],
      why: ["Success means exit code 0. Code 125 means that the commit can't be tested.", "সফল মানে কমান্ডটি 0 কোড দিয়ে শেষ হয়েছে। 125 মানে Commit-টি পরীক্ষা করা যায় না।"],
    },
    {
      q: ["Bisect has found the commit. `git status` says that `HEAD` is detached. How do you get back to your branch?", "bisect Commit-টি খুঁজে পেয়েছে। `git status` বলছে, `HEAD` কোনো Branch-এ নেই। নিজের Branch-এ ফিরবেন কীভাবে?"],
      a: ["`git bisect reset`", "`git bisect good`", "`git reset --hard`"],
      why: ["During the search, Git moves you to old commits. `git bisect reset` ends the search.", "খোঁজার সময় Git আপনাকে পুরোনো Commit-এ নিয়ে যায়। `git bisect reset` সেই খোঁজা শেষ করে।"],
    },
  ],
};
