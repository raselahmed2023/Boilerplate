# pandas

[English](README.md) | [বাংলা](README.bn.md)

The order lists of a small online shop are a mess: three spellings for one area, prices with and without ৳, dates in two styles and orders that appear twice. This program cleans them, joins them with the product list and turns them into a monthly report as an Excel file and two charts. Orders that can't be right end up in a list of their own.

**Step 7 of the [learning path](../LEARNING-PATH.md#step-7-data-and-ai).** Read first: [Collections](../05-python/CONCEPTS.md#collections) and [JSON and CSV Files](../05-python/CONCEPTS.md#json-and-csv-files). [NumPy](../19-numpy/README.md) helps, but you can start without it.

## How to run

You need [Python](https://www.python.org/downloads/) 3.11 or newer. On macOS or Linux:

```bash
cd 20-pandas
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python first_look.py
python -m shop_report
```

On Windows, in PowerShell:

```powershell
cd 20-pandas
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python first_look.py
python -m shop_report
```

If PowerShell refuses to run the activation script, skip that line and write `.venv\Scripts\python` instead of `python`.

`first_look.py` shows one list as it is, with all its problems. `python -m shop_report` makes the report. For October 2026, it shows 89 orders and sales of ৳150,970.

## What you get

The program prints the most important tables and saves these files in `output/`, which Git ignores:

| File | What it contains |
|---|---|
| `report.xlsx` | All tables, each on its own sheet |
| `rejected-orders.csv` | Eight orders that somebody must look at, with the reason |
| `category-sales.csv` | One row for each category and month, for other programs |
| `daily-sales.png`, `categories.png` | The two charts |

| Command | What it does |
|---|---|
| `python -m shop_report --month 2026-10` | Reports only one month |
| `python -m shop_report --data my-lists --output my-report` | Uses other folders |
| `python -m shop_report.large_files` | Shows how to handle 500,000 orders |
| `python make_data.py` | Makes the sample lists again |

## Run the tests

```bash
python -m pytest
```

One of them works out the same totals with plain Python and compares them with the report.

## Read the code in this order

Follow an order on its way from the list to the report:

1. [`first_look.py`](first_look.py): the first questions to ask about a new table.
2. [`shop_report/files.py`](shop_report/files.py): reads all lists as text and puts them together.
3. [`shop_report/cleaning.py`](shop_report/cleaning.py): turns the texts into tidy names, numbers and dates, and puts aside what can't be right.
4. [`shop_report/joining.py`](shop_report/joining.py): adds the product and the area, and works out the amounts.
5. [`shop_report/reports.py`](shop_report/reports.py) and [`shop_report/trends.py`](shop_report/trends.py): the tables of the report.
6. [`shop_report/build.py`](shop_report/build.py): connects all steps.

## Files

| File | What it contains |
|---|---|
| `data/` | Three monthly order lists, the products and the delivery areas |
| `first_look.py` | A first look at one list |
| `shop_report/files.py` | Reading CSV files and writing Excel |
| `shop_report/cleaning.py` | One spelling, real numbers, real dates, no duplicates |
| `shop_report/joining.py` | Details from the other lists, amounts and profit |
| `shop_report/checks.py` | Rules that stop a wrong report |
| `shop_report/reports.py` | Totals of months, categories and products |
| `shop_report/trends.py` | Averages of seven days, the ranking in each category and the days between orders |
| `shop_report/charts.py` | The two pictures |
| `shop_report/build.py`, `cli.py` | The whole way, and the command |
| `shop_report/large_files.py` | Small types, reading in parts and Parquet |
| `make_data.py` | Makes the sample lists, always the same ones |
| `tests/` | Tests for every step, and a comparison with plain Python |
| `CONCEPTS.md` | Every pandas concept used here, explained |

## Try it

1. Change the area of order `W-1002` in `data/orders-2026-09.csv` to `Dhaka city`. The report now names an area that isn't in the list. Add `"Dhaka City": "Dhaka"` to `AREA_NAMES` in `shop_report/cleaning.py`, with a capital C, because `str.title()` runs first.
2. Copy the line of `RUG-01` in `data/products.csv`, so that it's there twice. The program stops and names the code.
3. Remove `aggfunc="sum"` from `category_by_month` in `shop_report/reports.py` and run the tests. Three of them notice that the totals have become averages.
4. Change `rolling(7)` in `shop_report/trends.py` to `rolling(14)` and compare the line in `daily-sales.png` with the one before. The legend still says "Average of 7 days", because that text stands in `shop_report/charts.py`. Change it there as well.

## Use it in your project

1. Put your own lists into a new folder and start with the questions in `first_look.py`.
2. Change `ORDER_COLUMNS` in `files.py` and the names in `cleaning.py` until nothing important is rejected.
3. Write down in `checks.py` what must always be true for your data.

---

**Next:** [Power BI](../21-power-bi/README.md), or go back to the [learning path](../LEARNING-PATH.md).
