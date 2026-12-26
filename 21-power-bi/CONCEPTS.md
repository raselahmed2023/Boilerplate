# Power BI concepts

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

Power BI turns tables into reports that people can click through. These concepts come from the sales report of a shop for home goods. The [guide](GUIDE.md) builds this report click by click, and a Python script calculates the same numbers, so you can check yours. The menu names are those of the English version in December 2026.

<!-- contents -->
**Beginner:** [What Power BI Is](#what-power-bi-is) · [Getting Data](#getting-data) · [Cleaning Data with Power Query](#cleaning-data-with-power-query) · [Your First Visuals](#your-first-visuals) · [Filters and Slicers](#filters-and-slicers) · [The Data Model](#the-data-model)

**Intermediate:** [Star Schema](#star-schema) · [Relationships in Depth](#relationships-in-depth) · [Measures and Calculated Columns](#measures-and-calculated-columns) · [CALCULATE](#calculate) · [The Date Table](#the-date-table) · [Time Intelligence](#time-intelligence) · [Report Design](#report-design)

**Advanced:** [Row Context and Filter Context](#row-context-and-filter-context) · [Variables and Iterators](#variables-and-iterators) · [Your Own Functions in Power Query](#your-own-functions-in-power-query) · [Row-Level Security](#row-level-security) · [Publishing and Refreshing](#publishing-and-refreshing) · [Performance](#performance)
<!-- /contents -->

## What Power BI Is
<!-- id: what-power-bi-is; level: beginner -->

**Power BI** is Microsoft's tool for **business intelligence**. That means turning data into answers about a business: What sells best? Do we earn more than last year? A report is interactive. Click on "Dhaka", and every chart on the page shows only Dhaka.

| Part | What it's for |
|---|---|
| **Power BI Desktop** | A free program for Windows. Here you build reports |
| **Power BI service** | The website app.powerbi.com. Here you publish, share and refresh them |
| **Power BI Mobile** | Apps for reading reports on a phone |

Two languages work inside. **M** prepares the data, and **DAX** calculates with it. You can start by clicking, and learn both step by step.

Excel is good for typing and for quick sums. Power BI is better when the same report is needed again every month. You select **Refresh**, and all steps run again with the new data.

Desktop doesn't run on macOS. There, use a computer or a virtual machine with Windows, or build reports in the browser with a work or school account.

<!-- example -->
### Real-world example: from a file to a report

```text The way of the data in this project
data/       CSV files from the shop's program      raw and messy
queries/    Power Query, written in M              clean tables
measures/   DAX                                    Total Sales, Profit, Growth
theme/      colors and text sizes                  one look for all pages
shop.pbix   the report                             cards, charts and slicers
```

You make a report in this order. Each folder of the project belongs to one step, and the lessons follow the same way.

<!-- mistake -->
### Common mistake: starting with the charts

A chart looks right even if its numbers are wrong. If you load the files of this shop without cleaning them, the report shows sales of ৳2,986,380. The real sales are ৳2,858,420, because the files contain cancelled orders and double rows. Look at the data first, then draw.

## Getting Data
<!-- id: getting-data; level: beginner -->

**Home > Get data** lists what Power BI can read: CSV files, Excel workbooks, folders, databases, websites and many online services. Each entry is a **connector**. After you choose a file, you see a preview with two buttons. **Load** takes the table as it is. **Transform Data** opens Power Query first. Choose the second one while you don't know the data yet.

Check three things in the preview of a CSV file:

- **File Origin:** how the letters are stored. Bangla text needs `65001: Unicode (UTF-8)`.
- **Delimiter:** the character between two columns.
- **Data Type Detection:** Power BI guesses numbers and dates from the first 200 rows.

There are two main ways to use the data afterwards. **Import** copies it into your report. This is fast and right for most reports. **DirectQuery** leaves the data in the database and asks for it each time.

If you get a new file every month, use the connector **Folder**. It puts all files of a folder into one table, and each refresh includes the new ones.

<!-- example -->
### Real-world example: what the clicks write for you

```powerquery queries/Products.pq
let
    Source = Csv.Document(File.Contents(DataFolder & "\products.csv"), [Delimiter = ",", Encoding = 65001]),
    Headers = Table.PromoteHeaders(Source, [PromoteAllScalars = true]),
    Typed = Table.TransformColumnTypes(Headers, {
        {"ProductID", type text}, {"Product", type text}, {"ProductBn", type text}, {"Category", type text},
        {"CostPrice", Currency.Type}, {"ListPrice", Currency.Type}
    }, "en-GB"),
```

Power BI writes such lines when you load a file. The first one reads the file as UTF-8, so `নকশি কাঁথা` stays readable. The second one makes the first row the names of the columns. The third one gives each column its type.

<!-- mistake -->
### Common mistake: dates in the wrong order

`03/04/2026` is 3 April in Bangladesh, but 4 March on a computer with American settings. Power BI shows no error for it, because both days exist. In this shop, 748 of 2,214 rows would get a wrong date. Delete the automatic step **Changed Type**. Then right-click the column, select **Change type > Using locale**, and choose **Date** and **English (United Kingdom)**.

## Cleaning Data with Power Query
<!-- id: power-query; level: beginner -->

**Power Query** prepares the data before the report uses it. Open it with **Home > Transform data**. The original files stay as they are. Each change becomes a line in the list **Applied Steps**, and every refresh runs all steps again, from top to bottom.

| Problem | What to select |
|---|---|
| A number arrived as text | The small icon beside the column name, then the type |
| Spaces around a text | **Transform > Format > Trim** |
| `TEXTILES` and `textiles` | **Transform > Format > Capitalize Each Word** |
| A row appears twice | Select all columns, then **Home > Remove rows > Remove duplicates** |
| Empty cells | **Transform > Replace values** |
| Rows that you don't need | The arrow in the header of the column |
| Two tables, one below the other | **Home > Append queries** |
| Two tables with a common key | **Home > Merge queries** |

You can delete a step again with the cross beside it. Behind every step stands a line of M. **View > Advanced Editor** shows all of them. When the table is clean, select **Close & Apply**.

<!-- example -->
### Real-world example: one name for each category

```powerquery queries/Products.pq
Trimmed = Table.TransformColumns(Typed, {{"Category", Text.Trim, type text}}),
Capitalized = Table.TransformColumns(Trimmed, {{"Category", Text.Proper, type text}})
```

Different people typed the product list, so its 16 products have 12 spellings of 4 categories. The first step removes spaces, and the second one makes `Textiles` out of `TEXTILES`. Without them, " Lighting" with a space in front would be a category of its own in the report.

<!-- mistake -->
### Common mistake: calculating with an empty cell

An empty cell is `null` in M, and a price minus `null` is `null` again. Most sales in this shop have no discount. Without a replacement, only 333 of 2,122 rows would get an amount, and the report would show sales of ৳407,770. There is no error. Replace `null` with 0 before you calculate.

## Your First Visuals
<!-- id: first-visuals; level: beginner -->

A **visual** is anything on a page that shows data. Choose one in the **Visualizations** pane, then drag fields from the **Data** pane into it. The question decides which one fits:

| Question | Visual |
|---|---|
| How much is it in total? | **Card** |
| Which one is the biggest? | **Bar chart**, sorted by size |
| How does it change over time? | **Line chart** |
| What are the exact numbers? | **Table**, or **Matrix** with groups |

Drag a number such as `Sales[Amount]` into a visual, and Power BI adds it up by itself. The small arrow beside the field changes the sum to an average or a count. For numbers that you use often, you'll soon write a **measure** such as `Total Sales`.

The second tab of the pane, **Format visual**, changes titles, colors and labels.

The visuals of a page work together. Select a bar, and the other visuals show the same product. Select it again to go back.

<!-- example -->
### Real-world example: two charts for the owner

```text Build visual
Line chart
  X-axis    Date[Year Month]
  Y-axis    Total Sales

Clustered bar chart
  Y-axis    Products[Product]
  X-axis    Total Sales
```

The line has its highest points before Eid, for example ৳188,270 in March 2026. The bars show that the Nakshi kantha brings the most money, ৳348,280. The two charts answer two questions: "When?" and "What?"

<!-- mistake -->
### Common mistake: a pie chart with many slices

People compare the length of bars easily, but not the size of angles. In a pie with 16 products, nobody sees whether the Tea set or the Bed sheet set is ahead. Use a sorted bar chart. A pie is fine for two or three parts of a whole.

## Filters and Slicers
<!-- id: filters-and-slicers; level: beginner -->

A **filter** decides which rows count. There are several places for it:

| Place | When to use it |
|---|---|
| **Slicer** | Readers choose on the page, for example the year |
| Click on a chart | Readers look at one bar more closely |
| **Filters** pane | You decide for one visual, for the page or for all pages |
| **Drillthrough** | A right-click leads to a page with details of one product |

A slicer can be a list, a dropdown, tiles or a range from … to …. You find these styles in the **Format** pane under **Slicer settings > Options**. Hold Ctrl to choose several values. A slicer works only on its own page, unless you connect pages with **View > Sync slicers**.

Several filters work together. Year 2026 and division Dhaka leave only the rows where both are true. Two values in the same slicer mean "one or the other".

If a click on one chart shouldn't change another one, select **Format > Edit interactions**.

<!-- example -->
### Real-world example: checking two slicers

```bash Terminal
python check_totals.py --year 2026 --division Dhaka
```

The script sets the same filters as the two slicers in the report and prints total sales of ৳496,300. Choose 2026 and Dhaka in your report. If the card shows another number, check the relationships and the steps in Power Query.

<!-- mistake -->
### Common mistake: a filter that nobody sees

Somebody sets a filter on all pages for a test and forgets it. All numbers are then too low, and nothing on the page explains why. Look into the **Filters** pane before you publish. If a filter must stay, write it into the title, for example "Sales without the website".

## The Data Model
<!-- id: data-model; level: beginner -->

A **data model** is the set of all tables with the lines between them. The lines are called **relationships**. Because of them, a chart can show the amounts from `Sales` for each category from `Products`.

Why not one big table? Then every sale would repeat the name, category and cost of its product. A new name for the Nakshi kantha would change 82 rows. In a model, it changes one cell.

A relationship connects two columns with the same values. `Products[ProductID]` contains each product once. `Sales[ProductID]` contains it once for every sale. This is a **one-to-many** relationship. A filter flows from the "one" side to the "many" side: choose a category, and only its sales remain.

Three views on the left help you: draw pages in **Report view**, look at rows in **Table view**, and connect tables in **Model view**.

While loading, Power BI looks for columns with the same name and connects them. Check its work in Model view. In formulas, a column is written `Table[Column]`, for example `Sales[Amount]`.

<!-- example -->
### Real-world example: the model of the shop

```mermaid README.md
erDiagram
    Products ||--o{ Sales : "are sold in"
    Customers ||--o{ Sales : "buy in"
    Date ||--o{ Sales : "is the order date of"
    Date ||--o{ Sales : "is the delivery date of (inactive)"
```

`||` is the "one" side, and `o{` is the "many" side. `Sales` stands in the middle, and three tables explain it: what was sold, to whom and when. The [README](README.md#the-data-model) shows all columns.

<!-- mistake -->
### Common mistake: the same number in every row

If a table shows ৳2,858,420 beside every category, the relationship between `Products` and `Sales` is missing. The filter can't reach the sales, so each row shows the total of the whole shop. Draw the line in Model view, and the numbers change at once.

## Star Schema
<!-- id: star-schema; level: intermediate -->

A good model has two kinds of tables:

| | **Fact table** | **Dimension table** |
|---|---|---|
| Contains | What happened: one row for each sale | What it was about: products, customers, days |
| Grows | Every day | Slowly |
| Columns | Keys and numbers | Names and groups |
| Used for | Calculating | Slicers, axes and titles |
| Here | `Sales` | `Products`, `Customers`, `Date` |

With the facts in the middle and the dimensions around them, the picture looks like a star. This shape gives short formulas and fast reports, and Microsoft recommends it for Power BI.

Decide first what one row of the fact table means. This is its **grain**. Here it is one product in one order. Every number in the table must fit this grain.

If a dimension leads to another dimension, such as `Customers` to `Areas`, the star becomes a **snowflake**. That works, but readers see more tables, and filters take a longer way. Merge the two if you can.

<!-- example -->
### Real-world example: areas move into the customers

```powerquery queries/Customers.pq
WithArea = Table.NestedJoin(OneRowEach, {"AreaID"}, Areas, {"AreaID"}, "AreaRow", JoinKind.LeftOuter),
Expanded = Table.ExpandTableColumn(WithArea, "AreaRow", {"Area", "Division", "ManagerEmail"}),
Result = Table.RemoveColumns(Expanded, {"AreaID"})
```

These are the steps of **Merge queries**. `LeftOuter` keeps every customer, even if the area is missing in the list. Afterwards, the report doesn't need `Areas` any more. Right-click the query and clear **Enable load**.

<!-- mistake -->
### Common mistake: numbers with another grain

Suppose each row of `Sales` also contained the delivery fee of the whole order. 671 of the 1,091 orders have several rows, so `SUM` would count their fee two, three or four times. Put numbers that belong to the order into a second fact table with one row for each order.

## Relationships in Depth
<!-- id: relationships; level: intermediate -->

Double-click a line in Model view to see its settings:

| Setting | Meaning | Advice |
|---|---|---|
| **Many to one** | Many sales belong to one product | The normal case. The "one" side must have unique values |
| **One to one** | Both sides are unique | One table is usually better |
| **Many to many** | Neither side is unique | Often a sign of double rows. Clean the data first |
| **Single** | Filters flow to the "many" side | Keep it |
| **Both** | Filters flow in both directions | Only for special cases |

A sale may point to a product that isn't in `Products`. Power BI then adds an empty row to the "one" side, and the amount appears beside "(Blank)". So a blank in a slicer tells you that something is missing in the list.

Between two tables, only one relationship can be **active**. It has a solid line. Others are **inactive**, with a dashed line, and wait until a measure asks for them with `USERELATIONSHIP`.

<!-- example -->
### Real-world example: ordered or delivered

```dax measures/02-calculate.dax
Sales by Delivery Date =
CALCULATE (
    [Total Sales],
    USERELATIONSHIP ( Sales[DeliveryDate], 'Date'[Date] )
)
```

The active line goes from `Date` to `OrderDate`, so `Total Sales` counts on the day of the order. This measure uses the dashed line instead. For December 2026, `Total Sales` is empty, but `Sales by Delivery Date` shows ৳13,730. These orders came in November and arrived in December.

<!-- mistake -->
### Common mistake: choosing "Both" to shorten a slicer

You choose a division, and the slicer for products should list only what was sold there. With **Both**, this works, but filters then take paths that nobody expects, and the report gets slower. Keep **Single**. Put the measure `Orders` into the filters of the slicer and set it to **is not blank**.

## Measures and Calculated Columns
<!-- id: measures-vs-columns; level: intermediate -->

You write both in DAX, but they work at different times:

| | **Calculated column** | **Measure** |
|---|---|---|
| Calculated | For each row, during the refresh | When a visual needs it |
| Stored | Yes, it makes the file larger | No, only the formula |
| Knows | The values of its own row | All rows that the filters leave |
| Good for | Slicers, axes, groups | Sums, averages, shares |
| Here | `Price Band` | `Profit Margin` |

A simple rule: if a click on a slicer should change the result, write a measure. If you want to filter or group by the result, make a column. If Power Query can make the column, do it there.

Write columns with their table, `Sales[Amount]`, and measures without it, `[Total Sales]`. Then everybody sees the difference.

There is one more way, the **visual calculation**. It belongs to one visual only, for example a running total in one table.

<!-- example -->
### Real-world example: the basic measures of a shop

```dax measures/01-basics.dax
Average Order = DIVIDE ( [Total Sales], [Orders] )

Total Cost = SUMX ( Sales, Sales[Quantity] * RELATED ( Products[CostPrice] ) )

Profit = [Total Sales] - [Total Cost]

Profit Margin = DIVIDE ( [Profit], [Total Sales] )
```

Measures can use other measures, so each formula stays short. `RELATED` fetches the cost from the table `Products`. `DIVIDE` gives an empty result when it would divide by zero.

<!-- mistake -->
### Common mistake: the average of percentages

Suppose you calculate the margin of each sale in a column and let the report take the average. You get 34.7%, but the real margin is 32.2%. In the average, a small sale counts as much as a large one. Divide the totals in a measure instead.

## CALCULATE
<!-- id: calculate; level: intermediate -->

Every number in a report has a **filter context**: all filters from its row, its column, the slicers and the page. `CALCULATE` changes this context and then calculates. It's the most important function in DAX.

`CALCULATE ( [Total Sales], … )` takes a calculation first. After it come the changes:

| You write | What happens to the filters |
|---|---|
| `Sales[Channel] = "Website"` | Replaces the filter on this column |
| `KEEPFILTERS ( Sales[Channel] = "Website" )` | Adds a condition to the filter that is there |
| `REMOVEFILTERS ( Products )` | Removes all filters from this table |
| `ALLSELECTED ( Products )` | Removes the filters of the visual, but keeps the slicers |
| `USERELATIONSHIP ( …, … )` | Uses an inactive relationship |

Several changes work together, like several slicers. Filters on other tables stay as they are. In a table with one row for each year, `REMOVEFILTERS ( Products )` still counts only the sales of that year.

<!-- example -->
### Real-world example: the share of each category

```dax measures/02-calculate.dax
Share of All Products =
DIVIDE (
    [Total Sales],
    CALCULATE ( [Total Sales], REMOVEFILTERS ( Products ) )
)
```

In the row "Textiles", the first part is ৳1,263,080. The second part ignores the row and gives the sales of all products, ৳2,858,420. The result is 44.2%. If you choose a year, both parts change, and the shares still add up to 100%.

<!-- mistake -->
### Common mistake: forgetting that a filter is replaced

`Online Sales` counts the channels Facebook and Website. Put it into a table with `Sales[Channel]`, and every row shows ৳1,222,510, even "Shop". The condition replaced the filter of the row. With `KEEPFILTERS` around the condition, "Shop" becomes empty, and the other rows show their own sales.

## The Date Table
<!-- id: date-table; level: intermediate -->

A **date table** has one row for each day, with columns such as year, month and weekday. It is a dimension like any other, and almost every report needs one:

- Days without sales exist too, for example during Eid.
- One slicer filters all tables that have a date.
- Functions such as "same period last year" need every day.
- You can add what Power BI doesn't know, such as the fiscal year from July to June.

The dates must be unique, without gaps, and cover whole years. After making the table, do three things:

1. Select **Mark as date table** and choose the column `Date`.
2. Connect `Date[Date]` with `Sales[OrderDate]`.
3. Sort `Month` by `Month No` with **Column tools > Sort by column**. Otherwise, April comes before January.

Power BI can also make hidden date tables, one for each date column. This is the option **Auto date/time**. Turn it off, because it makes the file larger and doesn't know your fiscal year.

<!-- example -->
### Real-world example: days, months and fiscal years

```dax measures/date-table.dax
Date =
VAR FirstDay = DATE ( YEAR ( MIN ( Sales[OrderDate] ) ), 1, 1 )
VAR LastDay = DATE ( YEAR ( MAX ( Sales[DeliveryDate] ) ), 12, 31 )
RETURN
    ADDCOLUMNS (
        CALENDAR ( FirstDay, LastDay ),
        "Year", YEAR ( [Date] ),
        "Month No", MONTH ( [Date] ),
        "Month", FORMAT ( [Date], "mmm", "en-US" ),
        "Year Month", FORMAT ( [Date], "yyyy-mm", "en-US" ),
        "Weekday No", WEEKDAY ( [Date] ),
        "Weekday", FORMAT ( [Date], "ddd", "en-US" ),
        "Fiscal Year", "FY " & YEAR ( EDATE ( [Date], 6 ) )
    )
```

`CALENDAR` makes the days, and `ADDCOLUMNS` adds the rest. `EDATE` moves a date six months ahead. 1 July 2026 becomes 1 January 2027, so the day belongs to `FY 2027`. The table grows by itself when new sales arrive.

<!-- mistake -->
### Common mistake: letting `CALENDARAUTO` choose the days

`CALENDARAUTO` looks at all date columns of the model, also at `Customers[JoinedOn]`. Some customers joined in 2023, so your slicer would offer a year without any sales. With a column of birthdays, the table would begin decades ago. Name the first and the last day yourself.

## Time Intelligence
<!-- id: time-intelligence; level: intermediate -->

**Time intelligence** compares periods. The functions take the dates of the current row and move them or extend them:

| Function | Which days count |
|---|---|
| `TOTALYTD ( [Total Sales], 'Date'[Date] )` | From 1 January to the last day of the row |
| `TOTALYTD ( [Total Sales], 'Date'[Date], "6/30" )` | From 1 July, for the fiscal year in Bangladesh |
| `SAMEPERIODLASTYEAR ( 'Date'[Date] )` | The same days, one year earlier |
| `DATEADD ( 'Date'[Date], -1, MONTH )` | The same days, one month earlier |

All of them need a date table that you marked as date table. Always give them the column `'Date'[Date]`, never the date in `Sales`.

These are the **classic** functions. They know years, quarters and months, but no weeks. A newer kind, **calendar-based** time intelligence, can also compare weeks. In December 2026, it was still a preview, so it may change.

<!-- example -->
### Real-world example: a fair comparison in November

```dax measures/03-time.dax
Growth =
DIVIDE ( [Total Sales] - [Sales Last Year], [Sales Last Year] )

Sales Same Days Last Year =
// Leaves out the days that have no sales yet, so an unfinished year is compared fairly.
VAR LastSale = CALCULATE ( MAX ( Sales[OrderDate] ), REMOVEFILTERS () )
VAR DaysSoFar = FILTER ( VALUES ( 'Date'[Date] ), 'Date'[Date] <= LastSale )
RETURN
    CALCULATE ( [Total Sales], SAMEPERIODLASTYEAR ( DaysSoFar ) )
```

The data ends on 30 November 2026. `Growth` compares these eleven months with twelve months of 2025 and shows 7.3%. The second measure counts 2025 only until 30 November. Compared with that, the shop grew by 19.1%.

<!-- mistake -->
### Common mistake: comparing months when Eid moves

Eid ul-Fitr was on 11 April in 2024 and on 31 March in 2025. In the report, March 2025 looks 39.6% better than March 2024, and April looks 19.2% worse. The shop didn't change, only the date of Eid did. Compare both months together, or the four weeks before Eid.

## Report Design
<!-- id: report-design; level: intermediate -->

People should find their answer in a few seconds. These rules help:

- **One topic for each page.** Put the most important numbers at the top left, because people begin to read there.
- **Clear titles.** "Sales by product" is better than "Sum of Amount by Product".
- **Honest axes.** Bars start at zero. Otherwise, a small difference looks huge.
- **Colors with a meaning.** Use the same color for the same thing on every page.
- **Not only color.** Many people can't tell red from green. Add a sign or a word.
- **One format.** Set `৳#,##0` or `0.0%` at the measure, and every visual uses it.
- **Everybody can read it.** Give each chart an **Alt text** for screen readers and choose colors with strong contrast.
- **Phones.** Arrange the page once more under **View > Mobile layout**.

A **theme** is a JSON file with colors, text sizes and the look of visuals. Load it with **Design > Import theme**. One file then gives all your reports the same look.

<!-- example -->
### Real-world example: the theme of the shop

```json theme/shop-theme.json
"name": "Home shop",
"dataColors": ["#0F766E", "#C2410C", "#4338CA", "#A16207", "#BE185D", "#0369A1", "#4D7C0F", "#6D28D9"],
"good": "#15803D",
"neutral": "#A16207",
"bad": "#B91C1C",
```

Power BI takes the data colors in this order for the parts of a chart. All of them are dark enough to stand out on white. `good` and `bad` are used where a visual shows a result, such as a goal that was reached.

<!-- mistake -->
### Common mistake: everything on one page

With fifteen visuals on a page, nobody knows where to look. Each visual also asks the model for its numbers, so the page gets slow. Show the overview first. Put the products, the years and the areas on pages of their own.

## Row Context and Filter Context
<!-- id: row-and-filter-context; level: advanced -->

DAX calculates every formula in a **context**. There are two kinds:

| | **Filter context** | **Row context** |
|---|---|---|
| Is | The filters that are active now | "The current row" of a table |
| Comes from | Rows and columns of a visual, slicers, `CALCULATE` | Calculated columns, `FILTER` and functions such as `SUMX` |
| Follows relationships | Yes, to the "many" side | No. Fetch a value with `RELATED` |

A row context doesn't filter anything. In a calculated column of `Products`, `SUM ( Sales[Amount] )` gives ৳2,858,420 in every row, because no filter is active.

`CALCULATE` changes that. It turns the current row into filters. This is called **context transition**. Every measure has a hidden `CALCULATE` around it. So `[Total Sales]` in the same column gives the sales of the product in that row.

When you read a formula, ask two questions for each part: Which filters are active here? Is there a current row?

<!-- example -->
### Real-world example: counting large orders

```dax measures/04-context.dax
Large Orders =
COUNTROWS ( FILTER ( VALUES ( Sales[OrderNo] ), [Total Sales] >= 5000 ) )
```

`VALUES` lists each order number once. `FILTER` goes through this list and has a current row. `[Total Sales]` is a measure, so the current row becomes a filter, and you get the total of one order. 134 of the 1,091 orders reach ৳5,000.

<!-- mistake -->
### Common mistake: writing the formula instead of the measure

With `SUM ( Sales[Amount] ) >= 5000` inside `FILTER`, there is no hidden `CALCULATE`. The order in the current row doesn't filter anything, and the sum is the same for every order: ৳2,858,420. All 1,091 orders count as large. Use the measure, or write `CALCULATE ( SUM ( … ) )`.

## Variables and Iterators
<!-- id: variables-and-iterators; level: advanced -->

`VAR` gives a result a name, and `RETURN` says what comes out. A formula with variables is easier to read, and DAX calculates each variable only once. To find a mistake, write the name of a variable after `RETURN` and look at its value.

**Iterators** go through a table row by row, calculate something in each row and combine the results. Most of them end in `X`:

| Function | Result |
|---|---|
| `SUMX`, `AVERAGEX` | The sum or the average of the results |
| `MINX`, `MAXX` | The smallest or the largest result |
| `RANKX` | The place in a ranking |
| `CONCATENATEX` | The results as one text |
| `FILTER`, `TOPN` | No single value, but rows for the next step |

`SUM ( Sales[Amount] )` is a short form of `SUMX ( Sales, Sales[Amount] )`. You need the long form when each row has a calculation of its own, such as quantity times cost. Use the shortest table that is enough: `VALUES ( Products[Product] )` has 16 rows, `Sales` has more than 2,000.

<!-- example -->
### Real-world example: the name of the best product

```dax measures/04-context.dax
Best Product =
VAR Ranked = TOPN ( 1, VALUES ( Products[Product] ), [Total Sales] )
VAR Sold = [Total Sales]
RETURN
    IF ( Sold > 0, CONCATENATEX ( Ranked, Products[Product], ", " ) )
```

`TOPN` keeps the product with the highest sales. If two products are equal, it returns both, and `CONCATENATEX` writes them with a comma. Without the condition, a month without sales would show all 16 products, because all are equal. The result is "Nakshi kantha" for the whole shop and "Floor rug" for Dhaka.

<!-- mistake -->
### Common mistake: changing a variable with `CALCULATE`

A variable is fixed after it was calculated. With `VAR Sold = [Total Sales]`, the formula `CALCULATE ( Sold, SAMEPERIODLASTYEAR ( 'Date'[Date] ) )` still gives the sales of this year. Put the measure itself into `CALCULATE`, and save the result in a second variable.

## Your Own Functions in Power Query
<!-- id: power-query-functions; level: advanced -->

If you need the same steps for several files or columns, write them once as a **function**. In M, a function has its inputs in brackets, then `=>`, then the calculation:

`(price as number, quantity as number) as number => price * quantity`

- `as number` names the type. `as nullable text` also accepts an empty cell.
- `let` lists the steps, and `in` names the result.
- `each` is a short form for a function with one input called `_`. So `each _ <> ""` means "is not empty", and `each [Quantity] > 1` looks at one column of the row.
- `??` replaces `null`, as in `[Discount] ?? 0`.

A function is a query of its own. Paste it into a blank query, or right-click a query and select **Create Function**. Then use it in a formula, or select **Add Column > Invoke Custom Function**.

A **parameter** is a value that you can change without touching the code. `DataFolder` contains the path of the files, and all queries use it.

<!-- example -->
### Real-world example: reading every file the same way

```powerquery queries/ReadSales.pq
(file as binary) as table =>
let
    Source = Csv.Document(file, [Delimiter = ",", Encoding = 65001, QuoteStyle = QuoteStyle.Csv]),
    Headers = Table.PromoteHeaders(Source, [PromoteAllScalars = true]),
    // en-GB reads 03/04/2026 as 3 April, whatever language the computer uses.
    Typed = Table.TransformColumnTypes(Headers, {
        {"OrderNo", type text}, {"OrderDate", type date}, {"DeliveryDate", type date},
        {"CustomerID", type text}, {"ProductID", type text}, {"Channel", type text},
        {"Quantity", Int64.Type}, {"UnitPrice", Currency.Type}, {"Discount", Currency.Type}, {"Status", type text}
    }, "en-GB")
in
    Typed
```

The query `Sales` calls it for each file: `Table.Combine(List.Transform(OnlyCsv[Content], ReadSales))`. Put `2027.csv` into the folder, and the next refresh reads it too.

<!-- mistake -->
### Common mistake: forgetting the empty cells

A function with `value as text` gives an error for every empty cell: `We cannot convert the value null to type Text.` In this project, `CleanText` therefore takes `nullable text` and gives `null` back for an empty name. Test a function with an empty value before you use it on a whole column.

## Row-Level Security
<!-- id: row-level-security; level: advanced -->

With **row-level security** (RLS), one report shows different rows to different people. The manager in Chattogram sees only Chattogram. You define a **role** with a condition for a table. A row is visible if the condition is true for it.

| | **Static** | **Dynamic** |
|---|---|---|
| Rule | `[Division] = "Dhaka"` | `[ManagerEmail] = USERPRINCIPALNAME ()` |
| Roles | One for each division | One for everybody |
| A new manager | Change the members of a role | Change the data |

The rule filters along the relationships. A rule on `Customers` therefore also limits `Sales`. No measure can bring the hidden rows back, not even with `REMOVEFILTERS`. Power BI may even refuse a measure with `USERELATIONSHIP` in such a report, so test these measures too.

1. Define the roles under **Modeling > Manage roles**.
2. Test them with **Modeling > View as**.
3. Publish the report.
4. In the service, open **Security** in the menu of the semantic model and add people to the roles.

<!-- example -->
### Real-world example: one role for all managers

```dax measures/roles.dax
// Role: Dhaka office
[Division] = "Dhaka"

// Role: Area manager
[ManagerEmail] = USERPRINCIPALNAME ()
```

`USERPRINCIPALNAME` gives the address with which somebody signed in. As kamal@example.com, you see sales of ৳557,290 from Chattogram. tanvir@example.com is responsible for two divisions and sees ৳665,590. Somebody in this role whose address isn't in the data sees no sales.

<!-- mistake -->
### Common mistake: giving colleagues too many rights

RLS limits only people with the role **Viewer** in the workspace. Admins, Members and Contributors see all rows. So don't make somebody a Contributor only to let them read. A hidden column or page is no protection either, because people can still reach the data behind it.

## Publishing and Refreshing
<!-- id: publishing-and-refresh; level: advanced -->

**Home > Publish** sends your file to a **workspace** in the Power BI service. There, it becomes two things: the **semantic model** with data, relationships and measures, and the **report** with its pages. Several reports can use one model.

With Import, the service shows the data of the last refresh. Under the settings of the semantic model, you plan a **scheduled refresh**: up to 8 times a day with a Pro license, and up to 48 with Premium. What it needs depends on the place of the data:

| Source | You need |
|---|---|
| Files on your computer, a database in the office | An **on-premises data gateway**, a program that passes the data on. Its computer must be running |
| OneDrive or SharePoint for work or school, online services | Only a sign-in |

With a free license, you work alone in **My workspace**. To share, you and the readers normally need Pro. For many readers, publish an **app** from the workspace. After two months without visitors, Power BI pauses the refresh.

<!-- example -->
### Real-world example: a path that can change

```powerquery queries/DataFolder.pq
// A parameter. Change the path to the data folder on your computer.
"C:\Projects\Boilerplate\21-power-bi\data" meta [IsParameterQuery = true, Type = "Text", IsParameterQueryRequired = true]
```

This is what Power BI stores for the parameter `DataFolder`. All queries use it. When the files move to another computer, you change one value in the service, in the settings of the semantic model under **Parameters**. You don't have to publish the report again. Only the gateway must know the new path too.

<!-- mistake -->
### Common mistake: sharing with "Publish to web"

This command looks like the easy way to send somebody a link. But it makes the report public. Everybody on the internet can open it without signing in, and can also reach the data behind the charts. For colleagues, use **Share** or an app. Keep "Publish to web" for data that is public anyway.

## Performance
<!-- id: performance; level: advanced -->

First find out what is slow. Select **Optimize > Performance Analyzer > Start recording**, then **Refresh visuals**. For each visual, you see three times:

| Time | If it's long |
|---|---|
| **DAX query** | Improve the measure or the model |
| **Visual display** | Show fewer points or use a simpler visual |
| **Other** | The visual waits for others. Put fewer of them on the page |

For most reports, a smaller model helps the most. Power BI stores each column compressed. The fewer different values it has, the smaller it gets:

- Remove columns that nobody uses, long texts first.
- Remove rows that nobody needs, such as very old years.
- Split date and time into two columns.
- Turn off **Auto date/time**.
- Add columns in Power Query rather than in DAX.

With a database, filter early. Power Query then passes the filter on, and the database sends fewer rows. This is called **query folding**. For very large tables, **incremental refresh** loads only the newest days.

<!-- example -->
### Real-world example: the query behind a visual

```dax measures/all-measures.dax
EVALUATE
SUMMARIZECOLUMNS (
    'Date'[Year],
    "Total Sales", [Total Sales],
    "Orders", [Orders],
    "Profit", [Profit],
    "Sales Last Year", [Sales Last Year],
    "Sales Same Days Last Year", [Sales Same Days Last Year]
)
ORDER BY 'Date'[Year]
```

A table with these columns sends a similar query. In Performance Analyzer, **Run in DAX query view** opens the real one. There, you can remove one measure after the other, run it again and see which one takes the time.

<!-- mistake -->
### Common mistake: filtering a whole table

`CALCULATE ( [Total Sales], FILTER ( Sales, Sales[Channel] = "Website" ) )` goes through all rows of `Sales` and works with all its columns. The condition `Sales[Channel] = "Website"` alone needs only one column and is much faster in a large model. Use `FILTER` in `CALCULATE` only if the condition contains a measure or columns from several tables.
