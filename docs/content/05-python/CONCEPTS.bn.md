# Pure Python-এর ধারণাসমূহ

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

Python-এর কোড পড়তে প্রায় সাধারণ ইংরেজি বাক্যের মতো লাগে, তাই দৈনন্দিন কাজের প্রোগ্রাম বানাতে ভাষাটি খুব উপযোগী। এখানকার ধারণাগুলো একটি ছোট দোকানের খরচ ও মজুত পণ্যের হিসাব রাখার প্রোগ্রাম থেকে নেওয়া হয়েছে, যা কমান্ড লাইনে চলে।

<!-- contents -->
**প্রাথমিক স্তর:** [Virtual Environment](#virtual-environment) · [Module ও Package](#module-ও-package) · [Type Hint](#type-hint) · [f-string](#f-string) · [Collection](#collection) · [List ও Dict Comprehension](#list-ও-dict-comprehension) · [Exception Handling](#exception-handling) · [JSON ও CSV ফাইল](#json-ও-csv-ফাইল)

**মধ্যম স্তর:** [\*args ও \*\*kwargs](#args-ও-kwargs) · [OOP ও @dataclass](#oop-ও-dataclass) · [Context Manager](#context-manager) · [নিজস্ব Exception](#নিজস্ব-exception) · [Decorator](#decorator) · [Generator](#generator) · [টাকার হিসাবে Decimal](#টাকার-হিসাবে-decimal) · [Logging](#logging)

**উচ্চতর স্তর:** [asyncio](#asyncio) · [Protocol ও Generic](#protocol-ও-generic) · [functools দিয়ে Cache](#functools-দিয়ে-cache) · [Property ও Descriptor](#property-ও-descriptor) · [Metaclass](#metaclass)
<!-- /contents -->

## Virtual Environment
<!-- id: virtual-environments; level: beginner -->

**Virtual Environment** হলো একটি ফোল্ডার, যেখানে শুধু একটি প্রকল্পের প্রয়োজনীয় Package-গুলো থাকে। প্রতিটি প্রকল্পের জন্য আলাদা ফোল্ডার থাকায় দুটি প্রকল্প একই Package-এর ভিন্ন সংস্করণ ব্যবহার করতে পারে।

কোন কোন Package লাগবে, তার তালিকা থাকে `requirements.txt` ফাইলে। ফলে যে কেউ একটি কমান্ডেই সেগুলো ইনস্টল করে নিতে পারেন।

<!-- example -->
### বাস্তব উদাহরণ: এই প্রকল্প চালানোর প্রস্তুতি

```bash Terminal
python -m venv .venv
source .venv/bin/activate        # macOS and Linux
.venv\Scripts\Activate.ps1       # Windows PowerShell
python -m pip install -r requirements.txt
```

চালু করার দুটি লাইনের মধ্যে শুধু আপনার কম্পিউটারের জন্য যেটি প্রযোজ্য, সেটি চালান। এরপর টার্মিনালে `(.venv)` লেখা দেখা যাবে, আর `python` লিখলে এই প্রকল্পের Python-ই চলবে।

<!-- mistake -->
### সাধারণ ভুল: `.venv` ফোল্ডার Git-এ জমা দেওয়া

ফোল্ডারটি আকারে বড় এবং শুধু আপনার কম্পিউটারেই কাজ করে। তাই `.gitignore` ফাইলে `.venv/` লিখে রাখুন এবং এর বদলে `requirements.txt` জমা দিন।

## Module ও Package
<!-- id: modules-and-packages; level: beginner -->

প্রতিটি `.py` ফাইল একটি **Module**। কয়েকটি Module নিয়ে একটি ফোল্ডার হলে তাকে **Package** বলে, যার ভেতরে সাধারণত একটি `__init__.py` ফাইল থাকে। অন্য Module থেকে কিছু আনতে হলে `import` লিখতে হয়।

প্রতিটি Module-কে একটি নির্দিষ্ট কাজ দিন। এই প্রকল্পে নিয়মকানুন আছে `models.py` ফাইলে, ফাইল পড়া ও লেখার কাজ করে `storage.py`, আর কমান্ড সামলায় `cli.py`।

`python -m shop_manager` লিখলে পুরো Package চলে। Python তখন ভেতরের `__main__.py` ফাইলটি খুঁজে নিয়ে সেখান থেকে শুরু করে।

<!-- example -->
### বাস্তব উদাহরণ: প্রোগ্রাম যেখান থেকে শুরু হয়

```python shop_manager/__main__.py
import sys

from shop_manager.cli import main

if __name__ == "__main__":
    sys.exit(main())
```

ফাইলটি সরাসরি চালালেই কেবল `__name__`-এর মান `"__main__"` হয়। তাই অন্য কোনো ফাইল এটি `import` করলে ভুল করে প্রোগ্রাম চালু হয়ে যায় না।

<!-- mistake -->
### সাধারণ ভুল: Python-এর নিজস্ব Module-এর নামে ফাইলের নাম রাখা

নিজের ফাইলের নাম `csv.py` বা `logging.py` রাখলে `import csv` লেখার পর Python-এর Module-এর বদলে আপনার ফাইলটি চলে আসতে পারে। তাই `storage.py`-এর মতো আলাদা নাম দিন।

## Type Hint
<!-- id: type-hints; level: beginner -->

একটি Function কী ধরনের মান নেয় এবং কী ফেরত দেয়, **Type Hint** দিয়ে তা লিখে রাখা যায়: `def sell(self, count: int) -> Decimal`। কোড লেখার সময় Editor এগুলো দেখেই পরামর্শ দেয় ও ভুল ধরিয়ে দেয়।

| Type Hint | অর্থ |
|---|---|
| `str`, `int`, `bool` | একটি সাধারণ মান |
| `list[Expense]` | খরচের তালিকা |
| `dict[str, StockItem]` | লেখা দিয়ে মজুত পণ্য খুঁজে পাওয়ার ব্যবস্থা |
| `str \| None` | লেখা, অথবা কিছুই নয় |
| `Iterable[Expense]` | যার ওপর Loop চালানো যায় এমন যেকোনো কিছু |

<!-- example -->
### বাস্তব উদাহরণ: মাস অনুযায়ী খরচ বাছাই

```python shop_manager/reports.py
def filter_by_month(expenses: Iterable[Expense], month: str | None) -> list[Expense]:
    """Keeps the expenses of one month, written like 2026-12."""
```

শুধু প্রথম লাইনটি পড়েই বোঝা যায় যে মাস না দিলেও চলে এবং ফলাফল হিসেবে একটি তালিকা পাওয়া যাবে।

<!-- mistake -->
### সাধারণ ভুল: Python নিজেই Type যাচাই করবে ভাবা

প্রোগ্রাম চলার সময় Python এসব Type Hint মিলিয়ে দেখে না। কোড যাচাই করতে `mypy`-এর মতো টুল ব্যবহার করুন। আর মানুষের লেখা বা ফাইল থেকে আসা তথ্য নিজের কোডেই যাচাই করে নিন।

## f-string
<!-- id: f-strings; level: beginner -->

String-এর আগে `f` লিখলে `{}`-এর ভেতরে সরাসরি মান বসানো যায়: `f"{item.quantity} left"`।

মানটি দেখতে কেমন হবে, তা কোলনের পরে লিখে দেওয়া যায়:

| যা লিখবেন | যা পাবেন |
|---|---|
| `f"{2400:,}"` | `2,400` |
| `f"{2400:,.2f}"` | `2,400.00` |
| `f"{'rent':<12}"` | `rent` ও তার পরে ফাঁকা জায়গা, মোট ১২ অক্ষর |
| `f"{total:>14}"` | ডান দিকে মেলানো, মোট ১৪ অক্ষর |

<!-- example -->
### বাস্তব উদাহরণ: সব দাম একই নিয়মে লেখা

```python shop_manager/reports.py
def format_taka(amount: Decimal) -> str:
    return f"৳{amount:,.2f}"
```

প্রোগ্রামের প্রতিটি দাম এই Function দিয়ে লেখা হয়, তাই সবগুলো দেখতে একই রকম।

<!-- mistake -->
### সাধারণ ভুল: `f` লিখতে ভুলে যাওয়া

`f` না থাকলে `"{item.name} sold"` লেখাটি বন্ধনীসহ হুবহু দেখা যায়। Python কোনো ত্রুটি জানায় না, তাই ফলাফল নিজে দেখে নিন।

## Collection
<!-- id: collections; level: beginner -->

একসঙ্গে অনেক তথ্য রাখার জন্য Python-এ চারটি বহুল ব্যবহৃত ধরন আছে:

| ধরন | যখন ব্যবহার করবেন | উদাহরণ |
|---|---|---|
| `list` | ক্রম অনুযায়ী তথ্য রাখতে | একের পর এক যোগ করা খরচ |
| `dict` | নাম বা Key দিয়ে মান খুঁজতে | নাম দিয়ে পণ্য খোঁজা |
| `set` | একই মান দুবার না রাখতে | যেসব এলাকায় পণ্য পাঠানো হয় |
| `tuple` | সম্পর্কিত কয়েকটি মান একসঙ্গে রাখতে | পণ্যের নাম ও দাম |

`collections` Module-এ আরও কিছু ধরন আছে। যেমন `defaultdict` প্রতিটি নতুন Key-এর জন্য নিজেই একটি শুরুর মান তৈরি করে, যা যোগফল বের করতে খুব কাজে লাগে।

<!-- example -->
### বাস্তব উদাহরণ: খাত অনুযায়ী খরচের যোগফল

```python shop_manager/reports.py
def total_by_category(expenses: Iterable[Expense]) -> dict[Category, Decimal]:
    totals: defaultdict[Category, Decimal] = defaultdict(Decimal)
    for expense in expenses:
        totals[expense.category] += expense.amount
    return dict(sorted(totals.items(), key=lambda pair: pair[1], reverse=True))
```

`defaultdict(Decimal)` প্রতিটি নতুন খাতের হিসাব শূন্য থেকে শুরু করে। আর শেষ লাইনটি সবচেয়ে বড় খরচকে সবার আগে রাখে।

<!-- mistake -->
### সাধারণ ভুল: যে Key নেই তা পড়তে যাওয়া

মজুতে বাতি না থাকলে `stock["lamp"]` লিখলে `KeyError` হয়। কোনো Key না থাকাটা স্বাভাবিক হলে `stock.get("lamp")` লিখুন। তখন ত্রুটির বদলে `None` পাওয়া যাবে।

## List ও Dict Comprehension
<!-- id: comprehensions; level: beginner -->

**Comprehension** দিয়ে এক লাইনেই নতুন তালিকা তৈরি করা যায়। এতে লেখা থাকে কী রাখবেন, কোথা থেকে নেবেন এবং প্রয়োজন হলে কোন শর্তে নেবেন।

- List: `[item.name for item in items if item.quantity == 0]`
- Dict: `{item.name: item.quantity for item in items}`

<!-- example -->
### বাস্তব উদাহরণ: এক মাসের খরচ বেছে নেওয়া

```python shop_manager/reports.py
return [expense for expense in expenses if month is None or f"{expense.spent_on:%Y-%m}" == month]
```

লাইনটি মাঝখান থেকে পড়ুন: প্রতিটি খরচ একে একে দেখো, আর মাস বলা না থাকলে বা মাস মিলে গেলে সেটি রেখে দাও।

<!-- mistake -->
### সাধারণ ভুল: এক লাইনে অনেক কিছু ঢোকানো

দুটি Loop আর কয়েকটি শর্ত একসঙ্গে থাকলে Comprehension পড়া কঠিন হয়ে যায়। একবার দেখেই বোঝা না গেলে সাধারণ `for` Loop ব্যবহার করুন।

## Exception Handling
<!-- id: exception-handling; level: beginner -->

কোনো সমস্যা হলে Python একটি **Exception** তৈরি করে। সেটি সামলানোর ব্যবস্থা না থাকলে প্রোগ্রাম থেমে যায়।

- `try`: যে কোডে সমস্যা হতে পারে
- `except`: নির্দিষ্ট কোনো ত্রুটি হলে যা করতে হবে
- `else`: ত্রুটি না হলেই কেবল চলে
- `finally`: ত্রুটি হোক বা না হোক, সব সময় চলে

<!-- example -->
### বাস্তব উদাহরণ: পুরোনো হিসাব না হারিয়ে নতুন হিসাব সংরক্ষণ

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

প্রোগ্রামটি আগে একটি নতুন ফাইল লেখে, তারপর সেটি পুরোনো ফাইলের জায়গায় বসায়। তাই ডিস্কে জায়গা ফুরিয়ে গেলেও আগের হিসাব অক্ষত থাকে। আর যা-ই ঘটুক, `finally` অস্থায়ী ফাইলটি মুছে দেয়।

<!-- mistake -->
### সাধারণ ভুল: সব ত্রুটি একসঙ্গে ধরা

শুধু `except:` লিখলে নিজের কোডের বানান ভুলও চাপা পড়ে যায়, এমনকি `Ctrl+C` চেপেও প্রোগ্রাম থামানো যায় না। যে ত্রুটি হতে পারে তার নাম লিখুন, যেমন `except FileNotFoundError:`।

## JSON ও CSV ফাইল
<!-- id: json-and-csv-files; level: beginner -->

**JSON** ফাইলে তথ্যের ভেতরে আরও তথ্য রাখা যায়, তাই প্রোগ্রামের নিজস্ব হিসাব রাখতে এটি ভালো। **CSV** হলো সাধারণ একটি ছক, যা Excel বা Google Sheets-এ খোলা যায়, তাই অন্যকে তথ্য দিতে এটি সুবিধাজনক।

`json.loads` লেখাকে Python-এর তথ্যে রূপ দেয়, আর `json.dumps` করে উল্টো কাজটি। `csv.DictReader` প্রথম লাইনের নামগুলো ব্যবহার করে প্রতিটি সারিকে একটি Dict হিসেবে দেয়।

<!-- example -->
### বাস্তব উদাহরণ: Excel-এর জন্য খরচের তালিকা তৈরি

```python shop_manager/storage.py
with path.open("w", encoding="utf-8-sig", newline="") as file:
    writer = csv.DictWriter(file, fieldnames=CSV_COLUMNS)
    writer.writeheader()
    writer.writerows(expense_to_row(expense) for expense in expenses)
```

`utf-8-sig` লিখলে Excel-এ বাংলা লেখা ঠিকমতো দেখা যায়। আর `newline=""` না লিখলে Windows-এ প্রতিটি সারির পরে একটি করে ফাঁকা লাইন চলে আসে।

<!-- mistake -->
### সাধারণ ভুল: Encoding না লেখা

`encoding="utf-8"` না লিখলে Python 3.14 বা তার আগের সংস্করণ Windows-এ পুরোনো কোনো Encoding ব্যবহার করতে পারে। তখন বাংলা লেখা সংরক্ষণ করা যায় না, অথবা দুর্বোধ্য চিহ্নে বদলে যায়। Python 3.15 নিজে থেকেই UTF-8 ব্যবহার করে। তবু সব সময় Encoding লিখে দিন, যাতে প্রোগ্রামটি সবখানে চলে।

## *args ও **kwargs
<!-- id: args-and-kwargs; level: intermediate -->

নাম ছাড়া যত বাড়তি মান দেওয়া হয়, `*args` সেগুলো একটি Tuple-এ জমা করে। আর নামসহ দেওয়া বাড়তি মানগুলো `**kwargs` একটি Dict-এ জমা করে। দুটি একসঙ্গে থাকলে Function যেকোনো Argument নিতে পারে।

একই চিহ্ন উল্টো দিকেও কাজ করে। `sell(*values)` লিখলে তালিকার মানগুলো আলাদা আলাদা Argument হয়ে যায়।

<!-- example -->
### বাস্তব উদাহরণ: যেকোনো Argument আরেক Function-এ পাঠানো

```python shop_manager/decorators.py
def wrapper(*args: Params.args, **kwargs: Params.kwargs) -> Result:
    started = perf_counter()
    try:
        return function(*args, **kwargs)
```

এই `wrapper` ব্যবহার করা হয়েছে `load_records(path)` ও `save_records(path, records)` দুটিতেই। কোনটিতে কয়টি Argument লাগে, তা এর জানার দরকার হয় না।

<!-- mistake -->
### সাধারণ ভুল: নাম জানা থাকলেও `**kwargs` লেখা

`def add_expense(**kwargs)` দেখে বোঝা যায় না Function-টির কী কী লাগবে, আর নামের বানান ভুল হলেও ধরা পড়ে না। Parameter-এর নাম জানা থাকলে সেগুলো স্পষ্ট করে লিখুন।

## OOP ও @dataclass
<!-- id: oop-and-dataclass; level: intermediate -->

**Class** তথ্য এবং সেই তথ্যের কাজগুলোকে এক জায়গায় রাখে। Class-এর ভেতরের Function-কে বলে **Method**, আর যে Object-এর ওপর Method চালানো হয়, `self` বলতে সেটিকেই বোঝায়।

বারবার লিখতে হয় এমন কোড `@dataclass` নিজেই তৈরি করে দেয়। যেমন `__init__`, পড়ার উপযোগী করে Object দেখানো এবং `==` দিয়ে তুলনা করা।

- `frozen=True`: তৈরি হওয়ার পর Object আর বদলানো যায় না
- `slots=True`: কম মেমোরি লাগে এবং অচেনা কোনো নাম যোগ করা যায় না
- `@property`: এমন Method, যা `()` ছাড়াই সাধারণ মানের মতো পড়া যায়

<!-- example -->
### বাস্তব উদাহরণ: মজুতে থাকা একটি পণ্য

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

`item.value` যতবার পড়া হয়, ততবারই নতুন করে হিসাব হয়। তাই দাম ও পরিমাণের সঙ্গে এর গরমিল হওয়ার সুযোগ নেই।

<!-- mistake -->
### সাধারণ ভুল: শুরুর মান হিসেবে সরাসরি List দেওয়া

Dataclass-এ `expenses: list[Expense] = []` লিখলে ত্রুটি হয়, কারণ তাতে সব Object একই তালিকা ভাগাভাগি করত। এর বদলে `field(default_factory=list)` লিখুন, তাহলে প্রতিটি Object নিজের আলাদা তালিকা পাবে।

## Context Manager
<!-- id: context-managers; level: intermediate -->

`with` কোনো কিছু ব্যবহারের জন্য প্রস্তুত করে, ব্যবহার করতে দেয় এবং শেষে গুছিয়ে রাখে। যেমন `with path.open() as file:` লিখলে ভেতরে ত্রুটি হলেও ফাইলটি ঠিকমতো বন্ধ হয়।

`@contextmanager` দিয়ে এমন ব্যবস্থা নিজেও বানানো যায়। `yield`-এর আগের কোড প্রস্তুতি নেয়, আর পরের কোড কাজ শেষ করে।

<!-- example -->
### বাস্তব উদাহরণ: সব ঠিক থাকলেই কেবল সংরক্ষণ

```python shop_manager/storage.py
@contextmanager
def open_records(path: Path) -> Iterator[ShopRecords]:
    """Loads the records and saves them afterwards, but only if nothing went wrong."""
    records = load_records(path)
    yield records
    save_records(path, records)
```

`with`-এর ভেতরে কোনো বিক্রি ব্যর্থ হলে ত্রুটিটি `yield`-এর জায়গায় দেখা দেয় এবং শেষ লাইনটি আর চলে না। ফলে আগের সংরক্ষিত হিসাব যেমন ছিল তেমনই থাকে।

<!-- mistake -->
### সাধারণ ভুল: `finally` ছাড়াই গুছিয়ে রাখার কোড লেখা

এখানে ত্রুটি হলে সংরক্ষণ না করাটাই উদ্দেশ্য। কিন্তু যে কাজ সব অবস্থায় করতেই হবে, যেমন সংযোগ বন্ধ করা, তার জন্য `yield` রাখুন `try`-এর ভেতরে আর বন্ধ করার কোড রাখুন `finally`-তে।

## নিজস্ব Exception
<!-- id: custom-exceptions; level: intermediate -->

`Exception` থেকে নিজের প্রয়োজনমতো Exception তৈরি করা যায়। `OutOfStockError`-এর মতো স্পষ্ট নাম দেখেই বোঝা যায় কী ঘটেছে, আর Object-টির সঙ্গে বাড়তি তথ্যও রাখা যায়।

সবগুলোর জন্য একটি মূল Class রাখুন। তাহলে প্রত্যাশিত সব সমস্যা এক জায়গায় সামলানো যাবে, অথচ কোডের আসল ভুলগুলো চাপা পড়বে না।

<!-- example -->
### বাস্তব উদাহরণ: মজুতের চেয়ে বেশি বিক্রির চেষ্টা

```python shop_manager/errors.py
class OutOfStockError(ShopError):
    def __init__(self, name: str, requested: int, available: int) -> None:
        super().__init__(f"Can't sell {requested} of {name}: only {available} in stock.")
        self.name = name
        self.requested = requested
        self.available = available
```

`cli.py` ফাইলটি `ShopError` ধরে বার্তাটি দেখায় এবং Exit Code হিসেবে 1 ফেরত দেয়। তাই দোকানদার লম্বা ত্রুটির বিবরণের বদলে একটি সহজ বাক্য দেখতে পান।

<!-- mistake -->
### সাধারণ ভুল: মূল ত্রুটি হারিয়ে ফেলা

একটি ত্রুটিকে অন্য ত্রুটিতে বদলানোর সময় `raise StorageError(...) from error` লিখুন। তাহলে মূল কারণটিও বিবরণে থেকে যায় এবং সমস্যা খুঁজে পাওয়া অনেক সহজ হয়।

## Decorator
<!-- id: decorators; level: intermediate -->

**Decorator** একটি Function-কে মুড়ে নিয়ে তাতে বাড়তি সুবিধা যোগ করে, অথচ Function-এর ভেতরের কোড বদলাতে হয় না। Function-এর ঠিক ওপরের লাইনে `@` দিয়ে এটি লেখা হয়।

`def load_records`-এর ওপরে `@log_duration` লেখা আর `load_records = log_duration(load_records)` লেখা একই কথা।

<!-- example -->
### বাস্তব উদাহরণ: কোনো কাজে কত সময় লাগল তা মাপা

```python shop_manager/decorators.py
@wraps(function)
def wrapper(*args: Params.args, **kwargs: Params.kwargs) -> Result:
    started = perf_counter()
    try:
        return function(*args, **kwargs)
    finally:
        logger.debug("%s took %.1f ms", function.__name__, (perf_counter() - started) * 1000)
```

এখন শুধু `@log_duration` লিখলেই যেকোনো Function-এর সময় মাপা যায়। সময়গুলো দেখতে কমান্ডের সঙ্গে `--verbose` লিখুন।

<!-- mistake -->
### সাধারণ ভুল: `@wraps` বাদ দেওয়া

`@wraps(function)` না লিখলে Function-এর নাম বদলে `wrapper` হয়ে যায় এবং তার বিবরণও হারিয়ে যায়। তখন Log ও ত্রুটির বিবরণ দেখে কিছু বোঝা কঠিন হয়।

## Generator
<!-- id: generators; level: intermediate -->

যে Function-এ `yield` থাকে, তাকে **Generator** বলে। এটি একটি মান দিয়ে থেমে যায় এবং পরের মান চাইলে সেখান থেকেই আবার শুরু করে। তাই বড় কোনো ফাইল একবারে পুরোটা মেমোরিতে রাখতে হয় না।

গোল বন্ধনী দিয়ে `(row for row in rows)` লিখলেও ছোট একটি Generator তৈরি হয়।

<!-- example -->
### বাস্তব উদাহরণ: এক লাইন এক লাইন করে CSV ফাইল পড়া

```python shop_manager/storage.py
for line, row in enumerate(csv.DictReader(file), start=2):
    try:
        yield parse_expense(row)
    except InvalidEntryError as error:
        raise InvalidEntryError(f"{path.name}, line {line}: {error}") from error
```

প্রথম লাইনে কলামের নাম থাকে, তাই গণনা শুরু হয়েছে ২ থেকে। কোনো মান ভুল হলে কত নম্বর লাইন ঠিক করতে হবে, বার্তাটিই তা বলে দেয়।

<!-- mistake -->
### সাধারণ ভুল: একই Generator দুবার ব্যবহার করা

Generator একবারই পড়া যায়। দ্বিতীয়বার Loop চালালে কিছুই পাওয়া যায় না, আর Python কোনো ত্রুটিও জানায় না। মানগুলো আবার লাগলে `list(...)` দিয়ে রেখে দিন।

## টাকার হিসাবে Decimal
<!-- id: decimal; level: intermediate -->

কম্পিউটার `float` সংখ্যা রাখে বাইনারি পদ্ধতিতে, তাই `0.1 + 0.2` করলে পাওয়া যায় `0.30000000000000004`। অনেক বিক্রির হিসাবে এমন ছোট ছোট ভুল জমে পুরো হিসাবই গরমিল হয়ে যায়।

`Decimal` হিসাব করে মানুষের খাতা-কলমের নিয়মে। `Decimal("0.1") + Decimal("0.2")` করলে ঠিক `Decimal("0.3")` পাওয়া যায়।

<!-- example -->
### বাস্তব উদাহরণ: টাকার পরিমাণ নিরাপদে পড়া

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

`quantize` দশমিকের পর দুই ঘর পর্যন্ত রাখে। আর `is_finite` দিয়ে `NaN` ও `Infinity` বাদ দেওয়া হয়, যা না হলে `Decimal` মেনে নিত।

<!-- mistake -->
### সাধারণ ভুল: float থেকে Decimal তৈরি করা

`Decimal(0.1)` লিখলে float-এর ভুলটুকুও ফলাফলে চলে আসে। তাই সব সময় লেখা হিসেবে দিন: `Decimal("0.1")`। একই কারণে এই প্রকল্পে JSON ফাইলেও টাকার পরিমাণ লেখা হিসেবে রাখা হয়।

## Logging
<!-- id: logging; level: intermediate -->

`print` হলো যিনি প্রোগ্রাম ব্যবহার করছেন তাঁর জন্য। আর **Logging** হলো যিনি প্রোগ্রামটির দেখাশোনা করেন তাঁর জন্য। প্রতিটি বার্তার একটি স্তর থাকে এবং কোন কোন স্তর দেখা যাবে তা আপনি ঠিক করেন।

| স্তর | যখন ব্যবহার করবেন |
|---|---|
| `DEBUG` | সমস্যা খুঁজতে সাহায্য করে এমন খুঁটিনাটি তথ্য |
| `INFO` | স্বাভাবিক ঘটনা |
| `WARNING` | অপ্রত্যাশিত কিছু ঘটেছে, তবে প্রোগ্রাম চলছে |
| `ERROR` | কোনো কাজ ব্যর্থ হয়েছে |

<!-- example -->
### বাস্তব উদাহরণ: চাইলে তবেই খুঁটিনাটি দেখানো

```python shop_manager/cli.py
logging.basicConfig(
    level=logging.DEBUG if args.verbose else logging.WARNING,
    format="%(levelname)s %(name)s: %(message)s",
)
```

সাধারণত প্রোগ্রামটি বাড়তি কিছু দেখায় না। `--verbose` লিখলে প্রতিটি ধাপে কত সময় লেগেছে এবং ত্রুটির পুরো বিবরণও দেখা যায়।

<!-- mistake -->
### সাধারণ ভুল: Log-এ গোপন তথ্য লেখা

Log অনেক দিন জমা থাকে এবং একাধিক মানুষ তা পড়েন। তাই সেখানে কখনো পাসওয়ার্ড, কার্ডের নম্বর বা গোপন Key লিখবেন না।

## asyncio
<!-- id: asyncio; level: advanced -->

তিনটি কুরিয়ারের কাছে খরচ জানতে চাইলে প্রোগ্রামের বেশির ভাগ সময় যায় শুধু অপেক্ষায়। **asyncio** থাকলে একটি Thread-ই একসঙ্গে অনেক কিছুর জন্য অপেক্ষা করতে পারে।

- `async def` দিয়ে তৈরি হয় **Coroutine**, অর্থাৎ এমন Function, যা মাঝপথে থামতে পারে।
- `await` ফলাফল না আসা পর্যন্ত সেটিকে থামিয়ে রাখে। সেই ফাঁকে অন্য Coroutine চলে।
- `TaskGroup` কয়েকটি Coroutine চালু করে এবং সবগুলো শেষ হওয়ার অপেক্ষা করে। একটি ব্যর্থ হলে বাকিগুলো বাতিল করে দেয়।
- `asyncio.gather` প্রায় একই রকম, তবে একটিতে ত্রুটি হলে বাকিগুলো চলতে থাকে।

| আপনার প্রোগ্রাম | যা মানায় |
|---|---|
| অনেক সার্ভারের উত্তরের জন্য অপেক্ষা করে | `asyncio` |
| অপেক্ষা করে, কিন্তু Library-তে `await` নেই | Thread, যেমন `asyncio.to_thread` |
| লম্বা সময় ধরে হিসাব করে | একাধিক Process |

Thread দিয়ে হিসাব দ্রুত হয় না। Python-এর প্রচলিত সংস্করণে **GIL** নামে একটি তালা থাকে, যা একবারে শুধু একটি Thread-কে Python কোড চালাতে দেয়।

<!-- example -->
### বাস্তব উদাহরণ: তিনটি কুরিয়ারকে একসঙ্গে জিজ্ঞেস করা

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

তিনটি অনুরোধ একই সময়ে অপেক্ষা করে। তাই মোট লাগে এক সেকেন্ডের মতো, অথচ একটির পর একটি করলে লাগত ২.৩ সেকেন্ড। `async with`-এর অংশটি শেষ হলে প্রতিটি কাজের ফলাফল হাতে থাকে।

<!-- mistake -->
### সাধারণ ভুল: `await` ছাড়া Coroutine ডাকা

শুধু `ask_courier("Padma", 1.0, 70)` লিখলে কাউকেই জিজ্ঞেস করা হয় না। এতে কেবল একটি Coroutine Object তৈরি হয়, আর Python সতর্ক করে যে সেটি "was never awaited"। সামনে `await` লিখুন, অথবা `create_task` দিয়ে সেটি চালু করুন।

## Protocol ও Generic
<!-- id: protocols-and-generics; level: advanced -->

কোনো Object কোন Class থেকে এসেছে, Python তা দেখে না। যে Method ডাকা হচ্ছে সেটি থাকলেই হলো। একে বলে **Duck Typing**। একটি Object-এ কী কী থাকতে হবে, তা লেখা থাকে **Protocol**-এ, যাতে `mypy` ও Editor মিলিয়ে দেখতে পারে। Class-এর ভেতরে Protocol-এর নাম লেখার দরকার নেই।

**Generic** Function নানা Type নিয়ে কাজ করে এবং কোনটি পেয়েছে তা মনে রাখে। এটি লিখতে লাগে `TypeVar`, যা কোনো একটি Type-এর জায়গা ধরে রাখে। সেই Type-এ কী থাকতেই হবে, তা বলে দেয় `bound`।

Python 3.12 থেকে আরও ছোট করে লেখা যায়: `def most_valuable[Item: HasValue](items: Iterable[Item]) -> Item`। এই প্রকল্প 3.11 সংস্করণেও চলে, তাই এখানে `TypeVar` ব্যবহার করা হয়েছে, যেমন `decorators.py` ফাইলে।

<!-- example -->
### বাস্তব উদাহরণ: মজুতে সবচেয়ে বেশি টাকার পণ্য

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

`StockItem`-এর একটি `value` আছে, তাই সেটি এখানে মানিয়ে যায়। ফলাফলও একটি `StockItem`, ফলে Editor জানে যে তার `quantity`-ও আছে। `-> HasValue` লিখলে এই তথ্যটুকু হারিয়ে যেত।

<!-- mistake -->
### সাধারণ ভুল: প্রোগ্রাম চলার সময় যাচাই হবে ভাবা

`isinstance(best, HasValue)` লিখলে `TypeError` হয়। Protocol-এর ওপরে `@runtime_checkable` লিখলে এটি চলে, তবে Python তখন শুধু দেখে নামগুলো আছে কি না। `value`-তে সংখ্যার বদলে লেখা থাকলেও তা ধরা পড়ে না।

## functools দিয়ে Cache
<!-- id: caching-with-functools; level: advanced -->

একই হিসাব যাতে আবার করতে না হয়, সে জন্য **Cache** ফলাফল জমিয়ে রাখে। `functools` ব্যবহার করলে Function-এর ওপরে এক লাইন লেখাই যথেষ্ট:

| যা লিখবেন | যা করে |
|---|---|
| `@cache` | সব ফলাফল জমিয়ে রাখে |
| `@lru_cache(maxsize=500)` | ৫০০টি ফলাফল রাখে, তারপর যেটি সবচেয়ে বেশি সময় ব্যবহার হয়নি সেটি মুছে দেয় |
| `partial(function, "Dhaka")` | প্রথম Argument আগে থেকে বসানো একটি নতুন Function বানায় |

Python ফলাফল খুঁজে নেয় Argument দেখে, তাই সেগুলো **Hashable** হতে হবে: লেখা, সংখ্যা ও Tuple চলে, List চলে না। Cache কতবার কাজে লেগেছে তা দেখায় `cache_info()`, আর `cache_clear()` সেটি খালি করে।

একই Argument দিলে সব সময় একই ফলাফল এলে তবেই Cache মানায়। Function-টি অন্য কোনো কাজ করলেও চলবে না, যেমন কাউকে বার্তা পাঠানো।

<!-- example -->
### বাস্তব উদাহরণ: ডেলিভারির খরচ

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

দ্বিতীয়বার ডাকলে "Working out" লেখাটি আর আসে না, কারণ ফলাফল আগে থেকেই জমা আছে। `to_dhaka` একই Function ডাকে, তাই Cache-ও একই।

<!-- mistake -->
### সাধারণ ভুল: যা বদলায় তা জমিয়ে রাখা

`stock_of(name)`-এর ওপরে `@cache` থাকলে শেষ বাতিটি বিক্রি হওয়ার পরও ক্রেতারা চারটি বাতি দেখবেন। Cache বাদ দিন, অথবা প্রতিটি পরিবর্তনের পর `stock_of.cache_clear()` চালান। List ফেরত দিলেও ঝুঁকি আছে: সবাই একই List পায়, তাই একজন সেটি বদলালে সবার জন্যই বদলে যায়।

## Property ও Descriptor
<!-- id: descriptors-and-properties; level: advanced -->

`@property` হলো এমন Method, যা সাধারণ মানের মতো পড়া যায়। `@price.setter` দিয়ে নতুন মান রাখার আগে যাচাইও করা যায়।

এর পেছনে কাজ করে **Descriptor**। এটি Class-এর ভেতরের একটি Object, যা ঠিক করে দেয় ডটের পরে নাম লিখলে কী ঘটবে। `lamp.price` পড়তে গেলে Python Class-এর ভেতরে Descriptor-টি পায় এবং তার `__get__` চালায়। `lamp.price = 900` লিখলে চলে `__set__`। আর Class তৈরি হওয়ার সময় `__set_name__` চলে, যা Descriptor-কে তার নাম জানিয়ে দেয়।

Method-ও এভাবেই কাজ করে। Function-এর `__get__` তাকে Object-এর সঙ্গে বেঁধে দেয়, আর `self` আসে সেখান থেকেই।

একটি মানের জন্য `@property` যথেষ্ট। একই নিয়ম কয়েকটি মানে লাগলে Descriptor লিখুন।

<!-- example -->
### বাস্তব উদাহরণ: দুটি দামের জন্য একটিই নিয়ম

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

নিয়মটি লেখা হয়েছে একবার, কিন্তু পাহারা দিচ্ছে দুটি দামকেই, `__init__`-এর সময় এবং পরের প্রতিটি পরিবর্তনে। আসল সংখ্যাটি থাকে পণ্যের নিজের কাছে, তার `__dict__`-এ।

<!-- mistake -->
### সাধারণ ভুল: মানটি Descriptor-এর ভেতরে রাখা

`__set__`-এর ভেতরে `self.value = value` লিখলে দামটি জমা হয় Descriptor-এ। কিন্তু `price`-এর জন্য পুরো Class-এ Descriptor একটিই, তাই সব পণ্যে শেষ দামটিই দেখা যাবে। ওপরের মতো করে মানটি Object-এর ভেতরে রাখুন।

## Metaclass
<!-- id: metaclasses; level: advanced -->

Python-এ Class নিজেও একটি Object। `class Cash:` পেলে Python আগে ভেতরের লাইনগুলো চালায়, তারপর `type(name, parents, attributes)` ডেকে Class-টি তৈরি করে। একটি Class-এর Type-কে বলে তার **Metaclass**, আর সাধারণত সেটি হলো `type`।

নিজের Metaclass লেখা যায়, তবে বেশির ভাগ সময় আরও সহজ উপায় থাকে:

| যা করতে চান | যা ব্যবহার করবেন |
|---|---|
| একটি Class বদলানো | Class-এর Decorator, যেমন `@dataclass` |
| প্রতিটি নতুন Subclass-এর জন্য কিছু করা | `__init_subclass__` |
| Class নিজে কেমন আচরণ করবে তা বদলানো | Metaclass |

`Enum`-এর লাগে শেষেরটি। `Category` একটি Class, তবু `cli.py` ফাইলে `for category in Category` চলে। কাজটি করে তার Metaclass।

<!-- example -->
### বাস্তব উদাহরণ: নিজে থেকেই তালিকায় ঢোকা পেমেন্টের উপায়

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

প্রতিটি নতুন Subclass তৈরি হলে Python `__init_subclass__` চালায় এবং `name` মানটি পাঠিয়ে দেয়। পেমেন্টের নতুন কোনো উপায় যোগ করতে শুধু তার Class লিখলেই হয়, আলাদা করে তালিকায় তোলার কথা কাউকে মনে রাখতে হয় না।

<!-- mistake -->
### সাধারণ ভুল: শুরুতেই Metaclass লেখা

একটি Class-এর Metaclass থাকতে পারে একটিই। দুটি মূল Class-এর Metaclass আলাদা হলে Python `TypeError` দেয়, যেখানে "metaclass conflict" লেখা থাকে। কোনো Library নিজের Metaclass নিয়ে এলে এমনটি সহজেই ঘটে। `__init_subclass__`-এ এই সমস্যা নেই।
