# Math for data and AI: five good teachers, and which one to ask
<!-- date: 2026-12-26; tutorials: numpy, pandas, rag -->

3Blue1Brown, StatQuest, Seeing Theory, MIT 18.06 or a textbook: open the one that fits your question, and check each idea with a few lines of NumPy.

Median, matrix, cosine similarity: as soon as you work with data, you meet words from mathematics. These five explain them, in English and for free.

## You can start before you know all of it

Do you need all this math before you learn pandas or RAG? No. [pandas](../../20-pandas/README.md) needs sums, percentages and averages. The search in RAG needs one more idea, [cosine similarity](../../22-rag/CONCEPTS.md#similarity-search): see program 5 below. The library calculates. You choose the right function, and you notice when a result can't be right.

So start with your data. When a word or a number stops you, learn that one idea, then go back to work. You'll need a firm foundation later, if you want to build models yourself.

## Which one for which question?

| Your question | Open this | What you find there |
|---|---|---|
| What does this word or number mean? | [StatQuest](https://statquest.org/video_index.html#stats_fundamentals) by Josh Starmer | Statistics in simple language, one idea per video |
| What can you expect from chance? | [Seeing Theory](https://seeing-theory.brown.edu/) by Daniel Kunin | Coins, dice and cards to try in the browser |
| What does a matrix do? | [3Blue1Brown](https://www.3blue1brown.com/?topic=linear-algebra) by Grant Sanderson | Animated lessons: first you see it, then you calculate |
| Why does it work? | [MIT 18.06SC](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/) with Gilbert Strang | A course in linear algebra, the math of matrices, with problems and solutions |
| What do the signs in this formula mean? | [Mathematics for Machine Learning](https://mml-book.github.io/) by Deisenroth, Faisal and Ong | A textbook for a firm foundation. The hardest of the five |

## Five ideas, five small programs

A small program shows whether you've understood a video. Guess the output first, then run the code in the [Python editor](https://boilerplate-tutorials.vercel.app/try/python).

**1. What is typical? (StatQuest)** Ten parcels, and how many days each one took. One was lost for a month.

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

Nine of the ten arrived within 4 days, but the **mean**, the usual average, says 5.3. The lost parcel pulls it up. The **median**, the value in the middle, hardly moves. Look at both before you promise a delivery time.

The **standard deviation** says how far the values spread around the mean. NumPy's [`std`](../../19-numpy/CONCEPTS.md#aggregation-and-axis) gives 8.26, but pandas gives 8.71, because it divides [by n − 1](https://pandas.pydata.org/docs/reference/api/pandas.Series.std.html) and not by n, the number of values. StatQuest explains the reason in "Why Dividing by N Underestimates the Variance".

**2. What can you expect from chance? (Seeing Theory)** Each customer rolls a die and gets 10 taka off for each dot. What does that cost the shop per customer?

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

The average of the six possible discounts is 35 taka, the **expected value**. Ten customers can be far from it, but a hundred thousand come close. So don't judge an offer after one afternoon. Change the 4, the [seed](../../19-numpy/CONCEPTS.md#random-numbers) of the random numbers, and see which lines change most. In [Basic Probability](https://seeing-theory.brown.edu/basic-probability/index.html) you can even make the die unfair.

**3. What does a matrix do? (3Blue1Brown)** A matrix is a table of numbers that can move points. The columns of `label` are the corners of a price label, 4 cm wide and 2 cm high. Where does `turn` send the corner (4, 2)?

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

It goes to (−2, 4), and the label stands upright. Read `turn` by its columns: one step to the right becomes the first column, (0, 1), and one step up becomes the second, (−1, 0). [Linear transformations and matrices](https://www.3blue1brown.com/lessons/linear-transformations) shows the same quarter turn. Now guess what `[[1, 1], [0, 1]]` does to the label.

**4. Which line fits best? (MIT 18.06)** The temperature on five days, and how many fans a shop sold.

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

No straight line goes through all five points, so [`lstsq`](../../19-numpy/CONCEPTS.md#linear-algebra) finds the closest one. Strang's lecture shows how to recognize it: its errors stand at a right angle to every column of `A`, so `errors @ A` gives zeros. Trust the line only near the measured temperatures: at 20 °C, it says −6 fans.

The [summary of the lecture](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/least-squares-determinants-and-eigenvalues/projection-matrices-and-least-squares/) finds the line for (1, 1), (2, 2) and (3, 2) on paper: it starts at 2/3 and rises by 1/2. Put these points into the program, with `np.ones(3)` and without the `- 30`. Does it print 0.7 and 0.5? The last line misses 0 only because the errors are rounded.

**5. How do you read a formula? (*Mathematics for Machine Learning*)** Cosine similarity is xᵀy / √(xᵀx · yᵀy). The book has a list of symbols: xᵀy is the dot product. Multiply the numbers in pairs, then add them up. In NumPy that's `x @ y`, so you can translate the formula sign by sign.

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

The hotel buys ten times as much as Nusrat, but in the same mix, so the similarity is 1. Karim's mix is different. RAG compares a question with a passage in the same way.

## A plan for three hours a week

Use one hour for the lesson, one for NumPy and one for your own project.

| Weeks | Learn | Do |
|---|---|---|
| 1 and 2 | StatQuest: "Histograms", "Estimating the Mean, Variance and Standard Deviation", "Quantiles and Percentiles" | Program 1 with your own numbers, then start pandas |
| 3 | Seeing Theory: Basic Probability | Program 2 |
| 4 to 6 | 3Blue1Brown: [Vectors](https://www.3blue1brown.com/lessons/vectors), [Linear transformations](https://www.3blue1brown.com/lessons/linear-transformations), [Matrix multiplication](https://www.3blue1brown.com/lessons/matrix-multiplication), [Dot products](https://www.3blue1brown.com/lessons/dot-products) | Programs 3 and 5, then start RAG |
| 7 | StatQuest: "The Essence of Linear Regression" | Program 4 |
| 8 | Nothing new | All five programs again, from an empty file |

Is spoken English too fast? These four 3Blue1Brown lessons also exist as text.

## When you want the whole foundation

Take the MIT course or the book. MIT expects [about 150 hours](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/syllabus/) for the course: a year, with three hours a week. It needs no calculus, and each lecture has a written summary. The book expects that you have [seen derivatives and integrals](https://assets.cambridge.org/97811084/70049/frontmatter/9781108470049_frontmatter.pdf) before. For similarity, start with chapter 3.

For today, program 1 is enough. Replace the ten numbers with your own, such as how many minutes late your last ten buses were.
