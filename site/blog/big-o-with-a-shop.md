# Fast with 100 products, slow with 100,000: Big O in a shop
<!-- date: 2026-12-26; tutorials: dsa, python, postgresql -->

Measure why some code gets slow when a shop grows, and learn three ways to fix it: a dictionary, a set, and an index in PostgreSQL.

A shop starts with 100 products, and every page is fast. Two years later it has 100,000 products, and one page needs minutes. Nobody changed the code. What changed is **n**, the number of things that the code works on. **Big O** describes how the work grows with n. You'll see it here in numbers, with a program that you can run yourself.

## The program: two questions, two ways each

The first question: which product has this code? One version walks through a list, the other asks a dictionary (`dict`).

The second question: which of our products does a supplier have too? One version uses a loop inside a loop. The other first puts the supplier's codes into a `set`.

```python shop_speed.py
from random import Random
from time import perf_counter


def find_in_list(products, code):
    for product in products:
        if product["code"] == code:
            return product
    return None


def in_both_slow(ours, theirs):
    both = []
    for code in ours:
        for other in theirs:
            if code == other:
                both.append(code)
                break
    return both


def in_both_fast(ours, theirs):
    known = set(theirs)
    return [code for code in ours if code in known]


def milliseconds(work):
    start = perf_counter()
    work()
    return (perf_counter() - start) * 1000


for count in [100, 1_000, 10_000]:
    products = [{"code": f"P{n:06}", "price": 50 + n % 900} for n in range(count)]
    by_code = {product["code"]: product for product in products}
    ours = [product["code"] for product in products]
    theirs = Random(1).sample(ours, count)  # The same codes in another order
    wanted = Random(2).choices(ours, k=100)

    list_ms = milliseconds(lambda: [find_in_list(products, code) for code in wanted])
    dict_ms = milliseconds(lambda: [by_code[code] for code in wanted])
    slow_ms = milliseconds(lambda: in_both_slow(ours, theirs))
    fast_ms = milliseconds(lambda: in_both_fast(ours, theirs))
    print(f"{count:>7} {list_ms:>10.3f} {dict_ms:>8.3f} {slow_ms:>12.1f} {fast_ms:>8.2f}")
```

## What the clock says

These times come from a laptop with an Intel Core i5-1135G7, 8 GB of memory and Python 3.12, while other programs were running. For the last row, `100_000` was added to the list of counts. The program ran twice, and each cell shows the better time. Your numbers will differ. Look at how each column grows from row to row.

| Products | 100 searches in a list | 100 searches in a `dict` | Loop in a loop | With a `set` |
|---|---|---|---|---|
| 100 | 0.3 ms | 0.006 ms | 0.1 ms | 0.01 ms |
| 1,000 | 1.9 ms | 0.008 ms | 15 ms | 0.1 ms |
| 10,000 | 22 ms | 0.04 ms | 1.4 s | 0.9 ms |
| 100,000 | 215 ms | 0.07 ms | 11 minutes | 47 ms |

With 100 products, all four are so fast that nobody can feel a difference. That's why this problem hides during development: your test data is too small.

## Why the columns grow so differently

**The list, O(n).** On average, the loop looks at half of the products before it finds the right one. Ten times more products means ten times more work.

**The dictionary, O(1).** Python calculates from the code where the product must be, and looks only there. The number of products hardly matters. The times still rise a little, because the computer needs longer to reach a place in a large table. The lesson [Hash Maps](../../18-dsa/CONCEPTS.md#hash-maps) and the [Python documentation](https://docs.python.org/3/faq/design.html#how-are-dictionaries-implemented-in-cpython) describe how this works.

**The loop in a loop, O(n²).** For each of our codes, the program walks through the supplier's list. Ten times more products on both sides means a hundred times more work: with 100,000 products, about 5 billion comparisons. The clock was even less kind. The last step took far more than a hundred times as long, 11 minutes in one run and 17 in the other. Such a long list no longer fits into the fastest memory of the processor, so each comparison takes longer too, and the laptop had other work to do.

**The set, O(n).** One walk through the supplier's codes fills the set, and one walk through ours asks it. The last step took more than ten times as long here too, because such a large set doesn't fit into the fastest memory either.

Big O says nothing about seconds. It says what happens to the seconds when the data grows. And speed has a price: the dictionary needs extra memory, and somebody has to build it. For 100,000 products, that took about 30 ms. For a single search, the plain loop is good enough. For a hundred searches, the dictionary wins. More about these types: [Collections](../../05-python/CONCEPTS.md#collections).

## The same story in a database

A table without an index is like the list: PostgreSQL reads every row. An **index** is a sorted structure beside the table that leads to the right row in a few steps. You can paste this into the [PostgreSQL editor](https://boilerplate-tutorials.vercel.app/try/sql):

```sql
CREATE TABLE products AS
SELECT n AS id, 'P' || lpad(n::text, 6, '0') AS code, 50 + n % 900 AS price
FROM generate_series(1, 100000) AS n;
ANALYZE products;

EXPLAIN ANALYZE SELECT * FROM products WHERE code = 'P070000';
CREATE INDEX products_code_idx ON products (code);
EXPLAIN ANALYZE SELECT * FROM products WHERE code = 'P070000';
```

`EXPLAIN ANALYZE` shows how the query was run and how long it took. On the same laptop, with PostgreSQL 19 running inside Node.js (PGlite), the middle one of nine runs was:

| Rows | Without an index | With an index |
|---|---|---|
| 100 | 0.1 ms | 0.1 ms |
| 1,000 | 0.3 ms | 0.09 ms |
| 10,000 | 2.6 ms | 0.09 ms |
| 100,000 | 34 ms | 0.09 ms |

With 100 rows, PostgreSQL didn't even use the index: reading such a small table whole is as fast. An index isn't free either. The database has to [update it with every change](https://www.postgresql.org/docs/current/indexes-intro.html), so create one only for a query that you run. See [Indexes and EXPLAIN](../../14-postgresql/CONCEPTS.md#indexes-and-explain).

## How to find the slow place in your code

1. **Look for a search inside a loop.** It isn't always a second `for`. In Python, `code in some_list` walks through the list too. In JavaScript, so do `find` and `includes` on an [array](../../03-javascript/CONCEPTS.md#array-methods). A database query inside a loop is the same mistake.
2. **Test with as much data as you expect in two years.** Ten lines of code can create 100,000 products, as above.
3. **Measure before you change something.** The slow part is often not where you expect it.
4. **Leave small things alone.** A loop in a loop over 12 months is fine, because a year won't get more months.

The lesson [Big O and Running Time](../../18-dsa/CONCEPTS.md#big-o-and-running-time) shows more of these letters, and the [data structures and algorithms project](../../18-dsa/README.md) goes through the usual patterns, each with its running time.
