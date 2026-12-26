# Boilerplate

[English](README.md) | [বাংলা](README.bn.md)

Sixteen small, real projects that teach web development step by step: pages, servers, databases, logins, containers and teamwork. Every idea is explained in English and in Bangla, with code from a working project such as an online shop's cart or its order API.

**Learn on the website: <https://boilerplate-tutorials.vercel.app>.** It has a page for every lesson, an editor that runs your code in the browser, exercises and quizzes.

## Where to start

| You want to… | Open this |
|---|---|
| Read lessons, run examples and take quizzes in your browser | [The website](https://boilerplate-tutorials.vercel.app) |
| Learn from the beginning, in the right order | [Learning path](LEARNING-PATH.md) |
| Find a topic from Programming Hero's Next Level course | [The course, module by module](LEARNING-PATH.md#the-course-module-by-module) |
| Know what a word means | [Glossary](GLOSSARY.md) |
| Look up one idea, and switch between English and Bangla | [The guide](#open-the-guide-on-your-computer), in your browser |
| Start your own project | One of the projects below. Copy its folder and build on it. |

## The projects

Learn them from top to bottom. Each one uses ideas from the ones above it.

| Step | Project | What it builds | Folder |
|---|---|---|---|
| 1. Web basics | [HTML](01-html/README.md) | A product page and an order form | `01-html` |
| | [CSS](02-css/README.md) | A product grid and a dashboard for every screen size | `02-css` |
| | [JavaScript](03-javascript/README.md) | A shopping cart that loads products | `03-javascript` |
| | [Git and GitHub](13-git-github/README.md) | A team's workflow with branches, reviews and tests | `13-git-github` |
| 2. TypeScript and APIs | [TypeScript](04-typescript/README.md) | Safe code for a shop's users and orders | `04-typescript` |
| | [Node.js + Express](06-node-express/README.md) | An API that takes and manages orders | `06-node-express` |
| 3. Databases | [PostgreSQL](14-postgresql/README.md) | A library's books, members and loans in plain SQL | `14-postgresql` |
| | [Drizzle ORM](11-drizzle-orm/README.md) | A school's courses and orders in PostgreSQL | `11-drizzle-orm` |
| | [Prisma ORM](10-prisma-orm/README.md) | A shop's users, products and orders in SQLite | `10-prisma-orm` |
| | [MongoDB](09-mongodb/README.md) | A shop's products, orders and sales reports | `09-mongodb` |
| 4. A complete backend | [Express API with login](15-express-auth-api/README.md) | A clinic's appointments, with accounts and roles | `15-express-auth-api` |
| | [Team workspaces](16-team-workspaces/README.md) | A task board that many companies share, with roles and invitations | `16-team-workspaces` |
| 5. Going live | [Docker](12-docker/README.md) | An API and its database, started with one command | `12-docker` |
| Side routes | [Python](05-python/README.md) | A command-line tool for expenses and stock | `05-python` |
| | [Python + FastAPI](07-python-fastapi/README.md) | The same order API, in Python | `07-python-fastapi` |
| | [Rattle](08-rattle/README.md) | A price calculator with proofs, for advanced readers on Linux | `08-rattle` |

The folder numbers show the order in which the projects were added, not the order to learn them in.

## What is inside each folder

Every folder works the same way, so you always know where to look:

1. **`README.md`** comes first. It tells you how to run the project, in which order to read the code, and what to try.
2. **The code.** Most source files begin with a line that says what they are for.
3. **`CONCEPTS.md`** explains every idea in the code: what it is, why it matters, a real example and a common mistake.

The Bangla versions end in `.bn.md`.

## Open the guide on your computer

The guide shows all explanations on one website, with search and a language switch. You need [Git](https://git-scm.com/) and either [Python](https://www.python.org/) 3.11+ or [Node.js](https://nodejs.org/) 22+.

```bash
git clone https://github.com/raselahmed2023/Boilerplate.git
cd Boilerplate
```

Start a local server **from the repository's root folder**, using whichever tool you have:

```bash
# Python (on macOS and Linux, use python3)
python -m http.server 8000 --bind 127.0.0.1

# Node.js
npx http-server -a 127.0.0.1 -p 8000
```

Open <http://localhost:8000/docs/>.

Double-clicking `docs/index.html` won't work, because browsers block pages opened that way from loading other files.

## For people who edit this repository

### Change an explanation

1. Change both the English and the Bangla file, for example `CONCEPTS.md` and `CONCEPTS.bn.md`.
2. Run the script below. It checks that the two languages match, that the code samples are still correct and that no link is broken. Then it updates the guide.

```bash
node scripts/sync-docs.mjs
```

### Work on the website

The website takes its lessons from the `CONCEPTS` files, so a changed explanation appears there after the next build. The exercises are in `site/practice/`, and the examples for the editor in `site/examples/`. You need Node.js 24.

```bash
npm install
npm run dev      # http://localhost:4173, builds again after a change
npm run build    # writes the website to dist/
npm run check    # languages, code samples and links
npm test         # every example, and the accounts API
```

Only accounts need a database. Copy `.env.example` to `.env` and add the address of your own MongoDB database. The tests don't use it: they start a temporary database, and download MongoDB the first time.

### Publish the website with Vercel

1. In your Vercel project, open **Settings → Environment Variables** and add `MONGODB_URI` for **Production**.
2. In MongoDB Atlas, open **Security → Network Access** and allow `0.0.0.0/0`, because Vercel's servers have no fixed addresses. The password now protects the database alone, so use a long one, and a database user that can only read and write this database.
3. Publish from the root folder:

```bash
npx vercel deploy --prod
```

`/api/health` answers `{"data":{"database":"ok"}}` when the website reaches its database.

### Publish the guide with GitHub Pages

1. In the repository, open **Settings → Pages**.
2. Under **Source**, choose **Deploy from a branch**.
3. Select the `main` branch and the **`/docs`** folder, then save.

After a minute or two, the page shows your site's address.

### Where things are

```
├── LEARNING-PATH.md   What to learn, and in which order
├── GLOSSARY.md        Short meanings of common words
├── 01-html/ …         One folder per project
├── site/              The website: page templates, styles, examples and questions
├── api/, server/      Accounts and saved progress, with MongoDB
├── docs/              The guide, published with GitHub Pages
│   ├── guide/         Its first page
│   └── content/       Copies made by the script (do not edit)
├── scripts/           Build, serve and check the website, and update the guide
└── vercel.json        How Vercel builds and serves the website
```

## License

[MIT](LICENSE)
