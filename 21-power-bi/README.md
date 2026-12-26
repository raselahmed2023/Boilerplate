# Power BI

[English](README.md) | [বাংলা](README.bn.md)

A sales report for a shop that sells home goods. It starts with messy CSV files, cleans them with Power Query, connects them to a model and calculates sales, profit and growth with DAX. A [guide](GUIDE.md) builds the report click by click. A Python script calculates the same numbers, so you can check yours.

**Step 7 of the [learning path](../LEARNING-PATH.md#step-7-data-and-ai).** You don't need to know a programming language. It helps if you have worked with a table in Excel.

## How to start

You need Power BI Desktop. It is free and runs on Windows 10 or later. For macOS, read the [first step of the guide](GUIDE.md#1-install-power-bi-desktop).

1. Follow [GUIDE.md](GUIDE.md). It begins with an empty report and links to the lesson for each step.
2. Compare your report with the tables in [step 9](GUIDE.md#9-compare-your-numbers).

## The same numbers without Power BI

The script needs only [Python](https://www.python.org/downloads/) 3.11 or newer:

```bash
cd 21-power-bi
python check_totals.py
python check_totals.py --year 2026 --division Dhaka
```

The first call shows total sales of ৳2,858,420. The second one does the same as two slicers in the report and shows ৳496,300. On macOS and Linux, you may need to write `python3` instead of `python`.

| Option | What it does |
|---|---|
| `--year 2026` | Counts only the orders of one year |
| `--division Dhaka` | Counts only the customers of one division |
| `--category Textiles` | Counts only one category |
| `--manager kamal@example.com` | Shows what this person sees with row-level security |

## The data model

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

Each row in `Sales` is one product in one order. The other tables explain it: what was sold, to whom and when.

## Run the tests

The tests don't open Power BI. They compare the script with a second calculation in SQL, check every number in the guide and find typing mistakes in the formulas. On macOS or Linux:

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m pytest
```

On Windows, in PowerShell:

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m pytest
```

If PowerShell refuses to run the activation script, skip that line and write `.venv\Scripts\python` instead of `python`.

## Read the code in this order

Follow the way of the data from the file to the number on the screen:

1. [`data/products.csv`](data/products.csv) and [`data/sales/2026.csv`](data/sales/2026.csv): look for the problems. The categories have twelve spellings, some discounts are empty, and some rows appear twice.
2. [`queries/Products.pq`](queries/Products.pq): the shortest way from a file to a clean table.
3. [`queries/ReadSales.pq`](queries/ReadSales.pq) and [`queries/Sales.pq`](queries/Sales.pq): a function reads one file, and the query uses it for every file in the folder.
4. [`measures/date-table.dax`](measures/date-table.dax): a table with one row for each day.
5. [`measures/01-basics.dax`](measures/01-basics.dax) to [`measures/04-context.dax`](measures/04-context.dax): the measures, from a simple sum to a ranking.
6. [`check_totals.py`](check_totals.py): the same steps in Python. Each function has the name of its measure.

## Files

| File | What it contains |
|---|---|
| `GUIDE.md` | The way to the finished report, with the numbers to compare |
| `data/` | Three years of sales, the products, the customers and the areas |
| `queries/` | The steps in Power Query, written in M |
| `measures/` | The date table, the columns, the measures and the roles, written in DAX |
| `theme/shop-theme.json` | Colors, text sizes and borders of the report |
| `check_totals.py` | Calculates the numbers of the report without Power BI |
| `make_data.py` | Made the CSV files. The same seed always gives the same shop |
| `tests/` | Tests for the numbers, the data, the guide and the formulas |
| `CONCEPTS.md` | Every Power BI concept used here, explained |

## Try it

1. In the query `Products`, delete the last two steps and select **Close & Apply**. The matrix now has five categories instead of four. One of them is " Lighting" with a space in front. Paste the query again to repair it.
2. Put `Sales[Channel]` and the measure `Online Sales` into a table. Every row shows ৳1,222,510, even "Shop". Write `KEEPFILTERS ( … )` around the condition in the measure and look again.
3. In the date table, change the `6` in `EDATE` to `9`. The fiscal year now starts in April, as in India. Which other formula must change too?
4. Make a file `data/sales/2027.csv` with the first line of `2026.csv` and one sale in January 2027. Select **Home > Refresh**. The sale appears, and the date table grows to the end of 2027. Delete the file afterwards.
5. Look at the report as `tanvir@example.com` with **Modeling > View as**, and compare with `python check_totals.py --manager tanvir@example.com`.

## Use it in your project

1. Replace the files in `data/` with an export of your own shop. Adapt the names of the columns and the date format in `queries/ReadSales.pq`.
2. Keep the date table and the measures. They need only `Sales[Amount]`, `Sales[OrderNo]`, `Sales[Quantity]` and the two dates.
3. To keep a report in Git, save it as a Power BI project (`.pbip`) with **File > Save as**. Then the model and the pages are text files, and you can see what changed.

---

**Next:** [RAG](../22-rag/README.md), or go back to the [learning path](../LEARNING-PATH.md).
