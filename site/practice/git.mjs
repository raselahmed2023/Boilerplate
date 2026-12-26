export default {
  "working-tree-staging-commits": {
    q: ["What does `git add` do?", "`git add` কী করে?"],
    a: [["Chooses changes for the next commit", "পরের Commit-এর জন্য পরিবর্তন বেছে নেয়"], ["Saves the changes in the history", "পরিবর্তন ইতিহাসে জমা করে"], ["Sends the changes to GitHub", "পরিবর্তন GitHub-এ পাঠায়"]],
    why: ["It moves changes to the staging area. `git commit` saves them, and `git push` sends them.", "এটি পরিবর্তনকে Staging Area-তে নেয়। জমা করে `git commit`, আর পাঠায় `git push`।"],
  },
  "core-commands": {
    q: ["`.env` is already in the repository, and now you add it to `.gitignore`. What does Git do?", "`.env` আগেই Repository-তে আছে, এখন `.gitignore`-এ যোগ করলেন। Git কী করবে?"],
    a: [["It still tracks the file", "ফাইলটির হিসাব রাখতেই থাকবে"], ["It forgets the file", "ফাইলটি ভুলে যাবে"], ["It deletes the file", "ফাইলটি মুছে ফেলবে"]],
    why: ["`.gitignore` works only for files Git doesn't know yet. Run `git rm --cached .env` first.", "Git যে ফাইল এখনো চেনে না, `.gitignore` শুধু সেগুলোর জন্য। আগে `git rm --cached .env` চালান।"],
  },
  "branching-merging": {
    q: ["`main` hasn't changed since you made your branch. What kind of merge do you get?", "Branch তৈরির পর `main` বদলায়নি। কী ধরনের Merge হবে?"],
    a: ["Fast-forward", ["A merge commit", "Merge Commit"], ["A conflict", "Conflict"]],
    why: ["Git just moves `main` forward to your last commit.", "Git শুধু `main`-কে আপনার শেষ Commit পর্যন্ত এগিয়ে নেয়।"],
  },
  "conventional-commits": {
    q: ["Which message follows Conventional Commits?", "কোন বার্তাটি Conventional Commits মেনে লেখা?"],
    a: ["`fix: round the delivery charge`", "`Fixed some stuff`", "`delivery.js`"],
    why: ["First the type, then what the commit does.", "আগে ধরন, তারপর Commit-টি কী করে।"],
  },
  "pull-requests-reviews": {
    q: ["Which pull request gets the best review?", "কোন Pull Request-এর সবচেয়ে ভালো Review হয়?"],
    a: [["A small one that explains why", "ছোট, আর কেন দরকার তা লেখা আছে"], ["One with 50 changed files", "যেটিতে ৫০টি ফাইল বদলেছে"], ["One without a description", "যেটিতে কোনো বর্ণনা নেই"]],
    why: ["Nobody can read a very large change carefully.", "খুব বড় পরিবর্তন কেউ মন দিয়ে পড়তে পারে না।"],
  },
  "merge-conflicts": {
    q: ["What does a merge conflict mean?", "Merge Conflict মানে কী?"],
    a: [["Both branches changed the same lines", "দুটি Branch একই লাইন বদলেছে"], ["Git is broken", "Git নষ্ট হয়ে গেছে"], ["You aren't allowed to merge", "আপনার Merge করার অনুমতি নেই"]],
    why: ["Git can't know which version is right, so it asks you to choose.", "কোন সংস্করণ ঠিক, Git তা জানে না। তাই আপনাকে বেছে নিতে বলে।"],
  },
  "merge-vs-rebase": {
    q: ["When is a rebase safe?", "কখন Rebase নিরাপদ?"],
    a: [["On a branch that only you use", "যে Branch শুধু আপনি ব্যবহার করেন"], ["On `main`", "`main`-এ"], ["On every branch", "সব Branch-এ"]],
    why: ["A rebase writes your commits again with new ids. Others would still have the old ones.", "Rebase করলে Commit-গুলো নতুন id দিয়ে আবার লেখা হয়। অন্যদের কাছে পুরোনোগুলোই থেকে যায়।"],
  },
  stash: {
    q: ["What does `git stash pop` do?", "`git stash pop` কী করে?"],
    a: [["Brings the changes back and removes them from the stash", "পরিবর্তন ফিরিয়ে আনে ও Stash থেকে সরায়"], ["Deletes the changes", "পরিবর্তন মুছে ফেলে"], ["Shows the list of stashes", "Stash-এর তালিকা দেখায়"]],
    why: ["`git stash list` shows them. A stash is only for a short time.", "তালিকা দেখায় `git stash list`। Stash শুধু অল্প সময়ের জন্য।"],
  },
  "reset-vs-revert": {
    q: ["A bad commit is already on GitHub, and others use it. How do you undo it?", "একটি ভুল Commit GitHub-এ আছে, অন্যরাও ব্যবহার করছে। কীভাবে ফেরাবেন?"],
    a: ["`git revert`", "`git reset --hard`", "`git stash`"],
    why: ["`revert` adds a new commit that undoes the old one, so nobody's history breaks.", "`revert` নতুন একটি Commit দিয়ে আগেরটি ফেরায়। তাই কারও ইতিহাস নষ্ট হয় না।"],
  },
  "github-actions-ci": {
    q: ["Where does a secret key for a workflow belong?", "Workflow-এর গোপন Key কোথায় রাখা উচিত?"],
    a: [["In the repository's secrets", "Repository-র Secrets-এ"], ["In the YAML file", "YAML ফাইলে"], ["In the commit message", "Commit-এর বার্তায়"]],
    why: ["Everyone who sees the repository can read the YAML file. Use `${{ secrets.NAME }}` there.", "যে কেউ Repository দেখতে পারে, সে YAML ফাইলও পড়তে পারে। সেখানে লিখুন `${{ secrets.NAME }}`।"],
  },
};
