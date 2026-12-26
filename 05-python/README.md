# Pure Python

[English](README.md) | [বাংলা](README.bn.md)

A command-line program that keeps a small shop's expenses and stock. It saves its records as JSON, imports and exports expenses as CSV, and shows clear reports. The program itself uses only Python's standard library.

**Step 6 of the [learning path](../LEARNING-PATH.md#step-6-python-and-problem-solving).** You only need to know how to open a terminal.

## How to run

You need [Python](https://www.python.org/downloads/) 3.11 or newer.

```bash
cd 05-python
python -m shop_manager import data/december-expenses.csv
python -m shop_manager expenses
```

You will see the shop's December expenses by category, with a total of ৳41,000.50. On macOS and Linux, you may need to write `python3` instead of `python`.

## Commands

| Command | What it does |
|---|---|
| `spend 350 transport --note "Courier"` | Records an expense |
| `expenses --month 2026-12` | Shows one month's expenses by category |
| `import data/december-expenses.csv` | Adds expenses from a CSV file |
| `export expenses.csv` | Saves all expenses to a CSV file |
| `restock "Floor rug" 5 2400` | Adds five floor rugs at ৳2,400 each |
| `sell "Floor rug" 2` | Takes two out of the stock |
| `stock` | Shows the stock and its value |

Write `python -m shop_manager` before each one. Add `--help` to see every option. The records are kept in `shop-records.json`, which Git ignores.

## Run the tests

The tests need `pytest`, so install it in a virtual environment. On macOS or Linux:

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

Follow what happens when you type `spend 350 transport`:

1. [`shop_manager/cli.py`](shop_manager/cli.py), from the bottom up: `main()` reads what you typed, `build_parser()` knows every command, and `add_expense()` does the work.
2. [`shop_manager/models.py`](shop_manager/models.py): what an expense is, and which amounts are allowed.
3. [`shop_manager/storage.py`](shop_manager/storage.py): loads the records before the command and saves them after it.
4. [`shop_manager/reports.py`](shop_manager/reports.py): turns the records into text for people.
5. [`shop_manager/errors.py`](shop_manager/errors.py): the problems that the program can explain to you.

## Files

| File | What it contains |
|---|---|
| `shop_manager/cli.py` | The commands and their options |
| `shop_manager/models.py` | Expenses, stock and the rules for them |
| `shop_manager/storage.py` | Reading and writing JSON and CSV |
| `shop_manager/reports.py` | Totals and tables |
| `shop_manager/errors.py` | Problems with clear messages |
| `shop_manager/decorators.py` | Measures how long a function takes |
| `data/december-expenses.csv` | Sample expenses |
| `tests/` | Tests for the rules, the files and the commands |
| `CONCEPTS.md` | Every Python concept used here, explained |

## Try it

1. Try to sell more floor rugs than you have, then run `stock`. Nothing has changed.
2. Change an amount in the CSV file to `free` and import it again. The message names the line.
3. Run `python -m shop_manager --verbose stock` to see how long each step takes.

## Use it in your project

1. Copy this folder and change the categories in `shop_manager/models.py`.
2. To use a database, replace `load_records` and `save_records` in `storage.py`. The commands can stay as they are.

---

**Next:** [Data structures and algorithms](../18-dsa/README.md), or go back to the [learning path](../LEARNING-PATH.md).
