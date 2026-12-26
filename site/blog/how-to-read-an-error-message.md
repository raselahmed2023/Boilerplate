# How to read an error message, and what to do next
<!-- date: 2026-12-26; tutorials: javascript, python, postgresql, go -->

Find the useful parts of an error in JavaScript, Python, SQL and Go. Then search for it, or ask about it so that people can answer.

## Every message answers three questions

An error message can look like noise, but most of them have the same three parts:

- **What happened?** The type of the error and one sentence.
- **Where?** A file and a line number.
- **How did the program get there?** The list of function calls that led to this line. It's called a **stack trace**.

Read the sentence first, word by word. Many people skip it and start to change code. All messages below come from real programs, run with Node.js 24, Python 3.12, PostgreSQL 19 and Go 1.27. They are shortened a little here, for example without the folder names.

## JavaScript: find the first line that is yours

This program should add up the prices of an order:

```js total.js
const order = { id: 42, items: [{ name: "Tote bag", price: 850 }] };

function getTotal(order) {
  return order.lines.reduce((sum, line) => sum + line.price, 0);
}

console.log(getTotal(order));
```

```text
TypeError: Cannot read properties of undefined (reading 'reduce')
    at getTotal (total.js:4:22)
    at Object.<anonymous> (total.js:7:13)
    at Module._compile (node:internal/modules/cjs/loader:1872:14)
```

**What:** the code wanted to read `reduce`, but the thing before the dot was `undefined`. Before the dot stands `order.lines`. **Where:** line 4, character 22. **How:** line 7 called `getTotal`. Lines with `node:internal` belong to Node.js, so you can skip them.

The order has `items`, not `lines`. If you can't see that at once, write `console.log(order)` above the line and look at what is really there. MDN explains [this message](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/No_properties) and many others.

## Python: start at the bottom

```python total.py
def get_total(prices):
    total = 0
    for price in prices:
        total = total + price
    return total


prices = [850, "320"]
print(get_total(prices))
```

```text
Traceback (most recent call last):
  File "total.py", line 9, in <module>
    print(get_total(prices))
          ^^^^^^^^^^^^^^^^^
  File "total.py", line 4, in get_total
    total = total + price
            ~~~~~~^~~~~~~
TypeError: unsupported operand type(s) for +: 'int' and 'str'
```

Python prints the calls in the other direction, so the most important line is the last one. `+` got a number (`int`) and a text (`str`). The marks under line 4 show which `+` it was.

But line 4 isn't the mistake. The text `"320"` was written in line 8. This happens often: the message shows where the program *noticed* the problem, and the cause is earlier. Follow the value back until you find the place where it became wrong.

## SQL: the database often knows the answer

```sql
SELECT name, prise FROM products;
```

```text
ERROR: column "prise" does not exist
HINT: Perhaps you meant to reference the column "products.price".
```

PostgreSQL has found the typing mistake for you. The next message confuses many beginners:

```sql
SELECT price FROM products WHERE name = "Floor rug";
```

```text
ERROR: column "Floor rug" does not exist
```

Why a column? In PostgreSQL and in the SQL standard, double quotes are for names, and single quotes are for text. Write `'Floor rug'`.

Some messages aren't about a typing mistake at all:

```sql
UPDATE products SET stock = stock - 5 WHERE id = 'floor-rug';
```

```text
ERROR: new row for relation "products" violates check constraint "products_stock_check"
DETAIL: Failing row contains (floor-rug, Floor rug, 2400, -2).
```

Here a [constraint](../../14-postgresql/CONCEPTS.md#constraints) did its job. Only three rugs were left, and `DETAIL` shows that the stock would have become -2. Don't remove the rule. Change the program that asked for five.

## Go: two kinds of errors, and a chain

The Go compiler checks the whole program before it starts:

```text
./main.go:9:3: undefined: totl
```

File, line 9, character 3: the name `totl` doesn't exist, because the variable is called `total`. If you get a long list, repair the first error and compile again. The others are sometimes only its results.

Other errors appear while the program runs. Here a list with two prices was asked for `prices[2]`:

```text
panic: runtime error: index out of range [2] with length 2

goroutine 1 [running]:
main.main()
	main.go:7 +0x9
```

Counting starts at 0, so the last price is `prices[1]`. Again, look for the first line with your own file: `main.go`, line 7.

Go functions also return errors as values, and each layer adds its own words in front:

```text
Can't read the quantity: strconv.Atoi: parsing "two": invalid syntax
```

Read it from left to right, from the large task to the exact reason. How to build such a chain is shown in [Error Handling](../../23-go/CONCEPTS.md#error-handling).

## Search first, then ask

To search, copy the sentence and not the whole stack trace. Remove what only you have, such as file names and variables, and add the language:

```text
javascript "Cannot read properties of undefined"
```

Prefer official documentation, and look at the date of older answers. Don't paste a solution until you can say why it works.

To ask, give people everything they need to see the problem on their own computer. Stack Overflow calls this a [minimal, reproducible example](https://stackoverflow.com/help/minimal-reproducible-example):

```text
I want to add up the prices of an order (Node.js 24).

const order = { items: [{ price: 850 }] };
console.log(order.lines.reduce((sum, line) => sum + line.price, 0));

Expected: 850
Result: TypeError: Cannot read properties of undefined (reading 'reduce')

I printed "order", and it isn't undefined. What else can it be?
```

It has the goal, the version, the smallest code that fails, the expected result, the real message as text (not as a picture) and what was tried. Making the code this small often shows you the answer before you send the question.

For practice, break a program that works. Misspell a name, remove a bracket, or put text into a list of numbers, and read what comes back. When you know your errors, learn to handle the expected ones with [`try/catch`](../../03-javascript/CONCEPTS.md#trycatch-error-handling) in JavaScript and with [exceptions](../../05-python/CONCEPTS.md#exception-handling) in Python.
