# Git & GitHub

[English](README.md) | [বাংলা](README.bn.md)

How a team works on one project with feature branches, pull requests and automatic tests. The `starter/` folder has everything that a new repository needs. The practice script creates a real merge conflict for you to solve.

**Step 1 of the [learning path](../LEARNING-PATH.md#step-1-web-basics).** You don't need to know anything first. You can learn this beside any other project.

## How to run

You need [Git](https://git-scm.com/) 2.28 or newer and [Node.js](https://nodejs.org/) 22 or newer.

**Practise a merge conflict:**

```bash
cd 13-git-github
node practice/make-conflict.mjs
```

The script creates a small repository in a temporary folder and tells you what to do next. It never touches your own repositories.

**Try the starter project:**

```bash
cd 13-git-github/starter
npm test
```

## Set up your own repository

1. Copy everything inside `starter/` to a new folder, including the files that start with a dot.
2. In that folder, run:

   ```bash
   git init --initial-branch=main
   git add .
   git status
   git commit -m "chore: start the project"
   ```

3. Create an empty repository on GitHub and connect it. Use your own address:

   ```bash
   git remote add origin https://github.com/YOUR-NAME/YOUR-PROJECT.git
   git push -u origin main
   ```

4. Open the **Actions** tab on GitHub. The tests are already running.
5. In **Settings → Rules → Rulesets**, protect `main`: require a pull request and the `test` checks. On a free account, this works for public repositories.

GitHub only looks for `.github/` at the top of a repository. That is why the workflow doesn't run from inside this folder.

## The team's workflow

```bash
git switch main
git pull
git switch -c feat/free-delivery
# ...edit, then test with "npm test"...
git add src/delivery.js tests/delivery.test.js
git commit -m "feat: make delivery free from 3000 taka"
git push -u origin feat/free-delivery
```

Then open a pull request on GitHub, answer the review and merge it when the checks are green.

## Read the code in this order

1. [`starter/CONTRIBUTING.md`](starter/CONTRIBUTING.md): the rules that everyone in the team follows.
2. [`starter/.github/pull_request_template.md`](starter/.github/pull_request_template.md): the questions that every pull request answers.
3. [`starter/.github/workflows/ci.yml`](starter/.github/workflows/ci.yml): the steps that GitHub runs by itself after each change.
4. [`starter/src/delivery.js`](starter/src/delivery.js), [`starter/tests/delivery.test.js`](starter/tests/delivery.test.js): the small program and its tests, which those steps check.

## Files

| File | What it contains |
|---|---|
| `starter/.github/workflows/ci.yml` | Tests every pull request with Node.js 22 and 24 |
| `starter/.github/pull_request_template.md` | The text of a new pull request |
| `starter/CONTRIBUTING.md` | The team's rules for branches and commits |
| `starter/.gitignore` | Files that Git should ignore |
| `starter/.gitattributes` | The same line endings on every computer |
| `starter/src/`, `starter/tests/` | A tiny program, so that CI has something to test |
| `practice/make-conflict.mjs` | Creates the practice repository |
| `CONCEPTS.md` | Every Git concept used here, explained |

## Try it

1. Solve the merge conflict. Then create a new one and leave it with `git merge --abort`.
2. Create another practice repository. Before you merge, run `git revert --no-edit HEAD` in it and look at `git log --oneline`. The charge is 60 again, and both commits are still there.
3. In your own repository, break a test on a branch and open a pull request. Watch how CI finds it.

---

**Next:** [TypeScript](../04-typescript/README.md), or go back to the [learning path](../LEARNING-PATH.md).
