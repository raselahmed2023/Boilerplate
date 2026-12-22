# Pure TypeScript

[English](README.md) | [বাংলা](README.bn.md)

A type-safe module for a shop's users and orders. It registers customers, checks incoming orders, works out totals and moves each order through its steps. TypeScript is the only tool it needs, and nothing extra is installed to run the code.

**Step 2 of the [learning path](../LEARNING-PATH.md#step-2-typescript-and-apis).** Read first: [Functions](../03-javascript/CONCEPTS.md#functions), [ES Modules](../03-javascript/CONCEPTS.md#es-modules) and [Promises](../03-javascript/CONCEPTS.md#promises).

## How to run

You need [Node.js](https://nodejs.org/) 22.18 or newer, which runs TypeScript files directly.

```bash
cd 04-typescript
npm install
npm start
```

You will see an order for two bags and a set of coasters, with its total, payment and status.

## Commands

| Command | What it does |
|---|---|
| `npm start` | Runs the example in `src/main.ts` |
| `npm test` | Checks the types, then runs the tests |
| `npm run typecheck` | Checks the types only |
| `npm run build` | Creates JavaScript files in `dist/` |

Node.js removes the types without checking them. Run `npm run typecheck` or `npm test` to find type errors.

## Read the code in this order

1. [`src/types/order.ts`](src/types/order.ts): what an order looks like. Everything else is built on these types.
2. [`src/utils/parse-order.ts`](src/utils/parse-order.ts): checks unknown data from outside, and turns it into an order.
3. [`src/services/order-service.ts`](src/services/order-service.ts): the shop's rules, such as which status may follow another.
4. [`src/utils/repository.ts`](src/utils/repository.ts): keeps any kind of record, thanks to a generic.
5. [`src/main.ts`](src/main.ts): uses all of it. Compare each line with what `npm start` prints.

## Files

| File | What it contains |
|---|---|
| `src/types/` | The shapes of users, orders, payments and results |
| `src/services/` | Registering users, placing orders and changing their status |
| `src/utils/repository.ts` | Keeps records in memory, for any type |
| `src/utils/parse-order.ts` | Checks orders that come from outside |
| `src/main.ts` | A complete example, using `data/new-order.json` |
| `tests/types.test.ts` | Mistakes that the compiler must catch |
| `tsconfig.json` | Strict settings, with comments |
| `CONCEPTS.md` | Every TypeScript concept used here, explained |

## Try it

1. In `data/new-order.json`, change a quantity to `0` and run `npm start`.
2. In `src/types/order.ts`, add `| { method: "bank"; accountName: string }` to `Payment`, then run `npm run typecheck`. TypeScript shows you which code has to change.

## Use it in your project

1. Copy this folder and change the types in `src/types/` to match your data.
2. Replace the inside of `Repository` with calls to your database. The services can stay as they are.

---

**Next:** [Node.js + Express](../06-node-express/README.md), or go back to the [learning path](../LEARNING-PATH.md).
