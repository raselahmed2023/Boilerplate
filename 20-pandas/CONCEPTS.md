# pandas concepts

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

pandas is Python's library for tables. It does what you would do in a spreadsheet, but every step is written down and works again next month. These concepts come from a program that turns the messy order lists of an online shop into a monthly report. The code fits pandas 3.0 and 3.1.

<!-- contents -->
**Beginner:** [Series and DataFrame](#series-and-dataframe) · [Reading and Writing Files](#reading-and-writing-files) · [Selecting Data](#selecting-data) · [Filtering Rows](#filtering-rows) · [New Columns](#new-columns) · [Sorting and Counting](#sorting-and-counting) · [Missing Values](#missing-values)

**Intermediate:** [Grouping Data](#grouping-data) · [Merging Tables](#merging-tables) · [Dates and Times](#dates-and-times) · [Text Columns](#text-columns) · [Pivot and Melt](#pivot-and-melt) · [Cleaning Data](#cleaning-data) · [Plotting](#plotting)

**Advanced:** [Window Functions](#window-functions) · [Method Chaining](#method-chaining) · [Copy-on-Write](#copy-on-write) · [Large Files and Types](#large-files-and-types) · [Testing Data and Code](#testing-data-and-code)
<!-- /contents -->

## Series and DataFrame
<!-- id: series-and-dataframe; level: beginner -->

pandas works with two kinds of objects. A **DataFrame** is a table with named columns. Each column is a **Series**, a list of values of one type. The labels on the left are the **index**. If you don't choose any, they are 0, 1, 2 and so on.

`pd.DataFrame({"name": ["Floor rug", "Clay mug"], "price": [2400, 220]})` makes a small table. Usually, a table comes from a file. Then ask these questions first:

| You write | You see |
|---|---|
| `orders.shape` | How many rows and columns there are |
| `orders.head()` | The first five rows |
| `orders.dtypes` | The type of each column |
| `orders.info()` | Types and gaps together |
| `orders.describe()` | Average, smallest and largest value of each column with numbers |

The most common types are `str`, `int64`, `float64`, `bool` and `datetime64[us]`. A calculation such as `products["price"] * 2` works on the whole column. With two Series, pandas matches the values by their labels, not by their position.

<!-- example -->
### Real-world example: getting to know October's orders

```python first_look.py
orders = pd.read_csv(data / "orders-2026-10.csv")

print(orders.shape)  # Rows and columns
print(orders.head())  # The first five rows
print(orders.dtypes)  # The type of each column
print(orders.isna().sum())  # Missing values in each column
print(orders["area"].value_counts())  # How often each area appears
```

The list has 109 rows and 9 columns. The last line counts `Dhaka`, `DHAKA`, `dhaka` and `ঢাকা` as different areas. `Dhaka` even appears twice, once with spaces around it. So the list needs cleaning before anybody can count with it.

<!-- mistake -->
### Common mistake: not looking at the types

One value such as `2 pcs` is enough to turn the whole quantity column into text. `orders["quantity"] * 2` then makes `11` out of `1`, because pandas repeats the text. There is no error. Look at `dtypes` after you have read a file.

## Reading and Writing Files
<!-- id: reading-files; level: beginner -->

`pd.read_csv` turns a file into a table, and `to_csv` writes it back. Other kinds of files work the same way:

| Kind | Read | Write |
|---|---|---|
| CSV | `pd.read_csv` | `to_csv` |
| Excel, with the package `openpyxl` | `pd.read_excel` | `to_excel` |
| JSON | `pd.read_json` | `to_json` |
| Parquet, with the package `pyarrow` | `pd.read_parquet` | `to_parquet` |
| Database | `pd.read_sql` | `to_sql` |

pandas guesses the type of each column. Often it's better to decide yourself:

- `dtype={"code": "str"}` keeps a code such as `007`. As a number, it would become 7.
- `usecols=["area", "quantity"]` reads only the columns that you need.
- `parse_dates=["ordered_on"]` turns texts such as 2026-10-05 into dates.
- `encoding="utf-8-sig"` fits files that Excel saved as "CSV UTF-8", also with Bangla text.
- `sep=";"` is for files that separate the values with another character.

<!-- example -->
### Real-world example: three monthly lists as one table

```python shop_report/files.py
paths = sorted(folder.glob("orders-*.csv"))
if not paths:
    raise FileNotFoundError(f"There are no order lists in {folder}.")

lists = [pd.read_csv(path, dtype="str", usecols=ORDER_COLUMNS, encoding="utf-8-sig") for path in paths]
return pd.concat(lists, ignore_index=True)
```

Everything is read as text, because `৳1,250` is no number yet. `pd.concat` puts the lists below each other, and `ignore_index=True` numbers the rows again from 0. If a column is missing in one of the lists, `usecols` stops with an error that names it.

<!-- mistake -->
### Common mistake: saving the index by accident

`orders.to_csv("orders.csv")` also writes the index. When you read the file again, there is a new column called `Unnamed: 0`. Write `to_csv("orders.csv", index=False)`, unless the index means something, such as the month.

## Selecting Data
<!-- id: selecting-data; level: beginner -->

Square brackets choose columns. `orders["area"]` gives one Series, and `orders[["area", "status"]]` gives a smaller table. For rows, or for rows and columns together, there are two tools:

| Tool | Chooses by | Example |
|---|---|---|
| `loc[rows, columns]` | Labels | `products.loc["RUG-01", "price"]` |
| `iloc[rows, columns]` | Position, counted from 0 | `products.iloc[0, 2]` |

A colon means "from … to". With `loc`, the end is included: `"LMP-01":"VAS-01"` contains `VAS-01`. With `iloc`, the end isn't included, as in the rest of Python. A colon alone means "all": `orders.loc[:, "area"]`.

Rows are easier to find if the index means something. `products.set_index("code")` makes the product codes the labels, and `reset_index()` turns them into a column again. `loc` also changes values: `products.loc["MUG-01", "price"] = 240`.

<!-- example -->
### Real-world example: looking something up in the price list

```python first_look.py
products = pd.read_csv(data / "products.csv", index_col="code")

print(products.loc["RUG-01"])  # One row, by its label
print(products.loc["RUG-01", "price"])  # One value
print(products.loc["LMP-01":"VAS-01", ["name", "price"]])  # Rows and columns
print(products.iloc[:3])  # The first three rows, by position
```

`index_col` makes the code the index while the file is read. The third `print` shows the table lamp, the cushion cover and the flower vase. A single row is a Series too, and its labels are the names of the columns.

<!-- mistake -->
### Common mistake: taking a label for a position

After filtering or sorting, every row keeps its label. If the row with the label 0 was filtered out, `orders.loc[0]` raises a `KeyError`. The first of the remaining rows is `orders.iloc[0]`. With `reset_index(drop=True)`, the labels start from 0 again.

## Filtering Rows
<!-- id: filtering-rows; level: beginner -->

A comparison such as `orders["status"] == "delivered"` gives `True` or `False` for each row. This is called a **mask**. Put it into square brackets, and only the rows with `True` remain.

| You want | You write |
|---|---|
| Both conditions | `a & b` |
| At least one of them | `a \| b` |
| The opposite | `~a` |
| One of several values | `orders["area"].isin(["Dhaka", "Gazipur"])` |
| A range, with both ends | `orders["amount"].between(500, 3000)` |
| Rows with a gap | `orders["area"].isna()` |

`orders.loc[mask, ["order_id", "amount"]]` filters the rows and chooses columns in one step. `mask.sum()` counts the matching rows, because `True` counts as 1.

`orders.query("status == 'delivered' and amount >= 500")` says the same in a text. It's shorter, but your editor can't check the names inside it.

<!-- example -->
### Real-world example: only what was really sold

```python shop_report/reports.py
def only_delivered(orders: pd.DataFrame, month: str | None = None) -> pd.DataFrame:
    """Keeps what was really sold, of one month like "2026-10" or of all months."""
    delivered = orders["status"] == "delivered"
    if month is None:
        return orders[delivered]
    return orders[delivered & (orders["month"] == month)]
```

A mask with a name, such as `delivered`, can be used twice and makes the condition easy to read. The returned and cancelled orders are still in `orders`, because filtering gives a new table.

<!-- mistake -->
### Common mistake: writing `and` instead of `&`

`and` needs one answer, but a mask has one for each row. pandas stops with "The truth value of a Series is ambiguous". Write `&`, and put brackets around each comparison. Without them, Python works out `&` before `==`.

## New Columns
<!-- id: new-columns; level: beginner -->

pandas calculates with whole columns. `orders["quantity"] * orders["unit_price"]` multiplies row by row, without a loop. There are two ways to keep the result:

- `orders["amount"] = …` changes the table itself.
- `orders.assign(amount=…)` returns a new table with one more column. The old one stays the same.

The value can also depend on a condition or on a list:

| You want | You write |
|---|---|
| One of two values | `np.where(amount >= 3000, "large", "small")` |
| One of several values | `column.case_when([(condition, value), …])` |
| A value from a dictionary | `orders["area"].map({"Dhaka": 60, "Sylhet": 130})` |

Inside `assign`, a column can use another one from the same call: `total=pd.col("amount") + 60`. `pd.col("amount")` stands for the column that exists by then.

`rename(columns={"old": "new"})` changes the name of a column, and `drop(columns="old")` removes it.

<!-- example -->
### Real-world example: amount, profit, size and month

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

One call adds four columns to 317 orders. `np.where` comes from NumPy and chooses between two values for each row. The month is a text such as `2026-10`, so it can be sorted, grouped and printed as it is.

<!-- mistake -->
### Common mistake: calculating row by row

A loop with `iterrows()`, or `apply(…, axis="columns")`, calls Python for every single row. In a test with 100,000 rows, `apply` needed more than a second, and `quantity * unit_price` about a millisecond. Use them only if whole columns can't do the work.

## Sorting and Counting
<!-- id: sorting-and-counting; level: beginner -->

`sort_values("amount", ascending=False)` puts the largest amount first. With a list, the second column decides where the first one is equal: `sort_values(["area", "amount"], ascending=[True, False])`. `sort_index()` sorts by the labels. If you need only the top, `orders.nlargest(5, "amount")` is enough.

For counting, there are short methods:

| Question | You write |
|---|---|
| How often does each value appear? | `orders["area"].value_counts()` |
| What share does each value have? | `orders["area"].value_counts(normalize=True)` |
| How many different values are there? | `orders["area"].nunique()` |
| Which ones? | `orders["area"].unique()` |

`value_counts` puts the most frequent value first. It leaves out gaps, unless you add `dropna=False`. It's also the quickest way to find different spellings in a column.

<!-- example -->
### Real-world example: ways to pay and the largest orders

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

`counts` is a Series whose labels are the ways to pay. In the report, cash is first with 156 orders, or 58 percent. Three of the five largest orders have the same amount of ৳8,700. Among them, the date decides, so the one from September comes first.

<!-- mistake -->
### Common mistake: expecting `sort_values` to change the table

`orders.sort_values("amount")` returns a sorted table and leaves `orders` as it was. Keep the result: `orders = orders.sort_values("amount")`. Older tutorials write `inplace=True` instead. pandas 3.1 warns that this option will disappear here.

## Missing Values
<!-- id: missing-values; level: beginner -->

A gap has one of three names, depending on the column:

| Column | The gap |
|---|---|
| Decimal numbers and texts (`float64`, `str`) | `NaN` |
| Dates | `NaT` |
| `Int64`, `boolean` and similar types | `<NA>` |

`isna()` finds all of them, and `orders.isna().sum()` counts them in each column. Don't look for them with `==`, because `NaN` isn't even equal to itself.

`int64` has no place for a gap. If one quantity is missing, the column becomes `float64`, and 2 turns into 2.0. The type `Int64`, with a capital I, holds whole numbers and gaps.

For each column, you have three choices:

- Fill in what you know: `fillna(list_price)`.
- Give the gap a name: `fillna("Unknown")`.
- Leave out rows that are useless without the value: `dropna(subset=["quantity"])`.

Sums and averages skip the gaps.

<!-- example -->
### Real-world example: a price from the price list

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

`map` looks up the price for each product code, and `fillna` uses it only where the price is missing. An order without an area was still paid for. So it stays in the table and counts as "Unknown".

<!-- mistake -->
### Common mistake: filling every gap with 0

`orders["quantity"].fillna(0)` looks tidy, but it claims something that isn't true. Nobody ordered zero pieces, and the average becomes too small. Decide for each column what its gaps mean.

## Grouping Data
<!-- id: group-by; level: intermediate -->

`groupby` answers questions with the word "each": the sales of each month, the orders of each customer. It works in three steps. It **splits** the rows into groups, **applies** a calculation to each group and **combines** the results into a new table.

| You want | You write |
|---|---|
| One total for each month | `sales.groupby("month")["amount"].sum()` |
| Several results with your own names | `.agg(orders=("order_id", "size"), sales=("amount", "sum"))` |
| Groups made of two columns | `sales.groupby(["month", "category"])` |
| The total of the group in every row | `.transform("sum")` |

In `agg`, each new name gets a column and a calculation. `"size"` counts rows, `"count"` counts values without the gaps, and `"nunique"` counts different values.

The groups become the index of the result. With `as_index=False`, they stay ordinary columns. `transform` keeps all rows, so you can compare each order with the total of its month.

<!-- example -->
### Real-world example: five numbers for each month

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

One call gives the whole table. In October 2026, 23 customers placed 89 orders for ৳150,970. November had more orders, but the average order was smaller.

<!-- mistake -->
### Common mistake: losing the rows without a group

`groupby` leaves out rows whose group is missing, and says nothing about it. The totals of all groups are then smaller than the total of the table. Add `dropna=False`, or fill the gaps before, as this project does with "Unknown".

## Merging Tables
<!-- id: merging-tables; level: intermediate -->

An order holds only the code of the product. Its name is in another table. `merge` brings two tables together where a **key** is the same, like a join in a database.

| `how` | Keeps |
|---|---|
| `"inner"` | Rows whose key is in both tables. This is the default. |
| `"left"` | All rows of the left table, with gaps where nothing fits |
| `"outer"` | All rows of both tables |
| `"left_anti"` | Rows of the left table that have no partner |

If the key has the same name in both tables, write `on="area"`. Otherwise, write `left_on` and `right_on`. Both keys need the same type: a text `"7"` and a number 7 raise an error. `indicator=True` adds a column that says in which table each key was found.

`merge` puts tables side by side. To put them one below the other, such as the lists of three months, use `pd.concat`.

<!-- example -->
### Real-world example: product and area for each order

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

`how="left"` keeps every order, even if its area is "Unknown". `validate="many_to_one"` says that many orders may have the same product, but the list may contain each product only once. If that isn't true, pandas raises a `MergeError`.

<!-- mistake -->
### Common mistake: a key that appears twice

If `RUG-01` is in the product list twice, every rug order appears twice after `merge`, and the sales are too high. Nothing looks wrong. Compare `len(orders)` before and after, or use `validate` as above.

## Dates and Times
<!-- id: dates-and-times; level: intermediate -->

`pd.to_datetime` turns a text into a real date, which you can sort and calculate with. Its `format` says how the text is written: `%Y` is the year, `%m` the month and `%d` the day. With `errors="coerce"`, an impossible date becomes `NaT` and doesn't stop the program.

Afterwards, `.dt` gives you the parts of a whole column:

| You want | You write |
|---|---|
| The month as text, like 2026-10 | `sales["ordered_on"].dt.strftime("%Y-%m")` |
| The name of the day | `sales["ordered_on"].dt.day_name()` |
| Orders from October on | `sales[sales["ordered_on"] >= "2026-10-01"]` |
| Days between two dates | `(delivered_on - ordered_on).dt.days` |
| The total of each month | `sales.resample("ME", on="ordered_on")["amount"].sum()` |

**`resample`** is a `groupby` for time. `"D"` means day, `"W"` week and `"ME"` month, named after its last day. It also shows days on which nothing happened.

For times from several countries, set the zone with `.dt.tz_localize("Asia/Dhaka")` and convert with `.dt.tz_convert("UTC")`.

<!-- example -->
### Real-world example: two ways to write a date

```python shop_report/cleaning.py
def read_date(column: pd.Series) -> pd.Series:
    """The website writes 2026-10-05, and the phone list writes 05/10/2026."""
    website = pd.to_datetime(column, format="%Y-%m-%d", errors="coerce")
    phone = pd.to_datetime(column, format="%d/%m/%Y", errors="coerce")
    return website.fillna(phone)
```

Each line reads only the dates in its own format and gives `NaT` for all others. `fillna` puts the two together. One order says `32/10/2026`. It fits neither format, stays `NaT` and ends up among the rejected orders.

<!-- mistake -->
### Common mistake: letting pandas guess

`pd.to_datetime("05/10/2026")` gives 10 May, because pandas expects the month first, as in the USA. There is no error, only wrong months. `format="mixed", dayfirst=True` isn't safe either: it reads 2026-10-05 as 10 May. Say which format you have.

## Text Columns
<!-- id: text-columns; level: intermediate -->

The methods for texts are behind `.str`. They work on the whole column. A gap stays a gap, but in a mask it counts as `False`.

| You write | What it does |
|---|---|
| `.str.strip()` | Removes spaces at both ends |
| `.str.lower()`, `.str.title()` | Writes small letters, or a capital for each word |
| `.str.replace(",", "")` | Replaces a part of the text |
| `.str.contains("rug")` | Gives a mask of the texts that contain this part |
| `.str.startswith("P")` | Gives a mask of the texts that begin with it |
| `.str.split("-", expand=True)` | Makes a column out of each part |
| `.str.extract(r"([0-9]+)")` | Takes out what fits the pattern in the brackets |

The pattern in `extract` is a **regular expression**. `[0-9]+` means one or more digits. `contains` reads its text as such a pattern too. So for a character like `(`, add `regex=False`.

At the end, `pd.to_numeric` turns a text of digits into a number that you can calculate with.

<!-- example -->
### Real-world example: a number from "৳1,250"

```python shop_report/cleaning.py
def read_number(column: pd.Series) -> pd.Series:
    """Finds the number in texts such as "৳1,250", "850.00" and "২ pcs"."""
    text = column.str.translate(BANGLA_DIGITS).str.replace(",", "")
    digits = text.str.extract(r"(-?[0-9]+(?:\.[0-9]+)?)", expand=False)
    return pd.to_numeric(digits).astype("Int64")  # Refuses 850.5 instead of cutting it off
```

The three texts become 1250, 850 and 2. `translate` changes Bangla digits into English ones. The pattern allows a minus sign and decimal places. With `expand=False`, `extract` gives a Series and not a table. A text without digits, such as `two`, becomes `<NA>`.

<!-- mistake -->
### Common mistake: `replace` without `.str`

`orders["unit_price"].replace(",", "")` changes only cells that contain a comma and nothing else. `৳1,250` stays as it is, and there is no error. `.str.replace(",", "")` looks inside the texts. Use the first one for whole values, such as "Chittagong" to "Chattogram".

## Pivot and Melt
<!-- id: pivot-and-melt; level: intermediate -->

The same numbers can stand in two shapes:

- **Long**: one row for each value, with the columns category, month and sales. `groupby`, `merge` and many chart programs work best with this.
- **Wide**: one row for each category and one column for each month. This is easier for people to read.

| Method | What it does |
|---|---|
| `pivot_table` | Long to wide. It combines several values that belong in one place. |
| `pivot` | Long to wide, without calculating. Two values in one place are an error. |
| `melt` | Wide to long |

`pivot_table` needs four answers: what stands on the left (`index`), what stands at the top (`columns`), which numbers you want (`values`) and how to combine them (`aggfunc`). `fill_value=0` fills empty places, and `margins=True` adds totals.

In `melt`, `id_vars` names the columns that stay. The names of all other columns go into one new column, and their values into a second one.

<!-- example -->
### Real-world example: categories and months

```python shop_report/reports.py
def category_by_month(sales: pd.DataFrame) -> pd.DataFrame:
    """One row for each category, one column for each month."""
    return sales.pivot_table(index="category", columns="month", values="amount", aggfunc="sum", fill_value=0)


def to_long(table: pd.DataFrame) -> pd.DataFrame:
    """Turns the wide table back into one row for each category and month."""
    return table.reset_index().melt(id_vars="category", var_name="month", value_name="sales")
```

People read the wide table in the report. The long one is saved as `category-sales.csv` for other programs. `reset_index` first makes the category an ordinary column, so that `melt` can keep it.

<!-- mistake -->
### Common mistake: forgetting `aggfunc`

Without it, `pivot_table` works out the average. Two orders of ৳2,400 and ৳900 then show 1,650 instead of 3,300. The number looks believable, so nobody notices. Always write `aggfunc="sum"` if you want totals.

## Cleaning Data
<!-- id: cleaning-data; level: intermediate -->

Real lists come from several people and programs. Cleaning makes them alike, and the order of the steps matters:

1. **Look at the table.** Count the gaps and the different spellings.
2. **Read everything as text**, so that nothing changes without you noticing.
3. **Tidy the texts:** spaces, capital letters and one name for each thing.
4. **Turn texts into numbers and dates.**
5. **Remove duplicates** with `drop_duplicates(subset="order_id")`. This comes after step 3, because one space at the end makes a number look different.
6. **Fill the gaps** where you know the answer.
7. **Put aside what can't be right**, together with the reason.

Keep the raw files as they are, and do every step in code. The same program then cleans next month's list, and you can explain how each number came about.

<!-- example -->
### Real-world example: from the raw list to tidy orders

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

`pipe` passes the table to your own function. `tidy_text` turns 25 spellings into nine areas. Eight orders are in the lists twice, and `drop_duplicates` keeps the first of each, so 333 rows become 325. Step 7 is in the function `split_orders`. It writes a reason beside each order that can't be used.

<!-- mistake -->
### Common mistake: deleting strange rows without telling anyone

A quantity of 200 can be a typing mistake or a very large order. If the program deletes such rows silently, the total may be wrong, and nobody knows why. Save them in a list of their own, like `rejected-orders.csv` here, and let a person decide.

## Plotting
<!-- id: plotting; level: intermediate -->

A chart shows quickly what is hard to see in a table. pandas can draw a table directly. The library **matplotlib** does the work behind it. First choose the kind of chart by your question:

| Question | Chart | You write |
|---|---|---|
| How does it change over time? | Line | `.plot.line()` |
| Which one is larger? | Bars | `.plot.bar()` or `.plot.barh()` |
| How are the values spread? | Histogram | `.plot.hist(bins=20)` |
| Do two numbers belong together? | Points | `.plot.scatter(x="price", y="sold")` |

The index becomes the horizontal axis, and each column gets its own line or colour. So most of the work is the `groupby` or `pivot_table` before.

`plt.subplots()` creates a **figure**, which is the whole picture, and its **axes**, the area with the chart. Pass `ax=axes` to pandas, then add a title and the unit. `figure.savefig("sales.png")` saves the picture. Bars must start at zero, otherwise a small difference looks huge.

<!-- example -->
### Real-world example: three categories in three months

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

`table.T` swaps rows and columns. The months then stand along the bottom, and each category has its own colour. `finish` does what both charts need: commas in the numbers, quiet lines in the background, the legend and saving the file.

<!-- mistake -->
### Common mistake: Bangla letters become empty boxes

The usual font of matplotlib has neither Bangla letters nor the ৳ sign. You get boxes and a warning about a missing "glyph". Before drawing, add a font that has them: `plt.rcParams["font.family"] = ["DejaVu Sans", "Nirmala UI"]` on Windows, or `"Noto Sans Bengali"` if you have installed it.

## Window Functions
<!-- id: window-functions; level: advanced -->

`groupby` turns many rows into one. A **window function** keeps every row and also looks at the rows around it:

| You write | For each row, you get |
|---|---|
| `rolling(7).mean()` | The average of this row and the six before it |
| `cumsum()` | The total up to this row |
| `shift(1)` | The value of the previous row |
| `diff()`, `pct_change()` | The change since the previous row, as an amount or as a share |
| `rank(ascending=False)` | Its place, with the largest value first |

The first six rows of `rolling(7)` are empty, because their window isn't full yet. `min_periods=1` accepts smaller windows.

With `groupby` in front, each group has windows of its own: `sales.groupby("customer")["amount"].cumsum()` starts again for every customer. All of these except `rank` depend on the order of the rows, so sort by date first.

<!-- example -->
### Real-world example: is the shop growing?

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

The sales of single days jump up and down. An average of seven days always contains each weekday once, so it shows the direction. `month_so_far` starts again on the first of each month. `diff(7)` compares a day with the same weekday one week earlier.

<!-- mistake -->
### Common mistake: taking rows for days

`rolling(7)` counts seven rows. If days without sales are missing from the table, the window covers more than a week. This project gives such days a zero first, with `resample("D")`. If the index holds dates, you can also write `rolling("7D")`, which always means seven days.

## Method Chaining
<!-- id: method-chaining; level: advanced -->

Almost every method returns a new table, so you can call the next method on the result. Inside round brackets, each step gets its own line:

| Step | What it does |
|---|---|
| `.loc[…]`, `.query(…)` | Keeps certain rows |
| `.assign(…)` | Adds columns |
| `.groupby(…).agg(…)` | Sums up |
| `.sort_values(…)` | Sorts |
| `.pipe(function, …)` | Passes the table to your own function |

The code reads from top to bottom like a recipe. There are no names such as `orders2` and `orders_final`, which are easy to mix up.

The table inside a chain has no name. `pd.col("amount")`, new in pandas 3.0, stands for its column. Older code uses `lambda table: table["amount"]`, which still works and also fits longer calculations.

To look inside a chain, turn the later lines into comments, or add `.pipe` with a small function that prints the `shape` and returns the table. Split a very long chain into functions with good names.

<!-- example -->
### Real-world example: the best products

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

`profit_each` is created in the first step and used two steps later. `sales` itself never gets this column. If you want to know what a step does, run the chain up to that line.

<!-- mistake -->
### Common mistake: using the old table inside the chain

`.assign(double=sales["profit_each"] * 2)` raises a `KeyError`, because `profit_each` exists only in the chain. It's worse if the column exists in both tables. Then pandas uses the old values without any error. `pd.col` always means the table of this step.

## Copy-on-Write
<!-- id: copy-on-write; level: advanced -->

You take the orders of October out of `sales` and change them. Does `sales` change as well? In older versions, the answer was "sometimes", and the `SettingWithCopyWarning` confused many learners. Since pandas 3.0, there is one rule, called **Copy-on-Write**: every result behaves like a copy.

- If you change a part, the table it came from stays the same.
- Methods such as `rename` don't copy the values right away. Both tables share the memory until one of them changes. So the rule is safe and fast.
- To change a table, name it and do everything in one step: `sales.loc[rows, "amount"] = 0`.
- You don't need `.copy()` any more to avoid the old warning.
- An array from `to_numpy()` may share the memory of the table. It's then read-only, and `to_numpy(copy=True)` gives you one that you may change.

<!-- example -->
### Real-world example: two tests that prove it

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

In the first test, writing into `renamed` creates the copy. The second test shows **chained assignment**. `sales["amount"]` gives a Series that behaves like a copy, so the zero is lost. pandas warns with a `ChainedAssignmentError`, and `loc` does it in one step.

<!-- mistake -->
### Common mistake: `inplace=True` on a single column

`sales["amount"].fillna(0, inplace=True)` fills a copy, and `sales` still has its gaps. Many old tutorials contain such lines. Write `sales["amount"] = sales["amount"].fillna(0)`.

## Large Files and Types
<!-- id: large-files-and-types; level: advanced -->

pandas keeps the whole table in memory. `table.memory_usage(deep=True)` shows how many bytes each column needs. There are several ways to need less:

- **Smaller types:** `int64` takes 8 bytes for each number. `int32` takes 4 and reaches about two billion. `int8` takes 1 and reaches 127.
- **`category`** for texts that repeat, such as areas: each name is stored once, and each row holds only a small number.
- **Fewer columns**, with `usecols`.
- **Parts:** with `chunksize`, `read_csv` gives you one part after another.
- **Parquet** instead of CSV: this file format is smaller, remembers the types and can be read column by column.

`python -m shop_report.large_files` tries this with 500,000 orders. In memory, 36.7 MB become 11.5 MB. On the disk, 21.2 MB become 3.5 MB. If the data grows far beyond your memory, let a database such as [PostgreSQL](../14-postgresql/README.md) do the counting.

<!-- example -->
### Real-world example: a file of any size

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

Only 100,000 rows are in memory at a time. Each part gives a few totals, and `add` puts them on top of the earlier ones. `fill_value=0` is for areas that appear in only one of the two. For an average, add up the sums and the counts and divide at the end. The average of several averages is usually wrong.

<!-- mistake -->
### Common mistake: a type that is too small for the result

A quantity fits into `int8`, but `quantity * 50` may not. The result stays `int8`, and 3 × 50 becomes −106 without an error. Choose a type that also has room for your results, or write `astype("int64")` before you calculate.

## Testing Data and Code
<!-- id: testing-data; level: advanced -->

A wrong report looks exactly like a right one. So there are two things to test.

**The code**, whenever you change it: give it a small table whose answer you know, and run `pytest`. `pandas.testing.assert_frame_equal(result, expected)` compares values, types, column names and index, and shows where they differ. For decimal numbers, it allows a tiny difference.

**The data**, each time the program runs. New lists bring mistakes that no test has seen. Useful rules are:

- No order number appears twice.
- No needed value is missing.
- Every number is in a sensible range.
- A `merge` doesn't change the number of rows.

If a rule is broken, stop the program. No report is better than a wrong one. If you have many rules, the package Pandera lets you write them down as a description of the table.

<!-- example -->
### Real-world example: four rules before the report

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

Each rule is a mask with `True` for the broken rows. All rules are checked before the program stops, so you see every problem at once. The function returns the table unchanged and therefore fits into a chain: `.pipe(check_sales)`.

<!-- mistake -->
### Common mistake: `assert result == expected`

`==` compares every cell and gives a whole table of `True` and `False`. `assert` needs a single answer, so Python raises a `ValueError`. Write `assert_frame_equal(result, expected)`. `result.equals(expected)` also gives one answer, but doesn't say what is different.
