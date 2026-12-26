# Pure TypeScript concepts

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

TypeScript is JavaScript with types. It checks your code while you write it, so many mistakes never reach your customers. These concepts come from a module that manages an online shop's users and orders.

<!-- contents -->
**Beginner:** [Strict tsconfig](#strict-tsconfig) · [Basic Types](#basic-types) · [Union and Intersection Types](#union-and-intersection-types) · [type vs interface](#type-vs-interface) · [Function and Async Return Types](#function-and-async-return-types)

**Intermediate:** [Generics](#generics) · [Utility Types](#utility-types) · [Narrowing and Type Guards](#narrowing-and-type-guards) · [Discriminated Unions](#discriminated-unions) · [unknown vs any](#unknown-vs-any) · [as const and Enums](#as-const-and-enums) · [keyof](#keyof)
<!-- /contents -->

## Strict tsconfig
<!-- id: strict-tsconfig; level: beginner -->

`tsconfig.json` tells TypeScript which files to check and how carefully. The most important line is `"strict": true`. It turns on a group of checks, including one for values that may be `null` or `undefined`. Since TypeScript 6 these checks are on by default. Write the line anyway, so that everybody sees it.

The `tsc` command reads this file and reports problems. Types exist only while you develop: they are removed before the code runs, so they never slow your program down.

<!-- example -->
### Real-world example: this project's strict checks

```jsonc tsconfig.json
// Strict checks
"strict": true,
"noUncheckedIndexedAccess": true,
"exactOptionalPropertyTypes": true,
"noImplicitReturns": true,
"noFallthroughCasesInSwitch": true,
```

`noUncheckedIndexedAccess` reminds you that `items[0]` may be `undefined`, because the list could be empty. `strict` doesn't include this check, so it is added separately.

<!-- mistake -->
### Common mistake: turning on strict mode later

Adding `strict` to a large project can produce hundreds of errors at once. Start with it on the first day. In an older project, turn on one check at a time.

## Basic Types
<!-- id: basic-types; level: beginner -->

You write a type after a colon: `const price: number = 850`.

| Type | Example |
|---|---|
| `string` | `"Floor rug"` |
| `number` | `2400` |
| `boolean` | `true` |
| `string[]` | `["Dhaka", "Sylhet"]` |
| `[string, number]` | `["Floor rug", 2400]`, a tuple with a fixed order |
| `Date` | `new Date()` |

You don't need to write every type. TypeScript works out many by itself, which is called **inference**: from `const price = 850` it knows the type already. Write types for function parameters and shared data, and let inference do the rest.

A `?` after a name makes a property optional.

<!-- example -->
### Real-world example: a user of the shop

```ts src/types/user.ts
export interface User extends Entity {
  name: string;
  email: string;
  role: Role;
  phone?: string;
}
```

Every user must have a name, an email address and a role. The phone number may be missing, so TypeScript makes you check it before you use it.

<!-- mistake -->
### Common mistake: writing `String` instead of `string`

`String`, `Number` and `Boolean` with a capital letter are JavaScript's wrapper objects. For types, always use the lowercase names.

## Union and Intersection Types
<!-- id: union-and-intersection-types; level: beginner -->

A **union** (`|`) means "one of these": `"customer" | "staff"` allows only those two words. TypeScript then catches spelling mistakes and suggests the valid values while you type.

An **intersection** (`&`) means "all of these together": the value must have everything from both types.

<!-- example -->
### Real-world example: roles, and an order with its customer

A user can have one of two roles:

```ts src/types/user.ts
export type Role = "customer" | "staff";
```

The order page needs an order and the customer's name, so it joins two types:

```ts src/types/order.ts
export type OrderWithCustomer = Order & { customer: PublicUser };
```

<!-- mistake -->
### Common mistake: using a union member's own property too early

If a value is `string | number`, you can't call `.toUpperCase()` on it straight away, because it might be a number. Check with `typeof` first. This is called narrowing and has its own section below.

## type vs interface
<!-- id: type-vs-interface; level: beginner -->

Both can describe an object, and for that job either is fine. They differ in what else they can do:

| Feature | `interface` | `type` |
|---|---|---|
| Describe an object | Yes | Yes |
| Build on another | `extends` | `&` |
| Unions, tuples and other combinations | No | Yes |
| Add properties later by declaring it again | Yes | No |

A simple rule: use `interface` for the shape of objects, and `type` for everything else.

<!-- example -->
### Real-world example: what every saved record has

```ts src/types/entity.ts
export interface Entity {
  readonly id: string;
  readonly createdAt: Date;
}
```

`User` and `Order` both extend this interface, so each of them has an `id` and a creation date. `readonly` stops other code from changing these values.

<!-- mistake -->
### Common mistake: declaring the same interface twice

Two interfaces with the same name in one file are merged without any error. The result then has properties you didn't expect. A `type` reports a duplicate name instead.

## Function and Async Return Types
<!-- id: function-and-async-return-types; level: beginner -->

You can write the type a function returns after its parameters: `function getTotal(): number`. TypeScript often works this out, but writing it for shared functions has a benefit. If you return the wrong thing, the error appears inside the function, not in all the places that use it.

- `void` means the function returns nothing useful.
- `never` means it never finishes normally, for example because it always throws an error.
- An `async` function always returns a `Promise`, so its type is `Promise<User>`, not `User`.

<!-- example -->
### Real-world example: finding a customer's public details

```ts src/services/user-service.ts
async findPublic(id: string): Promise<PublicUser | undefined> {
  const user = await this.#users.findById(id);
  return user && { id: user.id, name: user.name };
}
```

The return type tells callers two things: they have to wait, and there may be no such user.

<!-- mistake -->
### Common mistake: forgetting `await`

Without `await`, you have a `Promise`, not the user. Here TypeScript helps: `findPublic(id).name` is an error, because a `Promise` has no `name`.

## Generics
<!-- id: generics; level: intermediate -->

A generic is a type with a blank to fill in. You write the blank in angle brackets, usually as `T`. One piece of code then works with many types and stays fully checked.

`extends` limits what may fill the blank. `T extends Entity` accepts any type that has everything an `Entity` has.

<!-- example -->
### Real-world example: one repository for every kind of record

```ts src/utils/repository.ts
export class Repository<T extends Entity> {
  readonly #records = new Map<string, T>();

  async save(record: T): Promise<T> {
    this.#records.set(record.id, record);
    return record;
  }
```

`new Repository<User>()` stores only users, and `new Repository<Order>()` stores only orders. The code is written once. `record.id` is safe because every `T` must be an `Entity`.

<!-- mistake -->
### Common mistake: a generic that isn't needed

If `T` appears only once in a function, it usually adds nothing. `function printName<T extends User>(user: T): void` is clearer as `function printName(user: User): void`.

## Utility Types
<!-- id: utility-types; level: intermediate -->

TypeScript has built-in types that make new types from ones you already have:

| Utility type | Result |
|---|---|
| `Partial<User>` | All properties become optional |
| `Pick<User, "id" \| "name">` | Only those properties |
| `Omit<User, "id">` | Everything except those properties |
| `Readonly<User>` | No property can be changed |
| `Record<Role, string>` | An object with one entry for each role |

When `User` changes, all of these change with it. You don't have to keep several copies in step by hand.

<!-- example -->
### Real-world example: three views of a user

```ts src/types/user.ts
export type NewUser = Omit<User, "id" | "createdAt">;
export type UserChanges = Partial<Pick<User, "name" | "phone">>;
export type PublicUser = Readonly<Pick<User, "id" | "name">>;
```

- **When signing up**, the server chooses the `id`, so it isn't accepted from outside.
- **When editing a profile**, a user can change their name, phone number or both, but not their role.
- **When shown to others**, a user has only an id and a name.

<!-- mistake -->
### Common mistake: expecting types to remove data

`Pick` changes only the type. If you return a full user as a `PublicUser`, the email address is still in the data. Build a new object with just the parts you want, as `findPublic` does.

## Narrowing and Type Guards
<!-- id: narrowing-and-type-guards; level: intermediate -->

**Narrowing** means TypeScript follows your checks. After `if (typeof value === "string")`, it knows that `value` is a string inside that block.

Other checks narrow too: `=== null`, `Array.isArray()`, `instanceof` and `"phone" in user`.

A **type guard** is your own function that does such a check. Its return type is written `value is OrderItem`. When it returns `true`, TypeScript treats the value as that type.

<!-- example -->
### Real-world example: checking an order from outside

```ts src/utils/parse-order.ts
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}
```

The order parser uses this guard first, then checks each property. Only a complete order gets through:

```ts src/utils/parse-order.ts
const { items, payment } = input;
if (!Array.isArray(items) || items.length === 0) return failure("The order needs at least one item.");
if (!items.every(isOrderItem)) return failure("An item has a missing or wrong value.");
if (!isPayment(payment)) return failure("The payment details are not valid.");
```

<!-- mistake -->
### Common mistake: a type guard that checks too little

TypeScript believes your guard without question. If `isOrderItem` forgot to check `quantity`, broken data would pass as valid. Test your guards with wrong data, as `parse-order.test.ts` does.

## Discriminated Unions
<!-- id: discriminated-unions; level: intermediate -->

A discriminated union is a union of objects that share one property with a different fixed value in each. Checking that property tells TypeScript which object it has.

It suits anything with several forms, each needing its own details.

<!-- example -->
### Real-world example: ways to pay

Only a card has four last digits, and only a mobile payment has a transaction number:

```ts src/types/order.ts
export type Payment =
  | { method: "cash" }
  | { method: "card"; lastFourDigits: string }
  | { method: "mobile"; provider: MobileProvider; transactionId: string };
```

In each `case`, exactly the right properties are available:

```ts src/services/order-service.ts
switch (payment.method) {
  case "cash":
    return "Cash on delivery";
  case "card":
    return `Card ending in ${payment.lastFourDigits}`;
  case "mobile":
    return `${payment.provider}, transaction ${payment.transactionId}`;
  default:
    return payment satisfies never;
}
```

The last line is a safety net. If someone adds a fourth way to pay and forgets this function, `tsc` reports an error here.

<!-- mistake -->
### Common mistake: one object with many optional properties

`{ method: string; lastFourDigits?: string; transactionId?: string }` allows a cash payment with card digits, or a card payment without them. The union makes such combinations impossible.

## unknown vs any
<!-- id: unknown-vs-any; level: intermediate -->

Both can hold any value, but they behave in opposite ways:

- `any` turns checking off. You can do anything with the value, and TypeScript stays silent.
- `unknown` keeps checking on. You can't use the value until you have checked what it is.

Use `unknown` for data from outside: files, requests from users and replies from other services.

<!-- example -->
### Real-world example: reading an order from a file

```ts src/main.ts
const input: unknown = JSON.parse(file);
```

`JSON.parse` returns `any`. By writing `unknown`, the program has to pass the data through `parseOrderDetails` before it can use it.

<!-- mistake -->
### Common mistake: using `as` to silence an error

`JSON.parse(file) as Order` checks nothing. You are only telling TypeScript to believe you. If the file is wrong, the program fails later, far from the real cause.

## as const and Enums
<!-- id: as-const-and-enums; level: intermediate -->

Sometimes a value must be one of a fixed set, and the program needs the list itself as well, for example to fill a menu.

**`as const`** makes TypeScript remember the exact values and treats them as read-only. You can then create the type from the values, so the list is written only once.

An **enum** is TypeScript's own way to name a fixed set:

```ts Enum
enum DeliveryArea {
  InsideDhaka = "inside-dhaka",
  OutsideDhaka = "outside-dhaka",
}

const area: DeliveryArea = DeliveryArea.InsideDhaka;
```

You will meet enums in many projects. Unlike other types, an enum creates real JavaScript code, so tools that only remove types can't run it. That includes Node.js by default. This is why the project uses `as const`.

<!-- example -->
### Real-world example: mobile payment services

```ts src/types/order.ts
export const MOBILE_PROVIDERS = ["bKash", "Nagad", "Rocket"] as const;
export type MobileProvider = (typeof MOBILE_PROVIDERS)[number];
```

`MobileProvider` is now `"bKash" | "Nagad" | "Rocket"`. Add a service to the list, and the type follows. The order parser uses the same list to check incoming payments.

<!-- mistake -->
### Common mistake: leaving out `as const`

Without it, TypeScript sees an ordinary `string[]`. `MobileProvider` would become `string`, and any spelling mistake would be accepted.

## keyof
<!-- id: keyof; level: intermediate -->

`keyof` gives you the property names of a type as a union. `keyof PublicUser` is `"id" | "name"`.

Together with generics, it lets a function accept only property names that really exist.

`typeof`, when used in a type, gives you the type of an existing value. `keyof typeof STATUS_LABELS` therefore means "the names in the `STATUS_LABELS` object".

<!-- example -->
### Real-world example: sorting any list safely

```ts src/utils/sort-by.ts
export function sortBy<T, K extends keyof T>(records: readonly T[], key: K): T[] {
  return records.toSorted((a, b) => (a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0));
}
```

`sortBy(users, "name")` works. `sortBy(orders, "price")` is an error while you type, because an order has no `price`.

<!-- mistake -->
### Common mistake: accepting any `string` as a property name

With `key: string`, strict TypeScript refuses `a[key]`, because not every text is a key of the object. People then silence it with `any`, and a typing mistake such as `"nmae"` goes unnoticed. `keyof` allows the real keys and finds the mistake before the program runs.
