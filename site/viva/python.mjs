// Oral exam questions for each lesson, with an answer to say aloud.
export default {
  "virtual-environments": [
    {
      q: ["What is a virtual environment, and why do we use one?", "Virtual Environment কী, আর এটি কেন ব্যবহার করি?"],
      a: ["It is a folder that holds the packages of one project only. Two projects on the same computer can then use different versions of the same package. I create it with `python -m venv .venv` and activate it before I work.", "এটি এমন একটি ফোল্ডার, যেখানে শুধু একটি প্রকল্পের Package-গুলো থাকে। ফলে একই কম্পিউটারের দুটি প্রকল্প একই Package-এর আলাদা সংস্করণ ব্যবহার করতে পারে। আমি এটি `python -m venv .venv` দিয়ে তৈরি করি এবং কাজের আগে চালু করে নিই।"],
    },
    {
      q: ["How does another person get the same packages without your `.venv` folder?", "আপনার `.venv` ফোল্ডার ছাড়া অন্য কেউ একই Package কীভাবে পাবেন?"],
      a: ["I share `requirements.txt`, which lists the packages and their versions. The other person creates a new environment and runs `python -m pip install -r requirements.txt`. Copying the folder doesn't work, because it depends on my system and my paths.", "আমি `requirements.txt` দিই, যেখানে Package ও তাদের সংস্করণের তালিকা থাকে। অন্যজন নতুন একটি Environment তৈরি করে `python -m pip install -r requirements.txt` চালান। ফোল্ডারটি কপি করে দিলে কাজ হয় না, কারণ সেটি আমার কম্পিউটারের সঙ্গে বাঁধা।"],
    },
  ],
  "modules-and-packages": [
    {
      q: ["What is the difference between a module and a package?", "Module ও Package-এর মধ্যে পার্থক্য কী?"],
      a: ["A module is a single `.py` file. A package is a folder of modules, usually with an `__init__.py` file inside. For example, `storage.py` is a module, and the folder `shop_manager` that contains it is a package.", "Module হলো একটি `.py` ফাইল। Package হলো কয়েকটি Module-এর ফোল্ডার, যার ভেতরে সাধারণত `__init__.py` থাকে। যেমন `storage.py` একটি Module, আর যে `shop_manager` ফোল্ডারে এটি আছে, সেটি একটি Package।"],
    },
    {
      q: ["Why do we split a program into several modules instead of one long file?", "একটি লম্বা ফাইলের বদলে প্রোগ্রামকে কয়েকটি Module-এ ভাগ করি কেন?"],
      a: ["Each module gets one job, so I know at once where to look. In a shop program, one file holds the rules, one reads and writes files, and one handles the commands. I can then change or test one part without touching the others.", "প্রতিটি Module-এর একটি নির্দিষ্ট কাজ থাকে, তাই কোথায় খুঁজতে হবে তা সঙ্গে সঙ্গে বোঝা যায়। দোকানের প্রোগ্রামে একটি ফাইলে থাকে নিয়মকানুন, একটি ফাইল পড়ে ও লেখে, আরেকটি কমান্ড সামলায়। তখন এক অংশ বদলালে বা পরীক্ষা করলে অন্যগুলোতে হাত দিতে হয় না।"],
    },
  ],
  "type-hints": [
    {
      q: ["What are type hints, and what are they good for?", "Type Hint কী, আর এটি কী কাজে লাগে?"],
      a: ["Type hints say which kind of value a function takes and returns, for example `def sell(self, count: int) -> Decimal`. They make the code easier to read. The editor also uses them to suggest code and to point out mistakes.", "একটি Function কী ধরনের মান নেয় ও ফেরত দেয়, Type Hint তা জানায়, যেমন `def sell(self, count: int) -> Decimal`। এতে কোড পড়া সহজ হয়। Editor-ও এগুলো দেখে পরামর্শ দেয় এবং ভুল ধরিয়ে দেয়।"],
    },
    {
      q: ["Why would you hint a parameter as `Iterable[Expense]` instead of `list[Expense]`?", "Parameter-এ `list[Expense]` না লিখে `Iterable[Expense]` লিখবেন কেন?"],
      a: ["`Iterable[Expense]` accepts anything that I can loop over, such as a list, a tuple or a generator. If the function only loops, it has no reason to insist on a list. For the return value I write the exact type, so the caller knows what comes back.", "`Iterable[Expense]` মানে যার ওপর Loop চালানো যায় এমন যেকোনো কিছু, যেমন List, Tuple বা Generator। Function-টি শুধু Loop চালালে List-ই দিতে হবে এমন শর্তের দরকার নেই। তবে ফেরত দেওয়ার Type আমি নির্দিষ্ট করে লিখি, যাতে কী পাওয়া যাবে তা জানা থাকে।"],
    },
  ],
  "f-strings": [
    {
      q: ["What is an f-string?", "f-string কী?"],
      a: ["It is a string with an `f` in front, in which I can write values directly inside `{}`. For example, `f\"{name} costs {price} taka\"` puts both values into the text. It is shorter and easier to read than joining strings with `+`.", "যে String-এর আগে `f` থাকে এবং `{}`-এর ভেতরে সরাসরি মান লেখা যায়, সেটিই f-string। যেমন `f\"{name} costs {price} taka\"` লিখলে দুটি মানই লেখার ভেতরে বসে যায়। `+` দিয়ে String জোড়া দেওয়ার চেয়ে এটি ছোট এবং পড়তে সহজ।"],
    },
    {
      q: ["How would you print a neat table of names and prices with f-strings?", "f-string দিয়ে নাম ও দামের একটি গোছানো ছক কীভাবে দেখাবেন?"],
      a: ["After a colon I give the width and the direction. `{name:<12}` puts the name on the left of 12 characters, and `{price:>10,.2f}` puts the price on the right with two decimal places. All rows then line up, as long as no name has more than 12 characters.", "কোলনের পরে আমি প্রস্থ ও দিক লিখে দিই। `{name:<12}` নামকে ১২ অক্ষরের জায়গায় বাঁ দিকে রাখে, আর `{price:>10,.2f}` দামকে দশমিকের পর দুই ঘরসহ ডান দিকে মেলায়। নাম ১২ অক্ষরের মধ্যে থাকলে সব সারি সমান হয়ে দাঁড়ায়।"],
    },
  ],
  collections: [
    {
      q: ["What are the four common collections in Python, and when do you use each?", "Python-এর চারটি সাধারণ Collection কী কী, আর কোনটি কখন ব্যবহার করবেন?"],
      a: ["A `list` keeps items in order, and a `dict` finds a value by its key. A `set` keeps each value only once, and a `tuple` holds a few values that belong together. In a shop, the expenses are a list, and the products by name are a dict.", "`list` ক্রম অনুযায়ী তথ্য রাখে, আর `dict` Key দিয়ে মান খুঁজে দেয়। `set`-এ একই মান দুবার থাকে না, আর `tuple`-এ সম্পর্কিত কয়েকটি মান একসঙ্গে থাকে। দোকানের খরচগুলো রাখি List-এ, আর নাম দিয়ে পণ্য খুঁজতে রাখি Dict-এ।"],
    },
    {
      q: ["When do you use `stock[\"lamp\"]`, and when `stock.get(\"lamp\")`?", "কখন `stock[\"lamp\"]` আর কখন `stock.get(\"lamp\")` লিখবেন?"],
      a: ["I use the square brackets when the key must be there, because a `KeyError` then shows me a real mistake. I use `get` when a missing key is normal, for example when a customer searches for a product. It returns `None`, and I must handle that case.", "Key থাকতেই হবে এমন হলে বর্গাকার বন্ধনী ব্যবহার করি, কারণ না থাকলে `KeyError` আমাকে আসল ভুলটি দেখিয়ে দেয়। Key না থাকা স্বাভাবিক হলে `get` ব্যবহার করি, যেমন ক্রেতা কোনো পণ্য খুঁজলে। তখন `None` আসতে পারে, তাই সেটিও সামলাতে হয়।"],
    },
  ],
  comprehensions: [
    {
      q: ["What is a list comprehension? Give an example.", "List Comprehension কী? একটি উদাহরণ দিন।"],
      a: ["It builds a new list in one expression: what I want, where it comes from and, if needed, a condition. For example, `[item.name for item in items if item.quantity == 0]` gives the names of all products that are sold out.", "এটি এক লাইনেই নতুন একটি List তৈরি করে। এতে লেখা থাকে কী রাখব, কোথা থেকে নেব এবং দরকার হলে কোন শর্তে নেব। যেমন `[item.name for item in items if item.quantity == 0]` লিখলে যেসব পণ্য শেষ হয়ে গেছে, সেগুলোর নাম পাওয়া যায়।"],
    },
    {
      q: ["How does a dict comprehension differ from a list comprehension?", "Dict Comprehension ও List Comprehension-এর পার্থক্য কী?"],
      a: ["A list comprehension uses square brackets and gives one value per item. A dict comprehension uses curly braces and gives a key and a value with a colon between them, as in `{item.name: item.quantity for item in items}`. If a key comes twice, the last value wins.", "List Comprehension-এ থাকে বর্গাকার বন্ধনী, আর প্রতিটি তথ্যের জন্য একটি মান পাওয়া যায়। Dict Comprehension-এ থাকে দ্বিতীয় বন্ধনী, আর কোলন দিয়ে Key ও মান দুটিই লিখতে হয়, যেমন `{item.name: item.quantity for item in items}`। একই Key দুবার এলে শেষের মানটি থেকে যায়।"],
    },
  ],
  "exception-handling": [
    {
      q: ["What is an exception, and how do you handle it?", "Exception কী, আর এটি কীভাবে সামলাবেন?"],
      a: ["An exception is what Python raises when something goes wrong, for example when a file doesn't exist. If nothing handles it, the program stops. I put the risky code in `try` and say in `except` what to do about that certain error.", "কোনো সমস্যা হলে Python যা তৈরি করে, সেটিই Exception, যেমন কোনো ফাইল খুঁজে না পেলে। কেউ সেটি না সামলালে প্রোগ্রাম থেমে যায়। ঝুঁকিপূর্ণ কোড আমি `try`-এ রাখি, আর নির্দিষ্ট ত্রুটি হলে কী করতে হবে তা `except`-এ লিখি।"],
    },
    {
      q: ["What is the difference between `else` and `finally` in exception handling?", "Exception Handling-এ `else` ও `finally`-এর পার্থক্য কী?"],
      a: ["`else` runs only if the code in `try` had no error, so I use it for the next step after a success. `finally` always runs, with or without an error. That makes it the right place for cleaning up, such as deleting a temporary file.", "`try`-এর কোডে ত্রুটি না হলে তবেই `else` চলে, তাই সফল হওয়ার পরের ধাপটি সেখানে লিখি। ত্রুটি হোক বা না হোক, `finally` সব সময় চলে। তাই গুছিয়ে রাখার কাজ, যেমন অস্থায়ী ফাইল মোছা, সেখানেই মানায়।"],
    },
  ],
  "json-and-csv-files": [
    {
      q: ["What is the difference between JSON and CSV?", "JSON ও CSV-এর মধ্যে পার্থক্য কী?"],
      a: ["JSON can keep data inside other data, such as an order with a list of products. CSV is a flat table with rows and columns. I use JSON for a program's own records and CSV when somebody wants to open the data in Excel.", "JSON-এ তথ্যের ভেতরে আরও তথ্য রাখা যায়, যেমন একটি অর্ডারের ভেতরে পণ্যের তালিকা। CSV হলো সারি ও কলামের সাধারণ একটি ছক। প্রোগ্রামের নিজস্ব হিসাব রাখতে আমি JSON ব্যবহার করি, আর কেউ Excel-এ খুলতে চাইলে CSV দিই।"],
    },
    {
      q: ["Your CSV file with Bangla notes looks wrong in Excel. How do you fix it?", "বাংলা লেখা আছে এমন CSV ফাইল Excel-এ ঠিকমতো দেখা যাচ্ছে না। কীভাবে ঠিক করবেন?"],
      a: ["I open the file for writing with `encoding=\"utf-8-sig\"`. It puts a small mark at the start of the file, which tells Excel that the text is UTF-8. I also write `newline=\"\"`, because otherwise empty lines appear between the rows on Windows.", "লেখার জন্য ফাইল খোলার সময় আমি `encoding=\"utf-8-sig\"` দিই। এতে ফাইলের শুরুতে ছোট একটি চিহ্ন বসে, যা দেখে Excel বোঝে যে লেখাটি UTF-8। সঙ্গে `newline=\"\"` লিখি, নইলে Windows-এ সারির মাঝে ফাঁকা লাইন চলে আসে।"],
    },
  ],
  "args-and-kwargs": [
    {
      q: ["What do `*args` and `**kwargs` do in a function?", "Function-এ `*args` ও `**kwargs` কী কাজ করে?"],
      a: ["`*args` collects extra values without a name into a tuple. `**kwargs` collects extra named values into a dict. With both, a function accepts any arguments, which is useful for a wrapper that passes them on to another function.", "নাম ছাড়া দেওয়া বাড়তি মানগুলো `*args` একটি Tuple-এ জমা করে। নামসহ দেওয়া বাড়তি মানগুলো `**kwargs` একটি Dict-এ জমা করে। দুটি একসঙ্গে থাকলে Function যেকোনো Argument নিতে পারে, যা আরেকটি Function-কে মান পাঠানোর সময় কাজে লাগে।"],
    },
    {
      q: ["What does the star mean when you call a function, as in `sell(*values)`?", "Function ডাকার সময় তারকা চিহ্নের অর্থ কী, যেমন `sell(*values)`?"],
      a: ["Here it works in the other direction: it spreads the list out into separate arguments. If `values` is `[\"lamp\", 2]`, then `sell(*values)` is the same as `sell(\"lamp\", 2)`. Two stars do the same with a dict and named arguments.", "এখানে এটি উল্টো কাজ করে, অর্থাৎ তালিকার মানগুলোকে আলাদা আলাদা Argument বানায়। `values` যদি `[\"lamp\", 2]` হয়, তাহলে `sell(*values)` আর `sell(\"lamp\", 2)` একই কথা। দুটি তারকা দিলে Dict থেকে নামসহ Argument তৈরি হয়।"],
    },
  ],
  "oop-and-dataclass": [
    {
      q: ["What is a class, and what does `self` mean?", "Class কী, আর `self` বলতে কী বোঝায়?"],
      a: ["A class keeps data together with the functions that work on it, and those functions are called methods. `self` is the object on which the method was called. In `lamp.sell(2)`, `self` is the lamp, so its own quantity goes down.", "Class তথ্য এবং সেই তথ্যের কাজগুলোকে এক জায়গায় রাখে, আর ভেতরের Function-গুলোকে বলে Method। যে Object-এর ওপর Method ডাকা হয়, `self` সেটিকেই বোঝায়। `lamp.sell(2)` লিখলে `self` হলো বাতিটি, তাই তার নিজের পরিমাণই কমে।"],
    },
    {
      q: ["What does `@dataclass` do for you, and when would you use it?", "`@dataclass` আপনার জন্য কী করে, আর কখন এটি ব্যবহার করবেন?"],
      a: ["It writes the repetitive parts of a class for me: `__init__`, a readable printout and the comparison with `==`. I only list the fields and their types. I use it for classes that mainly hold data, such as a product with a name, a price and a quantity.", "Class-এর যে অংশগুলো বারবার লিখতে হয়, এটি সেগুলো তৈরি করে দেয়: `__init__`, পড়ার উপযোগী করে দেখানো এবং `==` দিয়ে তুলনা। আমি শুধু ঘরগুলোর নাম ও Type লিখি। যে Class মূলত তথ্য রাখে, যেমন নাম, দাম ও পরিমাণসহ একটি পণ্য, তার জন্য এটি ব্যবহার করি।"],
    },
  ],
  "context-managers": [
    {
      q: ["What is a context manager, and why do we open files with `with`?", "Context Manager কী, আর `with` দিয়ে ফাইল খুলি কেন?"],
      a: ["A context manager prepares something, lets me use it and cleans up afterwards. With `with path.open() as file:`, Python closes the file at the end of the block. I can't forget it, and it even works when an error happens inside.", "Context Manager কোনো কিছু প্রস্তুত করে, ব্যবহার করতে দেয় এবং শেষে গুছিয়ে রাখে। `with path.open() as file:` লিখলে কাজ শেষে Python নিজেই ফাইলটি বন্ধ করে। তাই বন্ধ করতে ভুলে যাওয়ার ভয় নেই, ভেতরে ত্রুটি হলেও এটি কাজ করে।"],
    },
    {
      q: ["How would you write your own context manager with `@contextmanager`?", "`@contextmanager` দিয়ে নিজের Context Manager কীভাবে লিখবেন?"],
      a: ["I write a function that prepares something, hands it over with `yield` and finishes the work afterwards. For example, it loads the records, yields them and then saves them. If the last step must also run after an error, I put `yield` in `try` and that step in `finally`.", "আমি এমন একটি Function লিখি, যা প্রস্তুতি নেয়, `yield` দিয়ে জিনিসটি দেয় এবং পরে কাজ শেষ করে। যেমন হিসাব পড়ে, সেটি দেয়, তারপর সংরক্ষণ করে। শেষ ধাপটি ত্রুটির পরেও চলতে হলে `yield` রাখি `try`-এ আর ধাপটি রাখি `finally`-তে।"],
    },
  ],
  "custom-exceptions": [
    {
      q: ["How do you create your own exception, and why would you want one?", "নিজের Exception কীভাবে তৈরি করবেন, আর এর দরকার কী?"],
      a: ["I write a class that extends `Exception`, for example `class OutOfStockError(Exception)`. The name says exactly what happened, which a general `ValueError` can't do. The object can also carry details, such as how many pieces are left.", "আমি `Exception` থেকে একটি Class তৈরি করি, যেমন `class OutOfStockError(Exception)`। নাম দেখেই বোঝা যায় কী ঘটেছে, যা সাধারণ `ValueError` দিয়ে বোঝা যায় না। Object-টির সঙ্গে বাড়তি তথ্যও রাখা যায়, যেমন আর কয়টি পণ্য আছে।"],
    },
    {
      q: ["Your program catches only `ShopError` and not every `Exception`. What is the advantage?", "আপনার প্রোগ্রাম সব `Exception` না ধরে শুধু `ShopError` ধরে। এতে সুবিধা কী?"],
      a: ["Expected problems, such as an empty stock, become a short message for the user. A real bug, such as a misspelled name, isn't a `ShopError`, so it still shows its full report. If I caught everything, I would hide my own mistakes.", "পণ্য ফুরিয়ে যাওয়ার মতো প্রত্যাশিত সমস্যায় ব্যবহারকারী ছোট একটি বার্তা পান। কোডের আসল ভুল, যেমন নামের বানান ভুল, `ShopError` নয়, তাই তার পুরো বিবরণ দেখা যায়। সবকিছু ধরলে নিজের ভুলই চাপা পড়ে যেত।"],
    },
  ],
  decorators: [
    {
      q: ["What is a decorator in Python?", "Python-এ Decorator কী?"],
      a: ["A decorator is a function that takes another function and gives back a wrapped version with something extra. I write it with `@` on the line above. For example, `@log_duration` measures the time without any change inside the function itself.", "Decorator এমন একটি Function, যা আরেকটি Function নেয় এবং বাড়তি সুবিধাসহ মোড়ানো একটি Function ফেরত দেয়। Function-এর ঠিক ওপরের লাইনে `@` দিয়ে এটি লেখা হয়। যেমন `@log_duration` ভেতরের কোড না বদলেই সময় মেপে দেয়।"],
    },
    {
      q: ["Why does the wrapper inside a decorator usually take `*args` and `**kwargs`?", "Decorator-এর ভেতরের Function সাধারণত `*args` ও `**kwargs` নেয় কেন?"],
      a: ["The wrapper doesn't know which function it will wrap. With `*args` and `**kwargs`, it accepts any arguments and passes them on unchanged. The same decorator then works for a function with one parameter and for one with five.", "কোন Function মোড়ানো হবে, ভেতরের Function তা আগে থেকে জানে না। `*args` ও `**kwargs` থাকলে সে যেকোনো Argument নিয়ে হুবহু পাঠিয়ে দিতে পারে। তাই একই Decorator এক Parameter-এর Function-এও চলে, পাঁচ Parameter-এর Function-এও চলে।"],
    },
  ],
  generators: [
    {
      q: ["What is a generator, and what does `yield` do?", "Generator কী, আর `yield` কী করে?"],
      a: ["A generator is a function that hands over its values one by one. `yield` gives one value and pauses the function. When the next value is needed, it continues from the same place, so it never has to build the whole list.", "যে Function একটি একটি করে মান দেয়, তাকে Generator বলে। `yield` একটি মান দিয়ে Function-কে থামিয়ে রাখে। পরের মান চাইলে ঠিক সেই জায়গা থেকে আবার শুরু হয়, তাই পুরো তালিকা একবারে বানাতে হয় না।"],
    },
    {
      q: ["When would you choose a list instead of a generator?", "কখন Generator-এর বদলে List বেছে নেবেন?"],
      a: ["I choose a list when I need the values more than once, or when I need their number or a certain position. A generator can be read only once and has no `len`. For a large file that I read once from start to end, the generator is better.", "মানগুলো একাধিকবার লাগলে, অথবা মোট কয়টি বা নির্দিষ্ট অবস্থানেরটি লাগলে আমি List নিই। Generator একবারই পড়া যায় এবং এতে `len` চলে না। বড় কোনো ফাইল শুরু থেকে শেষ পর্যন্ত একবার পড়তে হলে Generator-ই ভালো।"],
    },
  ],
  decimal: [
    {
      q: ["Why shouldn't you use `float` for money?", "টাকার হিসাবে `float` ব্যবহার করা উচিত নয় কেন?"],
      a: ["A `float` is stored in binary, so many amounts are only nearly exact. For example, `0.1 + 0.2` gives `0.30000000000000004`. Over many sales, such errors add up, so I use `Decimal` for prices and totals.", "`float` রাখা হয় বাইনারি পদ্ধতিতে, তাই অনেক পরিমাণ পুরোপুরি নির্ভুল থাকে না। যেমন `0.1 + 0.2` করলে পাওয়া যায় `0.30000000000000004`। অনেক বিক্রির হিসাবে এমন ভুল জমতে থাকে, তাই দাম ও যোগফলের জন্য আমি `Decimal` ব্যবহার করি।"],
    },
    {
      q: ["Why do you write `Decimal(\"0.1\")` with quotation marks?", "`Decimal(\"0.1\")` লেখার সময় উদ্ধৃতি চিহ্ন দেন কেন?"],
      a: ["Without them, Python first creates a `float`, and its small error is copied into the `Decimal`. With text, `Decimal` reads the digits exactly as I wrote them. For the same reason, I also save amounts in JSON as text.", "উদ্ধৃতি চিহ্ন না দিলে Python আগে একটি `float` তৈরি করে, আর তার ছোট ভুলটি `Decimal`-এও চলে আসে। লেখা হিসেবে দিলে অঙ্কগুলো যেমন লিখেছি ঠিক তেমনই পড়া হয়। একই কারণে JSON-এও টাকার পরিমাণ লেখা হিসেবে রাখি।"],
    },
  ],
  logging: [
    {
      q: ["What is the difference between `print` and logging?", "`print` ও Logging-এর মধ্যে পার্থক্য কী?"],
      a: ["`print` shows results to the person who uses the program. Logging is for the person who looks after it. Every log message has a level, so I can show or hide the details without deleting any lines from the code.", "`print` ফলাফল দেখায় প্রোগ্রামের ব্যবহারকারীকে। আর Logging হলো যিনি প্রোগ্রামটির দেখাশোনা করেন তাঁর জন্য। প্রতিটি Log বার্তার একটি স্তর থাকে, তাই কোড থেকে কোনো লাইন না মুছেই খুঁটিনাটি দেখানো বা লুকানো যায়।"],
    },
    {
      q: ["Which logging levels do you know, and how do you choose the one that is shown?", "Logging-এর কোন কোন স্তর জানেন, আর কোনগুলো দেখা যাবে তা কীভাবে ঠিক করেন?"],
      a: ["From low to high, the main ones are `DEBUG`, `INFO`, `WARNING` and `ERROR`. I set one with `logging.basicConfig(level=...)`, and Python shows that level and everything above it. Normally I use `WARNING`, and `DEBUG` while I look for a problem.", "নিচ থেকে ওপরে প্রধান স্তরগুলো হলো `DEBUG`, `INFO`, `WARNING` ও `ERROR`। `logging.basicConfig(level=...)` দিয়ে একটি ঠিক করি, তখন সেটি ও তার ওপরের সব বার্তা দেখা যায়। সাধারণত `WARNING` রাখি, আর সমস্যা খোঁজার সময় `DEBUG` দিই।"],
    },
  ],
};
