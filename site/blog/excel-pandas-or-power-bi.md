# Excel, pandas or Power BI? One sales question, three answers
<!-- date: 2026-12-26; tutorials: pandas, power-bi, python -->

Answer the same question about monthly sales with a spreadsheet, with pandas and with Power BI, and learn which tool fits which job.

A shop owner asks: "How much did we sell each month, and is it more or less than the month before? Don't count cancelled orders." You have one file, `sales.csv`:

```csv sales.csv
date,customer,amount,status
2026-07-04,Nusrat,2400,paid
2026-07-19,Karim,850,paid
2026-07-28,Mim,5200,cancelled
2026-08-02,Rafi,1700,paid
2026-08-15,Nusrat,3100,paid
2026-08-31,Tanvir,650,paid
2026-09-06,Mim,2400,paid
2026-09-21,Karim,4950,paid
```

With eight rows you can check the result by hand: 3,250 taka in July, 5,450 in August (+67.7%) and 7,350 in September (+34.9%). Keep such a small example for every tool. If it's wrong there, it's wrong with a million rows too.

## The spreadsheet: you see every number

Open the file in Excel. Write the first day of the first month in `F2`, and these formulas beside it:

```text
F2:  =DATE(2026,7,1)
F3:  =EDATE(F2,1)
G2:  =SUMIFS(C:C, D:D,"paid", A:A,">="&F2, A:A,"<"&EDATE(F2,1))
H3:  =G3/G2-1
```

`SUMIFS` adds the amounts in column C, but only in rows where every condition is true. `EDATE(F2,1)` is the same day one month later. Copy `F3`, `G2` and `H3` down. Excel shows the dates below `F2` as numbers such as `46235`, because it counts days. So format column F as a date, and column H as a percentage. Save the file as a workbook (`.xlsx`), because a CSV file can't keep formulas.

Look at the condition `"<"&EDATE(F2,1)`: smaller than the first day of the next month. If you write "until 30 August" by mistake, the sale of the 31st disappears and nothing warns you.

This is fast to build, and everybody can open it. The weak side: one wrong key press replaces a formula with a number, and nobody sees it. A sheet also ends at [1,048,576 rows](https://support.microsoft.com/en-us/office/excel-specifications-and-limits-1672b34d-7043-467e-8e27-269d656771c3).

## pandas: the steps are written down

**pandas** is a Python library for tables. The same question is a short program:

```python monthly.py
import pandas as pd

sales = pd.read_csv("sales.csv", parse_dates=["date"])
paid = sales[sales["status"] == "paid"]

monthly = paid.resample("MS", on="date")["amount"].sum().to_frame("sales")
monthly["change_percent"] = (monthly["sales"].pct_change() * 100).round(1)
print(monthly)
```

```text Output
            sales  change_percent
date                             
2026-07-01   3250             NaN
2026-08-01   5450            67.7
2026-09-01   7350            34.9
```

`resample("MS")` makes one group for each month and names it after the month's first day ("month start"). A month without sales between two others appears with 0 and isn't left out. `NaN` means "no value", because there is no month before July. See [Dates and Times](../../20-pandas/CONCEPTS.md#dates-and-times).

Next month, you run the same program with the new file. You can keep the program in Git, test it, and see who changed which line. On a laptop with an Intel Core i5-1135G7, the program read and summed a file with 2 million rows in about 6 seconds. That file no longer fits on one Excel sheet. The weak side: the shop owner can't click on anything. You have to send a file or a picture.

## Power BI: one report for many readers

**Power BI Desktop** is a [free](https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-get-the-desktop) program for Windows. You load the file with **Get data**, and then describe calculations, called **measures**, in the language DAX. Comparing months also needs a table of dates. It must [cover whole years, without gaps](https://learn.microsoft.com/en-us/power-bi/guidance/model-date-tables):

```dax New table
Dates =
ADDCOLUMNS(
    CALENDAR(DATE(2026, 1, 1), DATE(2026, 12, 31)),
    "Month", FORMAT([Date], "yyyy-mm")
)
```

Connect `Dates[Date]` with `sales[date]` in **Model view**, and choose **Mark as date table** for the new table. [The Date Table](../../21-power-bi/CONCEPTS.md#the-date-table) shows these steps. Then create three measures, one at a time:

```dax New measure
Paid sales = CALCULATE(SUM(sales[amount]), sales[status] = "paid")
Previous month = IF([Paid sales] > 0, CALCULATE([Paid sales], PREVIOUSMONTH(Dates[Date])))
Change = DIVIDE([Paid sales] - [Previous month], [Previous month])
```

[`CALCULATE`](../../21-power-bi/CONCEPTS.md#calculate) repeats a calculation with another filter, here with the dates of the month before. The `IF` leaves months without sales empty. Otherwise October, which has no sales yet, would show a fall of 100%.

Format `Change` as a percentage, and put `Dates[Month]` and the measures into a table or a chart. The advantage comes now: add a filter for the customer, and the same three measures answer the question for each customer. Nobody has to write a new formula.

The weak side: there is more to learn before the first result. And with a free account you can build reports for yourself, but [sharing them online](https://learn.microsoft.com/en-us/power-bi/fundamentals/service-features-license-type) usually needs a paid licence, for you and for your readers.

## Which one when?

| Your situation | A good choice | Why |
|---|---|---|
| A question that comes once, with a small file | Spreadsheet | Finished before you have set up anything else |
| The owner wants to type and try things | Spreadsheet | Everybody can use it |
| The same work every month, or messy files | pandas | The steps are written down and can run again |
| The result goes into a program or a website | pandas | It's code already |
| Many people look at the same numbers and filter them | Power BI | One definition of "sales" for everybody |

They also work together: pandas cleans the files, and Power BI shows the result. And if the sales are in a database already, ask there first. [GROUP BY](../../14-postgresql/CONCEPTS.md#group-by-and-having) gives you the monthly totals in one query.

One mistake is possible with all three tools: comparing an unfinished month. On 5 October, October looks terrible, because it has only five days. End your table with the last complete month, or say clearly that the month isn't over.

To go deeper, start with [JSON and CSV files](../../05-python/CONCEPTS.md#json-and-csv-files) in Python, then the projects for [pandas](../../20-pandas/README.md) and [Power BI](../../21-power-bi/README.md).
