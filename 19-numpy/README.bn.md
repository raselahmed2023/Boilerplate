# NumPy

[English](README.md) | [বাংলা](README.bn.md)

এটি কমান্ড লাইনের একটি প্রোগ্রাম, যা বাংলাদেশের ছয়টি জেলার এক বছরের বৃষ্টি ও তাপমাত্রার প্রতিবেদন দেখায়: মোট বৃষ্টি, মাসের হিসাব, সবচেয়ে বেশি বৃষ্টির দিনগুলো এবং সারা বছরের তাপমাত্রার একটি মসৃণ রেখা। সব হিসাব করে NumPy, প্রায় কোনো Loop ছাড়াই। **সংখ্যাগুলো বানানো।** দেখতে কিছুটা বাংলাদেশের আবহাওয়ার মতো, কিন্তু কেউ এগুলো মাপেনি। তাই আসল কোনো কাজে এগুলো ব্যবহার করবেন না।

**[শেখার পথের](../LEARNING-PATH.bn.md#ধাপ-৭-ডেটা-ও-ai) সপ্তম ধাপ।** আগে পড়ুন: [Virtual Environment](../05-python/CONCEPTS.bn.md#virtual-environment), [Collection](../05-python/CONCEPTS.bn.md#collection) এবং [f-string](../05-python/CONCEPTS.bn.md#f-string)।

## যেভাবে চালাবেন

আপনার কম্পিউটারে [Python](https://www.python.org/downloads/) 3.11 বা তার পরের সংস্করণ থাকতে হবে। macOS বা Linux-এ:

```bash
cd 19-numpy
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m weather_report summary
```

Windows-এর PowerShell-এ:

```powershell
cd 19-numpy
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m weather_report summary
```

PowerShell চালু করার Script-টি চালাতে না দিলে ওই লাইনটি বাদ দিন এবং `python`-এর বদলে `.venv\Scripts\python` লিখুন।

এরপর একটি ছক দেখতে পাবেন, যেখানে প্রতি জেলার জন্য একটি লাইন আছে। সবার ওপরে সিলেট: 103 দিনে 2,934.1 মিলিমিটার বৃষ্টি।

## কমান্ডের তালিকা

| কমান্ড | যা করে |
|---|---|
| `summary` | সব জেলা দেখায়, সবচেয়ে বেশি বৃষ্টির জেলা আগে |
| `district Sylhet` | একটি জেলার প্রতি মাসের হিসাব, কোন ধরনের দিন কয়টি এবং তাপমাত্রার মসৃণ রেখা দেখায় |
| `wettest --count 5` | সবচেয়ে বেশি বৃষ্টির দিনগুলো দেখায় |
| `pack weather.npz` | সব তথ্য ছোট একটি ফাইলে রাখে |
| `invent my-weather --seed 5` | আরেকটি বছর বানিয়ে নতুন ফোল্ডারে রাখে |
| `readings readings.npy` | দশ মিনিট পরপর নেওয়া দশ বছরের মাপ যোগ করে, ফাইলটি না থাকলে আগে বানিয়ে নেয় |

প্রতিটি কমান্ডের আগে `python -m weather_report` লিখুন। কমান্ডের আগে `--data my-weather` বা `--data weather.npz` দিলে অন্য তথ্য দেখা যায়: `python -m weather_report --data my-weather summary`।

## পরীক্ষা চালানো

```bash
python -m pytest
```

পরীক্ষাগুলো সাধারণ Python দিয়ে যোগফলগুলো আবার হিসাব করে এবং প্রতিবেদনের সঙ্গে মিলিয়ে দেখে।

## এই ক্রমে কোড পড়ুন

`summary` লিখলে কী কী ঘটে, তা অনুসরণ করুন:

1. [`weather_report/cli.py`](weather_report/cli.py), নিচ থেকে ওপরে: আপনি যা লিখেছেন তা পড়ে `main()`, সব কমান্ড চেনে `build_parser()`, আর আসল কাজটি করে `show_summary()`।
2. [`data/rain.csv`](data/rain.csv): প্রতিদিনের জন্য একটি লাইন, প্রতি জেলার জন্য একটি কলাম। `nan` মানে সেদিনের কোনো মাপ নেই।
3. [`weather_report/models.py`](weather_report/models.py): এক বছরের আবহাওয়া বলতে কী বোঝায় এবং ছকগুলোর Shape কেমন হতে হবে।
4. [`weather_report/storage.py`](weather_report/storage.py): CSV ফাইল থেকে Array বানায়।
5. [`weather_report/calculate.py`](weather_report/calculate.py): প্রোগ্রামের মূল অংশ। প্রতিটি Function ছোট, তাই সবগুলোই পড়ুন।
6. [`weather_report/report.py`](weather_report/report.py): ফলাফলকে মানুষের পড়ার উপযোগী লেখায় বদলে দেয়।

## ফাইলের তালিকা

| ফাইল | যা আছে |
|---|---|
| `weather_report/calculate.py` | সব হিসাব: যোগফল, মাস, সপ্তাহ, কোন ধরনের দিন কয়টি, মসৃণ রেখা |
| `weather_report/models.py` | এক বছরের ছক ও সেগুলোর নিয়ম |
| `weather_report/storage.py` | `.csv` ও `.npz` ফাইল পড়া ও লেখা |
| `weather_report/sample.py` | Random সংখ্যা দিয়ে আবহাওয়া বানায় |
| `weather_report/readings.py` | মেমোরির চেয়ে বড় হতে পারে এমন ফাইল নিয়ে কাজ করে |
| `weather_report/report.py` | ছক ও তারিখের লেখা |
| `weather_report/cli.py` | কমান্ড ও সেগুলোর বিকল্প |
| `experiments/speed.py` | Python-এর Loop-এর সঙ্গে NumPy-এর তুলনা করে |
| `data/` | ২০২৫ সালের বানানো নমুনা সংখ্যা |
| `tests/` | হিসাব, ফাইল ও কমান্ডের পরীক্ষা |
| `CONCEPTS.bn.md` | এখানে ব্যবহৃত NumPy-এর প্রতিটি ধারণার ব্যাখ্যা |

## নিজে পরীক্ষা করুন

1. `python experiments/speed.py` চালান। আপনার কম্পিউটারে NumPy কত গুণ দ্রুত?
2. `data/rain.csv` ফাইলের একটি সংখ্যা বদলে `wet` লিখে `summary` চালান। কোন ফাইলে কোন লেখাটি ভুল, বার্তাটিই তা বলে দেবে। এরপর সংখ্যাটি আবার ঠিক করে দিন।
3. `calculate.py` ফাইলে `KIND_LIMITS`-এর প্রথম মান `1.0` বদলে `5.0` করুন, তারপর `district Sylhet` চালান। এখন শুকনো দিনের সংখ্যা বেশি।
4. `total_rain`-এ `axis=0`-এর জায়গায় `axis=1` লিখে পরীক্ষাগুলো চালান। যেগুলো ব্যর্থ হয়, সেগুলো মানের সংখ্যা নিয়ে কী বলে?
5. `invent my-weather --seed 5` দুবার চালান, তারপর `--seed 6` দিয়ে একবার। ফোল্ডারের সংখ্যাগুলো কখন বদলায়?

## নিজের প্রকল্পে ব্যবহার করুন

1. এই ফোল্ডারটি কপি করুন এবং `data/` ফোল্ডারের ফাইল দুটির জায়গায় নিজের ফাইল রাখুন। প্রথম দুটি লাইন রাখতেই হবে: একটি মন্তব্য, তারপর কলামের নাম। তারিখ লিখুন `2025-01-31`-এর মতো করে। জেলা অন্য হতে পারে, সংখ্যায়ও যত খুশি, তবে তথ্য লাগবে পুরো এক বছরের।
2. আপনার সংখ্যাগুলো আসল হলে `storage.py` ও `report.py` ফাইলের মন্তব্য বদলে নিন। সেখানে লেখা আছে যে সংখ্যাগুলো বানানো।

---

**এরপর পড়ুন:** নাম, লেখা ও তারিখসহ ছকের জন্য [pandas](../20-pandas/README.bn.md), অথবা [শেখার পথ](../LEARNING-PATH.bn.md) পৃষ্ঠায় ফিরে যান।
