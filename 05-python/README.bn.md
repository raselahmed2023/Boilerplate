# Pure Python

[English](README.md) | [বাংলা](README.bn.md)

এটি ছোট দোকানের খরচ ও মজুত পণ্যের হিসাব রাখার একটি প্রোগ্রাম, যা কমান্ড লাইনে চলে। এটি JSON ফাইলে হিসাব রাখে, CSV ফাইল থেকে খরচ আনে ও CSV ফাইলে খরচ পাঠায় এবং সহজবোধ্য প্রতিবেদন দেখায়। প্রোগ্রামটি চালাতে Python ছাড়া আর কিছুই লাগে না।

**[শেখার পথের](../LEARNING-PATH.bn.md#ধাপ-৬-python-ও-সমস্যা-সমাধান) ষষ্ঠ ধাপ।** শুধু টার্মিনাল খুলতে জানলেই চলবে।

## যেভাবে চালাবেন

আপনার কম্পিউটারে [Python](https://www.python.org/downloads/) 3.11 বা তার পরের সংস্করণ থাকতে হবে।

```bash
cd 05-python
python -m shop_manager import data/december-expenses.csv
python -m shop_manager expenses
```

এরপর খাত অনুযায়ী দোকানের ডিসেম্বর মাসের খরচ দেখতে পাবেন, যার মোট ৳41,000.50। macOS ও Linux-এ `python`-এর বদলে `python3` লিখতে হতে পারে।

## কমান্ডের তালিকা

| কমান্ড | যা করে |
|---|---|
| `spend 350 transport --note "Courier"` | একটি খরচ লিখে রাখে |
| `expenses --month 2026-12` | এক মাসের খরচ খাত অনুযায়ী দেখায় |
| `import data/december-expenses.csv` | CSV ফাইল থেকে খরচ যোগ করে |
| `export expenses.csv` | সব খরচ একটি CSV ফাইলে সংরক্ষণ করে |
| `restock "Floor rug" 5 2400` | প্রতিটি ৳2,400 দামের পাঁচটি কার্পেট মজুতে যোগ করে |
| `sell "Floor rug" 2` | মজুত থেকে দুটি কার্পেট বিক্রি করে |
| `stock` | মজুত পণ্য ও তার মোট দাম দেখায় |

প্রতিটি কমান্ডের আগে `python -m shop_manager` লিখুন। সব বিকল্প দেখতে `--help` যোগ করুন। হিসাব জমা থাকে `shop-records.json` ফাইলে, যা Git-এ যুক্ত হয় না।

## পরীক্ষা চালানো

পরীক্ষাগুলোর জন্য `pytest` লাগে, তাই একটি Virtual Environment-এ সেটি ইনস্টল করে নিন। macOS বা Linux-এ:

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m pytest
```

Windows-এর PowerShell-এ:

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m pytest
```

PowerShell চালু করার Script-টি চালাতে না দিলে ওই লাইনটি বাদ দিন এবং `python`-এর বদলে `.venv\Scripts\python` লিখুন।

## এই ক্রমে কোড পড়ুন

`spend 350 transport` লিখলে কী কী ঘটে, তা অনুসরণ করুন:

1. [`shop_manager/cli.py`](shop_manager/cli.py), নিচ থেকে ওপরে: আপনি যা লিখেছেন তা পড়ে `main()`, সব কমান্ড চেনে `build_parser()`, আর আসল কাজটি করে `add_expense()`।
2. [`shop_manager/models.py`](shop_manager/models.py): খরচ বলতে কী বোঝায় এবং কোন পরিমাণ লেখা যাবে।
3. [`shop_manager/storage.py`](shop_manager/storage.py): কমান্ড চলার আগে তথ্য নিয়ে আসে এবং পরে জমা রাখে।
4. [`shop_manager/reports.py`](shop_manager/reports.py): জমা রাখা তথ্যকে মানুষের পড়ার উপযোগী লেখায় বদলে দেয়।
5. [`shop_manager/errors.py`](shop_manager/errors.py): যে সমস্যাগুলো প্রোগ্রাম আপনাকে বুঝিয়ে বলতে পারে।

## ফাইলের তালিকা

| ফাইল | যা আছে |
|---|---|
| `shop_manager/cli.py` | কমান্ড ও সেগুলোর বিকল্প |
| `shop_manager/models.py` | খরচ, মজুত পণ্য ও এগুলোর নিয়ম |
| `shop_manager/storage.py` | JSON ও CSV ফাইল পড়া ও লেখা |
| `shop_manager/reports.py` | যোগফল ও ছক |
| `shop_manager/errors.py` | স্পষ্ট বার্তাসহ বিভিন্ন ত্রুটি |
| `shop_manager/decorators.py` | কোনো Function-এর কত সময় লাগে তা মাপে |
| `data/december-expenses.csv` | নমুনা খরচ |
| `tests/` | নিয়ম, ফাইল ও কমান্ডের পরীক্ষা |
| `CONCEPTS.bn.md` | এখানে ব্যবহৃত Python-এর প্রতিটি ধারণার ব্যাখ্যা |

## নিজে পরীক্ষা করুন

1. মজুতে যত কার্পেট আছে তার চেয়ে বেশি বিক্রির চেষ্টা করুন, তারপর `stock` চালান। দেখবেন কিছুই বদলায়নি।
2. CSV ফাইলের একটি পরিমাণ বদলে `free` লিখে আবার `import` করুন। কোন লাইনে ভুল, বার্তাটিই তা বলে দেবে।
3. প্রতিটি ধাপে কত সময় লাগে দেখতে `python -m shop_manager --verbose stock` চালান।

## নিজের প্রকল্পে ব্যবহার করুন

1. এই ফোল্ডারটি কপি করুন এবং `shop_manager/models.py` ফাইলে খরচের খাতগুলো নিজের মতো বদলে নিন।
2. ডেটাবেস ব্যবহার করতে চাইলে `storage.py` ফাইলের `load_records` ও `save_records` বদলে নিন। কমান্ডের কোড যেমন আছে তেমনই থাকবে।

---

**এরপর পড়ুন:** [Data Structure ও Algorithm](../18-dsa/README.bn.md), অথবা [শেখার পথ](../LEARNING-PATH.bn.md) পৃষ্ঠায় ফিরে যান।
