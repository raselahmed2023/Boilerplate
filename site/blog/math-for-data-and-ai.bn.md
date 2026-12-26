# ডেটা ও AI-এর গণিত: শেখার পাঁচটি ভালো জায়গা, কোনটি কখন
<!-- date: 2026-12-26; tutorials: numpy, pandas, rag -->

3Blue1Brown, StatQuest, Seeing Theory, MIT 18.06 নাকি পাঠ্যবই? প্রশ্ন বুঝে একটি বেছে নিন, আর কয়েক লাইন NumPy দিয়ে প্রতিটি ধারণা যাচাই করুন।

Median, Matrix, Cosine Similarity: ডেটা নিয়ে কাজ শুরু করলেই গণিতের এমন সব শব্দ সামনে আসে। এই পাঁচ জায়গায় সেগুলো বোঝানো আছে। সবই ইংরেজিতে, তবে কোনো টাকা লাগে না।

## সব না জেনেও শুরু করা যায়

pandas বা RAG শেখার আগে কি এই সব গণিত শিখে নিতে হবে? না। [pandas](../../20-pandas/README.bn.md)-এর জন্য যোগফল, শতকরা ও গড় জানলেই চলে। RAG-এ নথি খুঁজতে আর একটি ধারণা লাগে, [Cosine Similarity](../../22-rag/CONCEPTS.bn.md#similarity-search)। সেটি আছে নিচের ৫ নম্বর প্রোগ্রামে। হিসাব করে Library। আপনার কাজ সঠিক Function বেছে নেওয়া, আর অসম্ভব কোনো ফল এলে তা ধরতে পারা।

তাই নিজের ডেটা দিয়েই শুরু করুন। কোনো শব্দ বা সংখ্যায় আটকে গেলে শুধু সেটুকু শিখে নিন, তারপর আবার কাজে ফিরুন। পরে নিজে মডেল বানাতে চাইলে মজবুত ভিত্তিও লাগবে।

## কোন প্রশ্নে কোনটি?

| আপনার প্রশ্ন | যেখানে যাবেন | সেখানে যা পাবেন |
|---|---|---|
| এই শব্দ বা সংখ্যার মানে কী? | Josh Starmer-এর [StatQuest](https://statquest.org/video_index.html#stats_fundamentals) | সহজ ভাষায় পরিসংখ্যান, এক ভিডিওতে একটি ধারণা |
| এলোমেলো ঘটনায় গড়ে কী আশা করা যায়? | Daniel Kunin-এর [Seeing Theory](https://seeing-theory.brown.edu/) | কয়েন, ছক্কা ও তাস, ব্রাউজারে নিজেই চালিয়ে দেখা যায় |
| Matrix আসলে কী করে? | Grant Sanderson-এর [3Blue1Brown](https://www.3blue1brown.com/?topic=linear-algebra) | অ্যানিমেশনে পাঠ: আগে চোখে দেখা, পরে হিসাব |
| এটি কেন কাজ করে? | Gilbert Strang-এর [MIT 18.06SC](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/) | Linear Algebra, অর্থাৎ Matrix-এর গণিতের কোর্স, সঙ্গে অনুশীলনী ও সমাধান |
| সূত্রের এই চিহ্নগুলোর মানে কী? | Deisenroth, Faisal ও Ong-এর [Mathematics for Machine Learning](https://mml-book.github.io/) | ভিত্তি মজবুত করার পাঠ্যবই। পাঁচটির মধ্যে সবচেয়ে কঠিন |

## পাঁচটি ধারণা, পাঁচটি ছোট প্রোগ্রাম

ভিডিও দেখে সত্যিই বুঝেছেন কি না, ছোট একটি প্রোগ্রামেই তা ধরা পড়ে। আগে অনুমান করুন কী ফল আসবে, তারপর [Python এডিটরে](https://boilerplate-tutorials.vercel.app/bn/try/python) কোডটি চালান।

**১. সাধারণত কত দিন লাগে? (StatQuest)** দশটি পার্সেলের কোনটি পৌঁছাতে কত দিন লেগেছে, তার হিসাব। একটি এক মাস হারিয়ে ছিল।

```python parcels.py
import numpy as np

days = np.array([2, 2, 3, 2, 3, 2, 4, 3, 2, 30])
print("Mean:  ", days.mean())
print("Median:", np.median(days))
print("Spread:", days.std().round(2), "or", days.std(ddof=1).round(2))
```

```text Output
Mean:   5.3
Median: 2.5
Spread: 8.26 or 8.71
```

দশটির মধ্যে নয়টিই ৪ দিনের মধ্যে পৌঁছেছে, অথচ **Mean**, অর্থাৎ সাধারণ গড়, বলছে ৫.৩। হারানো পার্সেলটি একাই গড়কে টেনে ওপরে তুলেছে। **Median** হলো ছোট থেকে বড় সাজালে মাঝখানের মানটি। সেটি প্রায় নড়েইনি। কত দিনে ডেলিভারি হবে, সে কথা কাউকে দেওয়ার আগে দুটিই দেখুন।

মানগুলো গড়ের চারপাশে কতটা ছড়ানো, তা জানায় **Standard Deviation**। NumPy-র [`std`](../../19-numpy/CONCEPTS.bn.md#aggregation-ও-axis) দেয় ৮.২৬, কিন্তু pandas দেয় ৮.৭১। কারণ মোট n-টি মান থাকলে pandas n দিয়ে নয়, [n − ১ দিয়ে](https://pandas.pydata.org/docs/reference/api/pandas.Series.std.html) ভাগ করে। কেন এমন করা হয়, তা আছে StatQuest-এর "Why Dividing by N Underestimates the Variance" ভিডিওতে।

**২. এলোমেলো ঘটনায় গড়ে কী আশা করা যায়? (Seeing Theory)** প্রত্যেক ক্রেতা একবার ছক্কা চালেন। যত ফোঁটা ওঠে, তার প্রতিটির জন্য ১০ টাকা ছাড়। ক্রেতাপ্রতি দোকানের খরচ কত?

```python discount.py
import numpy as np

rng = np.random.default_rng(4)
discount = 10 * rng.integers(1, 7, size=100_000)  # 1 to 6 dots, 10 taka for each
for count in [10, 100, 1_000, 100_000]:
    print(f"{count:>7,} customers: {discount[:count].mean():.1f} taka")
```

```text Output
     10 customers: 47.0 taka
    100 customers: 37.9 taka
  1,000 customers: 35.9 taka
100,000 customers: 35.0 taka
```

সম্ভাব্য ছয়টি ছাড়ের গড় ৩৫ টাকা। একে বলে **Expected Value**। দশজন ক্রেতার গড় এর থেকে অনেক দূরে থাকতে পারে, কিন্তু এক লাখ ক্রেতার গড় খুব কাছে চলে আসে। তাই এক বিকেলের বিক্রি দেখেই কোনো অফারকে ভালো বা খারাপ বলবেন না। কোডের `4` হলো Random সংখ্যার [Seed](../../19-numpy/CONCEPTS.bn.md#random-সংখ্যা)। সেটি বদলে দেখুন, কোন লাইনগুলো সবচেয়ে বেশি বদলায়। [Basic Probability](https://seeing-theory.brown.edu/basic-probability/index.html) পৃষ্ঠায় এমন ছক্কাও বানাতে পারবেন, যাতে কোনো একটি সংখ্যা বেশি ওঠে।

**৩. Matrix আসলে কী করে? (3Blue1Brown)** Matrix হলো সংখ্যার একটি ছক, যা বিন্দুকে এক জায়গা থেকে আরেক জায়গায় সরাতে পারে। `label`-এর কলামগুলো দামের একটি ট্যাগের চার কোণ। ট্যাগটি ৪ সেন্টিমিটার চওড়া, ২ সেন্টিমিটার উঁচু। `turn` তার (৪, ২) কোণটিকে কোথায় নিয়ে যাবে?

```python label.py
import numpy as np

label = np.array([[0, 4, 4, 0],   # How far to the right
                  [0, 0, 2, 2]])  # How far up
turn = np.array([[0, -1],
                 [1, 0]])
double = np.array([[2, 0],
                   [0, 2]])

print(turn @ label)
print(double @ turn @ label)  # From right to left: first turn, then double
```

```text Output
[[ 0  0 -2 -2]
 [ 0  4  4  0]]
[[ 0  0 -4 -4]
 [ 0  8  8  0]]
```

নিয়ে যায় (−২, ৪)-এ, আর ট্যাগটি খাড়া হয়ে দাঁড়ায়। `turn` পড়ুন কলাম ধরে: ডানে এক ধাপ হয়ে যায় প্রথম কলাম (০, ১), আর ওপরে এক ধাপ হয়ে যায় দ্বিতীয় কলাম (−১, ০)। এই ৯০ ডিগ্রি ঘোরানোই দেখানো হয়েছে [Linear transformations and matrices](https://www.3blue1brown.com/lessons/linear-transformations) পাঠে। এবার অনুমান করুন, `[[1, 1], [0, 1]]` ট্যাগটির কী করবে।

**৪. কোন রেখাটি সবচেয়ে ভালো মেলে? (MIT 18.06)** পাঁচ দিনের তাপমাত্রা, আর কোন দিন দোকানে কয়টি ফ্যান বিক্রি হয়েছে।

```python fans.py
import numpy as np

celsius = np.array([26, 28, 30, 32, 34])
sold = np.array([13, 16, 26, 28, 37])

A = np.column_stack([np.ones(5), celsius - 30])
at_30, per_degree = np.linalg.lstsq(A, sold)[0]
errors = (sold - A @ [at_30, per_degree]).round(2)

print(f"{at_30:.1f} fans at 30 °C, {per_degree:.1f} more for each degree")
print("Errors:", errors)
print("Errors times each column of A:", errors @ A)
```

```text Output
24.0 fans at 30 °C, 3.0 more for each degree
Errors: [ 1. -2.  2. -2.  1.]
Errors times each column of A: [0. 0.]
```

একটি সরলরেখা পাঁচটি বিন্দুর সব কটির ওপর দিয়ে যেতে পারে না। তাই [`lstsq`](../../19-numpy/CONCEPTS.bn.md#linear-algebra) সবচেয়ে কাছের রেখাটি খুঁজে দেয়। সেটি চেনার উপায় আছে Strang-এর লেকচারে: রেখা থেকে বিন্দুগুলোর পার্থক্য (`errors`) `A`-র প্রতিটি কলামের সঙ্গে সমকোণে থাকে, তাই `errors @ A` করলে শূন্য আসে। যে তাপমাত্রাগুলো মেপেছেন, শুধু সেগুলোর আশপাশেই রেখাটির ওপর ভরসা করুন। ২০ °C-এর জন্য এটি বলে, বিক্রি হবে −৬টি ফ্যান।

[লেকচারের সারসংক্ষেপে](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/projection-matrices-and-least-squares/) (১, ১), (২, ২) ও (৩, ২) বিন্দুর রেখাটি হাতে হিসাব করে বের করা আছে: শুরু ২/৩ থেকে, প্রতি ধাপে বাড়ে ১/২। প্রোগ্রামে এই বিন্দুগুলো বসান, `np.ones(3)` লিখুন, আর `- 30` বাদ দিন। ০.৭ ও ০.৫ আসে কি? শেষ লাইনে ঠিক শূন্য আসবে না, কারণ পার্থক্যগুলো আগেই দশমিকের পর দুই ঘর পর্যন্ত নেওয়া হয়েছে।

**৫. সূত্র পড়বেন কীভাবে? (*Mathematics for Machine Learning*)** Cosine Similarity-র সূত্র হলো xᵀy / √(xᵀx · yᵀy)। বইয়ের চিহ্নের তালিকায় দেখবেন, xᵀy মানে Dot Product: সংখ্যাগুলো জোড়ায় জোড়ায় গুণ করে সব গুণফলের যোগ। NumPy-তে সেটি `x @ y`। এভাবে একটি একটি করে চিহ্ন ধরে পুরো সূত্রটিই কোডে লেখা যায়।

```python baskets.py
import numpy as np


def cosine(x, y):
    return x @ y / np.sqrt((x @ x) * (y @ y))


#                  tea, rice, soap
nusrat = np.array([1, 4, 1])
hotel = np.array([10, 40, 10])
karim = np.array([5, 0, 2])

print("Nusrat and the hotel:", cosine(nusrat, hotel))
print("Nusrat and Karim:", cosine(nusrat, karim).round(2))
```

```text Output
Nusrat and the hotel: 1.0
Nusrat and Karim: 0.31
```

হোটেলটি নুসরাতের দশ গুণ কেনে, তবে চা, চাল ও সাবানের অনুপাত একই। তাই মিল ১। করিমের কেনাকাটার অনুপাত আলাদা। RAG-ও এভাবেই প্রশ্নের সঙ্গে নথির একেকটি অংশ মিলিয়ে দেখে।

## সপ্তাহে তিন ঘণ্টার পরিকল্পনা

এক ঘণ্টা পাঠের জন্য, এক ঘণ্টা NumPy-র জন্য, আর এক ঘণ্টা নিজের প্রকল্পের জন্য।

| সপ্তাহ | যা শিখবেন | যা করবেন |
|---|---|---|
| ১ ও ২ | StatQuest: "Histograms", "Estimating the Mean, Variance and Standard Deviation", "Quantiles and Percentiles" | নিজের সংখ্যা দিয়ে ১ নম্বর প্রোগ্রাম, তারপর pandas শুরু |
| ৩ | Seeing Theory: Basic Probability | ২ নম্বর প্রোগ্রাম |
| ৪ থেকে ৬ | 3Blue1Brown: [Vectors](https://www.3blue1brown.com/lessons/vectors), [Linear transformations](https://www.3blue1brown.com/lessons/linear-transformations), [Matrix multiplication](https://www.3blue1brown.com/lessons/matrix-multiplication), [Dot products](https://www.3blue1brown.com/lessons/dot-products) | ৩ ও ৫ নম্বর প্রোগ্রাম, তারপর RAG শুরু |
| ৭ | StatQuest: "The Essence of Linear Regression" | ৪ নম্বর প্রোগ্রাম |
| ৮ | নতুন কিছু নয় | পাঁচটি প্রোগ্রামই আবার, এবার ফাঁকা ফাইল থেকে |

ভিডিওর ইংরেজি বেশি দ্রুত মনে হচ্ছে? 3Blue1Brown-এর এই চারটি পাঠ লেখা আকারেও আছে।

## পুরো ভিত্তি গড়তে চাইলে

MIT-র কোর্সটি করুন, নয়তো বইটি পড়ুন। MIT-র হিসাবে কোর্সটিতে [প্রায় ১৫০ ঘণ্টা](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/syllabus/) লাগে, অর্থাৎ সপ্তাহে তিন ঘণ্টা করে এক বছর। এর জন্য Calculus জানা লাগে না, আর প্রতিটি লেকচারের লিখিত সারসংক্ষেপ আছে। বইটি পড়তে হলে [Derivative (অন্তরক) ও Integral (যোগজ)](https://assets.cambridge.org/97811084/70049/frontmatter/9781108470049_frontmatter.pdf) সম্পর্কে আগে থেকে কিছুটা ধারণা থাকা চাই। Similarity বুঝতে শুরু করুন ৩ নম্বর অধ্যায় দিয়ে।

আজকের জন্য ১ নম্বর প্রোগ্রামই যথেষ্ট। দশটি সংখ্যার জায়গায় নিজের দশটি সংখ্যা বসান, যেমন শেষ দশবার বাস কত মিনিট দেরিতে এসেছে।
