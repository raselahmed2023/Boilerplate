# Glossary

[English](GLOSSARY.md) | [বাংলা](GLOSSARY.bn.md)

Short meanings for the words you'll meet most often in this repository. Follow the link beside a word to see it explained with real code.

## Web pages
<!-- id: web-pages -->

| Word | In plain words | Learn more |
|---|---|---|
| **HTML element** | One part of a page, such as a heading, a picture or a button. | [Elements, tags and attributes](01-html/CONCEPTS.md#elements-tags-and-attributes) |
| **Attribute** | Extra information inside a tag, such as the address of a link. | [Elements, tags and attributes](01-html/CONCEPTS.md#elements-tags-and-attributes) |
| **Semantic HTML** | Choosing the tag that says what something is, such as `<nav>` for a menu. | [Semantic HTML](01-html/CONCEPTS.md#semantic-html) |
| **CSS selector** | The part of a CSS rule that says which elements it changes. | [Selectors](02-css/CONCEPTS.md#selectors) |
| **Media query** | CSS that applies only in some situations, for example on wide screens. | [Mobile-First Media Queries](02-css/CONCEPTS.md#mobile-first-media-queries) |
| **DOM** | The browser's live copy of the page, which JavaScript can read and change. | [DOM Manipulation](03-javascript/CONCEPTS.md#dom-manipulation) |

## Code
<!-- id: code -->

| Word | In plain words | Learn more |
|---|---|---|
| **Function** | A named set of steps that you can run again and again. | [Functions](03-javascript/CONCEPTS.md#functions) |
| **Module** | A file that shares some of its code with other files. | [ES Modules](03-javascript/CONCEPTS.md#es-modules) |
| **Promise** | A result that will arrive later, or fail. | [Promises](03-javascript/CONCEPTS.md#promises) |
| **`async` and `await`** | Words that let you write waiting code from top to bottom. | [async/await with fetch](03-javascript/CONCEPTS.md#asyncawait-with-fetch) |
| **Type** | The kind of a value, such as text or a number. | [Basic Types](04-typescript/CONCEPTS.md#basic-types) |
| **Generic** | A function or type that works with many types and still remembers which one it got. | [Generics](04-typescript/CONCEPTS.md#generics) |
| **Environment variable** | A setting that lives outside the code, such as a password or a port. | [Environment Variables](06-node-express/CONCEPTS.md#environment-variables) |
| **Compiler** | A program that checks your code and turns it into something the computer can run. | [Cargo and Crates](17-rust/CONCEPTS.md#cargo-and-crates) |
| **Ownership** | Rust's rule that every value has exactly one owner, so memory is freed at the right time. | [Ownership](17-rust/CONCEPTS.md#ownership) |
| **Dependency** | Code written by others that your project needs. | [Virtual Environments](05-python/CONCEPTS.md#virtual-environments) |
| **Goroutine** | A function in Go that runs at the same time as others. | [Goroutines and WaitGroups](23-go/CONCEPTS.md#goroutines-and-waitgroups) |

## APIs
<!-- id: apis -->

| Word | In plain words | Learn more |
|---|---|---|
| **API** | A way for one program to ask another for something. | [REST Basics](06-node-express/CONCEPTS.md#rest-basics) |
| **REST** | A common style of API: the address names a thing, and the method says what to do with it. | [REST Basics](06-node-express/CONCEPTS.md#rest-basics) |
| **Status code** | A number in every answer that says how it went, such as `200` or `404`. | [HTTP Status Codes](06-node-express/CONCEPTS.md#http-status-codes) |
| **Route** | The rule that connects an address to the code that answers it. | [Express App and Router](06-node-express/CONCEPTS.md#express-app-and-router) |
| **Middleware** | A step that runs between the request and the answer. | [Custom Middleware](06-node-express/CONCEPTS.md#custom-middleware) |
| **Service** | The part that holds the business rules and knows nothing about the web. | [Service Layer](06-node-express/CONCEPTS.md#service-layer) |
| **Validation** | Checking data from outside before you use it. | [Checking Requests with Zod](15-express-auth-api/CONCEPTS.md#checking-requests-with-zod) |
| **CORS** | The browser's rule about which websites may read your API's answers. | [CORS](06-node-express/CONCEPTS.md#cors) |
| **Pagination** | Sending a long list one page at a time. | [Pagination](06-node-express/CONCEPTS.md#pagination) |
| **GraphQL** | A kind of API in which the client names exactly the fields it wants. | [What GraphQL Is](24-graphql/CONCEPTS.md#what-graphql-is) |
| **Resolver** | The function that fetches the value of one GraphQL field. | [Resolvers](24-graphql/CONCEPTS.md#resolvers) |

## Databases
<!-- id: databases -->

| Word | In plain words | Learn more |
|---|---|---|
| **SQL** | The language you use to ask a relational database for something. | [Tables, Rows and Columns](14-postgresql/CONCEPTS.md#tables-rows-and-columns) |
| **Schema** | The plan of your data: which tables there are and what each column holds. | [Schema Definition](11-drizzle-orm/CONCEPTS.md#schema-definition) |
| **Primary key** | The value that belongs to one row only, usually its `id`. | [Primary, Candidate and Foreign Keys](14-postgresql/CONCEPTS.md#primary-candidate-and-foreign-keys) |
| **Foreign key** | A column that holds the key of a row in another table. | [Primary, Candidate and Foreign Keys](14-postgresql/CONCEPTS.md#primary-candidate-and-foreign-keys) |
| **Migration** | A saved step that takes the database from one version to the next. | [Drizzle Kit and Migrations](11-drizzle-orm/CONCEPTS.md#drizzle-kit-and-migrations) |
| **Query** | A question to the database, or an instruction to change something. | [SELECT, WHERE and ORDER BY](14-postgresql/CONCEPTS.md#select-where-and-order-by) |
| **Join** | Combining the rows of two tables that belong together. | [Joins](14-postgresql/CONCEPTS.md#joins) |
| **Transaction** | Several changes that all succeed together, or don't happen at all. | [Transactions and Locks](14-postgresql/CONCEPTS.md#transactions-and-locks) |
| **Index** | A sorted list that helps the database find rows quickly. | [Indexes and EXPLAIN](14-postgresql/CONCEPTS.md#indexes-and-explain) |
| **ORM** | A library that turns rows of a table into objects in your code. | [What an ORM Is](10-prisma-orm/CONCEPTS.md#what-an-orm-is) |
| **Document** | One record in MongoDB, which looks like a JavaScript object. | [NoSQL and the Document Model](09-mongodb/CONCEPTS.md#nosql-and-the-document-model) |
| **Seed** | Sample data that a new database starts with. | [Seeding](10-prisma-orm/CONCEPTS.md#seeding) |

## Logins
<!-- id: logins -->

| Word | In plain words | Learn more |
|---|---|---|
| **Authentication** | Finding out who somebody is. | [Authentication vs Authorization](15-express-auth-api/CONCEPTS.md#authentication-vs-authorization) |
| **Authorization** | Deciding what this person may do. | [Authentication vs Authorization](15-express-auth-api/CONCEPTS.md#authentication-vs-authorization) |
| **Hash** | The result of a calculation that nobody can turn back, used to store passwords. | [Storing Passwords](15-express-auth-api/CONCEPTS.md#storing-passwords) |
| **Token** | A piece of text that proves who you are, so you don't send your password each time. | [JSON Web Tokens (JWT)](15-express-auth-api/CONCEPTS.md#json-web-tokens-jwt) |
| **JWT** | A token with readable content and a signature that shows if anybody changed it. | [JSON Web Tokens (JWT)](15-express-auth-api/CONCEPTS.md#json-web-tokens-jwt) |
| **Cookie** | A small value that the browser keeps and sends back to the same website. | [Where to Keep Tokens](15-express-auth-api/CONCEPTS.md#where-to-keep-tokens) |
| **Session** | One login on one device, from logging in to logging out. | [Logging Out and Blocking](15-express-auth-api/CONCEPTS.md#logging-out-and-blocking) |
| **Role** | A group with the same rights, such as patients or admins. | [Roles](15-express-auth-api/CONCEPTS.md#roles) |
| **Rate limit** | The number of requests that one visitor may send in a certain time. | [Rate Limits and Security Headers](15-express-auth-api/CONCEPTS.md#rate-limits-and-security-headers) |

## Teams and workspaces
<!-- id: teams -->

| Word | In plain words | Learn more |
|---|---|---|
| **SaaS** | A program that many customers use through the internet, and pay for by the month instead of installing it. | [SaaS, Tenants and Workspaces](16-team-workspaces/CONCEPTS.md#saas-tenants-and-workspaces) |
| **Tenant** | One customer of such a program, usually a company, whose data must stay apart from all others. | [SaaS, Tenants and Workspaces](16-team-workspaces/CONCEPTS.md#saas-tenants-and-workspaces) |
| **Workspace** | The place where one company works, with its own team, projects and tasks. | [SaaS, Tenants and Workspaces](16-team-workspaces/CONCEPTS.md#saas-tenants-and-workspaces) |
| **Invitation** | A message with a secret link that lets one person join a team. | [Inviting People](16-team-workspaces/CONCEPTS.md#inviting-people) |
| **Row-level security** | A rule inside PostgreSQL that decides which rows a query can see at all. | [Row-Level Security](16-team-workspaces/CONCEPTS.md#row-level-security) |

## Going live
<!-- id: going-live -->

| Word | In plain words | Learn more |
|---|---|---|
| **Image** | A package with your program and everything it needs to run. | [Images vs Containers](12-docker/CONCEPTS.md#images-vs-containers) |
| **Container** | A running copy of an image. | [Images vs Containers](12-docker/CONCEPTS.md#images-vs-containers) |
| **Port** | A numbered door on a computer, through which a program receives requests. | [Port Mapping](12-docker/CONCEPTS.md#port-mapping) |
| **Volume** | Storage outside a container, so the data stays when the container goes. | [Volumes](12-docker/CONCEPTS.md#volumes) |
| **Docker Compose** | One file that describes several containers and starts them together. | [Docker Compose](12-docker/CONCEPTS.md#docker-compose) |
| **Healthcheck** | A small test that Docker repeats to see whether a program still works. | [Healthchecks](12-docker/CONCEPTS.md#healthchecks) |
| **CI** | A server that tests every change by itself. | [GitHub Actions CI](13-git-github/CONCEPTS.md#github-actions-ci) |

## Problem solving
<!-- id: problem-solving -->

| Word | In plain words | Learn more |
|---|---|---|
| **Algorithm** | A series of steps that solves a problem. | [Big O and Running Time](18-dsa/CONCEPTS.md#big-o-and-running-time) |
| **Data structure** | A way to keep data, so that one kind of question gets a quick answer. | [Arrays and Lists](18-dsa/CONCEPTS.md#arrays-and-lists) |
| **Big O** | How the work of a program grows when its data grows. | [Big O and Running Time](18-dsa/CONCEPTS.md#big-o-and-running-time) |
| **Hash map** | A structure that finds a value by its key, almost at once. In Python it is a `dict`. | [Hash Maps](18-dsa/CONCEPTS.md#hash-maps) |
| **Recursion** | A function that calls itself with a smaller problem. | [Recursion](18-dsa/CONCEPTS.md#recursion) |
| **Graph** | Points and the connections between them, such as places and roads. | [Graphs](18-dsa/CONCEPTS.md#graphs) |

## Data and AI
<!-- id: data-and-ai -->

| Word | In plain words | Learn more |
|---|---|---|
| **Array** | In NumPy, a table of values of one type, which you can calculate with as a whole. | [Arrays and Shapes](19-numpy/CONCEPTS.md#arrays-and-shapes) |
| **DataFrame** | A table in pandas, with a name for every column. | [Series and DataFrame](20-pandas/CONCEPTS.md#series-and-dataframe) |
| **Star schema** | A data model with one table of events in the middle and small tables around it that describe them. | [Star Schema](21-power-bi/CONCEPTS.md#star-schema) |
| **Measure** | A calculation in Power BI that is done again for every filter. | [Measures and Calculated Columns](21-power-bi/CONCEPTS.md#measures-and-calculated-columns) |
| **Language model** | A program that has learned from many texts how a text goes on, and so can answer questions. | [What RAG Is](22-rag/CONCEPTS.md#what-rag-is) |
| **RAG** | Finding the passages that fit a question first, and then letting a language model answer from them. | [What RAG Is](22-rag/CONCEPTS.md#what-rag-is) |
| **Embedding** | A list of numbers that stands for the meaning of a text. | [Embeddings](22-rag/CONCEPTS.md#embeddings) |
| **Prompt** | The text that you give to a language model. | [Prompts with Sources](22-rag/CONCEPTS.md#prompts-with-sources) |
| **Prompt injection** | A text from outside that tries to give the model orders. | [Prompt Injection](22-rag/CONCEPTS.md#prompt-injection) |

## Teamwork
<!-- id: teamwork -->

| Word | In plain words | Learn more |
|---|---|---|
| **Repository** | A project folder whose whole history Git remembers. | [Working Tree, Staging and Commits](13-git-github/CONCEPTS.md#working-tree-staging-and-commits) |
| **Commit** | A saved version of the project, with a short message. | [Working Tree, Staging and Commits](13-git-github/CONCEPTS.md#working-tree-staging-and-commits) |
| **Branch** | A separate line of work that doesn't disturb the others. | [Branching and Merging](13-git-github/CONCEPTS.md#branching-and-merging) |
| **Merge** | Bringing the work of one branch into another. | [Branching and Merging](13-git-github/CONCEPTS.md#branching-and-merging) |
| **Merge conflict** | Two people changed the same lines, so Git asks you to choose. | [Resolving Merge Conflicts](13-git-github/CONCEPTS.md#resolving-merge-conflicts) |
| **Pull request** | Asking the team to check your branch before it joins the main one. | [Pull Requests and Code Reviews](13-git-github/CONCEPTS.md#pull-requests-and-code-reviews) |
