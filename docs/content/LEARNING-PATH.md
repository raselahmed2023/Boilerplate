# Learning path

[English](LEARNING-PATH.md) | [বাংলা](LEARNING-PATH.bn.md)

This page tells you what to learn first, which project teaches it, and when you are ready to move on.

Steps 1 to 5 follow the public outline of Programming Hero's [Next Level course](https://next.programming-hero.com/), batch 8. Steps 6 and 7 add Python, data and AI. This repository is independent of that course and covers only a part of it. [The last section](#the-course-module-by-module) shows which modules you can learn here.

## How to use this path
<!-- id: how-to-use -->

There are seven steps. Each one uses a few projects from this repository:

| Step | What you learn | Projects | Course modules |
|---|---|---|---|
| [1](#step-1-web-basics) | Build a page that people can use | [HTML](01-html/README.md), [CSS](02-css/README.md), [JavaScript](03-javascript/README.md), [Git and GitHub](13-git-github/README.md) | Before module 1 |
| [2](#step-2-typescript-and-apis) | Write safer code, and build a server | [TypeScript](04-typescript/README.md), [Node.js + Express](06-node-express/README.md), [GraphQL](24-graphql/README.md) | 1 to 10 |
| [3](#step-3-databases) | Keep data and get it back | [PostgreSQL](14-postgresql/README.md), [Drizzle ORM](11-drizzle-orm/README.md), [Prisma ORM](10-prisma-orm/README.md), [MongoDB](09-mongodb/README.md) | 11 to 19 |
| [4](#step-4-a-complete-backend) | Join it all, and decide who may do what | [Express API with login](15-express-auth-api/README.md), [Team workspaces](16-team-workspaces/README.md) | 20 to 27 |
| [5](#step-5-going-live) | Run and test it the same way everywhere | [Docker](12-docker/README.md), [Git and GitHub](13-git-github/README.md) | 38 to 44 |
| [6](#step-6-python-and-problem-solving) | Learn a second language, and solve problems quickly | [Python](05-python/README.md), [Data structures and algorithms](18-dsa/README.md), [Python + FastAPI](07-python-fastapi/README.md) | Not in the course |
| [7](#step-7-data-and-ai) | Find answers in data and in documents | [NumPy](19-numpy/README.md), [pandas](20-pandas/README.md), [Power BI](21-power-bi/README.md), [RAG](22-rag/README.md) | 45 to 52, in part |

Steps 1 to 5 build on each other. Steps 6 and 7 are a road of their own, and you can start it after step 1.

In every project, do the same four things:

1. **Run it.** Follow "How to run" in the project's `README.md`.
2. **Follow the code.** The same file has a short list: "Read the code in this order".
3. **Read the concepts.** Start with the beginner topics in `CONCEPTS.md`, then take the intermediate ones. Leave the advanced topics until you have built something of your own.
4. **Change something.** "Try it" suggests a few small experiments.

If you meet a word you don't know, look it up in the [glossary](GLOSSARY.md).

<!-- mistake -->
### Common mistake: only reading

It's easy to nod along while you read, and then get stuck in front of an empty file. Keep the project running, change one line and guess what will happen before you look.

## Step 1: Web basics
<!-- id: web-basics -->

The course begins with TypeScript, so learn these topics before it. If you know them already, go straight to step 2.

| Order | Project | Learn these ideas first |
|---|---|---|
| 1 | [HTML](01-html/README.md) | [Elements, tags and attributes](01-html/CONCEPTS.md#elements-tags-and-attributes), [Semantic HTML](01-html/CONCEPTS.md#semantic-html), [Forms](01-html/CONCEPTS.md#forms) |
| 2 | [CSS](02-css/README.md) | [Box Model](02-css/CONCEPTS.md#box-model), [Flexbox](02-css/CONCEPTS.md#flexbox), [CSS Grid](02-css/CONCEPTS.md#css-grid), [Mobile-First Media Queries](02-css/CONCEPTS.md#mobile-first-media-queries) |
| 3 | [JavaScript](03-javascript/README.md) | [Functions](03-javascript/CONCEPTS.md#functions), [Array Methods](03-javascript/CONCEPTS.md#array-methods), [DOM Manipulation](03-javascript/CONCEPTS.md#dom-manipulation), [Promises](03-javascript/CONCEPTS.md#promises), [async/await with fetch](03-javascript/CONCEPTS.md#asyncawait-with-fetch) |
| 4 | [Git and GitHub](13-git-github/README.md) | [Working Tree, Staging and Commits](13-git-github/CONCEPTS.md#working-tree-staging-and-commits), [Branching and Merging](13-git-github/CONCEPTS.md#branching-and-merging), [Pull Requests and Code Reviews](13-git-github/CONCEPTS.md#pull-requests-and-code-reviews) |

You don't have to wait until the end for Git. Use it from your first page.

**You are ready for step 2 when you can:**

- build a page with a form that also works on a phone
- load data with `fetch` and show it on the page
- say what `await` waits for
- create a branch, commit to it and open a pull request

## Step 2: TypeScript and APIs
<!-- id: typescript-and-apis -->

First you learn to describe your data with types. Then you build a server that other programs can talk to.

| Order | Project | Learn these ideas first |
|---|---|---|
| 1 | [TypeScript](04-typescript/README.md) | [Basic Types](04-typescript/CONCEPTS.md#basic-types), [Union and Intersection Types](04-typescript/CONCEPTS.md#union-and-intersection-types), [Generics](04-typescript/CONCEPTS.md#generics), [Utility Types](04-typescript/CONCEPTS.md#utility-types) |
| 2 | [Node.js + Express](06-node-express/README.md) | [REST Basics](06-node-express/CONCEPTS.md#rest-basics), [Custom Middleware](06-node-express/CONCEPTS.md#custom-middleware), [Service Layer](06-node-express/CONCEPTS.md#service-layer), [Centralized Error-Handling Middleware](06-node-express/CONCEPTS.md#centralized-error-handling-middleware) |
| 3 | [GraphQL](24-graphql/README.md) | [What GraphQL Is](24-graphql/CONCEPTS.md#what-graphql-is), [Schema and Types](24-graphql/CONCEPTS.md#schema-and-types), [Resolvers](24-graphql/CONCEPTS.md#resolvers), [The N+1 Problem and DataLoader](24-graphql/CONCEPTS.md#the-n1-problem-and-dataloader) |

The Express project is written in JavaScript, so that you can look at the server alone. The course uses TypeScript for this. Step 4 brings both together. If you want to practice before that, rewrite this project in TypeScript yourself.

GraphQL is another way to build an API, and the course doesn't use it. Read it when the pages of a project need very different parts of the same data.

**You are ready for step 3 when you can:**

- write a function with typed parameters and a typed result, without `any`
- explain what a generic is, with an example of your own
- follow one request from the route to the service and back
- choose the right status code for "not found" and for "wrong values"

## Step 3: Databases
<!-- id: databases -->

Begin with plain SQL. Tools like Drizzle and Prisma write it for you later, but you have to understand what they write.

| Order | Project | Learn these ideas first |
|---|---|---|
| 1 | [PostgreSQL](14-postgresql/README.md) | [Tables, Rows and Columns](14-postgresql/CONCEPTS.md#tables-rows-and-columns), [Primary, Candidate and Foreign Keys](14-postgresql/CONCEPTS.md#primary-candidate-and-foreign-keys), [SELECT, WHERE and ORDER BY](14-postgresql/CONCEPTS.md#select-where-and-order-by), [ER Diagrams](14-postgresql/CONCEPTS.md#er-diagrams), [Joins](14-postgresql/CONCEPTS.md#joins) |
| 2 | [Drizzle ORM](11-drizzle-orm/README.md) | [Schema Definition](11-drizzle-orm/CONCEPTS.md#schema-definition), [Drizzle Kit and Migrations](11-drizzle-orm/CONCEPTS.md#drizzle-kit-and-migrations), [Joins and Aggregations](11-drizzle-orm/CONCEPTS.md#joins-and-aggregations), [Transactions](11-drizzle-orm/CONCEPTS.md#transactions) |
| 3 | [Prisma ORM](10-prisma-orm/README.md) | [What an ORM Is](10-prisma-orm/CONCEPTS.md#what-an-orm-is), [One-to-One, One-to-Many and Many-to-Many Relations](10-prisma-orm/CONCEPTS.md#one-to-one-one-to-many-and-many-to-many-relations), [include and select](10-prisma-orm/CONCEPTS.md#include-and-select) |
| 4 | [MongoDB](09-mongodb/README.md) | [NoSQL and the Document Model](09-mongodb/CONCEPTS.md#nosql-and-the-document-model), [Embedding vs Referencing](09-mongodb/CONCEPTS.md#embedding-vs-referencing), [Aggregation Pipeline](09-mongodb/CONCEPTS.md#aggregation-pipeline) |

The course continues with Drizzle after SQL. Read Prisma or MongoDB when a project of yours needs it.

**You are ready for step 4 when you can:**

- design two tables that belong together, and explain the foreign key
- list every course with its sales, including those that nobody bought
- add a column with a migration without losing data
- say why placing an order needs a transaction
- find out with `EXPLAIN` why a query is slow

## Step 4: A complete backend
<!-- id: complete-backend -->

Now the pieces come together: an API in TypeScript with a database, in which all people see only what is meant for them.

| Order | Project | Learn these ideas first |
|---|---|---|
| 1 | [Express API with login](15-express-auth-api/README.md) | [Folders and Layers](15-express-auth-api/CONCEPTS.md#folders-and-layers), [Authentication vs Authorization](15-express-auth-api/CONCEPTS.md#authentication-vs-authorization), [Registration and Login](15-express-auth-api/CONCEPTS.md#registration-and-login), [JSON Web Tokens (JWT)](15-express-auth-api/CONCEPTS.md#json-web-tokens-jwt), [Protected Routes](15-express-auth-api/CONCEPTS.md#protected-routes), [Whose Data Is It?](15-express-auth-api/CONCEPTS.md#whose-data-is-it) |
| 2 | [Team workspaces](16-team-workspaces/README.md) | [SaaS, Tenants and Workspaces](16-team-workspaces/CONCEPTS.md#saas-tenants-and-workspaces), [Membership](16-team-workspaces/CONCEPTS.md#membership), [The Workspace Guard](16-team-workspaces/CONCEPTS.md#the-workspace-guard), [The Scoping Rule](16-team-workspaces/CONCEPTS.md#the-scoping-rule), [Row-Level Security](16-team-workspaces/CONCEPTS.md#row-level-security), [Inviting People](16-team-workspaces/CONCEPTS.md#inviting-people) |

These are the largest projects here, so take your time. Read their tests too. They show what an attacker could try.

**You are ready for step 5 when you can:**

- follow one request through the guard and the service to the SQL
- explain the difference between `401` and `403`
- say why the database holds a hash and not the password
- say what a thief can do with a stolen access token, and for how long
- write a test that proves that one person can't open another person's data
- name three walls that keep two companies apart in one database
- say what has to happen to the tasks and invitations of somebody who leaves a team

## Step 5: Going live
<!-- id: going-live -->

Your program works on your computer. Now it should work the same way on every other one, and prove it after each change.

| Order | Project | Learn these ideas first |
|---|---|---|
| 1 | [Docker](12-docker/README.md) | [Images vs Containers](12-docker/CONCEPTS.md#images-vs-containers), [Dockerfile Anatomy](12-docker/CONCEPTS.md#dockerfile-anatomy), [Volumes](12-docker/CONCEPTS.md#volumes), [Docker Compose](12-docker/CONCEPTS.md#docker-compose) |
| 2 | [Git and GitHub](13-git-github/README.md) | [GitHub Actions CI](13-git-github/CONCEPTS.md#github-actions-ci) |

This step ends before the real server. NGINX, a rented server and automatic deployment aren't in this repository yet.

**You have finished the web part of the path when you can:**

- start an API and its database with one command
- replace a container without losing the data
- see the tests run by themselves on every pull request

## Step 6: Python and problem solving
<!-- id: python-and-algorithms -->

This step isn't part of the course. Python is a good second language: a few lines do a lot, and most work with data and AI happens in it. It doesn't need the web projects, so you can start it right after step 1.

| Order | Project | Learn these ideas first |
|---|---|---|
| 1 | [Python](05-python/README.md) | [Virtual Environments](05-python/CONCEPTS.md#virtual-environments), [Collections](05-python/CONCEPTS.md#collections), [List and Dict Comprehensions](05-python/CONCEPTS.md#list-and-dict-comprehensions), [JSON and CSV Files](05-python/CONCEPTS.md#json-and-csv-files), [OOP and @dataclass](05-python/CONCEPTS.md#oop-and-dataclass) |
| 2 | [Data structures and algorithms](18-dsa/README.md) | [Big O and Running Time](18-dsa/CONCEPTS.md#big-o-and-running-time), [Hash Maps](18-dsa/CONCEPTS.md#hash-maps), [Recursion](18-dsa/CONCEPTS.md#recursion), [Binary Search](18-dsa/CONCEPTS.md#binary-search), [BFS and DFS](18-dsa/CONCEPTS.md#bfs-and-dfs) |
| 3 | [Python + FastAPI](07-python-fastapi/README.md) | [FastAPI App and APIRouter](07-python-fastapi/CONCEPTS.md#fastapi-app-and-apirouter), [Response Models](07-python-fastapi/CONCEPTS.md#response-models), [Pydantic v2 Validation](07-python-fastapi/CONCEPTS.md#pydantic-v2-validation), [Dependency Injection](07-python-fastapi/CONCEPTS.md#dependency-injection) |

Job interviews often ask about algorithms. Try to solve each problem yourself before you look at our code.

The FastAPI project is the same shop API as the Express project, in Python. Open both side by side and compare them. You don't need it for step 7.

**You are ready for step 7 when you can:**

- install a package into a virtual environment
- read a CSV file and add up one of its columns
- say how much longer a loop inside a loop takes when the data doubles
- choose between a list, a dict and a set, and give a reason

## Step 7: Data and AI
<!-- id: data-and-ai -->

Now you work with whole tables instead of single values. You find answers in them, show them in a report, and let a language model answer questions from your own documents. Only the last part, RAG, belongs to the course.

| Order | Project | Learn these ideas first |
|---|---|---|
| 1 | [NumPy](19-numpy/README.md) | [Arrays and Shapes](19-numpy/CONCEPTS.md#arrays-and-shapes), [Vectorized Math](19-numpy/CONCEPTS.md#vectorized-math), [Aggregation and Axis](19-numpy/CONCEPTS.md#aggregation-and-axis), [Broadcasting](19-numpy/CONCEPTS.md#broadcasting) |
| 2 | [pandas](20-pandas/README.md) | [Series and DataFrame](20-pandas/CONCEPTS.md#series-and-dataframe), [Filtering Rows](20-pandas/CONCEPTS.md#filtering-rows), [Grouping Data](20-pandas/CONCEPTS.md#grouping-data), [Merging Tables](20-pandas/CONCEPTS.md#merging-tables), [Cleaning Data](20-pandas/CONCEPTS.md#cleaning-data) |
| 3 | [Power BI](21-power-bi/README.md) | [Cleaning Data with Power Query](21-power-bi/CONCEPTS.md#cleaning-data-with-power-query), [Star Schema](21-power-bi/CONCEPTS.md#star-schema), [Relationships in Depth](21-power-bi/CONCEPTS.md#relationships-in-depth), [Measures and Calculated Columns](21-power-bi/CONCEPTS.md#measures-and-calculated-columns) |
| 4 | [RAG](22-rag/README.md) | [What RAG Is](22-rag/CONCEPTS.md#what-rag-is), [Embeddings](22-rag/CONCEPTS.md#embeddings), [Chunking](22-rag/CONCEPTS.md#chunking), [Prompts with Sources](22-rag/CONCEPTS.md#prompts-with-sources), [Evaluating Retrieval](22-rag/CONCEPTS.md#evaluating-retrieval) |

Power BI Desktop runs only on Windows. If you use another system, go from pandas straight to RAG.

**You have finished the whole path when you can:**

- replace a loop over numbers with one line of NumPy
- clean a messy table, and say which rows you removed and why
- check the total of a report with a second calculation
- say whether a wrong answer from the AI comes from the search or from the model

### The math behind it

You don't need this math to begin. When an idea in a lesson feels strange, open the resource that fits. All five are in English and free. [The math behind data and AI](site/blog/math-for-data-and-ai.md) shows a good order, with a small experiment for each one.

| Resource | Best for | Start with |
|---|---|---|
| [3Blue1Brown](https://www.3blue1brown.com/?topic=linear-algebra) | Seeing what vectors and matrices do | [Vectors](https://www.3blue1brown.com/lessons/vectors) |
| [StatQuest](https://statquest.org/video_index.html#stats_fundamentals) | Statistics in plain words, one small idea at a time | "Histograms, Clearly Explained" in the list |
| [Seeing Theory](https://seeing-theory.brown.edu/) | Flipping coins and rolling dice to see how probability works | [Basic Probability](https://seeing-theory.brown.edu/basic-probability/index.html) |
| [MIT 18.06](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/) by Gilbert Strang | A whole university course in linear algebra, with problems and solutions | [The Geometry of Linear Equations](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/the-geometry-of-linear-equations/) |
| [Mathematics for Machine Learning](https://mml-book.github.io/) | A firm foundation, if you want to build models yourself | Chapter 2, Linear Algebra, in the free PDF |

## Side routes
<!-- id: side-routes -->

These projects aren't part of the course, and you can skip them:

- [Go](23-go/README.md): a small language for servers and command-line tools that do many things at the same time. Know one other language well first. You can start it after step 2.
- [Rust](17-rust/README.md): a fast language whose compiler finds many mistakes before the program runs. Know one other language well first. You can start it after step 2.
- [Rattle](08-rattle/README.md): a research language from Anthropic for proving that code is right. It's for curious readers who already know Rust well, and it isn't meant for real products.

## The course, module by module
<!-- id: course-modules -->

Use this list to find a course topic in this repository. The course has 58 modules, and six of them are assignments (4, 10, 17, 28, 37 and 53). Of the other 52, this repository explains 26 well, covers 12 in part and doesn't have 14 yet.

- **Yes:** the main ideas are explained here.
- **Partly:** some of them are. The last column says what is missing.
- **Not yet:** nothing here. The last column names a good place to read about it, where there is one.

### Mission 1: TypeScript

| Module | Here? | Read | Missing |
|---|---|---|---|
| 1. First types | Yes | [Strict tsconfig](04-typescript/CONCEPTS.md#strict-tsconfig), [Basic Types](04-typescript/CONCEPTS.md#basic-types), [Union and Intersection Types](04-typescript/CONCEPTS.md#union-and-intersection-types), [unknown vs any](04-typescript/CONCEPTS.md#unknown-vs-any), [Destructuring](03-javascript/CONCEPTS.md#destructuring), [Spread and Rest](03-javascript/CONCEPTS.md#spread-and-rest), [Optional Chaining](03-javascript/CONCEPTS.md#optional-chaining) | – |
| 2. Advanced types | Yes | [type vs interface](04-typescript/CONCEPTS.md#type-vs-interface), [Generics](04-typescript/CONCEPTS.md#generics), [keyof](04-typescript/CONCEPTS.md#keyof), [as const and Enums](04-typescript/CONCEPTS.md#as-const-and-enums), [Utility Types](04-typescript/CONCEPTS.md#utility-types), [Mapped Types](04-typescript/CONCEPTS.md#mapped-types), [Conditional Types](04-typescript/CONCEPTS.md#conditional-types), [Template Literal Types](04-typescript/CONCEPTS.md#template-literal-types) | – |
| 3. Object-oriented programming | Partly | [Prototypes and Classes](03-javascript/CONCEPTS.md#prototypes-and-classes), [Narrowing and Type Guards](04-typescript/CONCEPTS.md#narrowing-and-type-guards) | Abstract classes, `private` and `protected`: [TypeScript's guide to classes](https://www.typescriptlang.org/docs/handbook/2/classes.html) |

### Mission 2: Backends

| Module | Here? | Read | Missing |
|---|---|---|---|
| 5. How Node.js works | Partly | [REST Basics](06-node-express/CONCEPTS.md#rest-basics), [Event Loop](03-javascript/CONCEPTS.md#event-loop), [Promises](03-javascript/CONCEPTS.md#promises), [async/await with fetch](03-javascript/CONCEPTS.md#asyncawait-with-fetch), [try/catch Error Handling](03-javascript/CONCEPTS.md#trycatch-error-handling), [ES Modules](03-javascript/CONCEPTS.md#es-modules) | CommonJS, npm and `package.json`: [Node.js guide](https://nodejs.org/learn) |
| 6. A server without a framework | Partly | [Environment Variables](06-node-express/CONCEPTS.md#environment-variables), [Streams and Large Answers](06-node-express/CONCEPTS.md#streams-and-large-answers) | Files, a plain HTTP server, debugging: [Node.js guide](https://nodejs.org/learn) |
| 7. Express | Yes | [Express App and Router](06-node-express/CONCEPTS.md#express-app-and-router), [Route Params, Query and Body](06-node-express/CONCEPTS.md#route-params-query-and-body), [Custom Middleware](06-node-express/CONCEPTS.md#custom-middleware), [HTTP Status Codes](06-node-express/CONCEPTS.md#http-status-codes), [API Testing](06-node-express/CONCEPTS.md#api-testing), [One Shape for Every Answer](15-express-auth-api/CONCEPTS.md#one-shape-for-every-answer) | – |
| 8. PostgreSQL from Node.js | Yes | [Tables, Rows and Columns](14-postgresql/CONCEPTS.md#tables-rows-and-columns), [Data Types](14-postgresql/CONCEPTS.md#data-types), [SELECT, WHERE and ORDER BY](14-postgresql/CONCEPTS.md#select-where-and-order-by), [INSERT, UPDATE and DELETE](14-postgresql/CONCEPTS.md#insert-update-and-delete), [Pools and Safe Queries from Node.js](14-postgresql/CONCEPTS.md#pools-and-safe-queries-from-nodejs), [Express API with login](15-express-auth-api/README.md) | – |
| 9. Clean architecture | Yes | [Folders and Layers](15-express-auth-api/CONCEPTS.md#folders-and-layers), [SOLID and Dependency Injection](15-express-auth-api/CONCEPTS.md#solid-and-dependency-injection), [Checking Requests with Zod](15-express-auth-api/CONCEPTS.md#checking-requests-with-zod), [API Documentation](15-express-auth-api/CONCEPTS.md#api-documentation), [Service Layer](06-node-express/CONCEPTS.md#service-layer), [Centralized Error-Handling Middleware](06-node-express/CONCEPTS.md#centralized-error-handling-middleware) | – |

### Mission 3: Database design

| Module | Here? | Read | Missing |
|---|---|---|---|
| 11. The relational model | Yes | [Tables, Rows and Columns](14-postgresql/CONCEPTS.md#tables-rows-and-columns), [Primary, Candidate and Foreign Keys](14-postgresql/CONCEPTS.md#primary-candidate-and-foreign-keys), [ER Diagrams](14-postgresql/CONCEPTS.md#er-diagrams) | – |
| 12. Normalization | Yes | [Normalization](14-postgresql/CONCEPTS.md#normalization), [ER Diagrams](14-postgresql/CONCEPTS.md#er-diagrams), [PostgreSQL and psql](14-postgresql/CONCEPTS.md#postgresql-and-psql) | – |
| 13. Tables and rules | Yes | [PostgreSQL and psql](14-postgresql/CONCEPTS.md#postgresql-and-psql), [Data Types](14-postgresql/CONCEPTS.md#data-types), [Constraints](14-postgresql/CONCEPTS.md#constraints), [Roles and Privileges](14-postgresql/CONCEPTS.md#roles-and-privileges) | pgAdmin step by step: [pgAdmin's guide](https://www.pgadmin.org/docs/pgadmin4/latest/getting_started.html) |
| 14. Reading and changing data | Yes | [SELECT, WHERE and ORDER BY](14-postgresql/CONCEPTS.md#select-where-and-order-by), [NULL and COALESCE](14-postgresql/CONCEPTS.md#null-and-coalesce), [INSERT, UPDATE and DELETE](14-postgresql/CONCEPTS.md#insert-update-and-delete), [ALTER TABLE](14-postgresql/CONCEPTS.md#alter-table) | – |
| 15. Joins and groups | Yes | [Dates and Time Zones](14-postgresql/CONCEPTS.md#dates-and-time-zones), [GROUP BY and HAVING](14-postgresql/CONCEPTS.md#group-by-and-having), [Deleting Related Rows](14-postgresql/CONCEPTS.md#deleting-related-rows), [Joins](14-postgresql/CONCEPTS.md#joins) | – |
| 16. Advanced SQL | Yes | [Subqueries and WITH](14-postgresql/CONCEPTS.md#subqueries-and-with), [Views](14-postgresql/CONCEPTS.md#views), [Functions and Procedures](14-postgresql/CONCEPTS.md#functions-and-procedures), [Triggers](14-postgresql/CONCEPTS.md#triggers), [Indexes and EXPLAIN](14-postgresql/CONCEPTS.md#indexes-and-explain), [Window Functions](14-postgresql/CONCEPTS.md#window-functions), [Recursive Queries](14-postgresql/CONCEPTS.md#recursive-queries) | – |

### Mission 4: A complete product

| Module | Here? | Read | Missing |
|---|---|---|---|
| 18. Drizzle ORM | Yes | [SQL-First Approach](11-drizzle-orm/CONCEPTS.md#sql-first-approach), [Schema Definition](11-drizzle-orm/CONCEPTS.md#schema-definition), [Drizzle Kit and Migrations](11-drizzle-orm/CONCEPTS.md#drizzle-kit-and-migrations), [Type-Safe Queries](11-drizzle-orm/CONCEPTS.md#type-safe-queries) | Drizzle Studio |
| 19. Relations and larger queries | Yes | [Defining Relations](11-drizzle-orm/CONCEPTS.md#defining-relations), [Relational Query API](11-drizzle-orm/CONCEPTS.md#relational-query-api), [Joins and Aggregations](11-drizzle-orm/CONCEPTS.md#joins-and-aggregations), [Transactions](11-drizzle-orm/CONCEPTS.md#transactions), [Cursor Pagination](11-drizzle-orm/CONCEPTS.md#cursor-pagination) | – |
| 20. Multi-tenant design | Yes | [SaaS, Tenants and Workspaces](16-team-workspaces/CONCEPTS.md#saas-tenants-and-workspaces), [From Requirements to Tables](16-team-workspaces/CONCEPTS.md#from-requirements-to-tables), [Three Ways to Separate Data](16-team-workspaces/CONCEPTS.md#three-ways-to-separate-data), [The Scoping Rule](16-team-workspaces/CONCEPTS.md#the-scoping-rule), [Keys That Include the Workspace](16-team-workspaces/CONCEPTS.md#keys-that-include-the-workspace), [Row-Level Security](16-team-workspaces/CONCEPTS.md#row-level-security) | A database of its own for each company: [Microsoft's guide](https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/overview) |
| 21. Project setup and validation | Yes | [Environment Variables](06-node-express/CONCEPTS.md#environment-variables), [Folders and Layers](15-express-auth-api/CONCEPTS.md#folders-and-layers), [Checking Requests with Zod](15-express-auth-api/CONCEPTS.md#checking-requests-with-zod), [One Shape for Every Answer](15-express-auth-api/CONCEPTS.md#one-shape-for-every-answer), [Async Error Wrapper](06-node-express/CONCEPTS.md#async-error-wrapper), [Centralized Error-Handling Middleware](06-node-express/CONCEPTS.md#centralized-error-handling-middleware) | – |
| 22. Login with JWT | Yes | [Authentication vs Authorization](15-express-auth-api/CONCEPTS.md#authentication-vs-authorization), [Storing Passwords](15-express-auth-api/CONCEPTS.md#storing-passwords), [Registration and Login](15-express-auth-api/CONCEPTS.md#registration-and-login), [JSON Web Tokens (JWT)](15-express-auth-api/CONCEPTS.md#json-web-tokens-jwt), [Where to Keep Tokens](15-express-auth-api/CONCEPTS.md#where-to-keep-tokens) | – |
| 23. Roles and protected routes | Yes | [Protected Routes](15-express-auth-api/CONCEPTS.md#protected-routes), [Roles](15-express-auth-api/CONCEPTS.md#roles), [Whose Data Is It?](15-express-auth-api/CONCEPTS.md#whose-data-is-it), [Refresh Token Rotation](15-express-auth-api/CONCEPTS.md#refresh-token-rotation), [Logging Out and Blocking](15-express-auth-api/CONCEPTS.md#logging-out-and-blocking), [A Forgotten Password](15-express-auth-api/CONCEPTS.md#a-forgotten-password), [Testing Logins](15-express-auth-api/CONCEPTS.md#testing-logins) | – |
| 24. Teams and workspaces | Yes | [Membership](16-team-workspaces/CONCEPTS.md#membership), [The Workspace Guard](16-team-workspaces/CONCEPTS.md#the-workspace-guard), [Roles Inside a Workspace](16-team-workspaces/CONCEPTS.md#roles-inside-a-workspace), [Inviting People](16-team-workspaces/CONCEPTS.md#inviting-people), [Removing a Member](16-team-workspaces/CONCEPTS.md#removing-a-member), [Handing Over Ownership](16-team-workspaces/CONCEPTS.md#handing-over-ownership) | – |
| 25. Files | Not yet | – | Uploads and cloud storage: [OWASP guide](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html) |
| 26. Search, filters and pages | Yes | [Pagination](06-node-express/CONCEPTS.md#pagination), [Type-Safe Queries](11-drizzle-orm/CONCEPTS.md#type-safe-queries), [Filtering, Sorting and Pagination](10-prisma-orm/CONCEPTS.md#filtering-sorting-and-pagination), [Indexes and EXPLAIN](14-postgresql/CONCEPTS.md#indexes-and-explain), [Full-Text Search](14-postgresql/CONCEPTS.md#full-text-search) | – |
| 27. A backend for real use | Yes | [Transactions and Locks](14-postgresql/CONCEPTS.md#transactions-and-locks), [Two Requests at Once](15-express-auth-api/CONCEPTS.md#two-requests-at-once), [Rate Limits and Security Headers](15-express-auth-api/CONCEPTS.md#rate-limits-and-security-headers), [CORS](06-node-express/CONCEPTS.md#cors), [Logs, Health and a Clean Stop](15-express-auth-api/CONCEPTS.md#logs-health-and-a-clean-stop), [API Documentation](15-express-auth-api/CONCEPTS.md#api-documentation) | A service that watches the API and sends alerts |
| 29 to 36. Frontend with Next.js | Not yet | – | Pages, login, dashboards, forms, tables, charts: [Next.js course](https://nextjs.org/learn) |

### Mission 5: Going live

| Module | Here? | Read | Missing |
|---|---|---|---|
| 38. First steps with Docker | Yes | [Images vs Containers](12-docker/CONCEPTS.md#images-vs-containers) | – |
| 39. Images and containers | Yes | [Dockerfile Anatomy](12-docker/CONCEPTS.md#dockerfile-anatomy), [Layer Caching](12-docker/CONCEPTS.md#layer-caching), [Multi-Stage Builds](12-docker/CONCEPTS.md#multi-stage-builds), [Logs](12-docker/CONCEPTS.md#logs) | Publishing an image on Docker Hub |
| 40. Volumes and data | Yes | [Volumes](12-docker/CONCEPTS.md#volumes), [Environment Variables](12-docker/CONCEPTS.md#environment-variables), [.dockerignore](12-docker/CONCEPTS.md#dockerignore) | – |
| 41. Networks | Yes | [Docker Networks](12-docker/CONCEPTS.md#docker-networks), [Port Mapping](12-docker/CONCEPTS.md#port-mapping) | – |
| 42 and 43. Several containers | Yes | [Docker Compose](12-docker/CONCEPTS.md#docker-compose), [Healthchecks](12-docker/CONCEPTS.md#healthchecks) | A Next.js container, Makefile |
| 44. Your own server | Partly | [GitHub Actions CI](13-git-github/CONCEPTS.md#github-actions-ci) | A rented server, automatic deployment, NGINX: [NGINX guide](https://nginx.org/en/docs/beginners_guide.html) |

### Mission 6: AI features

| Module | Here? | Read | Missing |
|---|---|---|---|
| 45 to 52. Language models, RAG and agents | Partly | [What RAG Is](22-rag/CONCEPTS.md#what-rag-is), [Embeddings](22-rag/CONCEPTS.md#embeddings), [Chunking](22-rag/CONCEPTS.md#chunking), [Vector Index](22-rag/CONCEPTS.md#vector-index), [Prompts with Sources](22-rag/CONCEPTS.md#prompts-with-sources), [Evaluating Answers](22-rag/CONCEPTS.md#evaluating-answers), [Prompt Injection](22-rag/CONCEPTS.md#prompt-injection) | LangChain and agents, vectors in PostgreSQL: [LangChain guide](https://docs.langchain.com/oss/javascript/langchain/overview), [pgvector](https://github.com/pgvector/pgvector) |
| 54 to 58. AI inside the product | Not yet | – | API gateway, background jobs, chat page, Redis: [Redis guide](https://redis.io/docs/latest/develop/get-started/) |

### Extra courses

| Topic | Here? | Read | Missing |
|---|---|---|---|
| Coding with AI agents | Not yet | – | [Claude Code guide](https://code.claude.com/docs/en/overview) |
| System design | Not yet | – | [Microsoft's architecture guide](https://learn.microsoft.com/en-us/azure/architecture/guide/) |
| NestJS | Not yet | – | [NestJS guide](https://docs.nestjs.com/first-steps) |
| Testing | Partly | [API Testing](06-node-express/CONCEPTS.md#api-testing), [Testing Logins](15-express-auth-api/CONCEPTS.md#testing-logins), [API Testing](07-python-fastapi/CONCEPTS.md#api-testing) | Test doubles, TDD, [Vitest](https://vitest.dev/guide/) |
| AWS | Not yet | – | [Amazon's guide to EC2](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html) |
