# NumPy

[English](README.md) | [বাংলা](README.bn.md)

A command-line program that reports about one year of rain and temperature in six districts of Bangladesh: totals, months, the wettest days and a smooth temperature curve through the year. NumPy does all the calculations, almost without loops. **The numbers are invented.** They look a little like the weather of Bangladesh, but nobody measured them, so don't use them for anything real.

**Step 7 of the [learning path](../LEARNING-PATH.md#step-7-data-and-ai).** Read first: [Virtual Environments](../05-python/CONCEPTS.md#virtual-environments), [Collections](../05-python/CONCEPTS.md#collections) and [f-strings](../05-python/CONCEPTS.md#f-strings).

## How to run

You need [Python](https://www.python.org/downloads/) 3.11 or newer. On macOS or Linux:

```bash
cd 19-numpy
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m weather_report summary
```

On Windows, in PowerShell:

```powershell
cd 19-numpy
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m weather_report summary
```

If PowerShell refuses to run the activation script, skip that line and write `.venv\Scripts\python` instead of `python`.

You will see a table with one line for each district. Sylhet comes first, with 2,934.1 mm of rain on 103 days.

## Commands

| Command | What it does |
|---|---|
| `summary` | Shows all districts, the wettest first |
| `district Sylhet` | Shows the months of one district, its kinds of days and its smooth curve |
| `wettest --count 5` | Shows the days with the most rain |
| `pack weather.npz` | Saves everything in one small file |
| `invent my-weather --seed 5` | Invents another year and saves it in a new folder |
| `readings readings.npy` | Adds up ten years of ten-minute readings, and invents the file first if it doesn't exist |

Write `python -m weather_report` before each one. With `--data my-weather` or `--data weather.npz` in front of the command, you see other data: `python -m weather_report --data my-weather summary`.

## Run the tests

```bash
python -m pytest
```

The tests calculate the totals a second time in plain Python and compare them with the report.

## Read the code in this order

Follow what happens when you type `summary`:

1. [`weather_report/cli.py`](weather_report/cli.py), from the bottom up: `main()` reads what you typed, `build_parser()` knows every command, and `show_summary()` does the work.
2. [`data/rain.csv`](data/rain.csv): one line for each day, one column for each district. `nan` means that there is no measurement.
3. [`weather_report/models.py`](weather_report/models.py): what a year of weather is, and which shape its tables must have.
4. [`weather_report/storage.py`](weather_report/storage.py): turns the CSV files into arrays.
5. [`weather_report/calculate.py`](weather_report/calculate.py): the heart of the program. Every function is short, so read all of them.
6. [`weather_report/report.py`](weather_report/report.py): turns the results into text for people.

## Files

| File | What it contains |
|---|---|
| `weather_report/calculate.py` | All calculations: totals, months, weeks, kinds of days, the curve |
| `weather_report/models.py` | The tables of a year and the rules for them |
| `weather_report/storage.py` | Reading and writing `.csv` and `.npz` files |
| `weather_report/sample.py` | Invents weather with random numbers |
| `weather_report/readings.py` | Works with a file that can be larger than the memory |
| `weather_report/report.py` | Tables and dates as text |
| `weather_report/cli.py` | The commands and their options |
| `experiments/speed.py` | Compares a Python loop with NumPy |
| `data/` | The invented sample numbers of the year 2025 |
| `tests/` | Tests for the calculations, the files and the commands |
| `CONCEPTS.md` | Every NumPy concept used here, explained |

## Try it

1. Run `python experiments/speed.py`. How many times faster is NumPy on your computer?
2. Change a number in `data/rain.csv` to `wet` and run `summary`. The message names the file and the wrong text. Undo the change afterwards.
3. In `calculate.py`, change the first of the `KIND_LIMITS` from `1.0` to `5.0` and run `district Sylhet`. There are more dry days now.
4. In `total_rain`, write `axis=1` instead of `axis=0` and run the tests. What do the failing tests say about the number of values?
5. Run `invent my-weather --seed 5` twice, and then once with `--seed 6`. When do the numbers in the folder change?

## Use it in your project

1. Copy this folder and replace the two files in `data/` with your own. Keep the first two lines: a note, and then the names of the columns. Write dates like `2025-01-31`. You can use other districts, and as many as you like, but the program needs one whole year.
2. If your numbers are real, change the notes in `storage.py` and `report.py`. They say that the numbers are invented.

---

**Next:** [pandas](../20-pandas/README.md), for tables with names, texts and dates, or go back to the [learning path](../LEARNING-PATH.md).
