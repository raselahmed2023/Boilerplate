# Getting started

[English](README.md) | [বাংলা](README.bn.md)

This guide explains the ideas behind thirteen real projects. There are three good ways in:

- **You are new:** follow the [learning path](../../LEARNING-PATH.md). It tells you what to learn first, and when you are ready to move on.
- **You know what you are looking for:** type it into the search box, or open a project from the list below.
- **You met a word you don't know:** look it up in the [glossary](../../GLOSSARY.md).

## How each concept is explained
<!-- id: concept-layout; level: beginner -->

Every concept follows the same order, so you always know where to look:

1. **What it is**, in plain words.
2. **Why it matters** when you build something real.
3. **A real-world example** taken from the project's own code.
4. **A common mistake** and how to avoid it.

Use the tabs above any explanation to read just that one in the other language. Use the switch at the top of the page to change everything at once.

Technical terms such as `Middleware`, `Closure` and `Flexbox` stay in English in both versions, because those are the words you will meet in code, error messages and documentation.

## Run this guide on your computer
<!-- id: run-locally; level: beginner -->

The guide loads its explanations from separate Markdown files. Browsers block that when you open a page by double-clicking it, so you need a small local server.

Run this from the repository's root folder, then open `http://localhost:8000/docs/`:

```bash Terminal
python -m http.server 8000 --bind 127.0.0.1
```

`--bind 127.0.0.1` means only your own computer can reach the server. Press `Ctrl+C` in the terminal to stop it.

<!-- mistake -->
### Common mistake: using a port that is already busy

If the terminal says the address is already in use, another program is using port 8000. Pick a different number, such as `8080`, in the command and open `http://localhost:8080/docs/` instead.

## Environment variables
<!-- id: environment-variables; level: beginner -->

An environment variable is a setting that lives outside your code. The program reads it when it starts.

This matters for two reasons. The same code can use a test database on your computer and the real one on a server. Passwords and secret keys also stay out of Git, where anyone with access to the repository could read them.

<!-- example -->
### Real-world example: settings for a shop's order API

The project commits a file named `.env.example`. It lists every setting the API needs, without any real secrets:

```env .env.example
# Port the API listens on
PORT=4000
DATABASE_URL=./data/shop.db
# Generate your own long random value
JWT_SECRET=
```

Each developer copies it to `.env` and fills in their own values. When the API starts, it checks that nothing is missing:

```js src/config/env.js
const required = ["DATABASE_URL", "JWT_SECRET"];
const missing = required.filter((name) => !process.env[name]);

if (missing.length > 0) {
  throw new Error(`Missing environment variables: ${missing.join(", ")}`);
}

export const config = {
  port: Number(process.env.PORT ?? 4000),
  databaseUrl: process.env.DATABASE_URL,
  jwtSecret: process.env.JWT_SECRET,
};
```

A clear error at startup is much easier to fix than a login that fails later for no obvious reason.

<!-- mistake -->
### Common mistake: committing the `.env` file

Deleting a committed `.env` file is not enough, because Git keeps the old version in its history. Add `.env` to `.gitignore` before your first commit. If a secret has already been pushed, replace it with a new one.
