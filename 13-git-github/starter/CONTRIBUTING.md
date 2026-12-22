# How we work

1. Update `main`, then create a branch: `git switch main`, `git pull`, `git switch -c feat/free-delivery`.
2. Make small commits with clear messages: `feat: make delivery free from 3000 taka`.
3. Run `npm test`.
4. Push the branch and open a pull request: `git push -u origin feat/free-delivery`.
5. Answer the review with new commits.
6. When the checks are green and one person has approved, choose **Squash and merge** and delete the branch.

Branch names start with the kind of work: `feat/`, `fix/`, `docs/` or `chore/`.

| Type | Use it for |
|---|---|
| `feat` | Something new for the user |
| `fix` | A corrected mistake |
| `docs` | Only documentation |
| `refactor` | Better code with the same behaviour |
| `test` | Only tests |
| `chore` | Packages, settings and other upkeep |
