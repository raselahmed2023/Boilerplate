# pandas-এর ধারণাসমূহ

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

pandas হলো টেবিল নিয়ে কাজ করার জন্য Python-এর একটি লাইব্রেরি। Spreadsheet-এ যা করতেন, এখানেও তা-ই করা যায়। তবে প্রতিটি ধাপ কোডে লেখা থাকে, তাই পরের মাসেও একই কাজ আবার চালানো যায়। এখানকার ধারণাগুলো একটি অনলাইন দোকানের প্রোগ্রাম থেকে নেওয়া, যা অগোছালো অর্ডারের তালিকা থেকে মাসের প্রতিবেদন বানায়। কোডটি pandas 3.0 ও 3.1 দুটিতেই চলে।

<!-- contents -->
**প্রাথমিক স্তর:** [Series ও DataFrame](#series-ও-dataframe) · [ফাইল পড়া ও লেখা](#ফাইল-পড়া-ও-লেখা) · [সারি ও কলাম বেছে নেওয়া](#সারি-ও-কলাম-বেছে-নেওয়া) · [সারি বাছাই](#সারি-বাছাই) · [নতুন কলাম](#নতুন-কলাম) · [সাজানো ও গোনা](#সাজানো-ও-গোনা) · [ফাঁকা মান](#ফাঁকা-মান)

**মধ্যম স্তর:** [দল ধরে হিসাব (groupby)](#দল-ধরে-হিসাব-groupby) · [টেবিল জোড়া দেওয়া (merge)](#টেবিল-জোড়া-দেওয়া-merge) · [তারিখ ও সময়](#তারিখ-ও-সময়) · [লেখার কলাম](#লেখার-কলাম) · [Pivot ও Melt](#pivot-ও-melt) · [তথ্য পরিষ্কার করা](#তথ্য-পরিষ্কার-করা) · [চার্ট আঁকা](#চার্ট-আঁকা)

**উচ্চতর স্তর:** [Window Function](#window-function) · [Method Chaining](#method-chaining) · [Copy-on-Write](#copy-on-write) · [বড় ফাইল ও কলামের ধরন](#বড়-ফাইল-ও-কলামের-ধরন) · [তথ্য ও কোড পরীক্ষা করা](#তথ্য-ও-কোড-পরীক্ষা-করা)
<!-- /contents -->

## Series ও DataFrame
<!-- id: series-and-dataframe; level: beginner -->

pandas-এ মূলত দুই ধরনের Object নিয়ে কাজ করতে হয়। **DataFrame** হলো একটি টেবিল, যার প্রতিটি কলামের নাম আছে। প্রতিটি কলাম একটি **Series**, অর্থাৎ একই ধরনের মানের একটি তালিকা। বাঁ পাশে প্রতিটি সারির যে নাম বা নম্বর দেখা যায়, তাকে বলে Label। সব Label মিলে হয় **Index**। নিজে কিছু ঠিক করে না দিলে Label হয় ০, ১, ২, এভাবে।

`pd.DataFrame({"name": ["Floor rug", "Clay mug"], "price": [2400, 220]})` ছোট একটি টেবিল বানায়। তবে বেশির ভাগ সময় টেবিল আসে ফাইল থেকে। তখন আগে এই প্রশ্নগুলোর উত্তর জেনে নিন:

| যা লিখবেন | যা দেখবেন |
|---|---|
| `orders.shape` | কয়টি সারি ও কয়টি কলাম আছে |
| `orders.head()` | প্রথম পাঁচটি সারি |
| `orders.dtypes` | প্রতিটি কলামের ধরন |
| `orders.info()` | ধরন ও ফাঁকা মান একসঙ্গে |
| `orders.describe()` | সংখ্যার প্রতিটি কলামের গড়, সবচেয়ে ছোট ও সবচেয়ে বড় মান |

সবচেয়ে বেশি দেখা যায় এই ধরনগুলো: `str`, `int64`, `float64`, `bool` ও `datetime64[us]`। `products["price"] * 2`-এর মতো হিসাব পুরো কলামের ওপর একবারে চলে। দুটি Series নিয়ে হিসাব করলে pandas মান মেলায় Label দেখে, অবস্থান দেখে নয়।

<!-- example -->
### বাস্তব উদাহরণ: অক্টোবরের অর্ডারগুলো চিনে নেওয়া

```python first_look.py
orders = pd.read_csv(data / "orders-2026-10.csv")

print(orders.shape)  # Rows and columns
print(orders.head())  # The first five rows
print(orders.dtypes)  # The type of each column
print(orders.isna().sum())  # Missing values in each column
print(orders["area"].value_counts())  # How often each area appears
```

তালিকায় আছে ১০৯টি সারি ও ৯টি কলাম। শেষ লাইনটি `Dhaka`, `DHAKA`, `dhaka` ও `ঢাকা`-কে আলাদা আলাদা এলাকা হিসেবে গোনে। `Dhaka` তো দুবার দেখা যায়, কারণ একটির দুই পাশে Space আছে। তাই হিসাব শুরু করার আগে তালিকাটি পরিষ্কার করতে হবে।

<!-- mistake -->
### সাধারণ ভুল: কলামের ধরন না দেখা

`2 pcs`-এর মতো একটিমাত্র মান থাকলেই পরিমাণের পুরো কলামটি আর সংখ্যা থাকে না, লেখা হয়ে যায়। তখন `orders["quantity"] * 2` লিখলে `1` থেকে হয় `11`, কারণ pandas লেখাটিকেই দুবার বসায়। কোনো ত্রুটি দেখা যায় না। তাই ফাইল পড়ার পর `dtypes` দেখে নিন।

## ফাইল পড়া ও লেখা
<!-- id: reading-files; level: beginner -->

`pd.read_csv` একটি ফাইল থেকে টেবিল বানায়, আর `to_csv` টেবিলকে আবার ফাইলে লেখে। অন্য ধরনের ফাইলেও নিয়ম একই:

| ফাইল | পড়া | লেখা |
|---|---|---|
| CSV | `pd.read_csv` | `to_csv` |
| Excel, সঙ্গে `openpyxl` Package লাগে | `pd.read_excel` | `to_excel` |
| JSON | `pd.read_json` | `to_json` |
| Parquet, সঙ্গে `pyarrow` Package লাগে | `pd.read_parquet` | `to_parquet` |
| ডেটাবেস | `pd.read_sql` | `to_sql` |

কোন কলামের ধরন কী, pandas তা নিজেই অনুমান করে। তবে অনেক সময় নিজে বলে দেওয়া ভালো:

- `dtype={"code": "str"}` দিলে `007`-এর মতো কোড ঠিক থাকে। সংখ্যা হিসেবে পড়লে থাকত শুধু ৭।
- `usecols=["area", "quantity"]` শুধু দরকারি কলামগুলো পড়ে।
- `parse_dates=["ordered_on"]` 2026-10-05-এর মতো লেখাকে তারিখ বানায়।
- `encoding="utf-8-sig"` মানায় সেই ফাইলের সঙ্গে, যা Excel থেকে "CSV UTF-8" হিসেবে সংরক্ষণ করা হয়েছে। বাংলা লেখাও তাতে ঠিক থাকে।
- `sep=";"` লাগে, যখন মানগুলো কমার বদলে অন্য কোনো চিহ্ন দিয়ে আলাদা করা থাকে।

<!-- example -->
### বাস্তব উদাহরণ: তিন মাসের তালিকা এক টেবিলে

```python shop_report/files.py
paths = sorted(folder.glob("orders-*.csv"))
if not paths:
    raise FileNotFoundError(f"There are no order lists in {folder}.")

lists = [pd.read_csv(path, dtype="str", usecols=ORDER_COLUMNS, encoding="utf-8-sig") for path in paths]
return pd.concat(lists, ignore_index=True)
```

সবকিছু লেখা হিসেবে পড়া হয়, কারণ `৳1,250` তখনো সংখ্যা নয়। `pd.concat` তালিকাগুলো একটির নিচে আরেকটি বসায়, আর `ignore_index=True` দিলে সারির নম্বর আবার ০ থেকে শুরু হয়। কোনো তালিকায় একটি কলাম না থাকলে `usecols` ত্রুটি দিয়ে থেমে যায় এবং কলামটির নাম জানিয়ে দেয়।

<!-- mistake -->
### সাধারণ ভুল: খেয়াল না করে Index-ও ফাইলে লেখা

`orders.to_csv("orders.csv")` লিখলে Index-ও ফাইলে চলে যায়। ফাইলটি আবার পড়লে `Unnamed: 0` নামে নতুন একটি কলাম দেখা যায়। তাই লিখুন `to_csv("orders.csv", index=False)`। তবে Index-এ দরকারি কিছু থাকলে, যেমন মাসের নাম, সেটি রেখে দিন।

## সারি ও কলাম বেছে নেওয়া
<!-- id: selecting-data; level: beginner -->

কলাম বেছে নিতে হয় তৃতীয় বন্ধনী দিয়ে। `orders["area"]` দেয় একটি Series, আর `orders[["area", "status"]]` দেয় ছোট একটি টেবিল। শুধু সারি, কিংবা সারি ও কলাম একসঙ্গে বেছে নেওয়ার উপায় দুটি:

| উপায় | যা দেখে বেছে নেয় | উদাহরণ |
|---|---|---|
| `loc[rows, columns]` | Label | `products.loc["RUG-01", "price"]` |
| `iloc[rows, columns]` | অবস্থান, গণনা শুরু ০ থেকে | `products.iloc[0, 2]` |

কোলন মানে "এখান থেকে ওখান পর্যন্ত"। `loc`-এ শেষেরটিও থাকে: `"LMP-01":"VAS-01"` লিখলে `VAS-01`-ও পাবেন। `iloc`-এ শেষেরটি বাদ যায়, Python-এর বাকি সব জায়গার মতোই। শুধু একটি কোলন মানে "সব": `orders.loc[:, "area"]`।

Index-এ অর্থপূর্ণ কিছু থাকলে সারি খুঁজে পাওয়া সহজ হয়। `products.set_index("code")` পণ্যের কোডগুলোকে Label বানায়, আর `reset_index()` সেগুলোকে আবার কলামে ফিরিয়ে আনে। `loc` দিয়ে মান বদলানোও যায়: `products.loc["MUG-01", "price"] = 240`।

<!-- example -->
### বাস্তব উদাহরণ: দামের তালিকায় পণ্য খোঁজা

```python first_look.py
products = pd.read_csv(data / "products.csv", index_col="code")

print(products.loc["RUG-01"])  # One row, by its label
print(products.loc["RUG-01", "price"])  # One value
print(products.loc["LMP-01":"VAS-01", ["name", "price"]])  # Rows and columns
print(products.iloc[:3])  # The first three rows, by position
```

`index_col` থাকায় ফাইল পড়ার সময়ই কোডগুলো Index হয়ে যায়। তৃতীয় `print` দেখায় টেবিল ল্যাম্প, কুশন কভার ও ফুলদানি। একটি সারি আলাদা করে নিলে সেটিও একটি Series, আর তার Label হয় কলামের নামগুলো।

<!-- mistake -->
### সাধারণ ভুল: Label-কে অবস্থান ভাবা

বাছাই করার বা সাজানোর পরও প্রতিটি সারির Label আগেরটিই থাকে। যে সারির Label ০, সেটি বাছাইয়ে বাদ পড়ে গেলে `orders.loc[0]` লিখলে `KeyError` হয়। বাকি সারিগুলোর প্রথমটি পাবেন `orders.iloc[0]` লিখে। `reset_index(drop=True)` দিলে Label আবার ০ থেকে শুরু হয়।

## সারি বাছাই
<!-- id: filtering-rows; level: beginner -->

`orders["status"] == "delivered"`-এর মতো তুলনা প্রতিটি সারির জন্য `True` বা `False` দেয়। একে বলে **Mask**। তৃতীয় বন্ধনীতে Mask দিলে শুধু `True` সারিগুলো থাকে।

| যা চান | যা লিখবেন |
|---|---|
| দুটি শর্তই মিলবে | `a & b` |
| অন্তত একটি মিলবে | `a \| b` |
| ঠিক উল্টোটা | `~a` |
| কয়েকটি মানের যেকোনো একটি | `orders["area"].isin(["Dhaka", "Gazipur"])` |
| একটি সীমার ভেতরে, দুই প্রান্তসহ | `orders["amount"].between(500, 3000)` |
| মান ফাঁকা এমন সারি | `orders["area"].isna()` |

`orders.loc[mask, ["order_id", "amount"]]` এক ধাপেই সারি বাছাই করে, কলামও বেছে নেয়। কয়টি সারি মিলেছে, তা গোনে `mask.sum()`, কারণ `True` গোনা হয় ১ হিসেবে।

`orders.query("status == 'delivered' and amount >= 500")` একই কাজ করে, তবে শর্তটি লেখা থাকে একটি String-এর ভেতরে। এতে লেখা কম লাগে, কিন্তু ভেতরের নামগুলো ঠিক আছে কি না, আপনার Editor তা যাচাই করতে পারে না।

<!-- example -->
### বাস্তব উদাহরণ: শুধু যা সত্যিই বিক্রি হয়েছে

```python shop_report/reports.py
def only_delivered(orders: pd.DataFrame, month: str | None = None) -> pd.DataFrame:
    """Keeps what was really sold, of one month like "2026-10" or of all months."""
    delivered = orders["status"] == "delivered"
    if month is None:
        return orders[delivered]
    return orders[delivered & (orders["month"] == month)]
```

Mask-কে `delivered`-এর মতো একটি নাম দিলে সেটি দুবার ব্যবহার করা যায়, শর্তটি পড়াও সহজ হয়। ফেরত আসা ও বাতিল হওয়া অর্ডারগুলো `orders`-এ থেকেই যায়, কারণ বাছাই করলে নতুন একটি টেবিল পাওয়া যায়।

<!-- mistake -->
### সাধারণ ভুল: `&`-এর জায়গায় `and` লেখা

`and`-এর দরকার একটিমাত্র উত্তর, কিন্তু Mask-এ প্রতিটি সারির জন্য একটি করে উত্তর থাকে। তাই pandas থেমে গিয়ে বলে "The truth value of a Series is ambiguous"। লিখুন `&`, আর প্রতিটি তুলনাকে আলাদা বন্ধনীতে রাখুন। বন্ধনী না দিলে Python `==`-এর আগেই `&`-এর হিসাব করে ফেলে।

## নতুন কলাম
<!-- id: new-columns; level: beginner -->

pandas পুরো কলাম নিয়ে হিসাব করে। `orders["quantity"] * orders["unit_price"]` কোনো Loop ছাড়াই সারি ধরে ধরে গুণ করে দেয়। ফলাফল রাখার উপায় দুটি:

- `orders["amount"] = …` টেবিলটিকেই বদলে দেয়।
- `orders.assign(amount=…)` একটি বাড়তি কলামসহ নতুন টেবিল ফেরত দেয়। পুরোনোটি আগের মতোই থাকে।

মানটি কোনো শর্ত বা তালিকার ওপরও নির্ভর করতে পারে:

| যা চান | যা লিখবেন |
|---|---|
| দুটি মানের একটি | `np.where(amount >= 3000, "large", "small")` |
| কয়েকটি মানের একটি | `column.case_when([(condition, value), …])` |
| Dict থেকে পাওয়া মান | `orders["area"].map({"Dhaka": 60, "Sylhet": 130})` |

একই `assign`-এ বানানো একটি কলাম দিয়ে পরের কলামটির হিসাবও করা যায়: `total=pd.col("amount") + 60`। ততক্ষণে `amount` নামে যে কলাম তৈরি হয়ে গেছে, `pd.col("amount")` সেটিকেই বোঝায়।

কলামের নাম বদলায় `rename(columns={"old": "new"})`, আর কলাম বাদ দেয় `drop(columns="old")`।

<!-- example -->
### বাস্তব উদাহরণ: টাকার অঙ্ক, লাভ, আকার ও মাস

```python shop_report/joining.py
def add_amounts(orders: pd.DataFrame) -> pd.DataFrame:
    amount = orders["quantity"] * orders["unit_price"]
    return orders.assign(
        amount=amount,
        profit=amount - orders["quantity"] * orders["cost"],
        size=np.where(amount >= 3000, "large", "small"),
        month=orders["ordered_on"].dt.strftime("%Y-%m"),
    )
```

একবার `assign` লিখেই ৩১৭টি অর্ডারে চারটি কলাম যোগ হয়। `np.where` আসে NumPy থেকে, আর প্রতিটি সারির জন্য দুটি মানের একটি বেছে নেয়। মাসটি `2026-10`-এর মতো একটি লেখা, তাই এটিকে সরাসরি সাজানো যায়, দলে ভাগ করা যায়, ছাপানোও যায়।

<!-- mistake -->
### সাধারণ ভুল: এক সারি এক সারি করে হিসাব করা

`iterrows()` দিয়ে Loop চালালে, কিংবা `apply(…, axis="columns")` লিখলে, প্রতিটি সারির জন্য আলাদা করে Python-এর কোড চলে। এক লাখ সারির একটি পরীক্ষায় `apply`-এর লেগেছে এক সেকেন্ডের বেশি, আর `quantity * unit_price`-এর লেগেছে প্রায় এক মিলিসেকেন্ড। পুরো কলাম নিয়ে কাজটি করা না গেলে তবেই এগুলো ব্যবহার করুন।

## সাজানো ও গোনা
<!-- id: sorting-and-counting; level: beginner -->

`sort_values("amount", ascending=False)` সবচেয়ে বড় অঙ্কটি আগে রাখে। কলামের List-ও দেওয়া যায়। তখন প্রথম কলামে মান সমান হলে ক্রম ঠিক করে দ্বিতীয়টি: `sort_values(["area", "amount"], ascending=[True, False])`। `sort_index()` সাজায় Label ধরে। শুধু ওপরের কয়েকটি লাগলে `orders.nlargest(5, "amount")`-ই যথেষ্ট।

গোনার জন্য আছে ছোট কয়েকটি Method:

| প্রশ্ন | যা লিখবেন |
|---|---|
| কোন মান কতবার আছে? | `orders["area"].value_counts()` |
| কোন মানের ভাগ কত? | `orders["area"].value_counts(normalize=True)` |
| আলাদা মান কয়টি? | `orders["area"].nunique()` |
| সেগুলো কী কী? | `orders["area"].unique()` |

যে মান সবচেয়ে বেশিবার আছে, `value_counts` সেটি আগে দেখায়। ফাঁকা মান এটি গোনে না, গুনতে চাইলে `dropna=False` দিন। একটি কলামে একই নামের নানা বানান খুঁজে পাওয়ারও এটিই সবচেয়ে সহজ উপায়।

<!-- example -->
### বাস্তব উদাহরণ: দাম দেওয়ার উপায় ও সবচেয়ে বড় অর্ডার

```python shop_report/reports.py
def ways_to_pay(orders: pd.DataFrame) -> pd.DataFrame:
    """How many orders were paid in each way, and their share in percent."""
    counts = orders["payment"].value_counts()
    return pd.DataFrame({"orders": counts, "percent": (counts / counts.sum() * 100).round(1)})


def largest_orders(sales: pd.DataFrame, count: int = 5) -> pd.DataFrame:
    """The orders with the highest amounts. The older one comes first if two are equal."""
    ordered = sales.sort_values(["amount", "ordered_on"], ascending=[False, True])
    return ordered.head(count)[["order_id", "customer", "name", "amount"]]
```

`counts` একটি Series, যার Label হলো দাম দেওয়ার উপায়গুলো। প্রতিবেদনে সবার ওপরে আছে নগদ: ১৫৬টি অর্ডার, অর্থাৎ ৫৮ শতাংশ। সবচেয়ে বড় পাঁচটি অর্ডারের তিনটির অঙ্ক সমান, ৳৮,৭০০। এগুলোর ক্রম ঠিক হয় তারিখ দেখে, তাই সেপ্টেম্বরেরটি আগে আসে।

<!-- mistake -->
### সাধারণ ভুল: `sort_values` মূল টেবিলকে সাজাবে ভাবা

`orders.sort_values("amount")` সাজানো একটি টেবিল ফেরত দেয়, `orders` আগের মতোই থাকে। তাই ফলাফলটি রেখে দিন: `orders = orders.sort_values("amount")`। পুরোনো টিউটোরিয়ালে এর বদলে `inplace=True` দেখা যায়। pandas 3.1 সতর্ক করে দেয় যে এখানে এই বিকল্পটি একসময় আর থাকবে না।

## ফাঁকা মান
<!-- id: missing-values; level: beginner -->

যে ঘরে কোনো মান নেই, সেখানে কী দেখা যাবে তা কলামের ধরনের ওপর নির্ভর করে:

| কলাম | ফাঁকা ঘরে যা থাকে |
|---|---|
| দশমিক সংখ্যা ও লেখা (`float64`, `str`) | `NaN` |
| তারিখ | `NaT` |
| `Int64`, `boolean` ও এমন আরও কিছু ধরন | `<NA>` |

এর সবগুলোই খুঁজে পায় `isna()`, আর `orders.isna().sum()` প্রতিটি কলামের ফাঁকা মান গোনে। `==` দিয়ে খুঁজবেন না, কারণ `NaN` কোনো কিছুর সমান নয়, এমনকি নিজেরও না।

`int64`-এ ফাঁকা মান রাখার জায়গা নেই। একটি পরিমাণ লেখা না থাকলেই পুরো কলাম `float64` হয়ে যায়, আর ২ হয়ে যায় ২.০। পূর্ণ সংখ্যা ও ফাঁকা মান একসঙ্গে রাখা যায় `Int64`-এ, যার I বড় হাতের।

প্রতিটি কলামের জন্য তিনটি পথ খোলা আছে:

- মানটি জানা থাকলে বসিয়ে দিন: `fillna(list_price)`।
- ফাঁকা জায়গার একটি নাম দিন: `fillna("Unknown")`।
- মানটি ছাড়া যে সারি কোনো কাজে লাগে না, সেটি বাদ দিন: `dropna(subset=["quantity"])`।

যোগফল ও গড়ের হিসাবে ফাঁকা মান ধরা হয় না।

<!-- example -->
### বাস্তব উদাহরণ: দামের তালিকা থেকে দাম বসানো

```python shop_report/cleaning.py
def fill_gaps(orders: pd.DataFrame, products: pd.DataFrame) -> pd.DataFrame:
    """Fills a missing price from the price list and names what nobody wrote down."""
    list_price = orders["product_code"].map(products.set_index("code")["price"])
    return orders.assign(
        unit_price=orders["unit_price"].fillna(list_price.astype("Int64")),
        area=orders["area"].fillna("Unknown"),
        payment=orders["payment"].fillna("unknown"),
    )
```

`map` প্রতিটি পণ্যের কোড ধরে দাম খুঁজে আনে, আর যেখানে দাম লেখা নেই, `fillna` শুধু সেখানেই তা বসায়। এলাকা লেখা না থাকলেও অর্ডারের টাকা কিন্তু পাওয়া গেছে। তাই অর্ডারটি টেবিলে থাকে এবং "Unknown" নামে গোনা হয়।

<!-- mistake -->
### সাধারণ ভুল: সব ফাঁকা জায়গায় ০ বসানো

`orders["quantity"].fillna(0)` দেখতে গোছানো লাগে, কিন্তু তাতে এমন কিছু বলা হয় যা সত্যি নয়। কেউ তো শূন্যটি পণ্য অর্ডার করেননি, আর গড়ও কমে যায়। কোন কলামে ফাঁকা মানের কী অর্থ, তা আলাদা করে ভেবে ঠিক করুন।

## দল ধরে হিসাব (groupby)
<!-- id: group-by; level: intermediate -->

প্রশ্নে "প্রতিটি" বা "প্রতি" শব্দটি থাকলে উত্তর দেয় `groupby`: প্রতি মাসের বিক্রি, প্রতিটি ক্রেতার অর্ডার। এটি তিন ধাপে কাজ করে। সারিগুলোকে দলে ভাগ করে (**Split**), প্রতিটি দলের হিসাব করে (**Apply**), তারপর ফলাফলগুলো জোড়া দিয়ে নতুন একটি টেবিল বানায় (**Combine**)।

| যা চান | যা লিখবেন |
|---|---|
| প্রতি মাসের একটি যোগফল | `sales.groupby("month")["amount"].sum()` |
| নিজের দেওয়া নামে কয়েকটি ফলাফল | `.agg(orders=("order_id", "size"), sales=("amount", "sum"))` |
| দুটি কলাম মিলিয়ে বানানো দল | `sales.groupby(["month", "category"])` |
| প্রতিটি সারিতে তার দলের যোগফল | `.transform("sum")` |

`agg`-এ প্রতিটি নতুন নামের জন্য একটি কলাম ও একটি হিসাব বলে দিতে হয়। `"size"` সারি গোনে, `"count"` ফাঁকা মান বাদ দিয়ে গোনে, আর `"nunique"` গোনে আলাদা মান কয়টি।

দলের নামগুলো হয় ফলাফলের Index। `as_index=False` দিলে সেগুলো সাধারণ কলামই থাকে। `transform` সব সারি রেখে দেয়, তাই প্রতিটি অর্ডারকে তার মাসের মোট বিক্রির সঙ্গে তুলনা করা যায়।

<!-- example -->
### বাস্তব উদাহরণ: প্রতি মাসের পাঁচটি সংখ্যা

```python shop_report/reports.py
def sales_by_month(sales: pd.DataFrame) -> pd.DataFrame:
    return sales.groupby("month").agg(
        orders=("order_id", "size"),
        customers=("customer", "nunique"),
        sales=("amount", "sum"),
        profit=("profit", "sum"),
        average=("amount", "mean"),
    )
```

একবারেই পুরো টেবিলটি পাওয়া যায়। ২০২৬ সালের অক্টোবরে ২৩ জন ক্রেতা ৮৯টি অর্ডার দিয়েছেন, মোট ৳১,৫০,৯৭০। নভেম্বরে অর্ডার আরও বেশি, কিন্তু গড়ে একেকটি অর্ডার ছিল ছোট।

<!-- mistake -->
### সাধারণ ভুল: যে সারির দল লেখা নেই, তা হারিয়ে ফেলা

যে সারিতে দলের নাম ফাঁকা, `groupby` তা বাদ দেয়, অথচ কিছুই জানায় না। তখন সব দলের যোগফল মিলিয়েও পুরো টেবিলের যোগফলের চেয়ে কম হয়। `dropna=False` দিন, অথবা এই প্রকল্পের মতো ফাঁকা জায়গায় আগেই "Unknown" বসিয়ে নিন।

## টেবিল জোড়া দেওয়া (merge)
<!-- id: merging-tables; level: intermediate -->

অর্ডারে থাকে শুধু পণ্যের কোড। পণ্যের নাম আছে আরেকটি টেবিলে। দুই টেবিলের যে সারিতে একই **Key** আছে, `merge` সেগুলোকে পাশাপাশি বসায়, ঠিক ডেটাবেসের Join-এর মতো।

| `how` | যা থাকে |
|---|---|
| `"inner"` | যে সারির Key দুই টেবিলেই আছে। কিছু না লিখলে এটিই হয়। |
| `"left"` | বাঁ দিকের টেবিলের সব সারি। জোড়া না পেলে সেই ঘরগুলো ফাঁকা থাকে। |
| `"outer"` | দুই টেবিলের সব সারি |
| `"left_anti"` | বাঁ দিকের টেবিলের যেসব সারির কোনো জোড়া নেই |

দুই টেবিলে Key-এর নাম এক হলে লিখুন `on="area"`। নাম আলাদা হলে লিখুন `left_on` ও `right_on`। Key দুটির ধরনও এক হতে হবে: এক টেবিলে লেখা `"7"` আর অন্যটিতে সংখ্যা ৭ থাকলে ত্রুটি হয়। `indicator=True` একটি কলাম যোগ করে, যা জানায় কোন Key কোন টেবিলে পাওয়া গেছে।

`merge` টেবিলগুলোকে বসায় পাশাপাশি। তিন মাসের তালিকার মতো একটির নিচে আরেকটি বসাতে চাইলে `pd.concat` ব্যবহার করুন।

<!-- example -->
### বাস্তব উদাহরণ: প্রতিটি অর্ডারের পণ্য ও এলাকা

```python shop_report/joining.py
def add_details(orders: pd.DataFrame, products: pd.DataFrame, areas: pd.DataFrame) -> pd.DataFrame:
    """Adds the name, category and cost of the product, and the division of the area."""
    return (
        orders
        .merge(products, how="left", left_on="product_code", right_on="code", validate="many_to_one")
        .merge(areas, how="left", on="area", validate="many_to_one")
        .drop(columns=["code", "price"])
    )
```

`how="left"` প্রতিটি অর্ডার রেখে দেয়, এলাকা "Unknown" হলেও। `validate="many_to_one"` মানে একই পণ্যের অনেক অর্ডার থাকতে পারে, কিন্তু তালিকায় প্রতিটি পণ্য থাকবে একবারই। তা না হলে pandas `MergeError` দেয়।

<!-- mistake -->
### সাধারণ ভুল: একই Key দুবার থাকা

পণ্যের তালিকায় `RUG-01` দুবার থাকলে `merge`-এর পর কার্পেটের প্রতিটি অর্ডারও দুবার আসে, আর বিক্রি বেশি দেখায়। দেখে কিছুই বোঝা যায় না। আগে ও পরে `len(orders)` মিলিয়ে দেখুন, অথবা ওপরের মতো `validate` দিন।

## তারিখ ও সময়
<!-- id: dates-and-times; level: intermediate -->

`pd.to_datetime` লেখা থেকে আসল তারিখ বানায়, যা দিয়ে সাজানো ও হিসাব করা যায়। তারিখটি কোন নিয়মে লেখা, তা বলে দেয় `format`: `%Y` মানে বছর, `%m` মাস আর `%d` দিন। `errors="coerce"` দিলে অসম্ভব তারিখ `NaT` হয়ে যায়, প্রোগ্রাম থামে না।

এরপর `.dt` দিয়ে পুরো কলাম থেকে তারিখের যেকোনো অংশ নেওয়া যায়:

| যা চান | যা লিখবেন |
|---|---|
| মাস, 2026-10-এর মতো লেখা হিসেবে | `sales["ordered_on"].dt.strftime("%Y-%m")` |
| বারের নাম | `sales["ordered_on"].dt.day_name()` |
| অক্টোবর ও তার পরের অর্ডার | `sales[sales["ordered_on"] >= "2026-10-01"]` |
| দুটি তারিখের মাঝে কত দিন | `(delivered_on - ordered_on).dt.days` |
| প্রতি মাসের যোগফল | `sales.resample("ME", on="ordered_on")["amount"].sum()` |

**`resample`** হলো সময় ধরে দল বানানোর `groupby`। `"D"` মানে দিন, `"W"` সপ্তাহ আর `"ME"` মাস, যার নাম হয় মাসের শেষ তারিখ দিয়ে। যেদিন কিছুই ঘটেনি, সেই দিনও এতে দেখা যায়।

কয়েকটি দেশের সময় নিয়ে কাজ করলে `.dt.tz_localize("Asia/Dhaka")` দিয়ে Time Zone ঠিক করে দিন, আর অন্য Time Zone-এর সময় পেতে লিখুন `.dt.tz_convert("UTC")`।

<!-- example -->
### বাস্তব উদাহরণ: দুই নিয়মে লেখা তারিখ

```python shop_report/cleaning.py
def read_date(column: pd.Series) -> pd.Series:
    """The website writes 2026-10-05, and the phone list writes 05/10/2026."""
    website = pd.to_datetime(column, format="%Y-%m-%d", errors="coerce")
    phone = pd.to_datetime(column, format="%d/%m/%Y", errors="coerce")
    return website.fillna(phone)
```

প্রতিটি লাইন শুধু নিজের নিয়মে লেখা তারিখ পড়ে, বাকি সব জায়গায় দেয় `NaT`। `fillna` দুটিকে মিলিয়ে একটি কলাম বানায়। একটি অর্ডারে লেখা আছে `32/10/2026`। কোনো নিয়মের সঙ্গেই এটি মেলে না, তাই `NaT`-ই থেকে যায়, আর অর্ডারটি যায় আলাদা করে রাখা অর্ডারের তালিকায়।

<!-- mistake -->
### সাধারণ ভুল: তারিখের নিয়ম pandas-কে অনুমান করতে দেওয়া

`pd.to_datetime("05/10/2026")` দেয় ১০ মে, কারণ pandas আমেরিকার নিয়মে মাসকে আগে ধরে। কোনো ত্রুটি দেখা যায় না, শুধু মাসগুলো ভুল হয়। `format="mixed", dayfirst=True`-ও নিরাপদ নয়: এটি 2026-10-05-কে ১০ মে হিসেবে পড়ে। তারিখ কোন নিয়মে লেখা, তা নিজেই বলে দিন।

## লেখার কলাম
<!-- id: text-columns; level: intermediate -->

লেখা নিয়ে কাজ করার Method-গুলো থাকে `.str`-এর পরে। এগুলো পুরো কলামের ওপর কাজ করে। ফাঁকা মান ফাঁকাই থাকে, তবে Mask-এ সেটি `False` হিসেবে গোনা হয়।

| যা লিখবেন | যা করে |
|---|---|
| `.str.strip()` | লেখার দুই পাশের Space সরায় |
| `.str.lower()`, `.str.title()` | সব অক্ষর ছোট হাতের করে, অথবা প্রতিটি শব্দের প্রথম অক্ষর বড় হাতের করে |
| `.str.replace(",", "")` | লেখার একটি অংশ বদলায় |
| `.str.contains("rug")` | Mask দেয়: কোন কোন লেখায় অংশটি আছে |
| `.str.startswith("P")` | Mask দেয়: কোন কোন লেখা এটি দিয়ে শুরু |
| `.str.split("-", expand=True)` | প্রতিটি অংশ দিয়ে একটি কলাম বানায় |
| `.str.extract(r"([0-9]+)")` | বন্ধনীর ভেতরের Pattern-এর সঙ্গে যা মেলে, তা বের করে আনে |

`extract`-এ দেওয়া Pattern-টি একটি **Regular Expression**। `[0-9]+` মানে এক বা একাধিক অঙ্ক। `contains`-ও তার লেখাটিকে এমন Pattern হিসেবেই পড়ে। তাই `(`-এর মতো চিহ্ন খুঁজতে হলে সঙ্গে `regex=False` দিন।

শেষে `pd.to_numeric` অঙ্ক দিয়ে লেখা মানকে আসল সংখ্যা বানায়, যা দিয়ে হিসাব করা যায়।

<!-- example -->
### বাস্তব উদাহরণ: "৳1,250" থেকে সংখ্যা বের করা

```python shop_report/cleaning.py
def read_number(column: pd.Series) -> pd.Series:
    """Finds the number in texts such as "৳1,250", "850.00" and "২ pcs"."""
    text = column.str.translate(BANGLA_DIGITS).str.replace(",", "")
    digits = text.str.extract(r"(-?[0-9]+(?:\.[0-9]+)?)", expand=False)
    return pd.to_numeric(digits).astype("Int64")  # Refuses 850.5 instead of cutting it off
```

তিনটি লেখা থেকে পাওয়া যায় ১২৫০, ৮৫০ ও ২। `translate` বাংলা অঙ্ককে ইংরেজি অঙ্কে বদলে দেয়। Pattern-এ বিয়োগ চিহ্ন ও দশমিকের অংশও ধরা আছে। `expand=False` দিলে `extract` টেবিল নয়, একটি Series দেয়। যে লেখায় কোনো অঙ্ক নেই, যেমন `two`, তা হয়ে যায় `<NA>`।

<!-- mistake -->
### সাধারণ ভুল: `.str` ছাড়া `replace` লেখা

`orders["unit_price"].replace(",", "")` শুধু সেই ঘর বদলায়, যেখানে একটি কমা ছাড়া আর কিছুই নেই। `৳1,250` যেমন ছিল তেমনই থাকে, কোনো ত্রুটিও দেখা যায় না। লেখার ভেতরে খোঁজে `.str.replace(",", "")`। পুরো মান বদলাতে হলে প্রথমটি নিন, যেমন "Chittagong"-এর জায়গায় "Chattogram" বসাতে।

## Pivot ও Melt
<!-- id: pivot-and-melt; level: intermediate -->

একই সংখ্যাগুলো দুইভাবে সাজানো যায়:

- **Long**: প্রতিটি মানের জন্য একটি সারি, আর কলাম তিনটি: পণ্যের বিভাগ, মাস ও বিক্রি। `groupby`, `merge` ও চার্ট আঁকার অনেক প্রোগ্রাম এভাবে সাজানো টেবিলেই সবচেয়ে ভালো কাজ করে।
- **Wide**: প্রতিটি বিভাগের জন্য একটি সারি, আর প্রতি মাসের জন্য একটি কলাম। মানুষের পড়তে এটি সহজ।

| Method | যা করে |
|---|---|
| `pivot_table` | Long থেকে Wide বানায়। এক ঘরে কয়েকটি মান পড়লে সেগুলো মিলিয়ে একটি মান বানায়। |
| `pivot` | Long থেকে Wide বানায়, তবে কোনো হিসাব করে না। এক ঘরে দুটি মান পড়লে ত্রুটি হয়। |
| `melt` | Wide থেকে Long বানায় |

`pivot_table`-কে চারটি প্রশ্নের উত্তর দিতে হয়: বাঁ পাশে কী থাকবে (`index`), ওপরে কী থাকবে (`columns`), কোন সংখ্যা চান (`values`) আর সেগুলো কীভাবে মেলাতে হবে (`aggfunc`)। `fill_value=0` ফাঁকা ঘরে শূন্য বসায়, আর `margins=True` শেষে মোট হিসাব যোগ করে।

`melt`-এ যেসব কলাম আগের মতোই থাকবে, সেগুলোর নাম দিন `id_vars`-এ। বাকি সব কলামের নাম যায় নতুন একটি কলামে, আর তাদের মানগুলো যায় আরেকটিতে।

<!-- example -->
### বাস্তব উদাহরণ: বিভাগ ও মাস

```python shop_report/reports.py
def category_by_month(sales: pd.DataFrame) -> pd.DataFrame:
    """One row for each category, one column for each month."""
    return sales.pivot_table(index="category", columns="month", values="amount", aggfunc="sum", fill_value=0)


def to_long(table: pd.DataFrame) -> pd.DataFrame:
    """Turns the wide table back into one row for each category and month."""
    return table.reset_index().melt(id_vars="category", var_name="month", value_name="sales")
```

প্রতিবেদনে মানুষ Wide টেবিলটি পড়েন। আর Long টেবিলটি অন্য প্রোগ্রামের জন্য `category-sales.csv` নামে রাখা হয়। `reset_index` আগে বিভাগকে সাধারণ কলাম বানিয়ে নেয়, যাতে `melt` সেটি রেখে দিতে পারে।

<!-- mistake -->
### সাধারণ ভুল: `aggfunc` দিতে ভুলে যাওয়া

এটি না দিলে `pivot_table` গড় বের করে। ৳২,৪০০ ও ৳৯০০-এর দুটি অর্ডারের জন্য তখন ৩,৩০০-এর বদলে দেখা যায় ১,৬৫০। সংখ্যাটি অবিশ্বাস্য লাগে না, তাই কেউ খেয়ালও করেন না। যোগফল চাইলে সব সময় `aggfunc="sum"` লিখুন।

## তথ্য পরিষ্কার করা
<!-- id: cleaning-data; level: intermediate -->

বাস্তবের তালিকা আসে নানা মানুষ ও নানা প্রোগ্রাম থেকে। পরিষ্কার করা মানে সবকিছু এক নিয়মে আনা, আর ধাপগুলোর ক্রমও গুরুত্বপূর্ণ:

1. **টেবিলটি দেখুন।** ফাঁকা মান ও নানা বানান গুনুন।
2. **সবকিছু লেখা হিসেবে পড়ুন**, যাতে আপনার অজান্তে কিছু বদলে না যায়।
3. **লেখাগুলো গুছিয়ে নিন:** বাড়তি Space, ছোট ও বড় হাতের অক্ষর, আর প্রতিটি জিনিসের একটিই নাম।
4. **লেখা থেকে সংখ্যা ও তারিখ বানান।**
5. **একই অর্ডার দুবার থাকলে একটি বাদ দিন**, `drop_duplicates(subset="order_id")` দিয়ে। এটি ৩ নম্বর ধাপের পরে করতে হয়, কারণ শেষে একটি Space থাকলেই নম্বরটি আলাদা মনে হয়।
6. **ফাঁকা জায়গায় মান বসান**, যেখানে উত্তরটি আপনার জানা।
7. **যা ঠিক হতে পারে না, তা আলাদা করে রাখুন**, সঙ্গে কারণটিও লিখুন।

মূল ফাইলগুলোতে হাত দেবেন না, প্রতিটি ধাপ কোডে করুন। তাহলে একই প্রোগ্রাম পরের মাসের তালিকাও পরিষ্কার করে দেবে, আর কোন সংখ্যা কীভাবে এল, তা আপনি বুঝিয়ে বলতে পারবেন।

<!-- example -->
### বাস্তব উদাহরণ: মূল তালিকা থেকে গোছানো অর্ডার

```python shop_report/cleaning.py
def clean_orders(raw: pd.DataFrame, products: pd.DataFrame) -> pd.DataFrame:
    """The whole cleaning, one step after another."""
    return (
        raw.pipe(tidy_text)
        .assign(
            ordered_on=read_date(raw["ordered_on"]),
            quantity=read_number(raw["quantity"]),
            unit_price=read_number(raw["unit_price"]),
        )
        .drop_duplicates(subset="order_id")
        .pipe(fill_gaps, products)
        .reset_index(drop=True)
    )
```

`pipe` টেবিলটি আপনার নিজের Function-কে দেয়। `tidy_text` ২৫ রকম বানান থেকে নয়টি এলাকা বানায়। আটটি অর্ডার তালিকায় দুবার আছে। `drop_duplicates` প্রতিটির প্রথমটি রাখে, তাই ৩৩৩টি সারি থেকে থাকে ৩২৫টি। ৭ নম্বর ধাপটি আছে `split_orders` Function-এ। যে অর্ডার কাজে লাগানো যায় না, এটি তার পাশে কারণ লিখে দেয়।

<!-- mistake -->
### সাধারণ ভুল: কাউকে না জানিয়ে অদ্ভুত সারি মুছে ফেলা

২০০টি পণ্যের অর্ডার টাইপ করার ভুল হতে পারে, আবার সত্যিই বড় একটি অর্ডারও হতে পারে। প্রোগ্রাম চুপচাপ এমন সারি মুছে দিলে মোট হিসাব ভুল হতে পারে, আর কারণটি কেউ জানবে না। এখানকার `rejected-orders.csv`-এর মতো আলাদা একটি তালিকায় এগুলো রাখুন, সিদ্ধান্ত নিক একজন মানুষ।

## চার্ট আঁকা
<!-- id: plotting; level: intermediate -->

ছক দেখে যা বোঝা কঠিন, চার্টে তা এক নজরে ধরা পড়ে। pandas একটি টেবিল থেকে সরাসরি চার্ট আঁকতে পারে। পেছনে আসল কাজটি করে **matplotlib** নামের লাইব্রেরি। প্রশ্নটি কী, আগে তা দেখে চার্ট বেছে নিন:

| প্রশ্ন | চার্ট | যা লিখবেন |
|---|---|---|
| সময়ের সঙ্গে কীভাবে বদলায়? | রেখা | `.plot.line()` |
| কোনটি বড়? | স্তম্ভ | `.plot.bar()` বা `.plot.barh()` |
| মানগুলো কেমন ছড়ানো? | Histogram | `.plot.hist(bins=20)` |
| দুটি সংখ্যার মধ্যে কি সম্পর্ক আছে? | বিন্দু | `.plot.scatter(x="price", y="sold")` |

Index বসে নিচের অক্ষ বরাবর, আর প্রতিটি কলাম পায় নিজের একটি রেখা বা রং। তাই কাজের বেশির ভাগটাই হয় আগের `groupby` বা `pivot_table`-এ।

`plt.subplots()` একটি **Figure** বানায়, অর্থাৎ পুরো ছবিটি, আর তার **Axes**, অর্থাৎ যে জায়গায় চার্টটি আঁকা হয়। pandas-কে `ax=axes` দিন, তারপর শিরোনাম ও একক যোগ করুন। `figure.savefig("sales.png")` ছবিটি ফাইলে রাখে। স্তম্ভ শূন্য থেকেই শুরু হতে হবে, নইলে ছোট পার্থক্যও বিশাল দেখায়।

<!-- example -->
### বাস্তব উদাহরণ: তিন মাসে তিনটি বিভাগের বিক্রি

```python shop_report/charts.py
def draw_categories(table: pd.DataFrame, path: Path) -> None:
    """Expects one row for each category and one column for each month."""
    figure, axes = plt.subplots(figsize=(7, 4), layout="constrained")
    table.T.plot.bar(ax=axes, rot=0, width=0.7, color=COLORS, edgecolor="white", linewidth=2)
    axes.set_title("Sales of each category", loc="left")
    axes.set_xlabel("")
    axes.set_ylabel("Taka")
    finish(figure, axes, path)
```

`table.T` সারি ও কলাম অদলবদল করে। তখন মাসগুলো বসে নিচে, আর প্রতিটি বিভাগের রং হয় আলাদা। দুটি চার্টেই যা লাগে, তা করে `finish`: সংখ্যায় কমা বসায়, পেছনে হালকা দাগ টানে, কোন রং কিসের তা লিখে দেয় (Legend) এবং ফাইলটি সংরক্ষণ করে।

<!-- mistake -->
### সাধারণ ভুল: বাংলা অক্ষরের জায়গায় ফাঁকা বাক্স

matplotlib-এর সাধারণ Font-এ বাংলা অক্ষর নেই, ৳ চিহ্নও নেই। তাই সেখানে দেখা যায় শুধু বাক্স, সঙ্গে আসে "glyph" না পাওয়ার সতর্কবার্তা। আঁকার আগে এমন একটি Font যোগ করুন, যাতে এগুলো আছে: Windows-এ `plt.rcParams["font.family"] = ["DejaVu Sans", "Nirmala UI"]`, অথবা ইনস্টল করা থাকলে `"Noto Sans Bengali"`।

## Window Function
<!-- id: window-functions; level: advanced -->

`groupby` অনেকগুলো সারি থেকে একটি সারি বানায়। **Window Function** প্রতিটি সারিই রেখে দেয়, আর হিসাবের সময় আশপাশের সারিগুলোও দেখে:

| যা লিখবেন | প্রতিটি সারিতে যা পাবেন |
|---|---|
| `rolling(7).mean()` | এই সারি ও তার আগের ছয়টি সারির গড় |
| `cumsum()` | এই সারি পর্যন্ত মোট |
| `shift(1)` | আগের সারির মান |
| `diff()`, `pct_change()` | আগের সারির তুলনায় পরিবর্তন: পরিমাণে বা অনুপাতে |
| `rank(ascending=False)` | কততম স্থান, সবচেয়ে বড় মানটি প্রথম |

`rolling(7)`-এর প্রথম ছয়টি সারি ফাঁকা থাকে, কারণ তখনো সাতটি সারি পাওয়া যায়নি। `min_periods=1` দিলে ছোট Window-ও চলে।

আগে `groupby` লিখলে প্রতিটি দলের হিসাব আলাদা হয়: `sales.groupby("customer")["amount"].cumsum()` প্রতিটি ক্রেতার জন্য নতুন করে শুরু হয়। `rank` ছাড়া বাকি সবগুলোই সারির ক্রমের ওপর নির্ভর করে, তাই আগে তারিখ অনুযায়ী সাজিয়ে নিন।

<!-- example -->
### বাস্তব উদাহরণ: দোকানের বিক্রি কি বাড়ছে?

```python shop_report/trends.py
def add_trend(daily: pd.Series) -> pd.DataFrame:
    month = daily.index.strftime("%Y-%m")
    return pd.DataFrame({
        "sales": daily,
        "week_average": daily.rolling(7).mean().round(),
        "month_so_far": daily.groupby(month).cumsum(),
        "change": daily.diff(7),
    })
```

একেক দিনের বিক্রি অনেক ওঠানামা করে। সাত দিনের গড়ে সপ্তাহের প্রতিটি বার ঠিক একবার থাকে, তাই বিক্রি কোন দিকে যাচ্ছে তা বোঝা যায়। `month_so_far` প্রতি মাসের ১ তারিখে নতুন করে শুরু হয়। `diff(7)` একটি দিনকে তুলনা করে এক সপ্তাহ আগের একই বারের সঙ্গে।

<!-- mistake -->
### সাধারণ ভুল: সারিকে দিন ভাবা

`rolling(7)` সাতটি সারি গোনে। যেদিন বিক্রি হয়নি সেই দিন টেবিলে না থাকলে সাতটি সারি এক সপ্তাহের বেশি সময় জুড়ে থাকে। এই প্রকল্পে তাই আগে `resample("D")` দিয়ে এমন দিনের পাশে শূন্য বসানো হয়। Index-এ তারিখ থাকলে `rolling("7D")`-ও লিখতে পারেন, যা সব সময় সাত দিনই বোঝায়।

## Method Chaining
<!-- id: method-chaining; level: advanced -->

প্রায় প্রতিটি Method নতুন একটি টেবিল ফেরত দেয়, তাই সেই ফলাফলের ওপরই পরের Method ডাকা যায়। পুরোটা গোল বন্ধনীতে রাখলে প্রতিটি ধাপ আলাদা লাইনে লেখা যায়:

| ধাপ | যা করে |
|---|---|
| `.loc[…]`, `.query(…)` | শুধু কিছু সারি রাখে |
| `.assign(…)` | কলাম যোগ করে |
| `.groupby(…).agg(…)` | দল ধরে হিসাব করে |
| `.sort_values(…)` | সাজায় |
| `.pipe(function, …)` | টেবিলটি আপনার নিজের Function-কে দেয় |

কোডটি রান্নার রেসিপির মতো ওপর থেকে নিচে পড়া যায়। `orders2` বা `orders_final`-এর মতো নামও লাগে না, যেগুলো সহজেই গুলিয়ে যায়।

মাঝপথে টেবিলটির কোনো নাম থাকে না। তখন তার কলামকে বোঝায় `pd.col("amount")`, যা pandas 3.0-এ নতুন এসেছে। পুরোনো কোডে দেখা যায় `lambda table: table["amount"]`। সেটি এখনো চলে, লম্বা হিসাবেও মানায়।

মাঝখানে কী ঘটছে তা দেখতে পরের লাইনগুলোকে মন্তব্য বানিয়ে দিন, অথবা `.pipe`-এ এমন ছোট একটি Function দিন, যা `shape` ছাপায় এবং টেবিলটি ফেরত দেয়। ধাপ খুব বেশি হয়ে গেলে ভালো নাম দিয়ে কয়েকটি Function-এ ভাগ করে নিন।

<!-- example -->
### বাস্তব উদাহরণ: সবচেয়ে বেশি বিক্রির পণ্য

```python shop_report/reports.py
return (
    sales
    .assign(profit_each=pd.col("unit_price") - pd.col("cost"))
    .groupby("name")
    .agg(pieces=("quantity", "sum"), sales=("amount", "sum"), profit_each=("profit_each", "mean"))
    .sort_values("sales", ascending=False)
    .head(count)
    .round(0)
)
```

`profit_each` তৈরি হয় প্রথম ধাপে, আর কাজে লাগে তার দুই ধাপ পরে। `sales` টেবিলে এই কলাম কখনোই আসে না। কোনো ধাপ কী করে জানতে চাইলে সেই লাইন পর্যন্ত চালিয়ে দেখুন।

<!-- mistake -->
### সাধারণ ভুল: মাঝপথে পুরোনো টেবিল ব্যবহার করা

`.assign(double=sales["profit_each"] * 2)` লিখলে `KeyError` হয়, কারণ `profit_each` আছে শুধু মাঝপথের টেবিলে। কলামটি দুই টেবিলেই থাকলে বিপদ আরও বেশি। pandas তখন কোনো ত্রুটি ছাড়াই পুরোনো মানগুলো নেয়। `pd.col` সব সময় এই ধাপের টেবিলকেই বোঝায়।

## Copy-on-Write
<!-- id: copy-on-write; level: advanced -->

`sales` থেকে অক্টোবরের অর্ডারগুলো নিয়ে সেগুলোতে কিছু বদলালেন। `sales`-ও কি বদলে যাবে? পুরোনো সংস্করণে উত্তর ছিল "কখনো কখনো", আর `SettingWithCopyWarning` দেখে অনেক শিক্ষার্থী ধাঁধায় পড়তেন। pandas 3.0 থেকে নিয়ম একটিই, যার নাম **Copy-on-Write**: প্রতিটি ফলাফল কপির মতো আচরণ করে।

- একটি অংশ নিয়ে বদলালে মূল টেবিল আগের মতোই থাকে।
- `rename`-এর মতো Method মানগুলো সঙ্গে সঙ্গে কপি করে না। কোনো একটি টেবিল না বদলানো পর্যন্ত দুটিই একই মেমোরি ব্যবহার করে। তাই নিয়মটি নিরাপদ, আবার দ্রুতও।
- কোনো টেবিল বদলাতে চাইলে তার নাম লিখে সবকিছু এক ধাপে করুন: `sales.loc[rows, "amount"] = 0`।
- পুরোনো সেই সতর্কবার্তা এড়াতে এখন আর `.copy()` লাগে না।
- `to_numpy()` যে Array দেয়, তা টেবিলের মেমোরিই ব্যবহার করতে পারে। তখন সেটি শুধু পড়া যায়, বদলানো যায় না। বদলাতে চাইলে নিন `to_numpy(copy=True)`।

<!-- example -->
### বাস্তব উদাহরণ: দুটি পরীক্ষায় তার প্রমাণ

```python tests/test_copy_on_write.py
def test_memory_is_shared_until_somebody_writes(sales):
    renamed = sales.rename(columns={"amount": "taka"})
    assert np.shares_memory(renamed["taka"], sales["amount"])

    renamed.loc[0, "taka"] = 0
    assert not np.shares_memory(renamed["taka"], sales["amount"])
    assert sales.loc[0, "amount"] == 2400


def test_two_steps_change_nothing_and_one_step_does(sales):
    with pytest.warns(ChainedAssignmentError):
        sales["amount"][0] = 0
    assert sales.loc[0, "amount"] == 2400

    sales.loc[0, "amount"] = 0
    assert sales.loc[0, "amount"] == 0
```

প্রথম পরীক্ষায় `renamed`-এ নতুন মান লেখার মুহূর্তে কপিটি তৈরি হয়। দ্বিতীয় পরীক্ষাটি দেখায় **Chained Assignment**। `sales["amount"]` থেকে পাওয়া Series কপির মতো আচরণ করে, তাই শূন্যটি হারিয়ে যায়। pandas তখন `ChainedAssignmentError` দিয়ে সতর্ক করে। আর `loc` কাজটি এক ধাপেই করে।

<!-- mistake -->
### সাধারণ ভুল: একটি কলামের ওপর `inplace=True` লেখা

`sales["amount"].fillna(0, inplace=True)` মান বসায় একটি কপিতে, `sales`-এর ফাঁকা জায়গা ফাঁকাই থাকে। পুরোনো অনেক টিউটোরিয়ালে এমন লাইন পাবেন। তার বদলে লিখুন `sales["amount"] = sales["amount"].fillna(0)`।

## বড় ফাইল ও কলামের ধরন
<!-- id: large-files-and-types; level: advanced -->

pandas পুরো টেবিলটি মেমোরিতে রাখে। কোন কলামে কত Byte লাগছে, তা দেখায় `table.memory_usage(deep=True)`। মেমোরি কমানোর উপায় কয়েকটি:

- **ছোট ধরন:** `int64`-এ প্রতিটি সংখ্যার জন্য লাগে ৮ Byte। `int32`-এ লাগে ৪, আর তাতে প্রায় ২০০ কোটি পর্যন্ত সংখ্যা ধরে। `int8`-এ লাগে ১, তবে সীমা ১২৭ পর্যন্ত।
- **`category`**, যখন একই লেখা বারবার আসে, যেমন এলাকার নাম: প্রতিটি নাম রাখা হয় একবার, আর সারিতে সারিতে থাকে শুধু ছোট একটি সংখ্যা।
- **কম কলাম**, `usecols` দিয়ে।
- **অংশে অংশে পড়া:** `chunksize` দিলে `read_csv` একটির পর একটি অংশ দেয়।
- CSV-এর বদলে **Parquet**: এই ফাইল আকারে ছোট, কলামের ধরন মনে রাখে, আর আলাদা করে একেকটি কলাম পড়া যায়।

`python -m shop_report.large_files` পাঁচ লাখ অর্ডার নিয়ে এগুলো পরীক্ষা করে দেখায়। মেমোরিতে ৩৬.৭ MB নেমে আসে ১১.৫ MB-তে, আর ডিস্কে ২১.২ MB নেমে আসে ৩.৫ MB-তে। তথ্য আপনার মেমোরির চেয়ে অনেক বড় হয়ে গেলে গোনার কাজটি [PostgreSQL](../14-postgresql/README.bn.md)-এর মতো কোনো ডেটাবেসকে দিন।

<!-- example -->
### বাস্তব উদাহরণ: যেকোনো আকারের ফাইল

```python shop_report/large_files.py
totals = pd.Series(dtype="int64")
columns = ["area", "quantity", "unit_price", "status"]
with pd.read_csv(path, usecols=columns, chunksize=rows_at_once) as parts:
    for part in parts:
        sold = part[part["status"] == "delivered"]
        amounts = (sold["quantity"] * sold["unit_price"]).groupby(sold["area"]).sum()
        totals = totals.add(amounts, fill_value=0)
return totals.astype("int64").sort_values(ascending=False)
```

একবারে মেমোরিতে থাকে মাত্র এক লাখ সারি। প্রতিটি অংশ থেকে পাওয়া যায় কয়েকটি যোগফল, আর `add` সেগুলো আগের যোগফলের সঙ্গে যোগ করে। যে এলাকা দুটির মধ্যে শুধু একটিতে আছে, তার জন্য লাগে `fill_value=0`। গড় চাইলে যোগফল ও সংখ্যা দুটিই জমাতে থাকুন, ভাগ করুন একেবারে শেষে। কয়েকটি গড়ের গড় সাধারণত ভুল হয়।

<!-- mistake -->
### সাধারণ ভুল: এমন ছোট ধরন নেওয়া, যাতে ফলাফল ধরে না

পরিমাণ `int8`-এ ধরে, কিন্তু `quantity * 50` না-ও ধরতে পারে। ফলাফলের ধরনও থাকে `int8`, তাই ৩ × ৫০ হয়ে যায় −১০৬, অথচ কোনো ত্রুটি দেখা যায় না। এমন ধরন বেছে নিন, যাতে ফলাফলেরও জায়গা হয়, অথবা হিসাবের আগে `astype("int64")` লিখুন।

## তথ্য ও কোড পরীক্ষা করা
<!-- id: testing-data; level: advanced -->

ভুল প্রতিবেদন আর সঠিক প্রতিবেদন দেখতে হুবহু এক। তাই পরীক্ষা করতে হয় দুটি জিনিস।

**কোড**, যখনই তা বদলান: এমন একটি ছোট টেবিল দিন, যার উত্তর আপনার জানা, তারপর `pytest` চালান। `pandas.testing.assert_frame_equal(result, expected)` মান, ধরন, কলামের নাম ও Index মিলিয়ে দেখে, আর কোথায় মিলছে না তা জানায়। দশমিক সংখ্যায় খুব সামান্য পার্থক্য থাকলে এটি তা মেনে নেয়।

**তথ্য**, যতবার প্রোগ্রাম চলে ততবার। নতুন তালিকায় এমন ভুল আসে, যা কোনো পরীক্ষায় ধরা ছিল না। কাজের কয়েকটি নিয়ম:

- কোনো অর্ডার নম্বর দুবার নেই।
- দরকারি কোনো মান ফাঁকা নেই।
- প্রতিটি সংখ্যা বিশ্বাসযোগ্য সীমার মধ্যে আছে।
- `merge`-এর পর সারির সংখ্যা বদলায় না।

কোনো নিয়ম না মিললে প্রোগ্রাম থামিয়ে দিন। ভুল প্রতিবেদনের চেয়ে প্রতিবেদন না থাকা ভালো। নিয়ম অনেক হলে Pandera নামের Package দিয়ে সেগুলো টেবিলের একটি বর্ণনা হিসেবে লিখে রাখতে পারেন।

<!-- example -->
### বাস্তব উদাহরণ: প্রতিবেদনের আগে চারটি নিয়ম

```python shop_report/checks.py
def check_sales(sales: pd.DataFrame) -> pd.DataFrame:
    broken = {
        "an order appears twice": sales["order_id"].duplicated(),
        "a needed value is missing": sales[NEEDED].isna().any(axis="columns"),
        "a quantity isn't between 1 and 50": ~sales["quantity"].between(1, 50),
        "an amount isn't quantity times price": sales["amount"] != sales["quantity"] * sales["unit_price"],
    }
    found = [f"{rule} ({rows.sum()} rows)" for rule, rows in broken.items() if rows.any()]
    if found:
        raise DataProblem("; ".join(found))
    return sales
```

প্রতিটি নিয়ম একটি Mask, যেখানে নিয়ম না মানা সারিগুলো `True`। প্রোগ্রাম থামার আগে সব নিয়ম যাচাই করা হয়, তাই সব সমস্যা একসঙ্গে দেখা যায়। Function-টি টেবিলটিকে না বদলে ফেরত দেয়, তাই অন্য ধাপের মাঝে এভাবে বসানো যায়: `.pipe(check_sales)`।

<!-- mistake -->
### সাধারণ ভুল: `assert result == expected` লেখা

`==` প্রতিটি ঘর মেলায় এবং `True` ও `False`-এর আস্ত একটি টেবিল দেয়। `assert`-এর দরকার একটিমাত্র উত্তর, তাই Python `ValueError` দেয়। লিখুন `assert_frame_equal(result, expected)`। `result.equals(expected)`-ও একটি উত্তর দেয়, তবে কোথায় মিলছে না তা বলে না।
