export default {
  "virtual-environments": [
    {
      q: ["Which one do you commit to Git?", "কোনটি Git-এ জমা দেবেন?"],
      a: ["`requirements.txt`", "`.venv/`", ["Both", "দুটিই"]],
      why: ["The folder is large and works only on your computer. The list lets everyone install the same packages.", "ফোল্ডারটি বড় এবং শুধু আপনার কম্পিউটারেই চলে। তালিকা থাকলে সবাই একই প্যাকেজ ইনস্টল করতে পারে।"],
    },
    {
      q: ["Project A needs version 4 of a package, and project B needs version 5. What do you do?", "প্রকল্প A-র লাগে একটি Package-এর ৪ নম্বর সংস্করণ, আর প্রকল্প B-র লাগে ৫ নম্বর। কী করবেন?"],
      a: [["Give each project its own virtual environment", "প্রতিটি প্রকল্পের জন্য আলাদা Virtual Environment বানাবেন"], ["Keep only the newer version for both projects", "দুই প্রকল্পের জন্যই শুধু নতুন সংস্করণটি রাখবেন"], ["Reinstall the package before every start", "প্রতিবার চালানোর আগে Package আবার ইনস্টল করবেন"]],
      why: ["Each environment has its own packages, so the two versions never get in each other's way.", "প্রতিটি Environment-এর Package আলাদা, তাই দুই সংস্করণের মধ্যে কোনো বিরোধ হয় না।"],
    },
    {
      q: ["You created and activated a new environment, but a package from `requirements.txt` can't be imported. What did you forget?", "নতুন Environment তৈরি করে চালু করলেন, কিন্তু `requirements.txt`-এর একটি Package import করা যাচ্ছে না। কী করতে ভুলেছেন?"],
      a: [["To install the packages into it", "এর ভেতরে Package-গুলো ইনস্টল করতে"], ["To commit the `.venv` folder first", "আগে `.venv` ফোল্ডারটি Git-এ জমা দিতে"], ["To name the folder after the project", "প্রকল্পের নামে ফোল্ডারের নাম দিতে"]],
      why: ["A new environment starts without them. Run `python -m pip install -r requirements.txt` after activating it.", "নতুন Environment-এ শুরুতে এগুলো থাকে না। চালু করার পর `python -m pip install -r requirements.txt` লিখুন।"],
    },
  ],
  "modules-and-packages": [
    {
      q: ["You name your own file `csv.py`. What can go wrong?", "নিজের ফাইলের নাম দিলেন `csv.py`। কী সমস্যা হতে পারে?"],
      a: [["`import csv` loads your file instead of Python's", "`import csv` লিখলে Python-এর বদলে আপনার ফাইল আসে"], ["Python can't open the file", "Python ফাইলটি খুলতে পারে না"], ["Nothing", "কিছুই না"]],
      why: ["Python finds your file first. Choose a name that no standard module uses.", "Python আগে আপনার ফাইলটিই খুঁজে পায়। এমন নাম দিন, যা কোনো Standard Module-এর নয়।"],
    },
    {
      q: ["You type `python -m shop_manager`. Which file in the package starts the program?", "আপনি লিখলেন `python -m shop_manager`। Package-এর কোন ফাইল থেকে প্রোগ্রাম শুরু হবে?"],
      a: ["`__main__.py`", "`main.py`", "`shop_manager.py`"],
      why: ["With `-m` and the name of a package, Python looks for exactly this file name inside it.", "`-m`-এর পরে Package-এর নাম দিলে Python তার ভেতরে ঠিক এই নামের ফাইলটিই খোঁজে।"],
    },
    {
      q: ['A file calls `main()` only under `if __name__ == "__main__":`. Another file imports it. What happens to `main()`?', 'একটি ফাইলে `main()` ডাকা হয় শুধু `if __name__ == "__main__":`-এর ভেতরে। অন্য একটি ফাইল এটি import করল। `main()`-এর কী হবে?'],
      a: [["It isn't called during the import", "Import-এর সময় এটি চলবে না"], ["It is called once during the import", "Import-এর সময় একবার চলবে"], ["It is called each time a name is used", "প্রতিবার কোনো নাম ব্যবহার করলেই চলবে"]],
      why: ["When a file is imported, `__name__` holds the module's own name, so the condition is false.", "Import করা হলে `__name__`-এ থাকে Module-এর নিজের নাম, তাই শর্তটি মেলে না।"],
    },
  ],
  "type-hints": [
    {
      q: ["`def sell(count: int)` is called with a text. What does Python do?", "`def sell(count: int)`-কে একটি লেখা দিয়ে ডাকা হলো। Python কী করবে?"],
      a: [["It runs the function anyway", "তবু Function চালাবে"], ["It stops with a `TypeError` right away", "সঙ্গে সঙ্গে `TypeError` দেবে"], ["It turns the text into a number", "লেখাকে সংখ্যা বানাবে"]],
      why: ["Hints are for people and tools such as `mypy`. Python itself doesn't check them.", "Hint মানুষ ও `mypy`-র মতো টুলের জন্য। Python নিজে এগুলো যাচাই করে না।"],
    },
    {
      q: ["A function can be called with a month as text or without any month. Which hint fits?", "একটি Function-এ মাস লেখা হিসেবে দেওয়া যায়, আবার না দিলেও চলে। কোন Type Hint মানায়?"],
      a: ["`str | None`", "`str | int`", "`list[str]`"],
      why: ['`None` stands for "nothing". The hint reminds everyone to handle the missing month.', "`None` মানে কিছুই নেই। Type Hint-টি মনে করিয়ে দেয় যে মাস না থাকলে কী হবে, তা-ও ভাবতে হবে।"],
    },
    {
      q: ["What does `mypy` do that Python itself doesn't?", "`mypy` এমন কী করে, যা Python নিজে করে না?"],
      a: [["It checks your code against the hints", "Type Hint-এর সঙ্গে কোড মিলিয়ে দেখে"], ["It converts values to the hinted type", "মানগুলোকে Type Hint অনুযায়ী বদলে দেয়"], ["It makes functions with hints run faster", "Type Hint দেওয়া Function দ্রুত চালায়"]],
      why: ["It reads the code without running it and reports where a value doesn't fit.", "এটি কোড না চালিয়েই পড়ে এবং কোথায় মান মিলছে না তা জানায়।"],
    },
  ],
  "f-strings": [
    {
      q: ["What does `f\"{2400:,}\"` give?", "`f\"{2400:,}\"` লিখলে কী পাওয়া যায়?"],
      a: ["`2,400`", "`2400,`", "`{2400:,}`"],
      why: ["After the colon you say how the value looks. A comma separates the thousands.", "কোলনের পরে লেখা থাকে মানটি কেমন দেখাবে। কমা দিলে হাজারের ঘর আলাদা হয়।"],
    },
    {
      q: ['What does `f"{1250:,.2f}"` give?', '`f"{1250:,.2f}"` লিখলে কী পাওয়া যায়?'],
      a: ["`1,250.00`", "`1250.00`", "`1,250`"],
      why: ["The comma separates the thousands, and `.2f` always writes two digits after the point.", "কমা হাজারের ঘর আলাদা করে, আর `.2f` দশমিকের পরে সব সময় দুটি অঙ্ক লেখে।"],
    },
    {
      q: ["The screen shows `{item.name} sold` instead of the product's name. What is wrong?", "পর্দায় পণ্যের নামের বদলে `{item.name} sold` দেখা যাচ্ছে। ভুলটি কোথায়?"],
      a: [["The `f` before the string is missing", "String-এর আগে `f` লেখা হয়নি"], ["The product has an empty name", "পণ্যটির নাম ফাঁকা রাখা হয়েছে"], ["The `{}` should be round brackets", "`{}`-এর বদলে গোল বন্ধনী লাগত"]],
      why: ["Without the `f`, it is an ordinary string, and Python prints the braces as they are.", "`f` না থাকলে এটি সাধারণ String, তাই Python বন্ধনীসহ হুবহু লেখাটিই দেখায়।"],
    },
  ],
  collections: [
    {
      q: ["You need each area only once, and the order doesn't matter. Which one fits?", "প্রতিটি এলাকা একবারই দরকার, ক্রম গুরুত্বপূর্ণ নয়। কোনটি মানায়?"],
      a: ["`set`", "`list`", "`tuple`"],
      why: ["A `set` keeps only unique values.", "`set`-এ একই মান দুবার থাকে না।"],
    },
    {
      q: ['`stock = {"lamp": 3}`. What does `stock.get("fan")` give?', '`stock = {"lamp": 3}` লেখা আছে। `stock.get("fan")` কী দেবে?'],
      a: ["`None`", "`0`", "`KeyError`"],
      why: ['`get` returns `None` for a missing key. Only `stock["fan"]` would raise an error.', 'Key না থাকলে `get` দেয় `None`। ত্রুটি হতো শুধু `stock["fan"]` লিখলে।'],
    },
    {
      q: ["Why is `defaultdict(Decimal)` handy when you add up totals?", "যোগফল বের করার সময় `defaultdict(Decimal)` সুবিধাজনক কেন?"],
      a: [["Every new key starts at zero", "প্রতিটি নতুন Key শূন্য থেকে শুরু হয়"], ["It sorts the totals by size", "যোগফলগুলো বড় থেকে ছোট সাজায়"], ["It rounds every total for you", "প্রতিটি যোগফল নিজেই Round করে"]],
      why: ["With an ordinary `dict`, the first `+=` for a new key would raise a `KeyError`.", "সাধারণ `dict`-এ নতুন Key-তে প্রথমবার `+=` লিখলেই `KeyError` হতো।"],
    },
  ],
  comprehensions: [
    {
      q: ["What does `[n for n in [1, 2, 3] if n > 1]` give?", "`[n for n in [1, 2, 3] if n > 1]` লিখলে কী পাওয়া যায়?"],
      a: ["`[2, 3]`", "`[1]`", "`[False, True, True]`"],
      why: ["The condition at the end decides which items are kept.", "শেষের শর্তটি ঠিক করে, কোনগুলো থাকবে।"],
    },
    {
      q: ['`stock = {"pen": 5, "cup": 0}`. What does `[name for name, count in stock.items() if count == 0]` give?', '`stock = {"pen": 5, "cup": 0}` লেখা আছে। `[name for name, count in stock.items() if count == 0]` কী দেবে?'],
      a: ['`["cup"]`', '`["pen"]`', "`[0]`"],
      why: ["The condition keeps only products with a count of zero, and the first word says to take the name.", "শর্তটি শুধু শূন্য পরিমাণের পণ্য রাখে, আর প্রথম শব্দটি বলে দেয় যে নামটি নিতে হবে।"],
    },
    {
      q: ["When is an ordinary `for` loop better than a comprehension?", "কখন Comprehension-এর চেয়ে সাধারণ `for` Loop ভালো?"],
      a: [["When the line needs two loops and many conditions", "এক লাইনে দুটি Loop ও অনেক শর্ত লাগলে"], ["When you want the result as a new list", "ফলাফল নতুন একটি তালিকা হিসেবে চাইলে"], ["When the list holds only a few short items", "তালিকায় অল্প কয়েকটি ছোট তথ্য থাকলে"]],
      why: ["A comprehension should be clear at a glance. If it isn't, a loop is easier to read and change.", "Comprehension একবার দেখেই বোঝা যাওয়া উচিত। তা না হলে Loop পড়া ও বদলানো সহজ।"],
    },
  ],
  "exception-handling": [
    {
      q: ["Which part runs only when there was no error?", "কোনো ত্রুটি না হলে তবেই কোন অংশটি চলে?"],
      a: ["`else`", "`finally`", "`except`"],
      why: ["`finally` runs in both cases, and `except` only after an error.", "`finally` দুই ক্ষেত্রেই চলে, আর `except` চলে শুধু ত্রুটি হলে।"],
    },
    {
      q: ['`try` runs `int("ten")`, `except ValueError` prints A, `else` prints B and `finally` prints C. What do you see?', '`try`-এ চলে `int("ten")`, `except ValueError` লেখে A, `else` লেখে B আর `finally` লেখে C। কী দেখা যাবে?'],
      a: [["A and C", "A ও C"], ["B and C", "B ও C"], ["Only A", "শুধু A"]],
      why: ["The text isn't a number, so `except` runs and `else` is skipped. `finally` runs in any case.", "লেখাটি সংখ্যা নয়, তাই `except` চলে আর `else` বাদ পড়ে। `finally` সব অবস্থাতেই চলে।"],
    },
    {
      q: ["Why is a bare `except:` a bad idea?", "শুধু `except:` লেখা ভালো নয় কেন?"],
      a: [["It also hides mistakes in your own code", "নিজের কোডের ভুলও চাপা পড়ে যায়"], ["It catches only the very first error", "শুধু একেবারে প্রথম ত্রুটিটি ধরে"], ["It makes the program stop at once", "প্রোগ্রাম সঙ্গে সঙ্গে থেমে যায়"]],
      why: ["It catches everything, even `Ctrl+C`. Name the error you expect, such as `except FileNotFoundError:`.", "এটি সবকিছু ধরে ফেলে, এমনকি `Ctrl+C`-ও। যে ত্রুটি হতে পারে তার নাম লিখুন, যেমন `except FileNotFoundError:`।"],
    },
  ],
  "json-and-csv-files": [
    {
      q: ["Bangla text turns into strange characters on Windows. What did you forget?", "Windows-এ বাংলা লেখা এলোমেলো চিহ্ন হয়ে গেছে। কী লিখতে ভুলেছেন?"],
      a: ['`encoding="utf-8"`', '`newline=""`', "`import json`"],
      why: ["Windows may use an older encoding. Always write the encoding when you open a file.", "Windows পুরোনো Encoding ব্যবহার করতে পারে। ফাইল খোলার সময় সব সময় Encoding লিখুন।"],
    },
    {
      q: ["A colleague wants to open this month's expenses in Excel. Which format do you choose?", "একজন সহকর্মী এই মাসের খরচ Excel-এ খুলতে চান। কোন ধরনের ফাইল দেবেন?"],
      a: ["CSV", "JSON", "TXT"],
      why: ["CSV is a simple table that Excel opens as rows and columns. JSON suits a program's own nested data.", "CSV একটি সাধারণ ছক, যা Excel-এ সারি ও কলাম হয়ে খোলে। প্রোগ্রামের নিজস্ব তথ্যের জন্য JSON ভালো।"],
    },
    {
      q: ["What is the difference between `json.loads` and `json.dumps`?", "`json.loads` ও `json.dumps`-এর পার্থক্য কী?"],
      a: [["`loads` turns text into Python data, `dumps` turns data into text", "`loads` লেখাকে Python-এর তথ্য বানায়, `dumps` তথ্যকে লেখা বানায়"], ["`loads` turns Python data into text, `dumps` turns text into data", "`loads` Python-এর তথ্যকে লেখা বানায়, `dumps` লেখাকে তথ্য বানায়"], ["`loads` works only with lists, `dumps` works only with dicts", "`loads` শুধু List-এ কাজ করে, `dumps` শুধু Dict-এ কাজ করে"]],
      why: ["You need the first one when you read data, and the second one when you store or send it.", "তথ্য পড়ার সময় প্রথমটি লাগে, আর জমা রাখা বা পাঠানোর সময় দ্বিতীয়টি।"],
    },
  ],
  "args-and-kwargs": [
    {
      q: ["In `def save(*args)`, what is `args`?", "`def save(*args)`-এ `args` কী?"],
      a: [["A tuple of the values", "মানগুলোর একটি tuple"], ["A dict of names and values", "নাম ও মানের একটি dict"], ["The first value", "প্রথম মানটি"]],
      why: ["`*args` collects positional values. Named values go into the dict of `**kwargs`.", "`*args` ক্রম অনুযায়ী দেওয়া মান জমা করে। নামসহ মান যায় `**kwargs`-এর dict-এ।"],
    },
    {
      q: ['`def show(*args, **kwargs)` is called as `show(1, 2, color="red")`. What is `kwargs`?', '`def show(*args, **kwargs)`-কে ডাকা হলো `show(1, 2, color="red")` লিখে। `kwargs` কী হবে?'],
      a: ['`{"color": "red"}`', '`(1, 2, "red")`', '`["color", "red"]`'],
      why: ["Named values go into a dict. The two values without a name are in `args`, as a tuple.", "নামসহ দেওয়া মান Dict-এ জমা হয়। নাম ছাড়া মান দুটি Tuple হয়ে `args`-এ থাকে।"],
    },
    {
      q: ["You know the parameters, but you write `def add_expense(**kwargs)`. What is the disadvantage?", "Parameter-গুলো জানা, তবু লিখলেন `def add_expense(**kwargs)`। অসুবিধা কী?"],
      a: [["A misspelled name goes unnoticed", "নামের বানান ভুল হলেও ধরা পড়ে না"], ["Python allows only two named values", "Python মাত্র দুটি নামসহ মান নেয়"], ["The names are changed to numbers", "নামগুলো বদলে সংখ্যা হয়ে যায়"]],
      why: ["The first line also hides what the function needs. Write the parameters out when you know them.", "Function-টির কী কী লাগবে, প্রথম লাইন দেখে তা-ও বোঝা যায় না। জানা থাকলে Parameter-গুলো স্পষ্ট করে লিখুন।"],
    },
  ],
  "oop-and-dataclass": [
    {
      q: ["How do you give a dataclass an empty list as a default?", "Dataclass-এ শুরুতে ফাঁকা তালিকা দেবেন কীভাবে?"],
      a: ["`field(default_factory=list)`", "`notes: list = []`", "`notes: list = None`"],
      why: ["The factory makes a new list for each object. Python refuses `[]`, because all objects would share it.", "Factory প্রতিটি Object-এর জন্য নতুন তালিকা বানায়। `[]` লিখলে সবাই একই তালিকা পেত, তাই Python তা নেয় না।"],
    },
    {
      q: ["`StockItem` has `@property` above `def value(self)`. How do you read it from `item`?", "`StockItem`-এ `def value(self)`-এর ওপরে `@property` আছে। `item` থেকে এটি কীভাবে পড়বেন?"],
      a: ["`item.value`", "`item.value()`", '`item["value"]`'],
      why: ["A property is a method that you read like an ordinary value, so you leave out the `()`.", "Property এমন Method, যা সাধারণ মানের মতো পড়া যায়, তাই `()` লাগে না।"],
    },
    {
      q: ["What is the difference between `frozen=True` and `slots=True`?", "`frozen=True` ও `slots=True`-এর পার্থক্য কী?"],
      a: [["`frozen` forbids changes, `slots` saves memory", "`frozen` বদলাতে দেয় না, `slots` মেমোরি বাঁচায়"], ["`frozen` saves memory, `slots` forbids changes", "`frozen` মেমোরি বাঁচায়, `slots` বদলাতে দেয় না"], ["`frozen` is for numbers, `slots` is for text", "`frozen` সংখ্যার জন্য, `slots` লেখার জন্য"]],
      why: ["With `slots=True`, you can still change the known attributes, but you can't add unknown ones.", "`slots=True` থাকলে চেনা নামগুলোর মান বদলানো যায়, তবে অচেনা কোনো নাম যোগ করা যায় না।"],
    },
  ],
  "context-managers": [
    {
      q: ["An error happens inside `with open(...) as file:`. What happens to the file?", "`with open(...) as file:`-এর ভেতরে ত্রুটি হলো। ফাইলটির কী হবে?"],
      a: [["It is closed", "বন্ধ হয়ে যাবে"], ["It stays open", "খোলাই থাকবে"], ["It is deleted", "মুছে যাবে"]],
      why: ["`with` always cleans up, also after an error.", "`with` সব সময় গুছিয়ে দেয়, ত্রুটি হলেও।"],
    },
    {
      q: ["In your own `@contextmanager` function, when does the code before `yield` run?", "নিজের বানানো `@contextmanager` Function-এ `yield`-এর আগের কোড কখন চলে?"],
      a: [["When the `with` block begins", "`with`-এর অংশ শুরু হওয়ার সময়"], ["When the `with` block is over", "`with`-এর অংশ শেষ হওয়ার পরে"], ["Only when an error happens", "শুধু কোনো ত্রুটি হলে"]],
      why: ["The code before `yield` prepares. Then your block runs, and the code after `yield` finishes the work.", "`yield`-এর আগের কোড প্রস্তুতি নেয়। তারপর আপনার অংশ চলে, আর `yield`-এর পরের কোড কাজ শেষ করে।"],
    },
    {
      q: ["Your context manager must close a connection even after an error. Where does the closing code go?", "ত্রুটি হলেও আপনার Context Manager-কে সংযোগ বন্ধ করতেই হবে। বন্ধ করার কোড কোথায় লিখবেন?"],
      a: [["In `finally`, with `yield` inside `try`", "`finally`-তে, আর `yield` থাকবে `try`-এর ভেতরে"], ["On the line after `yield`, without `try`", "`yield`-এর পরের লাইনে, `try` ছাড়াই"], ["On the line before `yield`, inside `try`", "`yield`-এর আগের লাইনে, `try`-এর ভেতরে"]],
      why: ["The error appears at `yield`, so the lines after it are skipped. Only `finally` runs in every case.", "ত্রুটিটি দেখা দেয় `yield`-এর জায়গায়, তাই পরের লাইনগুলো বাদ পড়ে। সব অবস্থায় চলে শুধু `finally`।"],
    },
  ],
  "custom-exceptions": [
    {
      q: ["Why do all exceptions of the shop have the same parent `ShopError`?", "দোকানের সব Exception-এর Parent একই `ShopError` কেন?"],
      a: [["You can catch every expected problem in one place", "সব প্রত্যাশিত সমস্যা এক জায়গায় ধরা যায়"], ["Python needs it", "Python-এর এটি লাগে"], ["It hides bugs", "এতে কোডের ভুল ঢাকা থাকে"]],
      why: ["Real bugs aren't `ShopError`s, so they stay visible.", "কোডের আসল ভুল `ShopError` নয়, তাই সেগুলো চোখে পড়ে।"],
    },
    {
      q: ["`OutOfStockError` extends `ShopError`. Which line catches it?", "`OutOfStockError` তৈরি হয়েছে `ShopError` থেকে। কোন লাইনটি এটি ধরবে?"],
      a: ["`except ShopError:`", "`except ValueError:`", "`except KeyError:`"],
      why: ["`except` catches the named exception and everything that extends it.", "`except` যে Exception-এর নাম পায় সেটি ধরে, আর তা থেকে তৈরি সবগুলোও ধরে।"],
    },
    {
      q: ["What does `from error` do in `raise StorageError(...) from error`?", "`raise StorageError(...) from error`-এ `from error` কী করে?"],
      a: [["It keeps the original cause in the report", "মূল কারণটি ত্রুটির বিবরণে রেখে দেয়"], ["It hides the original cause from the report", "মূল কারণটি ত্রুটির বিবরণ থেকে লুকায়"], ["It lets the program go on after the error", "ত্রুটির পরেও প্রোগ্রাম চালিয়ে যায়"]],
      why: ["You then see both errors, so you find the real problem much faster.", "তখন দুটি ত্রুটিই দেখা যায়, তাই আসল সমস্যা অনেক তাড়াতাড়ি পাওয়া যায়।"],
    },
  ],
  decorators: [
    {
      q: ["What does `@log_duration` above a function mean?", "Function-এর ওপরে `@log_duration` লিখলে কী বোঝায়?"],
      a: [["The function is wrapped by `log_duration`", "`log_duration` Function-টিকে মুড়ে দেয়"], ["The function runs right away", "Function-টি তখনই চলে"], ["It is only a comment", "এটি শুধু একটি মন্তব্য"]],
      why: ["It is the same as `load = log_duration(load)`.", "এটি `load = log_duration(load)` লেখার সমান।"],
    },
    {
      q: ["`@log_duration` stands above `def load_records(path)`. What runs first when you call `load_records(path)`?", "`def load_records(path)`-এর ওপরে `@log_duration` আছে। `load_records(path)` ডাকলে প্রথমে কী চলে?"],
      a: [["The `wrapper`, which calls the original", "`wrapper`, যা মূল Function-টিকে ডাকে"], ["The original, and `wrapper` never runs", "মূল Function, আর `wrapper` কখনো চলে না"], ["Both of them at exactly the same time", "দুটিই ঠিক একই সময়ে চলে"]],
      why: ["The name now belongs to `wrapper`. It starts the clock and passes your arguments on.", "নামটি এখন `wrapper`-এর। সে সময় মাপা শুরু করে এবং আপনার Argument-গুলো মূল Function-কে দেয়।"],
    },
    {
      q: ["The decorator has no `@wraps(function)`. What does `load_records.__name__` give?", "Decorator-এ `@wraps(function)` নেই। `load_records.__name__` কী দেবে?"],
      a: ['`"wrapper"`', '`"load_records"`', '`"log_duration"`'],
      why: ["The name now points to the inner function. `@wraps` copies the original name and description to it.", "নামটি এখন ভেতরের Function-কে বোঝায়। `@wraps` তাতে মূল নাম ও বিবরণ বসিয়ে দেয়।"],
    },
  ],
  generators: [
    {
      q: ["You loop over the same generator twice. What does the second loop get?", "একই Generator-এর ওপর দুবার লুপ চালালেন। দ্বিতীয়বার কী পাবেন?"],
      a: [["Nothing", "কিছুই না"], ["The same values", "একই মানগুলো"], ["An error", "একটি ত্রুটি"]],
      why: ["A generator can be read only once, and Python says nothing about it.", "Generator একবারই পড়া যায়, আর Python এ নিয়ে কিছু জানায় না।"],
    },
    {
      q: ["The function `numbers()` contains two lines: `yield 1` and `yield 2`. What does `list(numbers())` give?", "`numbers()` Function-এ দুটি লাইন আছে: `yield 1` ও `yield 2`। `list(numbers())` কী দেবে?"],
      a: ["`[1, 2]`", "`[1]`", "`[2]`"],
      why: ["`yield` hands over a value and pauses. Unlike `return`, it doesn't end the function.", "`yield` একটি মান দিয়ে থেমে থাকে। `return`-এর মতো Function শেষ করে দেয় না।"],
    },
    {
      q: ["Why does a generator suit a CSV file with a million rows?", "দশ লাখ সারির CSV ফাইলের জন্য Generator উপযোগী কেন?"],
      a: [["It doesn't load all rows into memory at once", "সব সারি একসঙ্গে মেমোরিতে আনে না"], ["It sorts all rows before it hands them over", "দেওয়ার আগে সব সারি সাজিয়ে নেয়"], ["It leaves out the rows that have mistakes", "ভুল থাকা সারিগুলো নিজেই বাদ দেয়"]],
      why: ["It reads a row, hands it over and waits until you ask for the next one.", "এটি একটি সারি পড়ে, সেটি দেয় এবং আপনি পরেরটি না চাওয়া পর্যন্ত অপেক্ষা করে।"],
    },
  ],
  decimal: [
    {
      q: ["How do you create an exact 0.1?", "নির্ভুল 0.1 তৈরি করবেন কীভাবে?"],
      a: ['`Decimal("0.1")`', "`Decimal(0.1)`", "`float(0.1)`"],
      why: ["`Decimal(0.1)` copies the small error of the float. Text has no such error.", "`Decimal(0.1)` লিখলে float-এর ছোট ভুলটিও চলে আসে। লেখা থেকে নিলে তা হয় না।"],
    },
    {
      q: ['What does `Decimal("12.346").quantize(Decimal("0.01"))` give?', '`Decimal("12.346").quantize(Decimal("0.01"))` লিখলে কী পাওয়া যায়?'],
      a: ['`Decimal("12.35")`', '`Decimal("12.34")`', '`Decimal("12.3")`'],
      why: ["`quantize` rounds to two decimal places here. The third digit is a 6, so the second one goes up.", "`quantize` এখানে দশমিকের পর দুই ঘর রাখে। তৃতীয় অঙ্কটি ৬, তাই দ্বিতীয়টি এক বেড়ে যায়।"],
    },
    {
      q: ["Why is `0.1 + 0.2 == 0.3` false in Python?", "Python-এ `0.1 + 0.2 == 0.3` মেলে না কেন?"],
      a: [["A `float` can't store these numbers exactly", "`float` এই সংখ্যাগুলো হুবহু রাখতে পারে না"], ["Python rounds every sum to a whole number", "Python প্রতিটি যোগফলকে পূর্ণ সংখ্যা বানায়"], ["`==` works only with whole numbers and text", "`==` শুধু পূর্ণ সংখ্যা ও লেখায় কাজ করে"]],
      why: ["Computers store a `float` in binary, so tiny errors appear. `Decimal` counts the way we do on paper.", "কম্পিউটার `float` রাখে বাইনারি পদ্ধতিতে, তাই ছোট ভুল হয়। `Decimal` হিসাব করে খাতা-কলমের নিয়মে।"],
    },
  ],
  logging: [
    {
      q: ["The level is `WARNING`. Which message is shown?", "Level দেওয়া আছে `WARNING`। কোন বার্তা দেখা যাবে?"],
      a: ["`log.error(...)`", "`log.info(...)`", "`log.debug(...)`"],
      why: ["You see messages of that level and above. `ERROR` is above `WARNING`.", "ওই Level ও তার ওপরের বার্তা দেখা যায়। `ERROR` হলো `WARNING`-এর ওপরে।"],
    },
    {
      q: ["The price list can't be reached, so the program uses yesterday's prices and goes on. Which level fits?", "দামের তালিকা পাওয়া যাচ্ছে না, তাই প্রোগ্রাম গতকালের দাম দিয়ে চলছে। কোন Level মানায়?"],
      a: ["`WARNING`", "`DEBUG`", "`INFO`"],
      why: ["Something unexpected happened, but the program can continue. That is what `WARNING` is for.", "অপ্রত্যাশিত কিছু ঘটেছে, তবে প্রোগ্রাম চলতে পারছে। `WARNING` ঠিক এমন অবস্থার জন্যই।"],
    },
    {
      q: ["Which of these must never appear in a log?", "এগুলোর মধ্যে কোনটি কখনো Log-এ থাকা চলবে না?"],
      a: [["A customer's card number", "ক্রেতার কার্ডের নম্বর"], ["The duration of a step", "একটি ধাপে কত সময় লাগল"], ["The name of a missing file", "যে ফাইল পাওয়া যায়নি তার নাম"]],
      why: ["Logs are kept for a long time and read by several people, so private data doesn't belong there.", "Log অনেক দিন জমা থাকে এবং একাধিক মানুষ পড়েন, তাই গোপন তথ্য সেখানে রাখা যায় না।"],
    },
  ],
  asyncio: [
    {
      q: ["One line says `await ask(\"A\")`, the next one `await ask(\"B\")`. Each call takes one second. How long do both take?", "এক লাইনে আছে `await ask(\"A\")`, পরের লাইনে `await ask(\"B\")`। প্রতিটিতে এক সেকেন্ড লাগে। দুটিতে মোট কত সময় লাগবে?"],
      a: [["Two seconds", "দুই সেকেন্ড"], ["One second", "এক সেকেন্ড"], ["Half a second", "আধা সেকেন্ড"]],
      why: ["The second call starts only when the first one has finished. In a `TaskGroup`, both would wait at the same time.", "প্রথমটি শেষ হলে তবেই দ্বিতীয়টি শুরু হয়। `TaskGroup`-এ রাখলে দুটি একই সময়ে অপেক্ষা করত।"],
    },
    {
      q: ["A program works out a sales forecast in plain Python code for minutes. What lets it use several processor cores?", "একটি প্রোগ্রাম সাধারণ Python কোড দিয়ে কয়েক মিনিট ধরে বিক্রির পূর্বাভাস হিসাব করে। প্রসেসরের একাধিক Core কাজে লাগাবেন কী দিয়ে?"],
      a: [["Several processes", "একাধিক Process"], ["Several threads", "একাধিক Thread"], ["Several coroutines", "একাধিক Coroutine"]],
      why: ["Because of the GIL, only one thread runs Python code at a time. Each process has its own Python.", "GIL-এর কারণে একবারে একটি Thread-ই Python কোড চালায়। প্রতিটি Process-এর নিজের আলাদা Python থাকে।"],
    },
    {
      q: ["Three tasks run in a `TaskGroup`, and one raises an error. What happens to the other two?", "একটি `TaskGroup`-এ তিনটি কাজ চলছে, একটিতে ত্রুটি হলো। বাকি দুটির কী হবে?"],
      a: [["They are cancelled", "বাতিল হয়ে যাবে"], ["They run to the end", "শেষ পর্যন্ত চলবে"], ["They start again", "আবার শুরু হবে"]],
      why: ["The group gives up as a whole and reports the error. With `asyncio.gather`, the other two would go on.", "পুরো দলটিই থেমে যায় এবং ত্রুটিটি জানায়। `asyncio.gather` হলে বাকি দুটি চলতে থাকত।"],
    },
  ],
  "protocols-and-generics": [
    {
      q: ["`HasValue` is a Protocol with one property, `value`. What does your class `GiftCard` need so that it fits?", "`HasValue` একটি Protocol, যাতে শুধু `value` আছে। আপনার `GiftCard` Class-কে মানিয়ে যেতে কী লাগবে?"],
      a: [["A `value` of the right type", "সঠিক Type-এর একটি `value`"], ["`HasValue` as its parent class", "মূল Class হিসেবে `HasValue`"], ["An entry in the settings of `mypy`", "`mypy`-র সেটিংয়ে একটি লাইন"]],
      why: ["A Protocol looks only at what the class has. The class doesn't even have to know about it.", "Protocol শুধু দেখে Class-টিতে কী আছে। Class-এর তা জানারও দরকার নেই।"],
    },
    {
      q: ["`def first(items: list[Item]) -> Item` uses a `TypeVar`. You pass a `list[Expense]`. Which type does your editor show for the result?", "`def first(items: list[Item]) -> Item` লেখায় `TypeVar` আছে। আপনি দিলেন `list[Expense]`। Editor ফলাফলের Type কী দেখাবে?"],
      a: ["`Expense`", "`object`", "`list[Expense]`"],
      why: ["`Item` stands for the type that you pass, so the same type comes back.", "আপনি যে Type দেন, `Item` তারই জায়গা ধরে রাখে। তাই ফেরতও আসে সেই Type।"],
    },
    {
      q: ["`isinstance(card, HasValue)` raises a `TypeError`. What is missing above the Protocol?", "`isinstance(card, HasValue)` লিখলে `TypeError` হয়। Protocol-এর ওপরে কী লেখা নেই?"],
      a: ["`@runtime_checkable`", "`@dataclass`", "`@property`"],
      why: ["With it, Python can look for the names. It still doesn't check their types.", "এটি থাকলে Python নামগুলো খুঁজে দেখতে পারে। তবে সেগুলোর Type তখনো মেলায় না।"],
    },
  ],
  "caching-with-functools": [
    {
      q: ["`@cache` stands above `stock_of(name)`. After a sale, the page still shows the old number. Why?", "`stock_of(name)`-এর ওপরে `@cache` আছে। বিক্রির পরও পাতায় আগের সংখ্যাটি দেখা যাচ্ছে। কেন?"],
      a: [["The function didn't run again", "Function-টি আর চলেনি"], ["`@cache` can't keep numbers", "`@cache` সংখ্যা রাখতে পারে না"], ["The cache has no `maxsize`", "Cache-এর `maxsize` ঠিক করা নেই"]],
      why: ["The argument is the same, so Python hands out the kept result. Don't cache values that change.", "Argument একই, তাই Python জমা রাখা ফলাফলটিই দেয়। যে মান বদলায়, তা Cache-এ রাখবেন না।"],
    },
    {
      q: ["`total` has `@lru_cache`. Which call raises a `TypeError`?", "`total`-এর ওপরে `@lru_cache` আছে। কোনভাবে ডাকলে `TypeError` হবে?"],
      a: ["`total([100, 250])`", "`total((100, 250))`", "`total(\"100, 250\")`"],
      why: ["Arguments must be hashable. A list can change, so it isn't. A tuple is fine.", "Argument Hashable হতে হবে। List বদলানো যায়, তাই সেটি Hashable নয়। Tuple দিলে সমস্যা নেই।"],
    },
    {
      q: ["`to_dhaka = partial(delivery_charge, \"Dhaka\")`. Which call does `to_dhaka(2)` stand for?", "`to_dhaka = partial(delivery_charge, \"Dhaka\")` লেখা আছে। `to_dhaka(2)` আসলে কোনটি চালায়?"],
      a: ["`delivery_charge(\"Dhaka\", 2)`", "`delivery_charge(2, \"Dhaka\")`", "`delivery_charge(\"Dhaka\") * 2`"],
      why: ["`partial` keeps the first argument and puts the new ones after it.", "`partial` প্রথম Argument-টি মনে রাখে, আর নতুনগুলো তার পরে বসায়।"],
    },
  ],
  "descriptors-and-properties": [
    {
      q: ["The setter of the property `price` contains `self.price = value`. What happens when you set a price?", "`price` Property-র Setter-এর ভেতরে লেখা আছে `self.price = value`। দাম বসালে কী হবে?"],
      a: [["The setter calls itself without end", "Setter নিজেকেই ডাকতে থাকবে"], ["The price is saved as usual", "দাম ঠিকমতো জমা হবে"], ["The old price stays without an error", "কোনো ত্রুটি ছাড়াই আগের দাম থেকে যাবে"]],
      why: ["Python stops it with a `RecursionError`. Save the value under another name, such as `self._price`.", "শেষে Python `RecursionError` দিয়ে থামায়। মানটি অন্য নামে রাখুন, যেমন `self._price`।"],
    },
    {
      q: ["A descriptor saves the price with `self.value = value`. You create a lamp for ৳900 and then a rug for ৳2,400. What does `lamp.price` show?", "একটি Descriptor দাম জমা রাখে `self.value = value` লিখে। আগে ৳900 দামের বাতি, পরে ৳2,400 দামের কার্পেট তৈরি করলেন। `lamp.price` কত দেখাবে?"],
      a: ["`2400`", "`900`", "`None`"],
      why: ["Both products share one descriptor, so the last price wins. Save the value in the product.", "দুটি পণ্যের Descriptor একটিই, তাই শেষ দামটিই থেকে যায়। মানটি পণ্যের ভেতরে রাখুন।"],
    },
    {
      q: ["Your class needs one `profit`, worked out from the price and the cost. What do you write?", "আপনার Class-এ একটি `profit` দরকার, যা দাম ও খরচ থেকে হিসাব হবে। কী লিখবেন?"],
      a: [["A `@property`", "`@property`"], ["A descriptor class", "Descriptor-এর একটি Class"], ["A metaclass", "Metaclass"]],
      why: ["A property is enough for one value. Your own descriptor pays off when several attributes share a rule.", "একটি মানের জন্য Property-ই যথেষ্ট। কয়েকটি মানের নিয়ম একই হলে তবেই নিজের Descriptor কাজে লাগে।"],
    },
  ],
  metaclasses: [
    {
      q: ["`Cash` is a normal class. What does `type(Cash)` give?", "`Cash` একটি সাধারণ Class। `type(Cash)` লিখলে কী পাওয়া যায়?"],
      a: ["`type`", "`Cash`", "`object`"],
      why: ["A class is an object as well, and `type` made it. `type(Cash())` would give `Cash`.", "Class-ও একটি Object, আর সেটি তৈরি করেছে `type`। `type(Cash())` লিখলে পাওয়া যেত `Cash`।"],
    },
    {
      q: ["Every new subclass of `Payment` should be added to a dict. Which one is the easiest?", "`Payment`-এর প্রতিটি নতুন Subclass একটি Dict-এ যোগ করতে চান। সবচেয়ে সহজ কোনটি?"],
      a: ["`__init_subclass__`", "`__init__`", ["A metaclass", "Metaclass"]],
      why: ["Python calls it for each new subclass. `__init__` runs only when somebody creates an object.", "প্রতিটি নতুন Subclass-এর জন্য Python এটি চালায়। `__init__` চলে শুধু Object তৈরি করলে।"],
    },
    {
      q: ["`class Shop(Base, Plugin):` fails with \"metaclass conflict\". What is the reason?", "`class Shop(Base, Plugin):` লিখলে \"metaclass conflict\" ত্রুটি আসে। কারণ কী?"],
      a: [["The parents have different metaclasses", "মূল Class দুটির Metaclass আলাদা"], ["The parents have a method with the same name", "মূল Class দুটিতে একই নামের Method আছে"], ["A class can have only one parent", "একটি Class-এর মূল Class একটিই হতে পারে"]],
      why: ["The new class can have only one metaclass, and Python can't choose between the two.", "নতুন Class-এর Metaclass হতে পারে একটিই, আর দুটির মধ্যে কোনটি নেবে Python তা ঠিক করতে পারে না।"],
    },
  ],
};
