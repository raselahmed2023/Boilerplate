# NumPy concepts

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

NumPy calculates with a whole table of numbers at once. These concepts come from a small program that reports about a year of rain and temperature in six districts of Bangladesh. The numbers in it are invented.

<!-- contents -->
**Beginner:** [Arrays and Shapes](#arrays-and-shapes) · [Creating Arrays](#creating-arrays) · [Indexing and Slicing](#indexing-and-slicing) · [Data Types](#data-types) · [Vectorized Math](#vectorized-math) · [Aggregation and Axis](#aggregation-and-axis)

**Intermediate:** [Boolean Masks](#boolean-masks) · [Broadcasting](#broadcasting) · [Reshape and Stack](#reshape-and-stack) · [Sorting and Unique](#sorting-and-unique) · [Random Numbers](#random-numbers) · [Missing Values](#missing-values)

**Advanced:** [Views and Copies](#views-and-copies) · [Linear Algebra](#linear-algebra) · [Memory and Speed](#memory-and-speed) · [Saving Files and memmap](#saving-files-and-memmap)
<!-- /contents -->

## Arrays and Shapes
<!-- id: arrays-and-shapes; level: beginner -->

An **array** is a block of values that all have the same type. NumPy calculates with the whole block at once. That needs less code than a Python list and, with many values, is much faster. Install it with `python -m pip install numpy`, and write `import numpy as np` at the top of your file.

The first thing to know about an array is its **shape**. It says how many values there are in each direction. Each direction is called an **axis**.

| Attribute | A year of rain in six districts |
|---|---|
| `rain.shape` | `(365, 6)`: 365 rows and 6 columns |
| `rain.ndim` | `2`, the number of axes |
| `rain.size` | `2190`, the number of values |
| `rain.dtype` | `float64`, the type of every value |

An array with one axis has a shape such as `(365,)`. The comma belongs to it, because Python writes a tuple with one value this way. All rows must have the same length. If a calculation goes wrong, print the shapes first.

<!-- example -->
### Real-world example: refusing a table with a missing column

```python weather_report/models.py
shape = (len(self.dates), len(self.districts))
for name, values in (("rain", self.rain), ("temperature", self.temperature)):
    if values.shape != shape:
        raise WeatherError(f"The {name} table has the shape {values.shape}, but {shape} was expected.")
```

There must be one row for each day and one column for each district. If a column is missing, the program stops here with a clear message, and not later with a wrong report.

<!-- mistake -->
### Common mistake: mixing up `(3,)` and `(1, 3)`

`np.array([1, 2, 3])` has one axis and the shape `(3,)`. `np.array([[1, 2, 3]])` has two axes and the shape `(1, 3)`: one row with three columns. They look almost the same when you print them, but many calculations treat them differently. Count the brackets at the start, or look at `ndim`.

## Creating Arrays
<!-- id: creating-arrays; level: beginner -->

`np.array([4.5, 0, 12])` turns a list into an array. A list of lists becomes rows and columns. For larger arrays, you tell a function the shape or the range:

| Code | Result |
|---|---|
| `np.zeros((2, 3))` | Two rows and three columns of `0.0` |
| `np.full(4, 25.4)` | Four times `25.4` |
| `np.arange(0, 10, 2)` | `[0 2 4 6 8]`: the end is left out |
| `np.linspace(0, 10, 5)` | `[0. 2.5 5. 7.5 10.]`: five values, with the end |
| `np.eye(3)` | 3 × 3, with ones from the top left to the bottom right |
| `np.zeros_like(rain)` | Zeros in the shape and type of `rain` |

`np.ones` works like `np.zeros`. `np.empty` can be a little faster, but it contains whatever was in the memory before, so fill every value before you read one.

Most real data comes from a file. `np.loadtxt("data/rain.csv", delimiter=",", skiprows=2, usecols=range(1, 7))` reads the six columns of numbers from this project, without the first two lines and without the dates.

<!-- example -->
### Real-world example: every day of a year

```python weather_report/sample.py
def dates_of(year: int) -> Dates:
    return np.arange(f"{year}-01-01", f"{year + 1}-01-01", dtype="datetime64[D]")
```

`datetime64[D]` is NumPy's type for a date, counted in days. The range starts on 1 January and leaves out the end, so the last value is 31 December. For 2024 you get 366 values, and no line of the code has to know about leap years.

<!-- mistake -->
### Common mistake: `arange` with a step such as 0.1

`np.arange(1, 1.3, 0.1)` should stop before 1.3, but it gives four values, and the last one is about 1.3. The computer can't store 0.1 exactly, so there is sometimes one value too many. Use `np.linspace(1, 1.2, 3)` for such steps. There you choose the number of values yourself.

## Indexing and Slicing
<!-- id: indexing-and-slicing; level: beginner -->

You pick values with square brackets. Give one position for each axis, first the row, then the column. Counting starts at 0, and `-1` is the last one.

| Code | Result, if `rain` has the shape `(365, 6)` |
|---|---|
| `rain[0, 2]` | One number: the first day in the third district |
| `rain[0]` | The first day in all districts, shape `(6,)` |
| `rain[:, 2]` | All days in the third district, shape `(365,)` |
| `rain[31:59, :2]` | February in the first two districts, shape `(28, 2)` |
| `rain[::7]` | Every seventh day |
| `rain[[0, 364]]` | The first and the last day, picked with a list |

`start:stop:step` is a **slice**, and a single `:` means everything. As with a Python list, the stop is left out. Picking with a list of positions is called **fancy indexing**.

You can also write into a selection. `rain[0, 2] = 4.5` changes one number, and `rain[:31] = 0` sets the whole of January to zero.

<!-- example -->
### Real-world example: one district out of a table

```python weather_report/report.py
kinds = calculate.count_kinds(weather.rain[:, column])
weeks = calculate.by_week(weather.rain)[:, column]
curve = calculate.yearly_curve(weather.temperature)[:, column]
first_day = weather.dates[weeks.argmax() * 7]
```

`[:, column]` means every row, but only one column. These lines use it three times. The last line goes back from the wettest week to a date: week 26 starts at position 182.

<!-- mistake -->
### Common mistake: writing `rain[:][2]` for a column

This looks like the third district, but it is the third day. `rain[:]` is the whole table again, and `[2]` then takes row number 2. Python shows no error. Write both positions in one pair of brackets: `rain[:, 2]`.

## Data Types
<!-- id: data-types; level: beginner -->

Every array has one **dtype**, the type of all its values. NumPy chooses it from your numbers: `[1, 2]` gives integers, and `[1, 2.5]` gives `float64` for both.

| Type | Use it for | Bytes for each value |
|---|---|---|
| `float64` | Measurements, the usual choice | 8 |
| `float32` | Very many measurements, about 7 digits | 4 |
| `int64` | Counting | 8 |
| `uint8` | Whole numbers from 0 to 255, such as pixels | 1 |
| `bool` | Yes or no | 1 |
| `datetime64[D]` | Dates | 8 |

You set the type with `dtype=`, or change it with `astype`, which returns a new array. `astype(int)` cuts the decimals off, so 2.9 becomes 2. Use `np.rint` first if you want to round.

Text has a fixed length. If you create an array from "Dhaka" and "Sylhet", a longer name that you write into it later is cut after six letters.

In the editor on this website, whole numbers are `int32`, because Python in the browser uses 32 bits. They can't be larger than about 2.1 billion. On your computer they are `int64`, with far more room.

<!-- example -->
### Real-world example: the month of 365 dates

```python weather_report/calculate.py
def month_of(dates: Dates) -> NDArray[np.int64]:
    """The month of each date as a number from 0 (January) to 11 (December)."""
    return dates.astype("datetime64[M]").astype(np.int64) % 12
```

The first `astype` shortens each date to its month: 2025-07-14 becomes 2025-07. The second one turns it into a number, the months since January 1970. The remainder after dividing by 12 is the place of the month in the year.

<!-- mistake -->
### Common mistake: a type that is too small

`np.array([200], dtype=np.uint8) + 100` gives 44 and not 300. A `uint8` ends at 255, and after that it starts again at 0. For arrays, NumPy shows no warning about this **overflow**. Choose small types only if you know how large the results can get.

## Vectorized Math
<!-- id: vectorized-math; level: beginner -->

You write a calculation once, and NumPy does it for every value. This is called **vectorized** code. `celsius * 1.8 + 32` converts a whole year of temperatures. If two arrays have the same shape, NumPy pairs the values by position: `income - costs` subtracts day by day.

- `+ - * / // % **` work on each value, and so do `<`, `>=` and `==`.
- `np.sqrt`, `np.exp`, `np.log`, `np.cos` and `np.abs` are functions for each value. They are called **ufuncs**, short for universal functions.
- `np.round(x, 1)` rounds, and `np.clip(x, 0, 50)` keeps every value between two limits.
- `np.maximum(a, b)` takes the larger one of each pair.

There is still a loop, but it doesn't run in Python. It runs in **compiled code**, which was translated for the processor in advance. So before you write `for`, look for one line that works on the whole array.

Dividing by zero doesn't stop the program. NumPy shows a `RuntimeWarning` and writes `inf` (infinity) or `nan` (not a number) into the result. The editor on this website doesn't show this warning.

<!-- example -->
### Real-world example: a wave for the seasons

```python weather_report/sample.py
day = np.arange(len(dates))
season = -np.cos(2 * np.pi * (day - 15) / 365)  # -1 in January, 1 in July
```

`day` holds the numbers from 0 to 364. The second line turns all of them into values that rise from −1 in the middle of January to 1 in July, and then fall again. The program needs this wave to invent temperatures.

<!-- mistake -->
### Common mistake: calculating with a list

`[10, 20] * 2` repeats the list and gives `[10, 20, 10, 20]`. `np.array([10, 20]) * 2` gives `[20 40]`. So turn your data into an array first. The functions of Python's `math` module are for single numbers: `math.sqrt` raises a `TypeError` for an array. Use `np.sqrt`.

## Aggregation and Axis
<!-- id: aggregation-and-axis; level: beginner -->

An **aggregation** turns many values into one: `sum`, `mean`, `min`, `max`, `np.median`, or `std`, which says how far the values spread. `argmax` gives the position of the largest value.

Without more information, NumPy uses the whole array. With `axis`, you say which direction disappears:

| Code | Result, if `rain` has the shape `(365, 6)` |
|---|---|
| `rain.sum()` | One number for everything |
| `rain.sum(axis=0)` | The days disappear: one total for each district, shape `(6,)` |
| `rain.sum(axis=1)` | The districts disappear: one total for each day, shape `(365,)` |
| `rain.sum(axis=1, keepdims=True)` | The same totals as a column, shape `(365, 1)` |

`np.cumsum(x)` doesn't make the array smaller. It gives the running total, for example all the rain since 1 January. `any` and `all` answer questions: `(rain > 100).any(axis=0)` says for each district whether there was such a day.

<!-- example -->
### Real-world example: two numbers for every district

```python weather_report/calculate.py
def total_rain(rain: Numbers) -> Numbers:
    return np.nansum(rain, axis=0)


def rainy_days(rain: Numbers) -> NDArray[np.intp]:
    return np.count_nonzero(rain >= RAINY_DAY, axis=0)
```

Both functions remove axis 0, the days. Six numbers are left, one for each district. `nansum` is a `sum` that leaves out missing values. `count_nonzero` counts how often `rain >= RAINY_DAY` is true.

<!-- mistake -->
### Common mistake: reading `axis=0` as "for each row"

Many people expect `axis=0` to give one result for each row. It is the other way round: the axis that you name is the one that disappears. Look at the shape of the result. If you want six districts and get 365 numbers, you chose the wrong axis.

## Boolean Masks
<!-- id: boolean-masks; level: intermediate -->

`rain > 50` compares every value and gives an array of `True` and `False` in the same shape. This is a **mask**. In square brackets, it keeps only the values where it is `True`.

| Code | What it does |
|---|---|
| `rain[rain > 50]` | Picks all heavy rain, as an array with one axis |
| `rain[rain > 50] = 50` | Changes only these values |
| `np.where(rain > 50, 50, rain)` | Makes a new array: 50 where the mask is true, otherwise the old value |
| `np.count_nonzero(rain > 50)` | Counts how many are true |
| `np.nonzero(rain > 50)` | Gives the rows and the columns of these values |

Combine masks with `&` (and), `|` (or) and `~` (not). Put each comparison into its own brackets: `(rain >= 10) & (rain < 50)`.

A mask can also have one value for each row. Then it picks whole rows: if January has the number 0, `rain[months == 6]` keeps the 31 days of July, with all six districts.

<!-- example -->
### Real-world example: one row for each month

```python weather_report/calculate.py
def by_month(calculate: Callable[..., Numbers], dates: Dates, values: Numbers) -> Numbers:
    """Calculates one row for each month. The result has the shape (12, districts)."""
    months = month_of(dates)
    return np.stack([calculate(values[months == month], axis=0) for month in range(12)])
```

`months == month` is true for the days of one month, whether it has 28 or 31 of them. `calculate` is `np.nansum` for the rain and `np.nanmean` for the temperature. `np.stack` then puts the twelve rows together.

<!-- mistake -->
### Common mistake: `and` between two masks

`rain > 10 and rain < 50` raises a `ValueError`: "The truth value of an array with more than one element is ambiguous". `and` needs one yes or no, but a mask has many. Write `(rain > 10) & (rain < 50)`. Without the brackets there is an error too, because Python calculates `10 & rain` first.

## Broadcasting
<!-- id: broadcasting; level: intermediate -->

In `rain / 25.4`, a table meets a single number, and NumPy uses that number for every value. This also works for two arrays with different shapes. It is called **broadcasting**.

NumPy compares the two shapes from right to left. Two lengths fit if they are equal, or if one of them is 1 or missing. In that direction, the smaller array is used again and again, without a copy in memory.

| Shapes | Result |
|---|---|
| `(365, 6)` and `(6,)` | `(365, 6)`: one value for each district |
| `(365, 6)` and `(365, 1)` | `(365, 6)`: one value for each day |
| `(365, 1)` and `(6,)` | `(365, 6)`: every day with every district |
| `(365, 6)` and `(365,)` | `ValueError`: 6 and 365 don't fit |

`np.newaxis` adds an axis with the length 1. If `x` has the shape `(365,)`, then `x[:, np.newaxis]` has the shape `(365, 1)`. A sum or a mean keeps such an axis with `keepdims=True`.

<!-- example -->
### Real-world example: every day with every district

```python weather_report/sample.py
season = -np.cos(2 * np.pi * (day - 15) / 365)  # -1 in January, 1 in July
usual = AVERAGE_TEMPERATURE + WINTER_SUMMER_SWING * season[:, np.newaxis]
```

`season` has one value for each day, and `np.newaxis` makes it a column with the shape `(365, 1)`. The two constants have one value for each district, `(6,)`. Together they give the usual temperature of every district on every day: `(365, 6)`.

<!-- mistake -->
### Common mistake: forgetting `keepdims`

You want to subtract the average of each day: `rain - rain.mean(axis=1)`. NumPy refuses, because the average has the shape `(365,)`. With `keepdims=True` it is `(365, 1)` and fits. A square table is more dangerous. `(6, 6)` and `(6,)` always fit, so NumPy calculates in the wrong direction and shows no error.

## Reshape and Stack
<!-- id: reshape-and-stack; level: intermediate -->

`reshape` puts the same values into a new shape, row by row. Their number must stay the same: 364 days fit into `(52, 7)`. You may write `-1` for one length, and NumPy works it out: `days.reshape(-1, 7)`.

- `x.ravel()` makes one long row again.
- `x.T` swaps rows and columns. This is called **transpose**.

Several arrays become one with these functions:

| Function | What it does |
|---|---|
| `np.concatenate([a, b], axis=0)` | Adds `b` after `a`, along an axis that exists |
| `np.stack([a, b])` | Puts arrays of the same shape together along a new axis |
| `np.column_stack([a, b])` | Makes a column of each array |
| `np.vstack`, `np.hstack` | Put arrays below each other or side by side |

`np.split(x, 4)` does the opposite and cuts an array into four equal parts.

<!-- example -->
### Real-world example: from days to weeks

```python weather_report/calculate.py
def by_week(rain: Numbers) -> Numbers:
    """Adds up the rain of each whole week. The result has the shape (weeks, districts)."""
    days, districts = rain.shape
    weeks = days // 7
    whole_weeks = rain[: weeks * 7].reshape(weeks, 7, districts)
    return np.nansum(whole_weeks, axis=1)
```

365 days are 52 weeks and one day, so the last day is left out. `reshape` turns the table `(364, 6)` into a block `(52, 7, 6)`: weeks, days of a week, districts. The sum along axis 1 adds up the seven days.

<!-- mistake -->
### Common mistake: `reshape` for swapping rows and columns

`rain.reshape(6, 365)` and `rain.T` have the same shape, but only `rain.T` is right. `reshape` reads the values row by row and fills the new rows with them. One row then holds the first 365 numbers, a mixture of all districts. You get no error, only a wrong report.

## Sorting and Unique
<!-- id: sorting-and-unique; level: intermediate -->

`np.sort(x)` returns a sorted copy. `x.sort()` sorts the array itself and returns nothing. Both go from small to large, and `[::-1]` turns the order around.

Often you need the order and not the values. `np.argsort(totals)` gives positions: the first one says where the smallest total is. With these positions, you arrange other arrays in the same way: `names[np.argsort(totals)]`.

| Code | What it gives |
|---|---|
| `np.argpartition(x, -5)[-5:]` | The positions of the five largest values in any order, faster than sorting |
| `np.unique(x)` | Every value once, sorted |
| `np.unique(x, return_counts=True)` | Also how often each one occurs |
| `np.digitize(x, limits)` | The number of the group that each value belongs to |
| `np.isin(x, [3, 5])` | A mask: is the value in the list? |

`np.searchsorted` finds where a value belongs in a sorted array. `nan` always goes to the end.

<!-- example -->
### Real-world example: counting dry and heavy days

```python weather_report/calculate.py
def count_kinds(rain_of_one_district: Numbers) -> dict[str, int]:
    """How many days were dry, light, steady or heavy."""
    measured = rain_of_one_district[~np.isnan(rain_of_one_district)]
    kinds = KINDS[np.digitize(measured, KIND_LIMITS)]
    names, counts = np.unique(kinds, return_counts=True)
    return dict(zip(names.tolist(), counts.tolist(), strict=True))
```

The limits are 1, 10 and 50 mm. `digitize` gives each day a number from 0 to 3, and `KINDS[...]` turns these numbers into words. `unique` counts the words.

<!-- mistake -->
### Common mistake: sorting every column on its own

`np.sort(rain, axis=0)` sorts each district separately. After that, a row no longer belongs to one day, and the dates are wrong. To move whole rows, sort by one column: `order = np.argsort(rain[:, 0])`, then `rain[order]` and `dates[order]`.

## Random Numbers
<!-- id: random-numbers; level: intermediate -->

Random numbers come from a **generator**: `rng = np.random.default_rng(2025)`. The number in brackets is the **seed**. The same seed gives the same numbers again, so a test can check the result, and a colleague can repeat it. Without a seed, every run is different.

| Code | Result |
|---|---|
| `rng.random(5)` | Five numbers from 0 up to 1, without 1 |
| `rng.integers(1, 7, size=10)` | Ten rolls of a die, because 7 is left out |
| `rng.normal(26, 4, size=100)` | Values around 26, about two thirds of them between 22 and 30 |
| `rng.choice(names, size=3, replace=False)` | Three different names |
| `rng.permutation(x)` | A shuffled copy |

In older code you will see `np.random.seed(1)` and `np.random.rand(5)`. They still work, but the whole program shares one hidden generator. Create your own and pass it to your functions.

These numbers can be predicted. For passwords and codes, use Python's `secrets` module.

<!-- example -->
### Real-world example: inventing a rainy season

```python weather_report/sample.py
def invent_rain(rng: np.random.Generator, dates: Dates) -> Numbers:
    size = (len(dates), len(DISTRICTS))
    is_wet = rng.random(size) < RAIN_CHANCE[month_of(dates)][:, np.newaxis]
    amount = rng.gamma(shape=1.2, scale=RAIN_ON_A_WET_DAY / 1.2, size=size)
    return np.where(is_wet, amount, 0.0).round(1)
```

A random number below 0.72 makes a wet day in July, but in January it must be below 0.04. The **gamma distribution** gives the amounts: many small ones and a few large ones, like real rain. A new version of NumPy may give other numbers for the same seed, so this project keeps its sample data in files.

<!-- mistake -->
### Common mistake: a new generator in every round of a loop

`np.random.default_rng(1).random()` in a loop gives the same number each time, because every new generator starts from the beginning. Create one generator at the start of the program, and use it everywhere.

## Missing Values
<!-- id: missing-values; level: intermediate -->

If a weather station fails, there is no number for that day. NumPy marks the gap with `np.nan`, "not a number". It is a `float`, so an array of integers can't hold it.

`nan` spreads: every sum that contains it is `nan` too. This protects you from wrong totals, but one gap then spoils a whole year. So there are functions that leave gaps out:

| Usual | Without the gaps |
|---|---|
| `x.sum()` | `np.nansum(x)` |
| `x.mean()` | `np.nanmean(x)` |
| `x.max()` | `np.nanmax(x)` |

`np.isnan(x)` gives a mask of the gaps, and `np.nan_to_num(x, nan=0)` a copy with 0 in their place.

Filling a gap is a decision about the data. With 0, a missing measurement becomes a dry day. `np.nansum` has the same problem: a month without any measurement gets the total 0. So always report how many values are missing.

<!-- example -->
### Real-world example: gaps must not win

```python weather_report/calculate.py
def wettest_days(rain: Numbers, count: int) -> tuple[NDArray[np.intp], ...]:
    """The rows and the columns of the highest values, the wettest day first."""
    amounts = np.nan_to_num(rain, nan=-1).ravel()
    order = np.argsort(amounts)[::-1]
    return np.unravel_index(order[:count], rain.shape)
```

Sorting puts `nan` after the largest number. Turned around with `[::-1]`, the gaps would look like the wettest days. So each gap first becomes −1, less than any real amount. `unravel_index` turns a position in the long row back into a row and a column.

<!-- mistake -->
### Common mistake: looking for gaps with `==`

`rain == np.nan` is `False` everywhere, because `nan` isn't equal to anything, not even to itself. The program finds no gaps and shows no error. Write `np.isnan(rain)`. To compare two arrays with gaps, use `np.array_equal(a, b, equal_nan=True)`.

## Views and Copies
<!-- id: views-and-copies; level: advanced -->

A slice copies nothing. `july = rain[181:212]` is a **view**: a new array object that looks at the same memory. If you change `july`, `rain` changes too. That is why slices are fast, even in a huge array.

| You write | You get |
|---|---|
| `x[10:20]`, `x[:, 0]`, `x[::2]`, `x.T` | A view |
| `x.reshape(...)`, `x.ravel()` | A view if possible, otherwise a copy |
| `x[[1, 5]]`, `x[x > 0]` | A copy |
| `x.copy()`, `x.flatten()`, `x.astype(float)`, `x + 1` | A copy |

The values of a slice lie at regular distances in the memory. These distances are called **strides**, and for a view, NumPy only writes down a new start, a new shape and new strides. A list of positions or a mask has no regular distance, so the values must be copied.

`np.shares_memory(a, b)` tells you whether two arrays use the same memory. On the left side of `=`, a mask or a list changes the array itself: `x[x > 0] = 0`.

<!-- example -->
### Real-world example: filling gaps without touching the measurements

```python weather_report/calculate.py
def without_gaps(temperature: Numbers) -> Numbers:
    """Fills each gap with the average of its district."""
    filled = temperature.copy()
    rows, columns = np.nonzero(np.isnan(filled))
    filled[rows, columns] = np.nanmean(temperature, axis=0)[columns]
    return filled
```

Without `.copy()`, the function would write into the caller's array. The gaps in the measurements would be gone, and no later report could count them. A test checks with `np.shares_memory` that this can't happen.

<!-- mistake -->
### Common mistake: writing into a copy that nobody keeps

`rain[rows][:, 0] = 0` changes nothing if `rows` is a list or a mask. `rain[rows]` is already a copy. The zeros go into this copy, and then Python throws it away. There is no error. Use one pair of brackets on the left side: `rain[rows, 0] = 0`.

## Linear Algebra
<!-- id: linear-algebra; level: advanced -->

A table of numbers is also a **matrix**, and `@` multiplies two of them. `[2, 1] @ np.array([170, 260])` is an order: 2 × ৳170 and 1 × ৳260 give ৳600. For matrices, NumPy does this with each row of the first and each column of the second. `(365, 3) @ (3, 6)` gives `(365, 6)`: the inner lengths must be equal, and they disappear.

| Function | What it finds |
|---|---|
| `np.linalg.solve(A, b)` | The `x` for which `A @ x` is exactly `b`. `A` must be square |
| `np.linalg.lstsq(A, b)` | The `x` that comes closest, if there are more rows than unknowns |
| `np.linalg.inv(A)` | The inverse matrix. `solve` is faster and more precise |
| `np.linalg.norm(x)` | The length of a vector, as in geometry: 5 for `[3, 4]` |
| `np.linalg.eigh(A)`, `np.linalg.svd(A)` | The main directions in the data, for example for PCA. `eigh` needs an `A` that is equal to `A.T` |

"Closest" means that the sum of all squared differences is as small as possible. This method is called **least squares**. It also draws a line through measured points.

<!-- example -->
### Real-world example: a smooth curve through noisy temperatures

```python weather_report/calculate.py
def yearly_curve(temperature: Numbers) -> Numbers:
    """A smooth curve through the temperatures of each district, found with least squares."""
    angle = 2 * np.pi * np.arange(len(temperature)) / len(temperature)
    waves = np.column_stack([np.ones_like(angle), np.cos(angle), np.sin(angle)])  # (365, 3)
    weights, *_ = np.linalg.lstsq(waves, without_gaps(temperature))  # (3, 6)
    return waves @ weights  # (365, 3) @ (3, 6) gives (365, 6)
```

The curve is made of three columns: a constant and two waves that take one year. `lstsq` finds how much of each one a district needs, so that the curve comes closest to its 365 days. It returns four results, and `weights, *_` keeps only the first. The daily ups and downs disappear, and the report can name the coolest and the warmest time of the year.

<!-- mistake -->
### Common mistake: `*` instead of `@`

`A * B` multiplies value by value, and `A @ B` multiplies matrices. With two square tables, both run without an error and give different results. Write the shape that you expect in a comment, as in the example, and check it.

## Memory and Speed
<!-- id: memory-and-speed; level: advanced -->

An array is one block of memory. Compiled code runs through it without checking the type of each value, and that makes NumPy fast. These rules help:

1. **Vectorize first.** A Python loop over an array is often a hundred times slower. `np.vectorize` hardly helps, because it is still a Python loop inside.
2. **Choose a smaller type.** `float32` needs half the memory of `float64`. `x.nbytes` shows the size.
3. **Reuse memory.** `celsius * 1.8 + 32` needs room for a new array. `out=` and `+=` write into an existing one.
4. **Follow the memory.** The values of a row lie next to each other. This is called **C order**. So in a large square table, a loop over rows, `x[i]`, is faster than a loop over columns, `x[:, i]`.

Measure before and after a change, with `timeit` and with data of the real size. If there is no vectorized way, the package Numba can compile a Python loop.

<!-- example -->
### Real-world example: a million temperatures in Fahrenheit

```python experiments/speed.py
def to_fahrenheit(celsius: np.ndarray) -> np.ndarray:
    return celsius * 1.8 + 32  # Needs new memory for the result


def to_fahrenheit_into(celsius: np.ndarray, result: np.ndarray) -> np.ndarray:
    np.multiply(celsius, 1.8, out=result)  # Writes into an array that already exists
    result += 32
    return result
```

Run `python experiments/speed.py` to compare them. On the laptop where this was written, the second function needed a third of the time. The first is easier to read, so use the second only where the time matters. The same script counts hot days with a loop and with NumPy: about 200 ms and 2 ms.

<!-- mistake -->
### Common mistake: letting an array grow with `np.append`

`np.append` creates a new array and copies all old values into it, every time. With 10,000 values, about 50 million values are copied. Create the full array with `np.empty` and fill it, or collect the values in a list and call `np.array` once at the end.

## Saving Files and memmap
<!-- id: saving-and-memmap; level: advanced -->

| File | Write and read | Good for |
|---|---|---|
| `.csv` | `np.savetxt`, `np.loadtxt` | People and other programs |
| `.npy` | `np.save`, `np.load` | One array |
| `.npz` | `np.savez_compressed`, `np.load` | Several arrays, each with a name |

Text files are slow and forget the type of the numbers. `.npy` and `.npz` keep the shape, the type and every digit.

What if a file is larger than the memory of your computer? `np.load("readings.npy", mmap_mode="r")` opens it as a **memory-mapped** file. You can use it like an array, but the operating system reads only the parts that you touch. `"r"` means that nobody can change it by accident. This works only with `.npy`. For an `.npz` file, NumPy ignores `mmap_mode` and reads each array completely.

`np.lib.format.open_memmap(path, mode="w+", dtype=np.float32, shape=(3650, 144, 6))` creates such a file. Then you fill it piece by piece.

<!-- example -->
### Real-world example: ten years of readings, 30 days at a time

```python weather_report/readings.py
totals = np.empty((readings.shape[0], readings.shape[2]))
for start in range(0, len(readings), days_at_once):
    block = readings[start : start + days_at_once]  # Nothing is read from the disk yet
    totals[start : start + days_at_once] = block.sum(axis=1, dtype=np.float64)
return totals
```

`readings` is a memory-mapped file with one value every ten minutes. The slice is only a view. `sum` then reads these 30 days, and no more are needed at the same time. The readings are `float32`, but the sum uses `float64`, so small rounding errors don't add up.

<!-- mistake -->
### Common mistake: `allow_pickle=True` for a file from a stranger

An array of Python objects is saved with `pickle`, and such a file can run hidden code when it is loaded. That is why `np.load` refuses it with a `ValueError`. Don't switch this off for a file from the internet. Arrays of numbers, dates and plain text never need it.
