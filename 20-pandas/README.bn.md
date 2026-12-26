# pandas

[English](README.md) | [বাংলা](README.bn.md)

ছোট একটি অনলাইন দোকানের অর্ডারের তালিকাগুলো খুব অগোছালো: একই এলাকার তিন রকম বানান, দামের সঙ্গে কোথাও ৳ আছে, কোথাও নেই, তারিখ লেখা দুই নিয়মে, আর কিছু অর্ডার আছে দুবার করে। এই প্রোগ্রাম তালিকাগুলো পরিষ্কার করে, পণ্যের তালিকার সঙ্গে জোড়া দেয় এবং মাসের প্রতিবেদন বানায়: একটি Excel ফাইল ও দুটি চার্ট। যেসব অর্ডার ঠিক হতে পারে না, সেগুলো আলাদা একটি তালিকায় রাখা হয়।

**[শেখার পথের](../LEARNING-PATH.bn.md#ধাপ-৭-ডেটা-ও-ai) সপ্তম ধাপ।** আগে পড়ুন: [Collection](../05-python/CONCEPTS.bn.md#collection) এবং [JSON ও CSV ফাইল](../05-python/CONCEPTS.bn.md#json-ও-csv-ফাইল)। [NumPy](../19-numpy/README.bn.md) জানা থাকলে সুবিধা হয়, তবে না জেনেও শুরু করা যায়।

## যেভাবে চালাবেন

আপনার কম্পিউটারে [Python](https://www.python.org/downloads/) 3.11 বা তার পরের সংস্করণ থাকতে হবে। macOS বা Linux-এ:

```bash
cd 20-pandas
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python first_look.py
python -m shop_report
```

Windows-এর PowerShell-এ:

```powershell
cd 20-pandas
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python first_look.py
python -m shop_report
```

PowerShell চালু করার Script-টি চালাতে না দিলে ওই লাইনটি বাদ দিন এবং `python`-এর বদলে `.venv\Scripts\python` লিখুন।

`first_look.py` একটি তালিকা যেমন আছে তেমনই দেখায়, সব সমস্যাসহ। আর প্রতিবেদন বানায় `python -m shop_report`। ২০২৬ সালের অক্টোবরের জন্য সেখানে দেখা যায় 89টি অর্ডার, আর মোট বিক্রি ৳150,970।

## যা যা পাবেন

প্রোগ্রামটি সবচেয়ে দরকারি টেবিলগুলো পর্দায় দেখায় এবং এই ফাইলগুলো `output/` ফোল্ডারে রাখে, যা Git-এ যুক্ত হয় না:

| ফাইল | যা আছে |
|---|---|
| `report.xlsx` | সব টেবিল, প্রতিটি আলাদা Sheet-এ |
| `rejected-orders.csv` | যে আটটি অর্ডার কাউকে নিজে দেখতে হবে, কারণসহ |
| `category-sales.csv` | প্রতিটি বিভাগ ও মাসের জন্য একটি সারি, অন্য প্রোগ্রামের জন্য |
| `daily-sales.png`, `categories.png` | চার্ট দুটি |

| কমান্ড | যা করে |
|---|---|
| `python -m shop_report --month 2026-10` | শুধু একটি মাসের প্রতিবেদন দেয় |
| `python -m shop_report --data my-lists --output my-report` | অন্য ফোল্ডার ব্যবহার করে |
| `python -m shop_report.large_files` | পাঁচ লাখ অর্ডার কীভাবে সামলাতে হয় তা দেখায় |
| `python make_data.py` | নমুনা তালিকাগুলো আবার বানায় |

## পরীক্ষা চালানো

```bash
python -m pytest
```

একটি পরীক্ষা সাধারণ Python দিয়ে যোগফলগুলো আবার হিসাব করে এবং প্রতিবেদনের সঙ্গে মিলিয়ে দেখে।

## এই ক্রমে কোড পড়ুন

তালিকা থেকে প্রতিবেদন পর্যন্ত একটি অর্ডারের পথ অনুসরণ করুন:

1. [`first_look.py`](first_look.py): নতুন একটি টেবিল পেলে সবার আগে যা যা জানতে হয়।
2. [`shop_report/files.py`](shop_report/files.py): সব তালিকা লেখা হিসেবে পড়ে এবং এক টেবিলে আনে।
3. [`shop_report/cleaning.py`](shop_report/cleaning.py): লেখা থেকে গোছানো নাম, সংখ্যা ও তারিখ বানায়, আর যা ঠিক হতে পারে না তা আলাদা করে রাখে।
4. [`shop_report/joining.py`](shop_report/joining.py): পণ্য ও এলাকার তথ্য যোগ করে এবং টাকার হিসাব করে।
5. [`shop_report/reports.py`](shop_report/reports.py) ও [`shop_report/trends.py`](shop_report/trends.py): প্রতিবেদনের টেবিলগুলো।
6. [`shop_report/build.py`](shop_report/build.py): সব ধাপ একসঙ্গে জোড়া দেয়।

## ফাইলের তালিকা

| ফাইল | যা আছে |
|---|---|
| `data/` | তিন মাসের অর্ডারের তালিকা, পণ্য ও পণ্য পৌঁছানোর এলাকা |
| `first_look.py` | একটি তালিকা প্রথমবার দেখা |
| `shop_report/files.py` | CSV ফাইল পড়া ও Excel ফাইল লেখা |
| `shop_report/cleaning.py` | একটিই বানান, আসল সংখ্যা, আসল তারিখ, কোনো অর্ডার দুবার নয় |
| `shop_report/joining.py` | অন্য তালিকার তথ্য, টাকার অঙ্ক ও লাভ |
| `shop_report/checks.py` | যেসব নিয়ম ভুল প্রতিবেদন থামিয়ে দেয় |
| `shop_report/reports.py` | মাস, বিভাগ ও পণ্যের মোট হিসাব |
| `shop_report/trends.py` | সাত দিনের গড়, বিভাগের ভেতরে কোন পণ্য কততম, আর দুই অর্ডারের মাঝে কত দিন |
| `shop_report/charts.py` | দুটি ছবি |
| `shop_report/build.py`, `cli.py` | শুরু থেকে শেষ পর্যন্ত পুরো কাজ, আর কমান্ড |
| `shop_report/large_files.py` | ছোট ধরন, অংশে অংশে পড়া ও Parquet |
| `make_data.py` | নমুনা তালিকা বানায়, প্রতিবার হুবহু একই |
| `tests/` | প্রতিটি ধাপের পরীক্ষা, আর সাধারণ Python-এর সঙ্গে তুলনা |
| `CONCEPTS.bn.md` | এখানে ব্যবহৃত pandas-এর প্রতিটি ধারণার ব্যাখ্যা |

## নিজে পরীক্ষা করুন

1. `data/orders-2026-09.csv` ফাইলে `W-1002` অর্ডারের এলাকা বদলে `Dhaka city` লিখুন। এখন প্রতিবেদন এমন একটি এলাকার নাম জানাবে, যা তালিকায় নেই। এরপর `shop_report/cleaning.py` ফাইলের `AREA_NAMES`-এ `"Dhaka City": "Dhaka"` যোগ করুন। C বড় হাতের হবে, কারণ `str.title()` আগে চলে।
2. `data/products.csv` ফাইলে `RUG-01`-এর লাইনটি কপি করুন, যাতে সেটি দুবার থাকে। প্রোগ্রাম থেমে যাবে এবং কোডটির নাম বলবে।
3. `shop_report/reports.py` ফাইলের `category_by_month` থেকে `aggfunc="sum"` সরিয়ে পরীক্ষাগুলো চালান। যোগফলের জায়গায় যে গড় চলে এসেছে, তিনটি পরীক্ষায় তা ধরা পড়বে।
4. `shop_report/trends.py` ফাইলের `rolling(7)` বদলে `rolling(14)` করুন, তারপর `daily-sales.png`-এর রেখাটি আগেরটির সঙ্গে মিলিয়ে দেখুন। ছবির ওপরে তখনো "Average of 7 days" লেখা থাকবে, কারণ লেখাটি আছে `shop_report/charts.py` ফাইলে। সেখানেও সেটি বদলে নিন।

## নিজের প্রকল্পে ব্যবহার করুন

1. নিজের তালিকাগুলো নতুন একটি ফোল্ডারে রাখুন এবং `first_look.py`-এর প্রশ্নগুলো দিয়ে শুরু করুন।
2. `files.py` ফাইলের `ORDER_COLUMNS` আর `cleaning.py` ফাইলের নামগুলো বদলাতে থাকুন, যতক্ষণ না দরকারি সব অর্ডার প্রতিবেদনে আসে।
3. আপনার তথ্যে যা যা সব সময় সত্য হতে হবে, তা `checks.py` ফাইলে লিখে রাখুন।

---

**এরপর পড়ুন:** [Power BI](../21-power-bi/README.bn.md), অথবা [শেখার পথ](../LEARNING-PATH.bn.md) পৃষ্ঠায় ফিরে যান।
