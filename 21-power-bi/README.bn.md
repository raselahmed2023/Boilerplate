# Power BI

[English](README.md) | [বাংলা](README.bn.md)

এটি ঘর সাজানোর জিনিসের একটি দোকানের বিক্রির রিপোর্ট। শুরু হয় এলোমেলো কিছু CSV ফাইল দিয়ে। Power Query সেগুলো পরিষ্কার করে, টেবিলগুলো একটি Model-এ যুক্ত হয়, আর DAX দিয়ে বের করা হয় বিক্রি, লাভ ও গত বছরের তুলনায় বৃদ্ধি। কোথায় ক্লিক করে রিপোর্টটি বানাতে হবে, তা ধাপে ধাপে বলা আছে [নির্দেশিকায়](GUIDE.bn.md)। একটি Python Script একই সংখ্যাগুলো হিসাব করে, তাই নিজেরটি মিলিয়ে নিতে পারবেন।

**[শেখার পথের](../LEARNING-PATH.bn.md#ধাপ-৭-ডেটা-ও-ai) সপ্তম ধাপ।** কোনো প্রোগ্রামিং ভাষা জানতে হবে না। Excel-এ টেবিল নিয়ে কাজ করে থাকলে সুবিধা হবে।

## যেভাবে শুরু করবেন

আপনার Power BI Desktop লাগবে। এটি বিনা মূল্যের এবং Windows 10 বা তার পরের সংস্করণে চলে। macOS ব্যবহার করলে [নির্দেশিকার প্রথম ধাপটি](GUIDE.bn.md#১-power-bi-desktop-ইনস্টল-করা) পড়ুন।

1. [GUIDE.bn.md](GUIDE.bn.md) ধরে এগোন। এটি ফাঁকা একটি রিপোর্ট দিয়ে শুরু হয়, আর প্রতিটি ধাপে তার পাঠের লিংক দেওয়া আছে।
2. নিজের রিপোর্টটি [নবম ধাপের](GUIDE.bn.md#৯-সংখ্যা-মিলিয়ে-দেখা) ছকগুলোর সঙ্গে মিলিয়ে দেখুন।

## Power BI ছাড়াই একই সংখ্যা

Script-টি চালাতে শুধু [Python](https://www.python.org/downloads/) 3.11 বা তার পরের সংস্করণ লাগে:

```bash
cd 21-power-bi
python check_totals.py
python check_totals.py --year 2026 --division Dhaka
```

প্রথম কমান্ডে মোট বিক্রি দেখা যায় ৳2,858,420। দ্বিতীয়টি রিপোর্টের দুটি Slicer-এর কাজ করে এবং দেখায় ৳496,300। macOS ও Linux-এ `python`-এর বদলে `python3` লিখতে হতে পারে।

| বিকল্প | যা করে |
|---|---|
| `--year 2026` | শুধু এক বছরের অর্ডার গোনে |
| `--division Dhaka` | শুধু এক বিভাগের ক্রেতাদের হিসাব করে |
| `--category Textiles` | শুধু একটি Category-র হিসাব করে |
| `--manager kamal@example.com` | Row-Level Security থাকলে এই ব্যক্তি যা দেখবেন, তা দেখায় |

## টেবিলগুলো

```mermaid
erDiagram
    Products ||--o{ Sales : "are sold in"
    Customers ||--o{ Sales : "buy in"
    Date ||--o{ Sales : "is the order date of"
    Date ||--o{ Sales : "is the delivery date of (inactive)"

    Sales {
        text OrderNo
        date OrderDate FK
        date DeliveryDate FK
        text CustomerID FK
        text ProductID FK
        text Channel
        integer Quantity
        currency UnitPrice
        currency Discount
        currency Amount
    }
    Products {
        text ProductID PK
        text Product
        text ProductBn
        text Category
        currency CostPrice
        currency ListPrice
    }
    Customers {
        text CustomerID PK
        text Customer
        date JoinedOn
        text Area
        text Division
        text ManagerEmail
    }
    Date {
        date Date PK
        integer Year
        text Month
        text YearMonth
        text Weekday
        text FiscalYear
    }
```

`Sales`-এর প্রতিটি সারি একটি অর্ডারের একটি পণ্য। বাকি টেবিলগুলো তার বর্ণনা দেয়: কী বিক্রি হলো, কার কাছে এবং কবে।

## পরীক্ষা চালানো

পরীক্ষাগুলো Power BI খোলে না। এগুলো Script-এর হিসাবকে SQL-এ করা আরেকটি হিসাবের সঙ্গে মেলায়, নির্দেশিকার প্রতিটি সংখ্যা যাচাই করে এবং Formula-র বানান ভুল খুঁজে বের করে। macOS বা Linux-এ:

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

ফাইল থেকে পর্দার সংখ্যা পর্যন্ত তথ্যের পথটি অনুসরণ করুন:

1. [`data/products.csv`](data/products.csv) ও [`data/sales/2026.csv`](data/sales/2026.csv): সমস্যাগুলো খুঁজুন। Category লেখা হয়েছে বারো রকমে, কিছু ছাড়ের ঘর ফাঁকা, কিছু সারি আছে দুবার।
2. [`queries/Products.pq`](queries/Products.pq): ফাইল থেকে পরিষ্কার টেবিলে যাওয়ার সবচেয়ে ছোট পথ।
3. [`queries/ReadSales.pq`](queries/ReadSales.pq) ও [`queries/Sales.pq`](queries/Sales.pq): একটি Function একটি ফাইল পড়ে, আর Query সেটি ফোল্ডারের প্রতিটি ফাইলের জন্য ব্যবহার করে।
4. [`measures/date-table.dax`](measures/date-table.dax): প্রতিটি দিনের জন্য একটি সারি আছে এমন একটি টেবিল।
5. [`measures/01-basics.dax`](measures/01-basics.dax) থেকে [`measures/04-context.dax`](measures/04-context.dax): সাধারণ যোগফল থেকে সেরা পণ্যের ক্রম পর্যন্ত সব Measure।
6. [`check_totals.py`](check_totals.py): একই ধাপগুলো Python-এ। প্রতিটি Function-এর নাম তার Measure-এর নামে।

## ফাইলের তালিকা

| ফাইল | যা আছে |
|---|---|
| `GUIDE.bn.md` | রিপোর্টটি শেষ পর্যন্ত বানানোর পথ, মিলিয়ে দেখার সংখ্যাসহ |
| `data/` | তিন বছরের বিক্রি, পণ্য, ক্রেতা ও এলাকা |
| `queries/` | Power Query-র ধাপগুলো, M ভাষায় লেখা |
| `measures/` | Date Table, কলাম, Measure ও Role, DAX-এ লেখা |
| `theme/shop-theme.json` | রিপোর্টের রং, লেখার আকার ও প্রান্তরেখা |
| `check_totals.py` | Power BI ছাড়াই রিপোর্টের সংখ্যাগুলো হিসাব করে |
| `make_data.py` | CSV ফাইলগুলো এটি দিয়েই বানানো। একই Seed দিলে প্রতিবার একই দোকান পাওয়া যায় |
| `tests/` | সংখ্যা, তথ্য, নির্দেশিকা ও Formula-র পরীক্ষা |
| `CONCEPTS.bn.md` | এখানে ব্যবহৃত Power BI-এর প্রতিটি ধারণার ব্যাখ্যা |

## নিজে পরীক্ষা করুন

1. `Products` Query-র শেষ দুটি ধাপ মুছে **Close & Apply** বেছে নিন। Matrix-এ তখন চারটির বদলে পাঁচটি Category দেখা যাবে। তার একটি হলো শুরুতে ফাঁকা জায়গাসহ " Lighting"। ঠিক করতে Query-টি আবার পেস্ট করুন।
2. একটি টেবিলে `Sales[Channel]` ও `Online Sales` Measure-টি রাখুন। প্রতিটি সারিতে ৳1,222,510 দেখা যাবে, এমনকি "Shop"-এও। Measure-এর শর্তটি `KEEPFILTERS ( … )`-এর ভেতরে লিখে আবার দেখুন।
3. Date Table-এর `EDATE`-এ `6`-এর জায়গায় `9` লিখুন। অর্থবছর এখন শুরু হবে এপ্রিলে, ভারতের মতো। আর কোন Formula-টি বদলাতে হবে?
4. `data/sales/2027.csv` নামে একটি ফাইল বানান। তাতে রাখুন `2026.csv`-এর প্রথম লাইন আর জানুয়ারি ২০২৭-এর একটি বিক্রি। **Home > Refresh** বেছে নিন। বিক্রিটি রিপোর্টে চলে আসবে, আর Date Table বেড়ে ২০২৭ সালের শেষ পর্যন্ত যাবে। কাজ শেষে ফাইলটি মুছে দিন।
5. **Modeling > View as** দিয়ে রিপোর্টটি `tanvir@example.com` হিসেবে দেখুন, তারপর `python check_totals.py --manager tanvir@example.com`-এর সঙ্গে মিলিয়ে নিন।

## নিজের প্রকল্পে ব্যবহার করুন

1. `data/` ফোল্ডারের ফাইলগুলোর জায়গায় নিজের দোকানের তথ্য রাখুন। কলামের নাম ও তারিখের ধরন `queries/ReadSales.pq` ফাইলে মিলিয়ে নিন।
2. Date Table ও Measure-গুলো যেমন আছে তেমনই রাখুন। এগুলোর লাগে শুধু `Sales[Amount]`, `Sales[OrderNo]`, `Sales[Quantity]` ও দুটি তারিখ।
3. রিপোর্ট Git-এ রাখতে চাইলে **File > Save as** দিয়ে Power BI Project (`.pbip`) হিসেবে সংরক্ষণ করুন। তখন Model ও পৃষ্ঠাগুলো সাধারণ লেখার ফাইলে থাকে, তাই কী বদলেছে তা দেখা যায়।

---

**এরপর পড়ুন:** [RAG](../22-rag/README.bn.md), অথবা [শেখার পথ](../LEARNING-PATH.bn.md) পৃষ্ঠায় ফিরে যান।
