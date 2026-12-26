export default {
  "virtual-environments": {
    q: ["Which one do you commit to Git?", "কোনটি Git-এ জমা দেবেন?"],
    a: ["`requirements.txt`", "`.venv/`", ["Both", "দুটিই"]],
    why: ["The folder is large and works only on your computer. The list lets everyone install the same packages.", "ফোল্ডারটি বড় এবং শুধু আপনার কম্পিউটারেই চলে। তালিকা থাকলে সবাই একই প্যাকেজ ইনস্টল করতে পারে।"],
  },
  "modules-and-packages": {
    q: ["You name your own file `csv.py`. What can go wrong?", "নিজের ফাইলের নাম দিলেন `csv.py`। কী সমস্যা হতে পারে?"],
    a: [["`import csv` loads your file instead of Python's", "`import csv` লিখলে Python-এর বদলে আপনার ফাইল আসে"], ["Python can't open the file", "Python ফাইলটি খুলতে পারে না"], ["Nothing", "কিছুই না"]],
    why: ["Python finds your file first. Choose a name that no standard module uses.", "Python আগে আপনার ফাইলটিই খুঁজে পায়। এমন নাম দিন, যা কোনো Standard Module-এর নয়।"],
  },
  "type-hints": {
    q: ["`def sell(count: int)` is called with a text. What does Python do?", "`def sell(count: int)`-কে একটি লেখা দিয়ে ডাকা হলো। Python কী করবে?"],
    a: [["It runs the function anyway", "তবু Function চালাবে"], ["It stops with a `TypeError` right away", "সঙ্গে সঙ্গে `TypeError` দেবে"], ["It turns the text into a number", "লেখাকে সংখ্যা বানাবে"]],
    why: ["Hints are for people and tools such as `mypy`. Python itself doesn't check them.", "Hint মানুষ ও `mypy`-র মতো টুলের জন্য। Python নিজে এগুলো যাচাই করে না।"],
  },
  "f-strings": {
    q: ["What does `f\"{2400:,}\"` give?", "`f\"{2400:,}\"` লিখলে কী পাওয়া যায়?"],
    a: ["`2,400`", "`2400,`", "`{2400:,}`"],
    why: ["After the colon you say how the value looks. A comma separates the thousands.", "কোলনের পরে লেখা থাকে মানটি কেমন দেখাবে। কমা দিলে হাজারের ঘর আলাদা হয়।"],
  },
  collections: {
    q: ["You need each area only once, and the order doesn't matter. Which one fits?", "প্রতিটি এলাকা একবারই দরকার, ক্রম গুরুত্বপূর্ণ নয়। কোনটি মানায়?"],
    a: ["`set`", "`list`", "`tuple`"],
    why: ["A `set` keeps only unique values.", "`set`-এ একই মান দুবার থাকে না।"],
  },
  comprehensions: {
    q: ["What does `[n for n in [1, 2, 3] if n > 1]` give?", "`[n for n in [1, 2, 3] if n > 1]` লিখলে কী পাওয়া যায়?"],
    a: ["`[2, 3]`", "`[1]`", "`[False, True, True]`"],
    why: ["The condition at the end decides which items are kept.", "শেষের শর্তটি ঠিক করে, কোনগুলো থাকবে।"],
  },
  "exception-handling": {
    q: ["Which part runs only when there was no error?", "কোনো ত্রুটি না হলে তবেই কোন অংশটি চলে?"],
    a: ["`else`", "`finally`", "`except`"],
    why: ["`finally` runs in both cases, and `except` only after an error.", "`finally` দুই ক্ষেত্রেই চলে, আর `except` চলে শুধু ত্রুটি হলে।"],
  },
  "json-and-csv-files": {
    q: ["Bangla text turns into strange characters on Windows. What did you forget?", "Windows-এ বাংলা লেখা এলোমেলো চিহ্ন হয়ে গেছে। কী লিখতে ভুলেছেন?"],
    a: ['`encoding="utf-8"`', '`newline=""`', "`import json`"],
    why: ["Windows may use an older encoding. Always write the encoding when you open a file.", "Windows পুরোনো Encoding ব্যবহার করতে পারে। ফাইল খোলার সময় সব সময় Encoding লিখুন।"],
  },
  "args-and-kwargs": {
    q: ["In `def save(*args)`, what is `args`?", "`def save(*args)`-এ `args` কী?"],
    a: [["A tuple of the values", "মানগুলোর একটি tuple"], ["A dict of names and values", "নাম ও মানের একটি dict"], ["The first value", "প্রথম মানটি"]],
    why: ["`*args` collects positional values. Named values go into the dict of `**kwargs`.", "`*args` ক্রম অনুযায়ী দেওয়া মান জমা করে। নামসহ মান যায় `**kwargs`-এর dict-এ।"],
  },
  "oop-and-dataclass": {
    q: ["How do you give a dataclass an empty list as a default?", "Dataclass-এ শুরুতে ফাঁকা তালিকা দেবেন কীভাবে?"],
    a: ["`field(default_factory=list)`", "`notes: list = []`", "`notes: list = None`"],
    why: ["The factory makes a new list for each object. Python refuses `[]`, because all objects would share it.", "Factory প্রতিটি Object-এর জন্য নতুন তালিকা বানায়। `[]` লিখলে সবাই একই তালিকা পেত, তাই Python তা নেয় না।"],
  },
  "context-managers": {
    q: ["An error happens inside `with open(...) as file:`. What happens to the file?", "`with open(...) as file:`-এর ভেতরে ত্রুটি হলো। ফাইলটির কী হবে?"],
    a: [["It is closed", "বন্ধ হয়ে যাবে"], ["It stays open", "খোলাই থাকবে"], ["It is deleted", "মুছে যাবে"]],
    why: ["`with` always cleans up, also after an error.", "`with` সব সময় গুছিয়ে দেয়, ত্রুটি হলেও।"],
  },
  "custom-exceptions": {
    q: ["Why do all exceptions of the shop have the same parent `ShopError`?", "দোকানের সব Exception-এর Parent একই `ShopError` কেন?"],
    a: [["You can catch every expected problem in one place", "সব প্রত্যাশিত সমস্যা এক জায়গায় ধরা যায়"], ["Python needs it", "Python-এর এটি লাগে"], ["It hides bugs", "এতে কোডের ভুল ঢাকা থাকে"]],
    why: ["Real bugs aren't `ShopError`s, so they stay visible.", "কোডের আসল ভুল `ShopError` নয়, তাই সেগুলো চোখে পড়ে।"],
  },
  decorators: {
    q: ["What does `@log_duration` above a function mean?", "Function-এর ওপরে `@log_duration` লিখলে কী বোঝায়?"],
    a: [["The function is wrapped by `log_duration`", "`log_duration` Function-টিকে মুড়ে দেয়"], ["The function runs right away", "Function-টি তখনই চলে"], ["It is only a comment", "এটি শুধু একটি মন্তব্য"]],
    why: ["It is the same as `load = log_duration(load)`.", "এটি `load = log_duration(load)` লেখার সমান।"],
  },
  generators: {
    q: ["You loop over the same generator twice. What does the second loop get?", "একই Generator-এর ওপর দুবার লুপ চালালেন। দ্বিতীয়বার কী পাবেন?"],
    a: [["Nothing", "কিছুই না"], ["The same values", "একই মানগুলো"], ["An error", "একটি ত্রুটি"]],
    why: ["A generator can be read only once, and Python says nothing about it.", "Generator একবারই পড়া যায়, আর Python এ নিয়ে কিছু জানায় না।"],
  },
  decimal: {
    q: ["How do you create an exact 0.1?", "নির্ভুল 0.1 তৈরি করবেন কীভাবে?"],
    a: ['`Decimal("0.1")`', "`Decimal(0.1)`", "`float(0.1)`"],
    why: ["`Decimal(0.1)` copies the small error of the float. Text has no such error.", "`Decimal(0.1)` লিখলে float-এর ছোট ভুলটিও চলে আসে। লেখা থেকে নিলে তা হয় না।"],
  },
  logging: {
    q: ["The level is `WARNING`. Which message is shown?", "Level দেওয়া আছে `WARNING`। কোন বার্তা দেখা যাবে?"],
    a: ["`log.error(...)`", "`log.info(...)`", "`log.debug(...)`"],
    why: ["You see messages of that level and above. `ERROR` is above `WARNING`.", "ওই Level ও তার ওপরের বার্তা দেখা যায়। `ERROR` হলো `WARNING`-এর ওপরে।"],
  },
};
