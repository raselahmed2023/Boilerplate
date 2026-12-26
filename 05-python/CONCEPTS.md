# Pure Python concepts

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

Python reads almost like plain English, which makes it a good language for everyday tools. These concepts come from a command-line program that keeps a small shop's expenses and stock.

<!-- contents -->
**Beginner:** [Virtual Environments](#virtual-environments) · [Modules and Packages](#modules-and-packages) · [Type Hints](#type-hints) · [f-strings](#f-strings) · [Collections](#collections) · [List and Dict Comprehensions](#list-and-dict-comprehensions) · [Exception Handling](#exception-handling) · [JSON and CSV Files](#json-and-csv-files)

**Intermediate:** [\*args and \*\*kwargs](#args-and-kwargs) · [OOP and @dataclass](#oop-and-dataclass) · [Context Managers](#context-managers) · [Custom Exceptions](#custom-exceptions) · [Decorators](#decorators) · [Generators](#generators) · [Decimal for Money](#decimal-for-money) · [Logging](#logging)

**Advanced:** [asyncio](#asyncio) · [Protocols and Generics](#protocols-and-generics) · [Caching with functools](#caching-with-functools) · [Properties and Descriptors](#properties-and-descriptors) · [Metaclasses](#metaclasses)
<!-- /contents -->

## Virtual Environments
<!-- id: virtual-environments; level: beginner -->

A **virtual environment** is a folder that holds the packages of one project. Each project gets its own, so two projects can use different versions of the same package.

`requirements.txt` lists the packages a project needs. Anyone can then install the same ones with a single command.

<!-- example -->
### Real-world example: preparing this project

```bash Terminal
python -m venv .venv
source .venv/bin/activate        # macOS and Linux
.venv\Scripts\Activate.ps1       # Windows PowerShell
python -m pip install -r requirements.txt
```

Run only the activation line for your system. Afterwards, your terminal shows `(.venv)`, and `python` means the one inside the project.

<!-- mistake -->
### Common mistake: committing the `.venv` folder

It is large and works only on your own computer. Add `.venv/` to `.gitignore` and commit `requirements.txt` instead.

## Modules and Packages
<!-- id: modules-and-packages; level: beginner -->

Every `.py` file is a **module**. A folder of modules is a **package**, usually with an `__init__.py` file inside. You use `import` to bring in names from another module.

Give each module one job. In this project, `models.py` holds the rules, `storage.py` reads and writes files, and `cli.py` handles the commands.

`python -m shop_manager` runs a package. Python looks for `__main__.py` inside it and starts there.

<!-- example -->
### Real-world example: where the program starts

```python shop_manager/__main__.py
import sys

from shop_manager.cli import main

if __name__ == "__main__":
    sys.exit(main())
```

`__name__` is `"__main__"` only when the file is run directly. If another file imports it, nothing starts by accident.

<!-- mistake -->
### Common mistake: naming your file like a standard module

If you call your own file `csv.py` or `logging.py`, `import csv` may load your file instead of Python's. Choose a different name, such as `storage.py`.

## Type Hints
<!-- id: type-hints; level: beginner -->

**Type hints** say what kind of value goes in and what comes out: `def sell(self, count: int) -> Decimal`. Your editor uses them to suggest code and to show mistakes.

| Hint | Meaning |
|---|---|
| `str`, `int`, `bool` | A simple value |
| `list[Expense]` | A list of expenses |
| `dict[str, StockItem]` | Text keys with stock items as values |
| `str \| None` | Text, or nothing |
| `Iterable[Expense]` | Anything you can loop over |

<!-- example -->
### Real-world example: a filter with an optional month

```python shop_manager/reports.py
def filter_by_month(expenses: Iterable[Expense], month: str | None) -> list[Expense]:
    """Keeps the expenses of one month, written like 2026-12."""
```

You can tell from the first line alone that the month may be missing and that you get a list back.

<!-- mistake -->
### Common mistake: expecting Python to enforce them

Python doesn't check type hints when the program runs. Use a tool such as `mypy` to check your code, and validate data that comes from people or files yourself.

## f-strings
<!-- id: f-strings; level: beginner -->

Put `f` before a string and you can write values inside `{}`: `f"{item.quantity} left"`.

After a colon, you decide how the value looks:

| Format | Result |
|---|---|
| `f"{2400:,}"` | `2,400` |
| `f"{2400:,.2f}"` | `2,400.00` |
| `f"{'rent':<12}"` | `rent` followed by spaces, 12 characters wide |
| `f"{total:>14}"` | Aligned to the right, 14 characters wide |

<!-- example -->
### Real-world example: writing prices in one style

```python shop_manager/reports.py
def format_taka(amount: Decimal) -> str:
    return f"৳{amount:,.2f}"
```

Every price in the program goes through this function, so they all look the same.

<!-- mistake -->
### Common mistake: forgetting the `f`

Without it, `"{item.name} sold"` prints the braces exactly as you typed them. Python shows no error, so check the output.

## Collections
<!-- id: collections; level: beginner -->

Python has four everyday collections:

| Type | Use it for | Example |
|---|---|---|
| `list` | Items in order | The expenses, as they were added |
| `dict` | Finding a value by its key | A product by its name |
| `set` | Unique values | The areas you deliver to |
| `tuple` | A few values that belong together | A name and a price |

The `collections` module has more. `defaultdict` creates a starting value for each new key, which is handy for totals.

<!-- example -->
### Real-world example: adding up expenses by category

```python shop_manager/reports.py
def total_by_category(expenses: Iterable[Expense]) -> dict[Category, Decimal]:
    totals: defaultdict[Category, Decimal] = defaultdict(Decimal)
    for expense in expenses:
        totals[expense.category] += expense.amount
    return dict(sorted(totals.items(), key=lambda pair: pair[1], reverse=True))
```

`defaultdict(Decimal)` starts every new category at zero. The last line puts the largest cost first.

<!-- mistake -->
### Common mistake: reading a key that isn't there

`stock["lamp"]` raises a `KeyError` if there is no lamp. Use `stock.get("lamp")` when a missing key is normal. It returns `None` instead.

## List and Dict Comprehensions
<!-- id: comprehensions; level: beginner -->

A **comprehension** builds a new collection in one expression: what you want, where it comes from and, if needed, a condition.

- List: `[item.name for item in items if item.quantity == 0]`
- Dict: `{item.name: item.quantity for item in items}`

<!-- example -->
### Real-world example: keeping one month's expenses

```python shop_manager/reports.py
return [expense for expense in expenses if month is None or f"{expense.spent_on:%Y-%m}" == month]
```

Read it from the middle: go through each expense, and keep it if no month was given or if the month matches.

<!-- mistake -->
### Common mistake: putting too much into one line

With two loops and several conditions, a comprehension is hard to read. Use an ordinary `for` loop when you can't understand the line at a glance.

## Exception Handling
<!-- id: exception-handling; level: beginner -->

When something goes wrong, Python raises an **exception**. If nothing handles it, the program stops.

- `try`: the code that may fail
- `except`: what to do about a certain error
- `else`: runs only if there was no error
- `finally`: always runs, error or not

<!-- example -->
### Real-world example: saving without losing the old records

```python shop_manager/storage.py
temporary = path.with_suffix(".tmp")
try:
    temporary.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    temporary.replace(path)
except OSError as error:
    raise StorageError(f"{path} could not be saved: {error}") from error
finally:
    temporary.unlink(missing_ok=True)
```

The program writes a new file and then swaps it with the old one. If the disk is full, the old records are still there. `finally` removes the temporary file either way.

<!-- mistake -->
### Common mistake: catching everything

A bare `except:` hides spelling mistakes in your own code and even stops `Ctrl+C` from working. Name the errors you expect, such as `except FileNotFoundError:`.

## JSON and CSV Files
<!-- id: json-and-csv-files; level: beginner -->

**JSON** keeps nested data, so it suits a program's own records. **CSV** is a simple table that opens in Excel or Google Sheets, so it suits sharing.

`json.loads` turns text into Python data and `json.dumps` does the opposite. `csv.DictReader` gives you each row as a dict, using the first line for the names.

<!-- example -->
### Real-world example: exporting expenses for a spreadsheet

```python shop_manager/storage.py
with path.open("w", encoding="utf-8-sig", newline="") as file:
    writer = csv.DictWriter(file, fieldnames=CSV_COLUMNS)
    writer.writeheader()
    writer.writerows(expense_to_row(expense) for expense in expenses)
```

`utf-8-sig` helps Excel show Bangla text correctly. `newline=""` prevents empty lines between the rows on Windows.

<!-- mistake -->
### Common mistake: leaving out the encoding

Without `encoding="utf-8"`, Python 3.14 and older may use an older encoding on Windows, and Bangla text fails or turns into strange characters. Python 3.15 uses UTF-8 by itself. Write the encoding anyway, so that your program works everywhere.

## *args and **kwargs
<!-- id: args-and-kwargs; level: intermediate -->

`*args` collects extra positional values into a tuple. `**kwargs` collects extra named values into a dict. A function that uses both can accept any arguments.

The same symbols also work in the other direction: `sell(*values)` spreads a list out into separate arguments.

<!-- example -->
### Real-world example: passing any arguments along

```python shop_manager/decorators.py
def wrapper(*args: Params.args, **kwargs: Params.kwargs) -> Result:
    started = perf_counter()
    try:
        return function(*args, **kwargs)
```

This wrapper is used on `load_records(path)` and on `save_records(path, records)`. It doesn't need to know how many arguments each one takes.

<!-- mistake -->
### Common mistake: using `**kwargs` where names are known

`def add_expense(**kwargs)` hides what the function needs, and a misspelled name goes unnoticed. If you know the parameters, write them out.

## OOP and @dataclass
<!-- id: oop-and-dataclass; level: intermediate -->

A **class** keeps data together with the functions that work on it. Those functions are called **methods**, and `self` is the object they were called on.

`@dataclass` writes the repetitive parts for you, such as `__init__`, a readable printout and comparison with `==`.

- `frozen=True`: the object can't change after it is created
- `slots=True`: uses less memory and refuses unknown attributes
- `@property`: a method you read like a value, without `()`

<!-- example -->
### Real-world example: a product in stock

```python shop_manager/models.py
@dataclass(slots=True)
class StockItem:
    name: str
    unit_price: Decimal
    quantity: int = 0

    @property
    def value(self) -> Decimal:
        return self.unit_price * self.quantity
```

`item.value` is worked out each time you read it, so it can never disagree with the price and the quantity.

<!-- mistake -->
### Common mistake: a list as a default value

`expenses: list[Expense] = []` is an error in a dataclass, because every object would share one list. Write `field(default_factory=list)` so that each object gets its own.

## Context Managers
<!-- id: context-managers; level: intermediate -->

`with` prepares something, lets you use it and cleans up afterwards. `with path.open() as file:` closes the file even if an error happens inside.

You can make your own with `@contextmanager`. The code before `yield` prepares, and the code after it finishes the work.

<!-- example -->
### Real-world example: saving only when everything went well

```python shop_manager/storage.py
@contextmanager
def open_records(path: Path) -> Iterator[ShopRecords]:
    """Loads the records and saves them afterwards, but only if nothing went wrong."""
    records = load_records(path)
    yield records
    save_records(path, records)
```

If a sale fails inside the `with` block, the error appears at `yield` and the last line never runs. The saved records stay as they were.

<!-- mistake -->
### Common mistake: cleaning up without `finally`

Here, skipping the save after an error is intended. If you must always clean up, for example to close a connection, put `yield` inside `try` and the cleanup in `finally`.

## Custom Exceptions
<!-- id: custom-exceptions; level: intermediate -->

You can create your own exceptions by extending `Exception`. A clear name such as `OutOfStockError` says exactly what happened, and the object can carry details.

Give all of them one parent. The program can then catch every expected problem in one place, while real bugs stay visible.

<!-- example -->
### Real-world example: selling more than there is

```python shop_manager/errors.py
class OutOfStockError(ShopError):
    def __init__(self, name: str, requested: int, available: int) -> None:
        super().__init__(f"Can't sell {requested} of {name}: only {available} in stock.")
        self.name = name
        self.requested = requested
        self.available = available
```

`cli.py` catches `ShopError`, prints the message and returns exit code 1. The shop owner sees a clear sentence instead of a long error report.

<!-- mistake -->
### Common mistake: losing the original error

When you turn one error into another, write `raise StorageError(...) from error`. The original cause then stays in the report, which makes the problem much easier to find.

## Decorators
<!-- id: decorators; level: intermediate -->

A **decorator** wraps a function to add behavior without changing the function itself. You write it with `@` on the line above.

`@log_duration` above `def load_records` means the same as `load_records = log_duration(load_records)`.

<!-- example -->
### Real-world example: measuring how long a function takes

```python shop_manager/decorators.py
@wraps(function)
def wrapper(*args: Params.args, **kwargs: Params.kwargs) -> Result:
    started = perf_counter()
    try:
        return function(*args, **kwargs)
    finally:
        logger.debug("%s took %.1f ms", function.__name__, (perf_counter() - started) * 1000)
```

One line, `@log_duration`, now adds timing to any function. Run a command with `--verbose` to see the times.

<!-- mistake -->
### Common mistake: leaving out `@wraps`

Without `@wraps(function)`, the function's name becomes `wrapper` and its description disappears. Logs and error reports are then confusing.

## Generators
<!-- id: generators; level: intermediate -->

A function that uses `yield` is a **generator**. It hands over one value, pauses, and continues when the next value is needed. A large file therefore never has to fit in memory all at once.

`(row for row in rows)` with round brackets is a short way to write one.

<!-- example -->
### Real-world example: reading a CSV file line by line

```python shop_manager/storage.py
for line, row in enumerate(csv.DictReader(file), start=2):
    try:
        yield parse_expense(row)
    except InvalidEntryError as error:
        raise InvalidEntryError(f"{path.name}, line {line}: {error}") from error
```

Counting starts at 2 because line 1 holds the column names. If a value is wrong, the message tells the shop owner which line to fix.

<!-- mistake -->
### Common mistake: using a generator twice

A generator can be read only once. The second loop gets nothing, and Python shows no error. If you need the values again, store them with `list(...)`.

## Decimal for Money
<!-- id: decimal; level: intermediate -->

Computers store a `float` in binary, so `0.1 + 0.2` gives `0.30000000000000004`. Over many sales, such small errors make your accounts wrong.

`Decimal` counts the way people do on paper. `Decimal("0.1") + Decimal("0.2")` is exactly `Decimal("0.3")`.

<!-- example -->
### Real-world example: reading an amount safely

```python shop_manager/models.py
def parse_money(text: str) -> Decimal:
    try:
        amount = Decimal(text)
    except InvalidOperation:
        raise InvalidEntryError(f'"{text}" is not an amount.') from None

    if not amount.is_finite() or amount <= 0:
        raise InvalidEntryError("The amount must be more than zero.")
    return amount.quantize(Decimal("0.01"))
```

`quantize` rounds to two decimal places. `is_finite` refuses `NaN` and `Infinity`, which `Decimal` would otherwise accept.

<!-- mistake -->
### Common mistake: creating a Decimal from a float

`Decimal(0.1)` copies the float's error into the result. Always pass text: `Decimal("0.1")`. For the same reason, this project saves amounts in JSON as text.

## Logging
<!-- id: logging; level: intermediate -->

`print` is for the person using the program. **Logging** is for the person looking after it. Every message has a level, and you choose which levels are shown.

| Level | Use it for |
|---|---|
| `DEBUG` | Details that help you find a problem |
| `INFO` | Normal events |
| `WARNING` | Something unexpected, but the program continues |
| `ERROR` | Something failed |

<!-- example -->
### Real-world example: details only when asked for

```python shop_manager/cli.py
logging.basicConfig(
    level=logging.DEBUG if args.verbose else logging.WARNING,
    format="%(levelname)s %(name)s: %(message)s",
)
```

Normally the program stays quiet. With `--verbose`, it also shows how long each step took and the full details of an error.

<!-- mistake -->
### Common mistake: logging private information

Logs are often kept for a long time and read by several people. Never write passwords, card numbers or access keys to them.

## asyncio
<!-- id: asyncio; level: advanced -->

A program that asks three couriers for their charges spends most of its time waiting. With **asyncio**, one thread can wait for many things at once.

- `async def` creates a **coroutine**, a function that can pause.
- `await` pauses it until a result is there. Meanwhile, other coroutines run.
- A `TaskGroup` starts several coroutines and waits for all of them. If one fails, it cancels the others.
- `asyncio.gather` is similar, but lets the others go on after an error.

| Your program | What fits |
|---|---|
| Waits for many servers | `asyncio` |
| Waits, but the library has no `await` | Threads, as with `asyncio.to_thread` |
| Calculates for a long time | Several processes |

Threads don't make calculations faster. The usual version of Python has a lock, the **GIL**, that lets only one thread run Python code at a time.

<!-- example -->
### Real-world example: asking three couriers at once

```python Three couriers at once
import asyncio

async def ask_courier(name: str, seconds: float, charge: int) -> tuple[str, int]:
    await asyncio.sleep(seconds)  # Stands in for a request over the internet
    return name, charge

async def main() -> None:
    async with asyncio.TaskGroup() as group:
        tasks = [
            group.create_task(ask_courier("Padma", 1.0, 70)),
            group.create_task(ask_courier("Meghna", 0.5, 60)),
            group.create_task(ask_courier("Jamuna", 0.8, 85)),
        ]

    offers = [task.result() for task in tasks]
    name, charge = min(offers, key=lambda offer: offer[1])
    print(f"{name} is cheapest: ৳{charge}")  # Meghna is cheapest: ৳60

asyncio.run(main())
```

All three wait at the same time. So the program needs about one second, and not 2.3 seconds as it would one after the other. After the `async with` block, every task has its result.

<!-- mistake -->
### Common mistake: calling a coroutine without `await`

`ask_courier("Padma", 1.0, 70)` alone doesn't ask anybody. It only creates a coroutine object, and Python warns that it "was never awaited". Write `await` in front of it, or start it with `create_task`.

## Protocols and Generics
<!-- id: protocols-and-generics; level: advanced -->

Python doesn't care which class an object comes from, as long as it has the method that you call. This is called **duck typing**. A **Protocol** writes down what an object must have, so that `mypy` and your editor can check it. The class doesn't have to mention the Protocol.

A **generic** function works with many types and remembers which one it got. You write it with a `TypeVar`, which stands in for a type. `bound` says what this type must have.

Since Python 3.12, there is a shorter form: `def most_valuable[Item: HasValue](items: Iterable[Item]) -> Item`. This project also supports 3.11, so it uses `TypeVar`, for example in `decorators.py`.

<!-- example -->
### Real-world example: the most valuable product in stock

```python Anything that has a value
from collections.abc import Iterable
from decimal import Decimal
from typing import Protocol, TypeVar

from shop_manager.models import StockItem

class HasValue(Protocol):
    @property
    def value(self) -> Decimal: ...

Item = TypeVar("Item", bound=HasValue)

def most_valuable(items: Iterable[Item]) -> Item:
    return max(items, key=lambda item: item.value)

stock = [StockItem("Lamp", Decimal(900), 4), StockItem("Rug", Decimal(2400), 2)]
best = most_valuable(stock)
print(best.name, best.quantity)  # Rug 2
```

`StockItem` fits, because it has a `value`. The result is a `StockItem` again, so your editor knows that it also has a `quantity`. With `-> HasValue`, this information would be lost.

<!-- mistake -->
### Common mistake: expecting a check while the program runs

`isinstance(best, HasValue)` raises a `TypeError`. It works with `@runtime_checkable` above the Protocol, but then Python only looks whether the names exist. An object whose `value` is a text would pass as well.

## Caching with functools
<!-- id: caching-with-functools; level: advanced -->

A **cache** keeps results, so that Python doesn't have to work them out again. With `functools`, one line above the function is enough:

| Tool | What it does |
|---|---|
| `@cache` | Keeps every result |
| `@lru_cache(maxsize=500)` | Keeps 500 results, then forgets the one that wasn't used for longest |
| `partial(function, "Dhaka")` | Makes a new function with the first argument filled in |

Python finds a result by its arguments, so these must be **hashable**: texts, numbers and tuples work, lists don't. `cache_info()` shows how often the cache helped, and `cache_clear()` empties it.

A cache fits only if the same arguments always give the same result, and if the function does nothing else, such as sending a message.

<!-- example -->
### Real-world example: delivery charges

```python One charge, worked out once
from functools import lru_cache, partial

@lru_cache(maxsize=500)
def delivery_charge(area: str, weight: int) -> int:
    print(f"Working out {area}, {weight} kg")
    base = 60 if area == "Dhaka" else 120
    return base + 20 * (weight - 1)

to_dhaka = partial(delivery_charge, "Dhaka")

print(to_dhaka(2))  # Working out Dhaka, 2 kg, then 80
print(to_dhaka(2))  # 80
print(delivery_charge.cache_info().hits)  # 1
```

The second call doesn't print "Working out", because the result is already there. `to_dhaka` calls the same function, so it uses the same cache.

<!-- mistake -->
### Common mistake: caching something that changes

With `@cache` above `stock_of(name)`, customers still see four lamps after the last one was sold. Leave the cache out, or call `stock_of.cache_clear()` after every change. Lists are risky too: all callers get the same list, so if one changes it, it changes for everyone.

## Properties and Descriptors
<!-- id: descriptors-and-properties; level: advanced -->

A `@property` is a method that you read like a value. With `@price.setter`, you can also check a new value before you keep it.

Behind it is a **descriptor**, an object in a class that decides what happens at the dot. When you read `lamp.price`, Python finds the descriptor in the class and calls its `__get__`. When you write `lamp.price = 900`, it calls `__set__`. `__set_name__` runs when the class is created and tells the descriptor its name.

Methods work like this too. The `__get__` of a function ties it to the object, and that is where `self` comes from.

For one attribute, use `@property`. Write a descriptor when several attributes follow the same rule.

<!-- example -->
### Real-world example: one rule for two prices

```python A rule for prices
class Positive:
    def __set_name__(self, owner, name):
        self.name = name

    def __get__(self, item, owner=None):
        return self if item is None else item.__dict__[self.name]

    def __set__(self, item, value):
        if value <= 0:
            raise ValueError(f"{self.name} must be more than zero")
        item.__dict__[self.name] = value

class Product:
    cost = Positive()
    price = Positive()

    def __init__(self, cost, price):
        self.cost = cost
        self.price = price

Product(600, 0)  # ValueError: price must be more than zero
```

The rule is written once and protects both prices, in `__init__` and at every later change. The number itself is kept in the product, in its `__dict__`.

<!-- mistake -->
### Common mistake: keeping the value in the descriptor

`self.value = value` inside `__set__` saves the price in the descriptor. But the whole class has only one descriptor for `price`, so all products would show the last price. Save it in the object, as above.

## Metaclasses
<!-- id: metaclasses; level: advanced -->

In Python, a class is an object too. At `class Cash:`, Python runs the lines inside and then calls `type(name, parents, attributes)`, which creates the class. The type of a class is called its **metaclass**, and normally this is `type`.

You can write your own, but there is usually an easier way:

| You want to | Use |
|---|---|
| Change one class | A class decorator, such as `@dataclass` |
| Do something for every subclass | `__init_subclass__` |
| Change how the class itself behaves | A metaclass |

`Enum` needs the last one. `Category` is a class, and still `for category in Category` works in `cli.py`. That is the work of its metaclass.

<!-- example -->
### Real-world example: payment methods that sign themselves up

```python A list of payment methods
class Payment:
    methods = {}

    def __init_subclass__(cls, name, **options):
        super().__init_subclass__(**options)
        Payment.methods[name] = cls

class Cash(Payment, name="cash"):
    def pay(self, amount):
        return f"৳{amount} in cash"

class MobileWallet(Payment, name="wallet"):
    def pay(self, amount):
        return f"৳{amount} from a mobile wallet"

print(Payment.methods["wallet"]().pay(850))  # ৳850 from a mobile wallet
```

Python calls `__init_subclass__` for each new subclass and passes on the `name`. A new payment method needs only its own class, and nobody has to remember to add it to a list.

<!-- mistake -->
### Common mistake: starting with a metaclass

A class can have only one metaclass. If its two parents have different ones, Python raises a `TypeError` about a "metaclass conflict". This happens easily when a library brings its own. `__init_subclass__` doesn't have this problem.
