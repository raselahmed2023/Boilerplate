# NumPy-এর ধারণাসমূহ

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

NumPy সংখ্যার পুরো একটি ছক নিয়ে একবারেই হিসাব করে। এখানকার ধারণাগুলো নেওয়া হয়েছে ছোট একটি প্রোগ্রাম থেকে, যা বাংলাদেশের ছয়টি জেলার এক বছরের বৃষ্টি ও তাপমাত্রার প্রতিবেদন দেখায়। এর সংখ্যাগুলো বানানো।

<!-- contents -->
**প্রাথমিক স্তর:** [Array ও Shape](#array-ও-shape) · [Array তৈরি করা](#array-তৈরি-করা) · [Indexing ও Slicing](#indexing-ও-slicing) · [তথ্যের ধরন (dtype)](#তথ্যের-ধরন-dtype) · [Vectorized হিসাব](#vectorized-হিসাব) · [Aggregation ও Axis](#aggregation-ও-axis)

**মধ্যম স্তর:** [Boolean Mask](#boolean-mask) · [Broadcasting](#broadcasting) · [Reshape ও Stack](#reshape-ও-stack) · [সাজানো ও unique](#সাজানো-ও-unique) · [Random সংখ্যা](#random-সংখ্যা) · [ফাঁকা মান (nan)](#ফাঁকা-মান-nan)

**উচ্চতর স্তর:** [View ও Copy](#view-ও-copy) · [Linear Algebra](#linear-algebra) · [মেমোরি ও গতি](#মেমোরি-ও-গতি) · [ফাইলে রাখা ও memmap](#ফাইলে-রাখা-ও-memmap)
<!-- /contents -->

## Array ও Shape
<!-- id: arrays-and-shapes; level: beginner -->

**Array** হলো একই ধরনের অনেকগুলো মানের একটি ব্লক। NumPy পুরো ব্লকটি নিয়ে একসঙ্গে হিসাব করে। এতে Python-এর List-এর চেয়ে কম কোড লাগে, আর মান অনেক হলে কাজও হয় অনেক দ্রুত। ইনস্টল করতে `python -m pip install numpy` চালান, আর ফাইলের শুরুতে লিখুন `import numpy as np`।

Array সম্পর্কে সবার আগে জানতে হয় তার **Shape**, অর্থাৎ কোন দিকে কয়টি মান আছে। প্রতিটি দিককে বলে **Axis**।

| যা লিখবেন | ছয় জেলার এক বছরের বৃষ্টির ছকে যা পাবেন |
|---|---|
| `rain.shape` | `(365, 6)`: ৩৬৫টি সারি ও ৬টি কলাম |
| `rain.ndim` | `2`, অর্থাৎ Axis কয়টি |
| `rain.size` | `2190`, অর্থাৎ মোট কয়টি মান |
| `rain.dtype` | `float64`, অর্থাৎ প্রতিটি মানের ধরন |

একটি Axis থাকলে Shape হয় `(365,)`-এর মতো। কমাটি ভুল নয়, এক মানের Tuple লেখার নিয়মই এমন। সব সারির দৈর্ঘ্য সমান হতে হবে। কোনো হিসাব না মিললে আগে Shape-গুলো দেখে নিন।

<!-- example -->
### বাস্তব উদাহরণ: কলাম কম থাকলে ছকটি না নেওয়া

```python weather_report/models.py
shape = (len(self.dates), len(self.districts))
for name, values in (("rain", self.rain), ("temperature", self.temperature)):
    if values.shape != shape:
        raise WeatherError(f"The {name} table has the shape {values.shape}, but {shape} was expected.")
```

প্রতিদিনের জন্য একটি সারি আর প্রতি জেলার জন্য একটি কলাম থাকতে হবে। কোনো কলাম না থাকলে প্রোগ্রাম এখানেই স্পষ্ট বার্তা দিয়ে থেমে যায়, পরে গিয়ে ভুল প্রতিবেদন দেখায় না।

<!-- mistake -->
### সাধারণ ভুল: `(3,)` ও `(1, 3)` গুলিয়ে ফেলা

`np.array([1, 2, 3])`-এর Axis একটি, Shape `(3,)`। আর `np.array([[1, 2, 3]])`-এর Axis দুটি, Shape `(1, 3)`: একটি সারি, তাতে তিনটি কলাম। পর্দায় দুটি প্রায় একই রকম দেখায়, কিন্তু অনেক হিসাবে ফল আলাদা হয়। শুরুর বন্ধনী কয়টি তা গুনুন, অথবা `ndim` দেখুন।

## Array তৈরি করা
<!-- id: creating-arrays; level: beginner -->

`np.array([4.5, 0, 12])` একটি List থেকে Array বানায়। List-এর ভেতরে List থাকলে হয় সারি ও কলাম। বড় Array লাগলে কোনো একটি Function-কে Shape অথবা সীমা বলে দিন:

| যা লিখবেন | যা পাবেন |
|---|---|
| `np.zeros((2, 3))` | দুই সারি ও তিন কলামে শুধু `0.0` |
| `np.full(4, 25.4)` | চারবার `25.4` |
| `np.arange(0, 10, 2)` | `[0 2 4 6 8]`: শেষের মানটি বাদ |
| `np.linspace(0, 10, 5)` | `[0. 2.5 5. 7.5 10.]`: শেষেরটিসহ পাঁচটি মান |
| `np.eye(3)` | ৩ × ৩ ছক, ওপরের বাঁ কোণ থেকে নিচের ডান কোণ পর্যন্ত ১ |
| `np.zeros_like(rain)` | `rain`-এর Shape ও ধরনে শুধু শূন্য |

`np.ones` কাজ করে `np.zeros`-এর মতোই। `np.empty` সামান্য দ্রুত হতে পারে, তবে তাতে মেমোরির পুরোনো সংখ্যাই থেকে যায়। তাই পড়ার আগে প্রতিটি ঘরে নতুন মান বসান।

আসল তথ্য বেশির ভাগ সময় ফাইল থেকেই আসে। `np.loadtxt("data/rain.csv", delimiter=",", skiprows=2, usecols=range(1, 7))` এই প্রকল্পের সংখ্যার ছয়টি কলাম পড়ে, প্রথম দুটি লাইন আর তারিখগুলো বাদ দেয়।

<!-- example -->
### বাস্তব উদাহরণ: এক বছরের প্রতিটি দিন

```python weather_report/sample.py
def dates_of(year: int) -> Dates:
    return np.arange(f"{year}-01-01", f"{year + 1}-01-01", dtype="datetime64[D]")
```

`datetime64[D]` হলো তারিখের জন্য NumPy-এর নিজস্ব ধরন, যা দিন ধরে গোনে। গণনা শুরু হয় ১ জানুয়ারি থেকে এবং শেষের তারিখটি বাদ পড়ে, তাই সর্বশেষ মান ৩১ ডিসেম্বর। ২০২৪ সালের জন্য পাওয়া যায় ৩৬৬টি মান, অথচ অধিবর্ষের জন্য আলাদা কোনো কোড লাগে না।

<!-- mistake -->
### সাধারণ ভুল: `arange`-এ 0.1-এর মতো ধাপ দেওয়া

`np.arange(1, 1.3, 0.1)`-এর থামার কথা ১.৩-এর আগে, অথচ এটি চারটি মান দেয়, আর শেষেরটি প্রায় ১.৩। কম্পিউটার ০.১ নিখুঁতভাবে রাখতে পারে না, তাই মাঝে মাঝে একটি মান বেশি চলে আসে। এমন ধাপের জন্য `np.linspace(1, 1.2, 3)` লিখুন। সেখানে কয়টি মান চান, তা আপনি নিজেই ঠিক করেন।

## Indexing ও Slicing
<!-- id: indexing-and-slicing; level: beginner -->

মান বেছে নিতে হয় তৃতীয় বন্ধনী দিয়ে। প্রতিটি Axis-এর জন্য একটি অবস্থান দিন, আগে সারি, তারপর কলাম। গণনা শুরু হয় ০ থেকে, আর `-1` মানে সবার শেষেরটি।

| যা লিখবেন | যা পাবেন, যদি `rain`-এর Shape হয় `(365, 6)` |
|---|---|
| `rain[0, 2]` | একটি সংখ্যা: তৃতীয় জেলার প্রথম দিন |
| `rain[0]` | সব জেলার প্রথম দিন, Shape `(6,)` |
| `rain[:, 2]` | তৃতীয় জেলার সব দিন, Shape `(365,)` |
| `rain[31:59, :2]` | প্রথম দুই জেলার ফেব্রুয়ারি মাস, Shape `(28, 2)` |
| `rain[::7]` | সাত দিন পরপর একটি দিন |
| `rain[[0, 364]]` | প্রথম ও শেষ দিন, একটি List দিয়ে বেছে নেওয়া |

`start:stop:step`-কে বলে **Slice**, আর শুধু `:` মানে সবটুকু। Python-এর List-এর মতোই শেষের অবস্থানটি বাদ থাকে। অবস্থানের List দিয়ে মান বেছে নেওয়াকে বলে **Fancy Indexing**।

বেছে নেওয়া জায়গায় নতুন মান লেখাও যায়। `rain[0, 2] = 4.5` একটি সংখ্যা বদলায়, আর `rain[:31] = 0` পুরো জানুয়ারি মাসকে শূন্য করে দেয়।

<!-- example -->
### বাস্তব উদাহরণ: পুরো ছক থেকে একটি জেলা

```python weather_report/report.py
kinds = calculate.count_kinds(weather.rain[:, column])
weeks = calculate.by_week(weather.rain)[:, column]
curve = calculate.yearly_curve(weather.temperature)[:, column]
first_day = weather.dates[weeks.argmax() * 7]
```

`[:, column]` মানে সব সারি, কিন্তু কলাম একটিই। এই লাইনগুলোতে এটি তিনবার আছে। শেষ লাইনটি সবচেয়ে বৃষ্টির সপ্তাহ থেকে তারিখ বের করে: ২৬ নম্বর সপ্তাহ শুরু হয় ১৮২ নম্বর অবস্থানে।

<!-- mistake -->
### সাধারণ ভুল: কলামের জন্য `rain[:][2]` লেখা

দেখে মনে হয় এটি তৃতীয় জেলা, আসলে এটি তৃতীয় দিন। `rain[:]` মানে আবার সেই পুরো ছক, আর `[2]` তার ২ নম্বর সারিটি নেয়। Python কোনো ত্রুটি দেখায় না। দুটি অবস্থান একই বন্ধনীতে লিখুন: `rain[:, 2]`।

## তথ্যের ধরন (dtype)
<!-- id: data-types; level: beginner -->

প্রতিটি Array-র একটিই **dtype** থাকে, অর্থাৎ তার সব মানের ধরন এক। সংখ্যা দেখে NumPy নিজেই এটি ঠিক করে: `[1, 2]` থেকে হয় পূর্ণ সংখ্যা, আর `[1, 2.5]` থেকে দুটিই হয় `float64`।

| ধরন | যখন ব্যবহার করবেন | প্রতিটি মানে কত Byte |
|---|---|---|
| `float64` | মাপা সংখ্যা, সাধারণত এটিই লাগে | 8 |
| `float32` | খুব বেশি মাপা সংখ্যা, প্রায় ৭টি অঙ্ক ঠিক থাকে | 4 |
| `int64` | গোনার কাজ | 8 |
| `uint8` | ০ থেকে ২৫৫ পর্যন্ত পূর্ণ সংখ্যা, যেমন ছবির Pixel | 1 |
| `bool` | হ্যাঁ বা না | 1 |
| `datetime64[D]` | তারিখ | 8 |

ধরন বলে দেওয়া যায় `dtype=` দিয়ে, আর বদলানো যায় `astype` দিয়ে, যা নতুন একটি Array দেয়। `astype(int)` দশমিকের অংশ কেটে ফেলে, তাই ২.৯ হয়ে যায় ২। কাছের পূর্ণ সংখ্যা চাইলে আগে `np.rint` ব্যবহার করুন।

লেখার দৈর্ঘ্য নির্দিষ্ট থাকে। "Dhaka" ও "Sylhet" দিয়ে Array বানিয়ে পরে তাতে লম্বা কোনো নাম বসালে ছয় অক্ষরের পরের অংশ বাদ পড়ে।

এই ওয়েবসাইটের Editor-এ পূর্ণ সংখ্যা হয় `int32`, কারণ ব্রাউজারের Python চলে ৩২ Bit-এ। এর সর্বোচ্চ মান প্রায় ২১৫ কোটি। আপনার কম্পিউটারে সেগুলো হয় `int64`, যাতে অনেক বড় সংখ্যাও ধরে।

<!-- example -->
### বাস্তব উদাহরণ: ৩৬৫টি তারিখের মাস বের করা

```python weather_report/calculate.py
def month_of(dates: Dates) -> NDArray[np.int64]:
    """The month of each date as a number from 0 (January) to 11 (December)."""
    return dates.astype("datetime64[M]").astype(np.int64) % 12
```

প্রথম `astype` প্রতিটি তারিখকে ছোট করে শুধু মাস পর্যন্ত রাখে: 2025-07-14 হয়ে যায় 2025-07। দ্বিতীয়টি সেটিকে সংখ্যায় বদলে দেয়, অর্থাৎ ১৯৭০ সালের জানুয়ারি থেকে কত মাস পেরিয়েছে। ১২ দিয়ে ভাগ করলে যা অবশিষ্ট থাকে, সেটিই বছরের মধ্যে মাসটির অবস্থান।

<!-- mistake -->
### সাধারণ ভুল: প্রয়োজনের চেয়ে ছোট ধরন নেওয়া

`np.array([200], dtype=np.uint8) + 100` লিখলে ৩০০ নয়, পাওয়া যায় ৪৪। `uint8`-এর সীমা ২৫৫ পর্যন্ত, তারপর গণনা আবার ০ থেকে শুরু হয়। একে বলে **Overflow**, আর Array-র হিসাবে NumPy তখন কোনো সতর্কবার্তা দেয় না। ফল কত বড় হতে পারে তা জানা থাকলে তবেই ছোট ধরন বেছে নিন।

## Vectorized হিসাব
<!-- id: vectorized-math; level: beginner -->

হিসাবটি আপনি একবার লেখেন, আর NumPy সেটি প্রতিটি মানের জন্য করে দেয়। এমন কোডকে বলে **Vectorized**। `celsius * 1.8 + 32` লিখলেই পুরো এক বছরের তাপমাত্রা বদলে যায়। দুটি Array-র Shape এক হলে NumPy অবস্থান ধরে ধরে মান মেলায়: `income - costs` প্রতিদিনের আয় থেকে সেদিনের খরচ বিয়োগ করে।

- `+ - * / // % **` প্রতিটি মানের ওপর কাজ করে, `<`, `>=` ও `==`-ও তা-ই করে।
- `np.sqrt`, `np.exp`, `np.log`, `np.cos` ও `np.abs` হলো প্রতিটি মানের জন্য Function। এদের বলে **ufunc**, পুরো নাম Universal Function।
- `np.round(x, 1)` দশমিকের পর এক ঘর রাখে, আর `np.clip(x, 0, 50)` প্রতিটি মানকে দুই সীমার ভেতরে আটকে রাখে।
- `np.maximum(a, b)` প্রতি জোড়া থেকে বড়টি নেয়।

Loop একটি থাকেই, তবে তা Python-এ চলে না। চলে **Compiled কোডে**, যা আগেই Processor-এর ভাষায় অনুবাদ করা থাকে। তাই `for` লেখার আগে দেখুন, পুরো Array-র জন্য এক লাইনেই কাজটি হয় কি না।

শূন্য দিয়ে ভাগ করলে প্রোগ্রাম থামে না। NumPy একটি `RuntimeWarning` দেখায়, আর ফলাফলে লেখে `inf` (অসীম) অথবা `nan` (কোনো সংখ্যা নয়)। এই ওয়েবসাইটের Editor-এ সতর্কবার্তাটি দেখা যায় না।

<!-- example -->
### বাস্তব উদাহরণ: ঋতু বদলের ঢেউ

```python weather_report/sample.py
day = np.arange(len(dates))
season = -np.cos(2 * np.pi * (day - 15) / 365)  # -1 in January, 1 in July
```

`day`-তে আছে ০ থেকে ৩৬৪ পর্যন্ত সংখ্যা। দ্বিতীয় লাইনটি এগুলোকে এমন মানে বদলে দেয়, যা জানুয়ারির মাঝামাঝি −১ থেকে বাড়তে বাড়তে জুলাইয়ে ১ হয়, তারপর আবার কমে। বানানো তাপমাত্রা তৈরি করতে প্রোগ্রামের এই ঢেউটি লাগে।

<!-- mistake -->
### সাধারণ ভুল: List দিয়ে হিসাব করা

`[10, 20] * 2` তালিকাটিকেই দুবার লেখে, ফল হয় `[10, 20, 10, 20]`। আর `np.array([10, 20]) * 2` দেয় `[20 40]`। তাই আগে তথ্যকে Array বানিয়ে নিন। Python-এর `math` Module-এর Function শুধু একক সংখ্যার জন্য: `math.sqrt`-কে Array দিলে `TypeError` হয়। তার বদলে `np.sqrt` লিখুন।

## Aggregation ও Axis
<!-- id: aggregation-and-axis; level: beginner -->

অনেকগুলো মান থেকে একটি মান বের করাকে বলে **Aggregation**: `sum`, `mean`, `min`, `max`, `np.median`, অথবা `std`, যা জানায় মানগুলো কতটা ছড়ানো। সবচেয়ে বড় মানটি কোথায় আছে, তা জানায় `argmax`।

কিছু বলে না দিলে NumPy পুরো Array নিয়ে হিসাব করে। কোন দিকটি মিলিয়ে যাবে, তা `axis` দিয়ে বলে দিতে হয়:

| যা লিখবেন | যা পাবেন, যদি `rain`-এর Shape হয় `(365, 6)` |
|---|---|
| `rain.sum()` | সবকিছুর একটিই যোগফল |
| `rain.sum(axis=0)` | দিনগুলো মিলিয়ে যায়: প্রতি জেলার একটি যোগফল, Shape `(6,)` |
| `rain.sum(axis=1)` | জেলাগুলো মিলিয়ে যায়: প্রতিদিনের একটি যোগফল, Shape `(365,)` |
| `rain.sum(axis=1, keepdims=True)` | একই যোগফল, তবে একটি কলাম হিসেবে, Shape `(365, 1)` |

`np.cumsum(x)` Array-কে ছোট করে না। এটি চলতি যোগফল দেয়, যেমন ১ জানুয়ারি থেকে আজ পর্যন্ত মোট বৃষ্টি। `any` ও `all` প্রশ্নের উত্তর দেয়: `(rain > 100).any(axis=0)` জানায়, কোন জেলায় এমন দিন অন্তত একটি ছিল।

<!-- example -->
### বাস্তব উদাহরণ: প্রতিটি জেলার দুটি সংখ্যা

```python weather_report/calculate.py
def total_rain(rain: Numbers) -> Numbers:
    return np.nansum(rain, axis=0)


def rainy_days(rain: Numbers) -> NDArray[np.intp]:
    return np.count_nonzero(rain >= RAINY_DAY, axis=0)
```

দুটি Function-ই Axis 0, অর্থাৎ দিনের দিকটি সরিয়ে দেয়। থাকে ছয়টি সংখ্যা, প্রতি জেলার একটি। `nansum` হলো এমন `sum`, যা ফাঁকা মান বাদ দেয়। `rain >= RAINY_DAY` কতবার সত্য হলো, তা গোনে `count_nonzero`।

<!-- mistake -->
### সাধারণ ভুল: `axis=0` মানে "প্রতি সারির জন্য" ভাবা

অনেকেই ভাবেন, `axis=0` লিখলে প্রতি সারির জন্য একটি ফল আসবে। আসলে উল্টো: যে Axis-এর নাম দেবেন, সেটিই মিলিয়ে যাবে। ফলাফলের Shape দেখুন। ছয় জেলার ফল চেয়ে ৩৬৫টি সংখ্যা পেলে বুঝবেন ভুল Axis দিয়েছেন।

## Boolean Mask
<!-- id: boolean-masks; level: intermediate -->

`rain > 50` প্রতিটি মান তুলনা করে এবং একই Shape-এ `True` ও `False`-এর একটি Array দেয়। একে বলে **Mask**। তৃতীয় বন্ধনীতে দিলে যেখানে `True`, শুধু সেই মানগুলো থাকে।

| যা লিখবেন | যা করে |
|---|---|
| `rain[rain > 50]` | সব ভারী বৃষ্টি বেছে নেয়, ফলাফলের Axis একটি |
| `rain[rain > 50] = 50` | শুধু এই মানগুলো বদলায় |
| `np.where(rain > 50, 50, rain)` | নতুন Array বানায়: Mask সত্য হলে ৫০, নইলে আগের মান |
| `np.count_nonzero(rain > 50)` | কয়টি সত্য তা গোনে |
| `np.nonzero(rain > 50)` | এই মানগুলোর সারি ও কলাম জানায় |

একাধিক Mask জুড়তে লিখুন `&` (এবং), `|` (অথবা) ও `~` (না)। প্রতিটি তুলনাকে আলাদা বন্ধনীতে রাখুন: `(rain >= 10) & (rain < 50)`।

Mask-এ প্রতি সারির জন্য একটি করে মানও থাকতে পারে। তখন পুরো সারি বেছে নেওয়া যায়: জানুয়ারির নম্বর ০ হলে `rain[months == 6]`-এ থাকে ছয় জেলাসহ জুলাইয়ের ৩১ দিন।

<!-- example -->
### বাস্তব উদাহরণ: প্রতি মাসের জন্য একটি সারি

```python weather_report/calculate.py
def by_month(calculate: Callable[..., Numbers], dates: Dates, values: Numbers) -> Numbers:
    """Calculates one row for each month. The result has the shape (12, districts)."""
    months = month_of(dates)
    return np.stack([calculate(values[months == month], axis=0) for month in range(12)])
```

`months == month` শুধু একটি মাসের দিনগুলোর জন্য সত্য, তাতে ২৮ দিন থাকুক বা ৩১ দিন। `calculate`-এর জায়গায় বৃষ্টির জন্য আসে `np.nansum`, তাপমাত্রার জন্য `np.nanmean`। শেষে `np.stack` বারোটি সারিকে একসঙ্গে বসিয়ে দেয়।

<!-- mistake -->
### সাধারণ ভুল: দুটি Mask-এর মাঝে `and` লেখা

`rain > 10 and rain < 50` লিখলে `ValueError` হয়: "The truth value of an array with more than one element is ambiguous"। `and`-এর দরকার একটিমাত্র হ্যাঁ বা না, অথচ Mask-এ উত্তর অনেকগুলো। লিখুন `(rain > 10) & (rain < 50)`। বন্ধনী না দিলেও ত্রুটি হয়, কারণ Python তখন আগে `10 & rain` হিসাব করে।

## Broadcasting
<!-- id: broadcasting; level: intermediate -->

`rain / 25.4` লিখলে একটি ছকের সঙ্গে একটিমাত্র সংখ্যার হিসাব হয়, আর NumPy সংখ্যাটি প্রতিটি মানের জন্য ব্যবহার করে। আলাদা Shape-এর দুটি Array নিয়েও এমন হিসাব চলে। একে বলে **Broadcasting**।

NumPy দুটি Shape মেলায় ডান দিক থেকে বাঁ দিকে। দুটি দৈর্ঘ্য মানিয়ে যায়, যদি সেগুলো সমান হয়, অথবা একটি ১ হয় বা না থাকে। সেই দিকে ছোট Array-টি বারবার ব্যবহার করা হয়, মেমোরিতে কোনো কপি ছাড়াই।

| দুটি Shape | ফলাফল |
|---|---|
| `(365, 6)` ও `(6,)` | `(365, 6)`: প্রতি জেলার জন্য একটি মান |
| `(365, 6)` ও `(365, 1)` | `(365, 6)`: প্রতিদিনের জন্য একটি মান |
| `(365, 1)` ও `(6,)` | `(365, 6)`: প্রতিটি দিনের সঙ্গে প্রতিটি জেলা |
| `(365, 6)` ও `(365,)` | `ValueError`: ৬ ও ৩৬৫ মানায় না |

`np.newaxis` ১ দৈর্ঘ্যের নতুন একটি Axis যোগ করে। `x`-এর Shape `(365,)` হলে `x[:, np.newaxis]`-এর Shape হয় `(365, 1)`। যোগফল বা গড় বের করার সময় `keepdims=True` দিলেও এমন একটি Axis থেকে যায়।

<!-- example -->
### বাস্তব উদাহরণ: প্রতিটি দিনের সঙ্গে প্রতিটি জেলা

```python weather_report/sample.py
season = -np.cos(2 * np.pi * (day - 15) / 365)  # -1 in January, 1 in July
usual = AVERAGE_TEMPERATURE + WINTER_SUMMER_SWING * season[:, np.newaxis]
```

`season`-এ প্রতিদিনের জন্য একটি মান আছে, আর `np.newaxis` সেটিকে `(365, 1)` Shape-এর একটি কলাম বানায়। বাকি দুটিতে প্রতি জেলার জন্য একটি করে মান, `(6,)`। সব মিলিয়ে পাওয়া যায় প্রতিটি জেলার প্রতিদিনের স্বাভাবিক তাপমাত্রা: `(365, 6)`।

<!-- mistake -->
### সাধারণ ভুল: `keepdims` দিতে ভুলে যাওয়া

প্রতিদিনের গড় বিয়োগ করতে লিখলেন `rain - rain.mean(axis=1)`। গড়ের Shape `(365,)`, তাই NumPy হিসাবটি করে না। `keepdims=True` দিলে সেটি হয় `(365, 1)`, তখন মানিয়ে যায়। বর্গাকার ছকে বিপদ আরও বেশি। `(6, 6)` ও `(6,)` সব সময়ই মানায়, তাই NumPy ভুল দিকে হিসাব করে, অথচ কোনো ত্রুটি দেখায় না।

## Reshape ও Stack
<!-- id: reshape-and-stack; level: intermediate -->

`reshape` একই মানগুলোকে সারি ধরে ধরে নতুন Shape-এ সাজায়। মানের সংখ্যা একই থাকতে হবে: ৩৬৪ দিন ঠিকঠাক বসে `(52, 7)`-এ। একটি দৈর্ঘ্যের জায়গায় `-1` লিখলে NumPy নিজেই সেটি বের করে নেয়: `days.reshape(-1, 7)`।

- `x.ravel()` আবার সব মানকে এক লাইনে নিয়ে আসে।
- `x.T` সারি ও কলাম অদলবদল করে। একে বলে **Transpose**।

কয়েকটি Array-কে একটি বানাতে আছে এই Function-গুলো:

| Function | যা করে |
|---|---|
| `np.concatenate([a, b], axis=0)` | আগে থেকে থাকা একটি Axis বরাবর `a`-এর পরে `b` বসায় |
| `np.stack([a, b])` | একই Shape-এর Array-গুলোকে নতুন একটি Axis বরাবর সাজায় |
| `np.column_stack([a, b])` | প্রতিটি Array-কে একটি করে কলাম বানায় |
| `np.vstack`, `np.hstack` | Array-গুলোকে ওপর-নিচে বা পাশাপাশি বসায় |

`np.split(x, 4)` করে উল্টো কাজটি, একটি Array-কে সমান চার ভাগে কাটে।

<!-- example -->
### বাস্তব উদাহরণ: দিন থেকে সপ্তাহ

```python weather_report/calculate.py
def by_week(rain: Numbers) -> Numbers:
    """Adds up the rain of each whole week. The result has the shape (weeks, districts)."""
    days, districts = rain.shape
    weeks = days // 7
    whole_weeks = rain[: weeks * 7].reshape(weeks, 7, districts)
    return np.nansum(whole_weeks, axis=1)
```

৩৬৫ দিনে হয় ৫২ সপ্তাহ আর এক দিন, তাই শেষ দিনটি বাদ যায়। `reshape` এরপর `(364, 6)` ছকটিকে `(52, 7, 6)` ব্লকে বদলে দেয়: সপ্তাহ, সপ্তাহের দিন, জেলা। Axis 1 বরাবর যোগ করলে প্রতি সপ্তাহের সাত দিনের যোগফল পাওয়া যায়।

<!-- mistake -->
### সাধারণ ভুল: সারি ও কলাম বদলাতে `reshape` ব্যবহার করা

`rain.reshape(6, 365)` ও `rain.T` দুটির Shape একই, কিন্তু ঠিক শুধু `rain.T`। `reshape` সারি ধরে ধরে মান পড়ে আর সেগুলো দিয়ে নতুন সারি ভরে। তখন প্রথম সারিতে থাকে ছকের প্রথম ৩৬৫টি সংখ্যা, যেখানে সব জেলা মিলেমিশে একাকার। কোনো ত্রুটি দেখা যায় না, শুধু প্রতিবেদনটি ভুল হয়।

## সাজানো ও unique
<!-- id: sorting-and-unique; level: intermediate -->

`np.sort(x)` সাজানো একটি কপি দেয়। `x.sort()` মূল Array-টিকেই সাজায়, কিছু ফেরত দেয় না। দুটিই ছোট থেকে বড় সাজায়, আর `[::-1]` লিখলে ক্রম উল্টে যায়।

অনেক সময় মান নয়, ক্রমটিই দরকার হয়। `np.argsort(totals)` অবস্থান দেয়: প্রথম সংখ্যাটি বলে সবচেয়ে ছোট যোগফল কোথায় আছে। এই অবস্থানগুলো দিয়ে অন্য Array-ও একইভাবে সাজানো যায়: `names[np.argsort(totals)]`।

| যা লিখবেন | যা পাবেন |
|---|---|
| `np.argpartition(x, -5)[-5:]` | সবচেয়ে বড় পাঁচটি মানের অবস্থান, এলোমেলো ক্রমে, তবে সাজানোর চেয়ে দ্রুত |
| `np.unique(x)` | প্রতিটি মান একবার, সাজানো অবস্থায় |
| `np.unique(x, return_counts=True)` | সঙ্গে কোনটি কতবার আছে |
| `np.digitize(x, limits)` | প্রতিটি মান কোন দলে পড়ে, সেই দলের নম্বর |
| `np.isin(x, [3, 5])` | একটি Mask: মানটি তালিকায় আছে কি না |

সাজানো Array-তে একটি মান কোথায় বসবে, তা বের করে `np.searchsorted`। `nan` সব সময় সবার শেষে যায়।

<!-- example -->
### বাস্তব উদাহরণ: শুকনো ও ভারী বৃষ্টির দিন গোনা

```python weather_report/calculate.py
def count_kinds(rain_of_one_district: Numbers) -> dict[str, int]:
    """How many days were dry, light, steady or heavy."""
    measured = rain_of_one_district[~np.isnan(rain_of_one_district)]
    kinds = KINDS[np.digitize(measured, KIND_LIMITS)]
    names, counts = np.unique(kinds, return_counts=True)
    return dict(zip(names.tolist(), counts.tolist(), strict=True))
```

সীমাগুলো হলো ১, ১০ ও ৫০ মিলিমিটার। `digitize` প্রতিটি দিনকে ০ থেকে ৩ পর্যন্ত একটি নম্বর দেয়, আর `KINDS[...]` নম্বরগুলোকে শব্দে বদলে দেয়। শব্দগুলো গোনে `unique`।

<!-- mistake -->
### সাধারণ ভুল: প্রতিটি কলাম আলাদাভাবে সাজানো

`np.sort(rain, axis=0)` প্রতিটি জেলাকে আলাদা করে সাজায়। এরপর একটি সারি আর একটি দিনের থাকে না, তারিখও আর মেলে না। পুরো সারি সরাতে চাইলে একটি কলাম ধরে সাজান: আগে `order = np.argsort(rain[:, 0])`, তারপর `rain[order]` ও `dates[order]`।

## Random সংখ্যা
<!-- id: random-numbers; level: intermediate -->

Random সংখ্যা আসে একটি **Generator** থেকে: `rng = np.random.default_rng(2025)`। বন্ধনীর সংখ্যাটিকে বলে **Seed**। একই Seed দিলে আবার একই সংখ্যাগুলো আসে, তাই পরীক্ষায় ফল মেলানো যায়, আর অন্য কেউও হিসাবটি হুবহু আবার করতে পারেন। Seed না দিলে প্রতিবার আলাদা সংখ্যা আসে।

| যা লিখবেন | যা পাবেন |
|---|---|
| `rng.random(5)` | ০ থেকে ১-এর মধ্যে পাঁচটি সংখ্যা, ১ বাদে |
| `rng.integers(1, 7, size=10)` | দশবার লুডুর ছক্কা চালার ফল, কারণ ৭ বাদ পড়ে |
| `rng.normal(26, 4, size=100)` | ২৬-এর আশপাশের মান, যার প্রায় দুই-তৃতীয়াংশ ২২ থেকে ৩০-এর মধ্যে |
| `rng.choice(names, size=3, replace=False)` | তিনটি আলাদা নাম |
| `rng.permutation(x)` | এলোমেলো করা একটি কপি |

পুরোনো কোডে `np.random.seed(1)` ও `np.random.rand(5)` দেখতে পাবেন। এগুলো এখনো চলে, তবে পুরো প্রোগ্রাম তখন লুকানো একটিই Generator ব্যবহার করে। নিজের একটি বানিয়ে Function-গুলোকে দিয়ে দিন।

এসব সংখ্যা আগে থেকে অনুমান করা সম্ভব। পাসওয়ার্ড ও গোপন কোডের জন্য Python-এর `secrets` Module ব্যবহার করুন।

<!-- example -->
### বাস্তব উদাহরণ: একটি বর্ষাকাল বানানো

```python weather_report/sample.py
def invent_rain(rng: np.random.Generator, dates: Dates) -> Numbers:
    size = (len(dates), len(DISTRICTS))
    is_wet = rng.random(size) < RAIN_CHANCE[month_of(dates)][:, np.newaxis]
    amount = rng.gamma(shape=1.2, scale=RAIN_ON_A_WET_DAY / 1.2, size=size)
    return np.where(is_wet, amount, 0.0).round(1)
```

জুলাইয়ে Random সংখ্যাটি ০.৭২-এর কম হলেই দিনটি বৃষ্টির, কিন্তু জানুয়ারিতে তা হতে হয় ০.০৪-এর কম। বৃষ্টির পরিমাণ আসে **Gamma Distribution** থেকে: বেশির ভাগ ছোট, অল্প কয়েকটি বড়, ঠিক আসল বৃষ্টির মতো। NumPy-এর নতুন সংস্করণে একই Seed থেকে অন্য সংখ্যা আসতে পারে, তাই এই প্রকল্পের নমুনা তথ্য ফাইলে রাখা আছে।

<!-- mistake -->
### সাধারণ ভুল: Loop-এর প্রতি ধাপে নতুন Generator বানানো

Loop-এর ভেতরে `np.random.default_rng(1).random()` লিখলে প্রতিবার একই সংখ্যা আসে, কারণ প্রতিটি নতুন Generator একেবারে শুরু থেকে শুরু করে। প্রোগ্রামের শুরুতে একটি Generator বানান, আর সব জায়গায় সেটিই ব্যবহার করুন।

## ফাঁকা মান (nan)
<!-- id: missing-values; level: intermediate -->

আবহাওয়ার কোনো স্টেশন নষ্ট হলে সেদিনের কোনো সংখ্যা থাকে না। এমন ফাঁকা জায়গায় NumPy রাখে `np.nan`, যার অর্থ "কোনো সংখ্যা নয়"। এটি একটি `float`, তাই পূর্ণ সংখ্যার Array-তে এটি রাখা যায় না।

`nan` ছড়িয়ে পড়ে: যোগফলের একটি মান `nan` হলে পুরো যোগফলই `nan` হয়। এতে ভুল যোগফল থেকে বাঁচা যায়, তবে একটি ফাঁকা দিনের জন্য পুরো বছরের হিসাব নষ্ট হয়। তাই এমন কিছু Function আছে, যেগুলো ফাঁকা মান বাদ দেয়:

| সাধারণ | ফাঁকা মান বাদ দিয়ে |
|---|---|
| `x.sum()` | `np.nansum(x)` |
| `x.mean()` | `np.nanmean(x)` |
| `x.max()` | `np.nanmax(x)` |

কোথায় কোথায় ফাঁকা, তার Mask দেয় `np.isnan(x)`। আর `np.nan_to_num(x, nan=0)` দেয় একটি কপি, যেখানে ফাঁকা জায়গায় ০ বসানো।

ফাঁকা জায়গায় কী বসাবেন, সেটি তথ্য সম্পর্কে একটি সিদ্ধান্ত। ০ বসালে যে দিনের মাপ নেই, সেটি শুকনো দিন হয়ে যায়। `np.nansum`-এও একই সমস্যা: পুরো মাসে কোনো মাপ না থাকলে যোগফল হয় ০। তাই কয়টি মান নেই, তা সব সময় জানিয়ে দিন।

<!-- example -->
### বাস্তব উদাহরণ: ফাঁকা মান যেন প্রথম না হয়

```python weather_report/calculate.py
def wettest_days(rain: Numbers, count: int) -> tuple[NDArray[np.intp], ...]:
    """The rows and the columns of the highest values, the wettest day first."""
    amounts = np.nan_to_num(rain, nan=-1).ravel()
    order = np.argsort(amounts)[::-1]
    return np.unravel_index(order[:count], rain.shape)
```

সাজানোর সময় `nan` যায় সবচেয়ে বড় সংখ্যারও পরে। `[::-1]` দিয়ে উল্টে দিলে ফাঁকা দিনগুলোকেই সবচেয়ে বৃষ্টির দিন মনে হতো। তাই প্রতিটি ফাঁকা মানকে আগে −১ করা হয়, যা আসল যেকোনো পরিমাণের চেয়ে কম। এক লাইনে সাজানো মানের অবস্থান থেকে আবার সারি ও কলাম বের করে `unravel_index`।

<!-- mistake -->
### সাধারণ ভুল: `==` দিয়ে ফাঁকা মান খোঁজা

`rain == np.nan` সব জায়গায় `False` হয়, কারণ `nan` কোনো কিছুর সমান নয়, এমনকি নিজেরও না। প্রোগ্রাম কোনো ফাঁকা মান খুঁজে পায় না, ত্রুটিও দেখায় না। লিখুন `np.isnan(rain)`। ফাঁকা মান আছে এমন দুটি Array মেলাতে লিখুন `np.array_equal(a, b, equal_nan=True)`।

## View ও Copy
<!-- id: views-and-copies; level: advanced -->

Slice কিছুই কপি করে না। `july = rain[181:212]` হলো একটি **View**, অর্থাৎ নতুন একটি Array Object, যা একই মেমোরির দিকে তাকিয়ে আছে। `july` বদলালে `rain`-ও বদলে যায়। এ জন্যই বিশাল Array থেকেও মুহূর্তে Slice নেওয়া যায়।

| যা লিখবেন | যা পাবেন |
|---|---|
| `x[10:20]`, `x[:, 0]`, `x[::2]`, `x.T` | View |
| `x.reshape(...)`, `x.ravel()` | সম্ভব হলে View, নইলে কপি |
| `x[[1, 5]]`, `x[x > 0]` | কপি |
| `x.copy()`, `x.flatten()`, `x.astype(float)`, `x + 1` | কপি |

একটি Slice-এর মানগুলো মেমোরিতে সমান দূরত্বে থাকে। এই দূরত্বকে বলে **Stride**। View বানাতে NumPy শুধু নতুন শুরুর জায়গা, নতুন Shape ও নতুন Stride লিখে রাখে। অবস্থানের List বা Mask-এর বেলায় দূরত্ব সমান হয় না, তাই মানগুলো কপি করতেই হয়।

দুটি Array একই মেমোরি ব্যবহার করছে কি না, তা জানায় `np.shares_memory(a, b)`। তবে `=`-এর বাঁ পাশে Mask বা List লিখলে মূল Array-ই বদলায়: `x[x > 0] = 0`।

<!-- example -->
### বাস্তব উদাহরণ: মূল মাপে হাত না দিয়ে ফাঁকা জায়গা পূরণ

```python weather_report/calculate.py
def without_gaps(temperature: Numbers) -> Numbers:
    """Fills each gap with the average of its district."""
    filled = temperature.copy()
    rows, columns = np.nonzero(np.isnan(filled))
    filled[rows, columns] = np.nanmean(temperature, axis=0)[columns]
    return filled
```

`.copy()` না থাকলে Function-টি সরাসরি অন্যের দেওয়া Array-তে লিখত। তখন মাপের তথ্যে আর কোনো ফাঁকা জায়গা থাকত না, পরের কোনো প্রতিবেদনও সেগুলো গুনতে পারত না। এমনটি যে ঘটে না, একটি পরীক্ষায় `np.shares_memory` দিয়ে তা মিলিয়ে দেখা হয়।

<!-- mistake -->
### সাধারণ ভুল: এমন কপিতে লেখা, যা কেউ রাখে না

`rows` যদি List বা Mask হয়, তাহলে `rain[rows][:, 0] = 0` কিছুই বদলায় না। `rain[rows]` নিজেই একটি কপি। শূন্যগুলো সেই কপিতে বসে, তারপর Python কপিটি ফেলে দেয়। কোনো ত্রুটিও দেখা যায় না। বাঁ পাশে একটিই বন্ধনী রাখুন: `rain[rows, 0] = 0`।

## Linear Algebra
<!-- id: linear-algebra; level: advanced -->

সংখ্যার ছককে **Matrix**-ও বলা যায়, আর দুটি Matrix গুণ করে `@`। `[2, 1] @ np.array([170, 260])` হলো একটি অর্ডার: ২ × ৳১৭০ আর ১ × ৳২৬০ মিলে ৳৬০০। Matrix-এর বেলায় NumPy প্রথমটির প্রতিটি সারি আর দ্বিতীয়টির প্রতিটি কলাম নিয়ে এই কাজ করে। `(365, 3) @ (3, 6)` থেকে হয় `(365, 6)`: ভেতরের দুটি দৈর্ঘ্য সমান হতে হবে, আর সেগুলো মিলিয়ে যায়।

| Function | যা খুঁজে দেয় |
|---|---|
| `np.linalg.solve(A, b)` | যে `x` দিলে `A @ x` হুবহু `b` হয়। `A` বর্গাকার হতে হবে |
| `np.linalg.lstsq(A, b)` | অজানার চেয়ে সারি বেশি হলে যে `x` সবচেয়ে কাছাকাছি যায় |
| `np.linalg.inv(A)` | বিপরীত Matrix। তবে `solve` আরও দ্রুত ও নিখুঁত |
| `np.linalg.norm(x)` | একটি Vector-এর দৈর্ঘ্য, জ্যামিতির অর্থে: `[3, 4]`-এর জন্য ৫ |
| `np.linalg.eigh(A)`, `np.linalg.svd(A)` | তথ্যের প্রধান দিকগুলো, যেমন PCA-র জন্য। `eigh`-এর জন্য `A` ও `A.T` সমান হতে হবে |

"সবচেয়ে কাছাকাছি" মানে, সব পার্থক্যের বর্গের যোগফল যতটা সম্ভব ছোট। এই পদ্ধতির নাম **Least Squares**। মাপা কয়েকটি বিন্দুর মাঝ দিয়ে সরলরেখা টানতেও এটি লাগে।

<!-- example -->
### বাস্তব উদাহরণ: এলোমেলো তাপমাত্রার মাঝ দিয়ে মসৃণ রেখা

```python weather_report/calculate.py
def yearly_curve(temperature: Numbers) -> Numbers:
    """A smooth curve through the temperatures of each district, found with least squares."""
    angle = 2 * np.pi * np.arange(len(temperature)) / len(temperature)
    waves = np.column_stack([np.ones_like(angle), np.cos(angle), np.sin(angle)])  # (365, 3)
    weights, *_ = np.linalg.lstsq(waves, without_gaps(temperature))  # (3, 6)
    return waves @ weights  # (365, 3) @ (3, 6) gives (365, 6)
```

রেখাটি তৈরি হয় তিনটি কলাম থেকে: একটি স্থির মান আর দুটি ঢেউ, যেগুলো ঘুরে আসতে এক বছর লাগে। কোনটি কতটুকু নিলে রেখাটি একটি জেলার ৩৬৫ দিনের সবচেয়ে কাছে যায়, `lstsq` তা বের করে। এটি চারটি ফল দেয়, `weights, *_` রাখে শুধু প্রথমটি। প্রতিদিনের ওঠানামা মুছে যায়, তাই প্রতিবেদন বলতে পারে বছরের কোন সময়টি সবচেয়ে ঠান্ডা আর কোনটি সবচেয়ে গরম।

<!-- mistake -->
### সাধারণ ভুল: `@`-এর জায়গায় `*` লেখা

`A * B` একই অবস্থানের মানগুলো গুণ করে, আর `A @ B` করে Matrix-এর গুণ। দুটি বর্গাকার ছক হলে দুটিই কোনো ত্রুটি ছাড়া চলে, অথচ ফল আলাদা। ওপরের উদাহরণের মতো কোন Shape আশা করছেন, তা মন্তব্যে লিখে রাখুন এবং মিলিয়ে দেখুন।

## মেমোরি ও গতি
<!-- id: memory-and-speed; level: advanced -->

Array হলো মেমোরির একটানা একটি ব্লক। Compiled কোড প্রতিটি মানের ধরন যাচাই না করেই এর ওপর দিয়ে চলে যায়, আর সে জন্যই NumPy দ্রুত। এই নিয়মগুলো কাজে লাগে:

1. **আগে Vectorize করুন।** Array-র ওপর Python-এর Loop অনেক সময় একশ গুণ ধীর। `np.vectorize`-এ তেমন লাভ হয় না, কারণ তার ভেতরেও Python-এর Loop-ই চলে।
2. **ছোট ধরন বেছে নিন।** `float64`-এর তুলনায় `float32`-এর মেমোরি লাগে অর্ধেক। আকার দেখায় `x.nbytes`।
3. **একই মেমোরি আবার ব্যবহার করুন।** `celsius * 1.8 + 32`-এর জন্য নতুন Array-র জায়গা লাগে। `out=` ও `+=` আগে থেকে থাকা Array-তেই লেখে।
4. **মেমোরির ক্রম মেনে চলুন।** এক সারির মানগুলো পাশাপাশি থাকে। একে বলে **C Order**। তাই বড় বর্গাকার ছকে কলাম ধরে `x[:, i]` নিয়ে Loop চালানোর চেয়ে সারি ধরে `x[i]` নিয়ে চালালে দ্রুত হয়।

পরিবর্তনের আগে ও পরে `timeit` দিয়ে মাপুন, আর আসল আকারের তথ্য নিয়েই মাপুন। Vectorize করার কোনো উপায় না থাকলে Numba নামের Package-টি Python-এর Loop-কে Compile করতে পারে।

<!-- example -->
### বাস্তব উদাহরণ: দশ লাখ তাপমাত্রা Fahrenheit-এ

```python experiments/speed.py
def to_fahrenheit(celsius: np.ndarray) -> np.ndarray:
    return celsius * 1.8 + 32  # Needs new memory for the result


def to_fahrenheit_into(celsius: np.ndarray, result: np.ndarray) -> np.ndarray:
    np.multiply(celsius, 1.8, out=result)  # Writes into an array that already exists
    result += 32
    return result
```

দুটির তুলনা দেখতে `python experiments/speed.py` চালান। যে ল্যাপটপে এটি লেখা হয়েছে, সেখানে দ্বিতীয় Function-টির সময় লেগেছে তিন ভাগের এক ভাগ। তবে প্রথমটি পড়া সহজ, তাই যেখানে সময়টা সত্যিই গুরুত্বপূর্ণ শুধু সেখানেই দ্বিতীয়টি নিন। একই Script-এ গরম দিন গোনা হয় Loop দিয়ে ও NumPy দিয়ে: প্রায় ২০০ আর ২ মিলিসেকেন্ড।

<!-- mistake -->
### সাধারণ ভুল: `np.append` দিয়ে Array একটু একটু করে বাড়ানো

`np.append` প্রতিবার নতুন একটি Array বানায় এবং আগের সব মান তাতে কপি করে। ১০,০০০ মান যোগ করতে এভাবে প্রায় পাঁচ কোটি মান কপি হয়। শুরুতেই `np.empty` দিয়ে পুরো আকারের Array বানিয়ে ভরে নিন, অথবা মানগুলো একটি List-এ জমা করে শেষে একবার `np.array` ডাকুন।

## ফাইলে রাখা ও memmap
<!-- id: saving-and-memmap; level: advanced -->

| ফাইল | লেখা ও পড়া | যে কাজে ভালো |
|---|---|---|
| `.csv` | `np.savetxt`, `np.loadtxt` | মানুষ ও অন্য প্রোগ্রামের পড়ার জন্য |
| `.npy` | `np.save`, `np.load` | একটি Array |
| `.npz` | `np.savez_compressed`, `np.load` | নামসহ কয়েকটি Array |

Text ফাইল ধীর, আর তাতে সংখ্যার ধরন লেখা থাকে না। `.npy` ও `.npz`-এ Shape, ধরন ও প্রতিটি অঙ্ক ঠিক থাকে।

ফাইল যদি কম্পিউটারের মেমোরির চেয়েও বড় হয়? `np.load("readings.npy", mmap_mode="r")` সেটিকে **Memory-mapped** ফাইল হিসেবে খোলে। এটি Array-র মতোই ব্যবহার করা যায়, তবে Operating System শুধু সেই অংশটুকু পড়ে, যেটিতে আপনি হাত দেন। `"r"` থাকায় ভুল করেও কেউ কিছু বদলাতে পারে না। এটি শুধু `.npy` ফাইলে চলে। `.npz` ফাইলে NumPy `mmap_mode` উপেক্ষা করে এবং প্রতিটি Array পুরোটাই পড়ে।

এমন ফাইল তৈরি করে `np.lib.format.open_memmap(path, mode="w+", dtype=np.float32, shape=(3650, 144, 6))`। এরপর একটু একটু করে সেটি ভরতে হয়।

<!-- example -->
### বাস্তব উদাহরণ: দশ বছরের মাপ, একবারে ৩০ দিন

```python weather_report/readings.py
totals = np.empty((readings.shape[0], readings.shape[2]))
for start in range(0, len(readings), days_at_once):
    block = readings[start : start + days_at_once]  # Nothing is read from the disk yet
    totals[start : start + days_at_once] = block.sum(axis=1, dtype=np.float64)
return totals
```

`readings` হলো একটি Memory-mapped ফাইল, যাতে দশ মিনিট পরপর একটি মান আছে। Slice-টি শুধু একটি View। `sum` ডাকার পর সেই ৩০ দিন পড়া হয়, একসঙ্গে এর বেশি লাগে না। মাপগুলো `float32`, কিন্তু যোগ করা হয় `float64`-এ, তাই ছোট ছোট ভুল জমে বড় হয় না।

<!-- mistake -->
### সাধারণ ভুল: অচেনা কারও ফাইলে `allow_pickle=True` দেওয়া

Python-এর Object রাখা Array সংরক্ষণ করা হয় `pickle` দিয়ে, আর এমন ফাইল খোলার সময় লুকানো কোড চলতে পারে। এ জন্যই `np.load` তা না খুলে `ValueError` দেয়। ইন্টারনেট থেকে পাওয়া ফাইলের জন্য এই সুরক্ষা বন্ধ করবেন না। সংখ্যা, তারিখ ও সাধারণ লেখার Array-তে এটির দরকারই হয় না।
