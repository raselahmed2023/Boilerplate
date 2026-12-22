# Boilerplate

[English](README.md) | [বাংলা](README.bn.md)

Starter projects for thirteen web, backend, database and tooling stacks, with every concept explained in English and Bangla. The examples come from real work: a shop's product page and order form, a shopping cart, an expense manager and an order API.

Use it in two ways:

- **Start a project:** copy a stack's folder and build on it.
- **Learn a concept:** read the guide and switch any explanation between English and Bangla.

## Stacks

Work through them in order if you are new. Each one builds on ideas from the ones before it. Rattle (8) is the exception: it is a research language for advanced readers, runs only on x86-64 Linux and is not for production. You can skip it.

| # | Stack | What it builds | Folder |
|---|---|---|---|
| 1 | [Pure HTML](01-html/README.md) | Product page and order form | `01-html` |
| 2 | [Pure CSS](02-css/README.md) | Responsive product grid and dashboard | `02-css` |
| 3 | [Pure JavaScript](03-javascript/README.md) | Shopping cart that loads products from an API | `03-javascript` |
| 4 | [Pure TypeScript](04-typescript/README.md) | Type-safe order and user module | `04-typescript` |
| 5 | [Pure Python](05-python/README.md) | Command-line manager for expenses and stock | `05-python` |
| 6 | [Node.js + Express](06-node-express/README.md) | Modular order management API | `06-node-express` |
| 7 | [Python + FastAPI](07-python-fastapi/README.md) | Modular async API for products and orders | `07-python-fastapi` |
| 8 | [Rattle](08-rattle/README.md) | Verified order total and stock calculator | `08-rattle` |
| 9 | [MongoDB](09-mongodb/README.md) | Product catalogue and orders data layer | `09-mongodb` |
| 10 | [Prisma ORM](10-prisma-orm/README.md) | Database layer for shop users, products and orders | `10-prisma-orm` |
| 11 | [Drizzle ORM](11-drizzle-orm/README.md) | Type-safe database layer for courses and orders | `11-drizzle-orm` |
| 12 | [Docker](12-docker/README.md) | Web API and database in containers | `12-docker` |
| 13 | [Git and GitHub](13-git-github/README.md) | Team workflow with branches, pull requests and CI | `13-git-github` |

## Quick start

You need [Git](https://git-scm.com/) and either [Python](https://www.python.org/) 3.11+ or [Node.js](https://nodejs.org/) 22+.

```bash
git clone https://github.com/raselahmed2023/Boilerplate.git
cd Boilerplate
```

Start a local server **from the repository root**, using whichever tool you have:

```bash
# Python (on macOS and Linux, use python3)
python -m http.server 8000 --bind 127.0.0.1

# Node.js
npx http-server -a 127.0.0.1 -p 8000
```

Open <http://localhost:8000/docs/>.

Double-clicking `docs/index.html` won't work, because browsers block pages opened that way from loading other files.

## Publish the guide with GitHub Pages

1. In the repository, open **Settings → Pages**.
2. Under **Source**, choose **Deploy from a branch**.
3. Select the `main` branch and the **`/docs`** folder, then save.

After a minute or two, the page shows your site's address.

## Repository layout

```
├── docs/          The guide, published with GitHub Pages
│   ├── guide/     Getting started pages
│   └── content/   Copies of each stack's concepts (do not edit)
├── scripts/       sync-docs.mjs checks the concepts and copies them to docs/
└── 01-html/       One folder per stack
```

Each stack has its code, run instructions in `README.md`, and explanations in `CONCEPTS.md` (English) and `CONCEPTS.bn.md` (Bangla).

## Edit an explanation

1. Change both `CONCEPTS.md` and `CONCEPTS.bn.md` in the stack's folder.
2. Run the script below. It checks that the two languages match and that the code samples are still correct, then updates the guide.

```bash
node scripts/sync-docs.mjs
```

## License

[MIT](LICENSE)
