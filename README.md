<div align="center">

<a href="https://boilerplate-tutorials.vercel.app"><img src="site/public/favicon.svg" width="72" alt=""></a>

# Boilerplate

**Learn to code by building 24 small, real projects.**<br>Every lesson is in English and Bangla, from your first HTML page to a complete backend, and on to data and AI.

**[Open the website](https://boilerplate-tutorials.vercel.app)** · [Learning path](LEARNING-PATH.md) · [Glossary](GLOSSARY.md) · [বাংলা](README.bn.md)

<a href="https://boilerplate-tutorials.vercel.app">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/images/hero-en-dark.png">
    <img src=".github/images/hero-en-light.png" width="900" alt="The homepage of the website in a browser, and a Bangla lesson on a phone">
  </picture>
</a>

</div>

## About

Boilerplate teaches programming step by step. It begins with web pages, servers, databases, logins and containers, and goes on to Python, algorithms, data and AI. Each project builds something real, such as an online shop's order API or a help desk that answers from a shop's own documents, and the lessons explain the code of that project.

The website is free and needs no account. It gives you:

- **More than 450 lessons** in three levels: beginner, intermediate and advanced
- **More than 260 examples** that you can change and run in your browser
- **Three quiz questions and two viva questions** for each lesson, with answers
- **English videos** for each lesson, which play on the page
- **A blog** with articles that compare tools, measure speed and prepare you for an interview
- **The math behind data and AI**: links to 3Blue1Brown, StatQuest, Seeing Theory, MIT 18.06 and the book *Mathematics for Machine Learning*, in the lessons where you need them

## Screenshots

| Read a lesson | Run the code |
|:---:|:---:|
| ![A PostgreSQL lesson with its videos on the left and the code editor on the right](.github/images/lesson-en.png) | ![The editor with an SQL query on the left and its result on the right](.github/images/editor-en.png) |
| **Take a quiz** | **Prepare for a viva** |
| ![A finished JavaScript quiz with a score of 23 out of 24](.github/images/quiz-en.png) | ![Viva questions about JavaScript, with one answer open](.github/images/viva-en.png) |

## Technology

| Area | What you learn and use |
|---|---|
| Web pages | ![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS](https://img.shields.io/badge/CSS-663399?logo=css&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black) |
| Languages | ![TypeScript 7](https://img.shields.io/badge/TypeScript_7-3178C6?logo=typescript&logoColor=white) ![Python 3.11+](https://img.shields.io/badge/Python_3.11%2B-3776AB?logo=python&logoColor=white) ![Go 1.27](https://img.shields.io/badge/Go_1.27-00ADD8?logo=go&logoColor=white) ![Rust 1.85+](https://img.shields.io/badge/Rust_1.85%2B-B7410E?logo=rust&logoColor=white) |
| Servers and APIs | ![Node.js 22+](https://img.shields.io/badge/Node.js_22%2B-5FA04E?logo=nodedotjs&logoColor=white) ![Express 5](https://img.shields.io/badge/Express_5-404D59?logo=express&logoColor=white) ![GraphQL](https://img.shields.io/badge/GraphQL-E10098?logo=graphql&logoColor=white) ![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white) |
| Databases | ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white) ![SQLite](https://img.shields.io/badge/SQLite-003B57?logo=sqlite&logoColor=white) |
| Database tools | ![Drizzle ORM](https://img.shields.io/badge/Drizzle_ORM-C5F74F?logo=drizzle&logoColor=black) ![Prisma 7](https://img.shields.io/badge/Prisma_7-2D3748?logo=prisma&logoColor=white) ![Mongoose 9](https://img.shields.io/badge/Mongoose_9-880000?logo=mongoose&logoColor=white) |
| Logins and safe input | ![JWT](https://img.shields.io/badge/JWT-000000?logo=jsonwebtokens&logoColor=white) ![Zod 4](https://img.shields.io/badge/Zod_4-3E67B1?logo=zod&logoColor=white) |
| Data and AI | ![NumPy](https://img.shields.io/badge/NumPy-013243?logo=numpy&logoColor=white) ![pandas](https://img.shields.io/badge/pandas-150458?logo=pandas&logoColor=white) ![Power BI](https://img.shields.io/badge/Power_BI-8A6D00) ![Claude API](https://img.shields.io/badge/Claude_API-D97757?logo=claude&logoColor=white) |
| Teamwork and tests | ![Git](https://img.shields.io/badge/Git-F05032?logo=git&logoColor=white) ![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?logo=githubactions&logoColor=white) ![pytest](https://img.shields.io/badge/pytest-0A9EDC?logo=pytest&logoColor=white) ![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white) |

**The website itself** is made of plain files. A small Node.js program builds it, without a framework, and Vercel serves it. The editor runs Python with [Pyodide](https://pyodide.org/), PostgreSQL with [PGlite](https://pglite.dev/) and GraphQL with [GraphQL.js](https://www.graphql-js.org/), directly in the browser. Only Go and Rust code is sent away: the official [Go Playground](https://go.dev/play/) and [Rust Playground](https://play.rust-lang.org/) run it and send back the output.

## The projects

Learn them from top to bottom. Each one uses ideas from the ones above it.

| Step | Project | What it builds | Made with |
|---|---|---|---|
| **1. Web basics** | [HTML](01-html/README.md) | A product page and an order form | HTML |
| | [CSS](02-css/README.md) | A product grid and a dashboard for every screen size | CSS |
| | [JavaScript](03-javascript/README.md) | A shopping cart that loads products | JavaScript |
| | [Git and GitHub](13-git-github/README.md) | A team's workflow with branches, reviews and tests | Git, GitHub Actions |
| **2. TypeScript and APIs** | [TypeScript](04-typescript/README.md) | Safe code for a shop's users and orders | TypeScript |
| | [Node.js + Express](06-node-express/README.md) | An API that takes and manages orders | Node.js, Express |
| | [GraphQL](24-graphql/README.md) | A bookshop's API, in which the client chooses the fields | GraphQL Yoga, DataLoader |
| **3. Databases** | [PostgreSQL](14-postgresql/README.md) | A library's books, members and loans in plain SQL | PostgreSQL |
| | [Drizzle ORM](11-drizzle-orm/README.md) | A school's courses and orders | Drizzle, PostgreSQL |
| | [Prisma ORM](10-prisma-orm/README.md) | A shop's users, products and orders | Prisma, SQLite |
| | [MongoDB](09-mongodb/README.md) | A shop's products, orders and sales reports | MongoDB, Mongoose |
| **4. A complete backend** | [Express API with login](15-express-auth-api/README.md) | A clinic's appointments, with accounts and roles | Express, PostgreSQL, JWT, Zod |
| | [Team workspaces](16-team-workspaces/README.md) | A task board that many companies share, with roles and invitations | Express, Drizzle, PostgreSQL |
| **5. Going live** | [Docker](12-docker/README.md) | An API and its database, started with one command | Docker Compose |
| **6. Python and problem solving** | [Python](05-python/README.md) | A command-line tool for expenses and stock | Python |
| | [Data structures and algorithms](18-dsa/README.md) | The orders, vans and routes of a delivery shop | Python |
| | [Python + FastAPI](07-python-fastapi/README.md) | The same order API, in Python | FastAPI, Pydantic |
| **7. Data and AI** | [NumPy](19-numpy/README.md) | A report about a year of rain and temperature | NumPy |
| | [pandas](20-pandas/README.md) | A monthly report from messy order lists | pandas, Matplotlib |
| | [Power BI](21-power-bi/README.md) | A sales report for a shop, with totals that you can check | Power BI, DAX, Power Query |
| | [RAG](22-rag/README.md) | A help desk that answers from a shop's own documents | Python, NumPy, Claude |
| **Side routes** | [Go](23-go/README.md) | A parcel desk that asks all branches at the same time | Go |
| | [Rust](17-rust/README.md) | A ticket counter that never sells a coach seat twice | Rust |
| | [Rattle](08-rattle/README.md) | A price calculator with proofs, for advanced readers on Linux | Rattle, Bazel |

The folder numbers show the order in which the projects were added, not the order to learn them in.

## Where to start

| You want to… | Open this |
|---|---|
| Learn in your browser | [The website](https://boilerplate-tutorials.vercel.app) |
| Learn from the beginning, in the right order | [Learning path](LEARNING-PATH.md) |
| Find a topic from Programming Hero's Next Level course | [The course, module by module](LEARNING-PATH.md#the-course-module-by-module) |
| Know what a word means | [Glossary](GLOSSARY.md) |
| Understand the math behind data and AI | [Five free places to learn it](LEARNING-PATH.md#the-math-behind-it) |
| Read about one question at a time | [The blog](https://boilerplate-tutorials.vercel.app/blog) |
| Start your own project | One of the projects above. Copy its folder and build on it. |

## Run it on your computer

You need [Git](https://git-scm.com/).

```bash
git clone https://github.com/raselahmed2023/Boilerplate.git
cd Boilerplate
```

### A project

Open the project's folder. Every folder works the same way, so you always know where to look:

1. **`README.md`** comes first. It tells you what to install, how to run the project, in which order to read the code, and what to try.
2. **The code.** Most source files begin with a line that says what they are for.
3. **`CONCEPTS.md`** explains every idea: what it is, why it matters, a real example and a common mistake.

The Bangla versions end in `.bn.md`.

### The website

You need [Node.js](https://nodejs.org/) 24. Run these two commands, then open <http://localhost:4173>.

```bash
npm install
npm run dev
```

### The guide without the website

The guide shows only the explanations, with search and a language switch. Start a local server **from the repository's root folder**, using whichever tool you have:

```bash
# Python (on macOS and Linux, use python3)
python -m http.server 8000 --bind 127.0.0.1

# Node.js
npx http-server -a 127.0.0.1 -p 8000
```

Open <http://localhost:8000/docs/>. Double-clicking `docs/index.html` won't work, because browsers block pages opened that way from loading other files.

## For people who edit this repository

```
├── LEARNING-PATH.md   What to learn, and in which order
├── GLOSSARY.md        Short meanings of common words
├── 01-html/ …         One folder per project
├── site/              The website: templates, styles, examples, quizzes, viva questions, videos and blog
├── docs/              The guide, published with GitHub Pages
│   ├── guide/         Its first page
│   └── content/       Copies made by the script (do not edit)
├── scripts/           Build, serve and check the website, and update the guide
└── vercel.json        How Vercel builds and serves the website
```

<details>
<summary><b>Change an explanation</b></summary>

<br>

1. Change both the English and the Bangla file, for example `CONCEPTS.md` and `CONCEPTS.bn.md`.
2. Run the script below. It checks that the two languages match, that the code samples are still correct and that no link is broken. Then it updates the guide.

```bash
node scripts/sync-docs.mjs
```

The website takes its lessons from the same files, so the change appears there after the next build.

</details>

<details>
<summary><b>Work on the website</b></summary>

<br>

| Folder | What it holds |
|---|---|
| `site/practice/` | Three quiz questions for each lesson. The first answer is the right one |
| `site/viva/` | Two oral exam questions for each lesson, with answers |
| `site/videos/` | English YouTube videos for each lesson. Add a video's id, then run `npm run videos` |
| `site/examples/` | The examples for the editor |
| `site/blog/` | The articles, with one file for each language |
| `site/resources.mjs` | The links to math courses, and the lessons that show them |

```bash
npm install
npm run dev      # http://localhost:4173, builds again after a change
npm run build    # writes the website to dist/
npm run check    # languages, code samples and links
npm test         # runs every example of the editor
npm run videos   # looks up the titles of new videos, and finds dead links
```

`npm test` checks the Go and Rust examples only if Go and Rust are installed on your computer.

</details>

<details>
<summary><b>Publish the website and the guide</b></summary>

<br>

**Website, with Vercel.** It needs no database and no secret settings. Run this in the root folder:

```bash
npx vercel deploy --prod
```

**Guide, with GitHub Pages.** Open **Settings → Pages** in the repository. Under **Source**, choose **Deploy from a branch**, then select the `main` branch and the **`/docs`** folder, and save. After a minute or two, the page shows your site's address.

</details>

## License

[MIT](LICENSE)
