// Creates a practice repository in a temporary folder, with a conflict waiting for you.
// It never touches your own repositories.
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const folder = mkdtempSync(path.join(tmpdir(), "git-practice-"));
const git = (...args) => execFileSync("git", args, { cwd: folder, stdio: "pipe" });

function save(charge, freeFrom, message) {
  const code = `export const DELIVERY_CHARGE = ${charge};\nexport const FREE_FROM = ${freeFrom};\n`;
  writeFileSync(path.join(folder, "delivery.js"), code);
  git("add", "delivery.js");
  git("commit", "-m", message);
}

git("init", "--initial-branch=main");
// These settings belong to this practice repository only.
git("config", "user.name", "Practice");
git("config", "user.email", "practice@example.com");
git("config", "commit.gpgsign", "false");

save(60, 5000, "feat: add delivery charge");

git("switch", "-c", "feat/free-delivery");
save(60, 3000, "feat: make delivery free from 3000 taka");

git("switch", "main");
save(70, 5000, "fix: raise delivery charge to 70 taka");

console.log(`Your practice repository is ready. Now run:

  cd "${folder}"
  git log --oneline --graph --all
  git merge feat/free-delivery

Git reports a conflict in delivery.js. Keep the charge of 70 and the limit of 3000:

  1. Edit delivery.js and remove the lines with <<<<<<<, ======= and >>>>>>>
  2. git add delivery.js
  3. git commit --no-edit

To give up and start again, run "git merge --abort".`);
