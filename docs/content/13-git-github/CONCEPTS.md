# Git & GitHub concepts

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

Git remembers every version of your project, and GitHub lets a team work on it together. These concepts follow a small team that changes the delivery charges of an online shop.

<!-- contents -->
**Beginner:** [Working Tree, Staging and Commits](#working-tree-staging-and-commits) · [Core Commands](#core-commands) · [Branching and Merging](#branching-and-merging) · [Conventional Commits](#conventional-commits) · [Pull Requests and Code Reviews](#pull-requests-and-code-reviews)

**Intermediate:** [Resolving Merge Conflicts](#resolving-merge-conflicts) · [merge vs rebase](#merge-vs-rebase) · [stash](#stash) · [reset vs revert](#reset-vs-revert) · [GitHub Actions CI](#github-actions-ci)

**Advanced:** [Git Internals](#git-internals) · [Interactive Rebase](#interactive-rebase) · [Cherry-pick](#cherry-pick) · [reflog and Recovery](#reflog-and-recovery) · [bisect](#bisect)
<!-- /contents -->

## Working Tree, Staging and Commits
<!-- id: working-tree-staging-commits; level: beginner -->

A change goes through three places before it is part of the history:

| Place | What it holds | How you get there |
|---|---|---|
| Working tree | The files that you see and edit | Save the file |
| Staging area | The changes chosen for the next commit | `git add` |
| Repository | All commits | `git commit` |

A **commit** is a snapshot of the whole project, with a message, an author and a link to the commit before it. The staging area lets you commit only the changes that belong together.

<!-- example -->
### Real-world example: committing one change out of two

```bash Terminal
git status
git add src/delivery.js tests/delivery.test.js
git diff --staged
git commit -m "feat: make delivery free from 3000 taka"
```

You may have changed the README as well. It stays in the working tree until you add it.

<!-- mistake -->
### Common mistake: adding everything with `git add .`

This easily adds a file with passwords or one that has nothing to do with the change. Look at `git status` first, and keep secrets out with `.gitignore`. If a password was pushed, change that password. Deleting the file isn't enough, because the old commit still has it.

## Core Commands
<!-- id: core-commands; level: beginner -->

These commands cover most days:

| Command | What it does |
|---|---|
| `git init` | Starts a repository in this folder |
| `git clone <address>` | Copies a repository from GitHub |
| `git status` | Shows what has changed |
| `git diff` | Shows the changes that you haven't staged |
| `git add`, `git commit` | Saves changes in the history |
| `git log --oneline --graph` | Shows the history in short |
| `git pull`, `git push` | Gets commits from GitHub, or sends yours |

`git help <command>` explains each one in full.

<!-- example -->
### Real-world example: files that Git should ignore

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

A line with `!` makes an exception, so `.env.example` is still saved.

<!-- mistake -->
### Common mistake: ignoring a file that is already saved

`.gitignore` works only for files that Git doesn't know yet. For a file that is already in the repository, run `git rm --cached <file>` and commit. The file stays on your computer.

## Branching and Merging
<!-- id: branching-merging; level: beginner -->

A **branch** is a separate line of work. You can try something without touching `main`, which should always work. When you are done, a **merge** brings the branch back.

- If `main` hasn't changed in the meantime, Git just moves it forward. This is a **fast-forward**.
- If both have changed, Git creates a **merge commit** that joins the two lines.

<!-- example -->
### Real-world example: a branch for one feature

```bash Terminal
git switch main
git pull
git switch -c feat/free-delivery
# ...edit, add, commit...
git push -u origin feat/free-delivery
```

`-c` creates the branch, and `-u` remembers where to push it. After that, `git push` alone is enough.

<!-- mistake -->
### Common mistake: branches that live for weeks

The longer a branch lives, the further it drifts from `main`, and the harder the merge becomes. Split big work into small branches that you can finish in a day or two.

## Conventional Commits
<!-- id: conventional-commits; level: beginner -->

A clear message tells your team, and you in six months, why something changed. **Conventional Commits** is a simple pattern for this: `type: what the commit does`.

A `!` after the type, as in `feat!:`, warns that the change breaks something for users. Tools can use these messages to write a changelog and choose the next version number.

<!-- example -->
### Real-world example: the team's types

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

`fix: charge 120 taka outside Dhaka` says far more than `update` or `final fix 2`.

<!-- mistake -->
### Common mistake: several changes in one commit

If the message needs the word "and", you probably have two commits. Small commits are easier to review, and you can undo one without losing the other.

## Pull Requests and Code Reviews
<!-- id: pull-requests-reviews; level: beginner -->

A **pull request** (PR) asks the team to merge your branch. GitHub shows the changes line by line, runs the tests and gives everyone a place to comment.

- **As the author:** keep it small, explain why, and say how to test it.
- **As the reviewer:** look for mistakes first and style last. Ask questions, and be kind.

You can protect `main` in the repository's settings, so that nothing gets in without a review and green tests.

<!-- example -->
### Real-world example: a template for every pull request

```markdown starter/.github/pull_request_template.md
## Before you ask for a review

- [ ] I read my own changes once more
- [ ] The tests pass, and new behavior has a test
- [ ] There are no passwords, keys or personal data in the changes
```

GitHub puts this text into each new pull request by itself.

<!-- mistake -->
### Common mistake: a pull request with 50 changed files

Nobody can read that carefully, so mistakes slip through. Send several small ones, and keep a change of formatting apart from a change of behavior.

## Resolving Merge Conflicts
<!-- id: merge-conflicts; level: intermediate -->

If two branches change the same lines, Git can't know which version is right. It stops and asks you. This is a **conflict**, not an error.

1. Open the files that `git status` lists.
2. Choose the right content. Often you need something from both sides.
3. Remove the lines with `<<<<<<<`, `=======` and `>>>>>>>`.
4. Run the tests, then `git add` and `git commit`.

<!-- example -->
### Real-world example: two changes to the delivery rules

```js
<<<<<<< HEAD
export const DELIVERY_CHARGE = 70;
export const FREE_FROM = 5000;
=======
export const DELIVERY_CHARGE = 60;
export const FREE_FROM = 3000;
>>>>>>> feat/free-delivery
```

The upper part is your current branch, and the lower part is the one you are merging. Here one person raised the charge and another lowered the limit. The right answer takes 70 from the first and 3000 from the second. Run `node practice/make-conflict.mjs` to try it.

<!-- mistake -->
### Common mistake: always taking your own side

Then a colleague's work disappears without anyone noticing. Find out why the other line changed, and ask if you aren't sure. `git merge --abort` takes you back to the start.

## merge vs rebase
<!-- id: merge-vs-rebase; level: intermediate -->

Both bring the new commits of `main` into your branch.

| Question | `git merge main` | `git rebase main` |
|---|---|---|
| History | Shows that two lines came together | Looks like one straight line |
| Your commits | Stay as they are | Are written again, with new ids |
| Safe on a shared branch? | Yes | No |

A rebase takes your commits off, moves to the newest `main` and puts them back one by one.

<!-- example -->
### Real-world example: updating your own branch

```bash Terminal
git switch feat/free-delivery
git fetch origin
git rebase origin/main
git push --force-with-lease
```

Your commits have new ids, so a normal push is refused. `--force-with-lease` stops if the branch on GitHub has commits that you haven't fetched yet. So look at what `git fetch` brought before you push. A plain `--force` would delete other people's work.

<!-- mistake -->
### Common mistake: rebasing `main` or a shared branch

Your colleagues still have the old commits, so the same changes appear twice for them. Rebase only a branch that nobody else uses.

## stash
<!-- id: stash; level: intermediate -->

You are in the middle of something, and an urgent bug comes in. `git stash` puts your unfinished changes aside and gives you a clean working tree. Later, `git stash pop` brings them back.

| Command | What it does |
|---|---|
| `git stash push -u -m "message"` | Puts changes aside, including new files |
| `git stash list` | Shows everything that you put aside |
| `git stash pop` | Brings back the latest and removes it from the list |
| `git stash drop` | Deletes the latest without using it |

<!-- example -->
### Real-world example: an urgent fix in between

```bash Terminal
git stash push -u -m "half-finished discount form"
git switch main
git switch -c fix/wrong-charge
# ...fix, commit, push...
git switch feat/discount-form
git stash pop
```

Without `-u`, new files that Git doesn't know yet stay behind in the working tree.

<!-- mistake -->
### Common mistake: using the stash as storage

A stash exists only on your computer, and it is easy to forget. For more than a few hours, commit the work to your branch instead.

## reset vs revert
<!-- id: reset-vs-revert; level: intermediate -->

Both undo a commit, in very different ways. `git revert` adds a new commit that does the opposite. `git reset` moves the branch back, as if the commit had never existed.

| Command | The commit | Your changes |
|---|---|---|
| `git revert <id>` | Stays, and a new one undoes it | Are undone |
| `git reset --soft HEAD~1` | Is gone from the branch | Stay staged |
| `git reset HEAD~1` | Is gone from the branch | Stay in the files |
| `git reset --hard HEAD~1` | Is gone from the branch | Are deleted |

<!-- example -->
### Real-world example: undoing the right way

```bash Terminal
# Already on GitHub: undo it with a new commit
git revert --no-edit HEAD
git push

# Only on your computer: take the last commit apart and do it again
git reset --soft HEAD~1
git commit -m "fix: charge 120 taka outside Dhaka"
```

Rule of thumb: use `revert` for commits that others have, and `reset` only for your own.

<!-- mistake -->
### Common mistake: `git reset --hard` with unsaved work

Changes that you never committed are gone for good. A lost *commit* can usually be saved: find its id with `git reflog`, and then run `git switch -c rescue <id>`.

## GitHub Actions CI
<!-- id: github-actions-ci; level: intermediate -->

**CI** (continuous integration) means that a server tests every change by itself. On GitHub, you describe this in a YAML file inside `.github/workflows/`.

- A **workflow** starts on an event, such as a new pull request.
- It has **jobs**, and each one runs on a fresh computer.
- A job has **steps**: ready-made actions (`uses`) or commands (`run`).

<!-- example -->
### Real-world example: testing with two versions of Node.js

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

The `matrix` runs the job once for each version. If one fails, a red cross appears on the pull request.

<!-- mistake -->
### Common mistake: putting a key in the workflow file

Everyone who can see the repository can read it. Save keys in the settings under **Secrets and variables**, and use them as `${{ secrets.NAME }}`. Also set `permissions`, so that the job can do no more than it needs.

## Git Internals
<!-- id: git-internals; level: advanced -->

Git is a small database of **objects**. The id of an object is calculated from its content, so the same content always has the same id.

| Object | What it holds |
|---|---|
| **blob** | The content of one file, without its name |
| **tree** | One folder: names, with the ids of blobs and other trees |
| **commit** | The id of one tree, the commit before it, author, date and message |

A **ref** is a name for an id. The branch `main` is a ref that points to its newest commit, and each new commit moves it forward. `HEAD` usually points to the branch that you are on.

This explains a lot. A branch costs almost nothing, because it is only a name. And a changed commit always gets a new id.

<!-- example -->
### Real-world example: from a commit to the file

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

`-p` prints an object in a readable form. The commit leads to a tree, the tree to `src`, and that folder to the file. `README.md` didn't change in this commit, so it still has the blob from before. Git stored it only once.

<!-- mistake -->
### Common mistake: thinking that a commit holds only the changes

Each commit leads to the complete project. `git show` compares it with the commit before and works out the changes. So if you delete a password from a file, the old blob is still there, and the old commit still leads to it.

## Interactive Rebase
<!-- id: interactive-rebase; level: advanced -->

While you work, commits such as `typo` or `try again` pile up. With an **interactive rebase**, you tidy them up before the review. `git rebase -i main` opens the list of your commits in the editor, the oldest first. You change the word at the start of a line:

| Word | What happens to the commit |
|---|---|
| `pick` | It stays as it is |
| `reword` | It gets a new message |
| `squash` | It joins the commit above, and you write one message for both |
| `fixup` | It joins the commit above, and its message is dropped |
| `drop` | It is removed |

You can also move lines to change the order. When you save and close the list, Git writes the changed commits again, with new ids. So do this only on a branch that nobody else uses.

<!-- example -->
### Real-world example: a typo that the reviewer never sees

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

The typo is now corrected inside the first commit, and the reviewer sees two clean steps. There is a shortcut: commit the correction with `git commit --fixup 128b940`. Then `git rebase -i --autosquash main` puts it in the right place by itself.

<!-- mistake -->
### Common mistake: deleting a line to leave a commit alone

A commit without a line is removed, the same as with `drop`. Leave `pick` in front of it. If you get lost during the rebase, `git rebase --abort` takes you back to the start.

## Cherry-pick
<!-- id: cherry-pick; level: advanced -->

`git cherry-pick <id>` copies the change of one commit onto the branch that you are on. The copy is a new commit with its own id, and the original stays where it is.

You need this when you want one commit, but not the rest of its branch:

- A fix must go into the version that customers already use, without the unfinished features on `main`.
- You made a commit on the wrong branch.

If the change doesn't fit, you get a conflict. Solve it as in a merge, run `git add`, and then `git cherry-pick --continue`. `git cherry-pick --abort` takes you back. With `-x`, Git also writes the id of the original into the message.

<!-- example -->
### Real-world example: one fix for the version in use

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

Version 1.4 now has the right charge, but neither the gift wrap nor the ribbon. Run the tests before you push, because a fix may need something that exists only on `main`.

<!-- mistake -->
### Common mistake: picking many commits instead of merging

For Git, the copies and the originals are different commits. The same changes then appear twice in the history, and later work on these lines can cause conflicts. If you want everything from a branch, merge it.

## reflog and Recovery
<!-- id: reflog-and-recovery; level: advanced -->

A commit that no branch leads to any more isn't deleted at once. You only need its id, and the **reflog** has it. This is a diary in which Git writes down each move of `HEAD`: a commit, a switch, a reset or a rebase. `HEAD@{1}` is the place where `HEAD` was one move ago.

| What went wrong | How you get back |
|---|---|
| `git reset --hard` went too far | `git reset --hard "HEAD@{1}"` |
| A branch was deleted | `git branch <name> <id>` |
| A rebase made a mess | `git reset --hard "<branch>@{1}"` |

`--hard` also deletes changes that you haven't committed, so look at `git status` first. Git normally keeps lost commits for at least 30 days.

<!-- example -->
### Real-world example: a deleted branch comes back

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

The newest commit is enough, because it leads to all the earlier ones. If the message with the id has disappeared from the terminal, the reflog still has it.

<!-- mistake -->
### Common mistake: looking on another computer

The reflog belongs to one copy of the repository. Git doesn't push it, and in a new clone it begins with the clone. Look on the computer where the commit was made. Changes that were never committed aren't in the reflog either.

## bisect
<!-- id: bisect; level: advanced -->

Something worked last month and is broken today, with 39 commits in between. `git bisect` finds the one that broke it. You name a bad and a good version. Git goes to a commit in the middle, and you say whether that one is good or bad. Each answer rules out about half of the rest, which is called a **binary search**. For 39 commits, you need about six tests, and for 1,000 about ten.

- `git bisect good` and `git bisect bad` give the answer by hand.
- `git bisect run <command>` lets a command answer. If the command succeeds, the commit is good.
- `git bisect reset` takes you back to your branch.

<!-- example -->
### Real-world example: who broke free delivery?

Delivery is free from ৳3,000, but a customer with an order of exactly ৳3,000 had to pay for it. First, write a test that shows the bug, and don't commit it. As a new file, it stays in the folder while Git moves from commit to commit:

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

Somebody had changed `>=` to `>` while tidying up. Small commits help you here, because there is little to read in the one that you find.

<!-- mistake -->
### Common mistake: counting a broken commit as bad

If the program doesn't even start in an old commit, `npm test` fails there too, and bisect blames the wrong commit. By hand, answer with `git bisect skip`. With `run`, use a small script that ends with exit code 125 for such a commit. This code means "can't be tested".
