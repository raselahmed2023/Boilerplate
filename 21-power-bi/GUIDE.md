# Build the report step by step

[English](GUIDE.md) | [বাংলা](GUIDE.bn.md)

This guide builds the report of a shop for home goods, from an empty file to pages with cards, charts and slicers. Each step names the lesson that explains it. At the end, you compare your numbers with the tables in [step 9](#9-compare-your-numbers).

The names of menus and buttons come from Microsoft's documentation of the English version, December 2026. Power BI changes a little every month. If a button has moved, look for the same name in another place.

## 1. Install Power BI Desktop

**Windows.** Power BI Desktop is free. You need Windows 10 or later, 64-bit. Install it from the [Microsoft Store](https://aka.ms/pbidesktopstore), which also keeps it up to date. Without the Store, use the [Download Center](https://www.microsoft.com/download/details.aspx?id=58494). You need no account before step 11.

**macOS.** Power BI Desktop runs only on Windows. You can choose between these:

- A computer with Windows, for example at school, or a virtual machine with Windows on your Mac. Everything in this guide is then the same.
- The browser. Sign in at [app.powerbi.com](https://app.powerbi.com) with a work or school account. A Gmail address doesn't work. A website can't read a folder on your Mac, so upload the CSV files one by one with the connector **Text/CSV**. The DAX formulas stay the same. This guide doesn't describe this way.
- No Power BI at all. Read the lessons and calculate the numbers with `python3 check_totals.py`.

## 2. Start an empty report

1. Open Power BI Desktop and create a new blank report.
2. Select **File > Options and settings > Options**. Under **Current file**, open **Data Load** and clear **Auto date/time**. You'll build a better date table in step 4.
3. Save the file in this folder as `shop.pbix`. Such a file holds a copy of the data, so Git ignores it here.

## 3. Load and clean the data

Lessons: [Getting Data](CONCEPTS.md#getting-data), [Cleaning Data with Power Query](CONCEPTS.md#cleaning-data-with-power-query), [Your Own Functions in Power Query](CONCEPTS.md#your-own-functions-in-power-query)

1. Select **Home > Transform data**. The Power Query Editor opens in its own window.
2. Select **Home > Manage Parameters > New Parameter**. Enter the name `DataFolder` and the type **Text**. The **Current Value** is the path of the folder `data` on your computer, for example `C:\Projects\Boilerplate\21-power-bi\data`, without a `\` at the end. Select **OK**.
3. Make one query for each line of this table, from top to bottom. The later ones use the earlier ones.

   | Name | Text to paste | What you should see |
   |---|---|---|
   | `CleanText` | [`queries/CleanText.pq`](queries/CleanText.pq) | A function |
   | `ReadSales` | [`queries/ReadSales.pq`](queries/ReadSales.pq) | A function |
   | `Products` | [`queries/Products.pq`](queries/Products.pq) | 16 rows in 4 categories |
   | `Areas` | [`queries/Areas.pq`](queries/Areas.pq) | 10 rows |
   | `Customers` | [`queries/Customers.pq`](queries/Customers.pq) | 120 rows |
   | `Sales` | [`queries/Sales.pq`](queries/Sales.pq) | 2,122 rows. The editor previews only the first 1,000 |

   For each line, do this:
   1. Select **Home > New Source > Blank Query**.
   2. Select **View > Advanced Editor**. Delete the text in it, paste the text of the file and select **Done**.
   3. Write the name into the **Query Settings** pane, exactly as in the table.

   If Power BI asks about privacy levels, [step 12](#12-if-something-is-wrong) says what to choose.
4. Right-click `Areas` and clear **Enable load**. Only `Customers` needs this table.
5. Select **Home > Close & Apply**.

## 4. Make the date table

Lesson: [The Date Table](CONCEPTS.md#the-date-table)

1. Select **Modeling > New table**. Paste the formula from [`measures/date-table.dax`](measures/date-table.dax), from `Date =` to the end, and press Enter. The table has 1,096 rows, one for each day from 1 January 2024 to 31 December 2026.
2. Right-click the table `Date` and select **Mark as date table > Mark as date table**. Choose the column `Date`.
3. In Report view, select the column `Month`. Then select **Column tools > Sort by column > Month No**. Do the same with `Weekday` and `Weekday No`.

## 5. Connect the tables

Lessons: [The Data Model](CONCEPTS.md#the-data-model), [Relationships in Depth](CONCEPTS.md#relationships-in-depth)

1. Open **Model view** on the left. Power BI may have drawn the first two lines already.
2. Drag with the mouse from column to column until you have these four, in this order. The first line between two tables becomes the active one. If a window with the settings opens, confirm it.

   | From | To | State |
   |---|---|---|
   | `Products[ProductID]` | `Sales[ProductID]` | Active |
   | `Customers[CustomerID]` | `Sales[CustomerID]` | Active |
   | `Date[Date]` | `Sales[OrderDate]` | Active |
   | `Date[Date]` | `Sales[DeliveryDate]` | Inactive, a dashed line |

3. Double-click each line and check it: many to one, with `Sales` on the "many" side, and the cross filter direction **Single**.
4. Right-click these columns and select **Hide in report view**, because readers don't need them: `Products[ProductID]`, `Customers[CustomerID]`, `Customers[ManagerEmail]`, `Sales[ProductID]`, `Sales[CustomerID]`, `Date[Month No]` and `Date[Weekday No]`.

## 6. Add columns and measures

Lessons: [Measures and Calculated Columns](CONCEPTS.md#measures-and-calculated-columns), [CALCULATE](CONCEPTS.md#calculate), [Time Intelligence](CONCEPTS.md#time-intelligence), [Row Context and Filter Context](CONCEPTS.md#row-context-and-filter-context)

1. Right-click the table `Products`, select **New column** and paste the formula `Price Band` from [`measures/columns.dax`](measures/columns.dax). You get 3 products with `High`, 6 with `Middle` and 7 with `Low`. Do the same with `Delivery Days` in the table `Sales`.
2. Now the measures. There are two ways:
   - **One by one, to learn them.** Right-click the table `Sales`, select **New measure**, paste one formula and press Enter. Begin with [`01-basics.dax`](measures/01-basics.dax). An empty line separates two formulas.
   - **All at once.** Open **DAX query view** on the left, paste all of [`all-measures.dax`](measures/all-measures.dax) and select **Run**. Compare the result with the table of years in step 9. Then select **Update model with changes**.
3. In Model view, select a measure. In the **Properties** pane, set **Format** to **Custom** and enter one of these:

   | Format | For these measures |
   |---|---|
   | `৳#,##0` | Everything in taka: `Total Sales`, `Average Order`, `Profit`, `Sales Last Year` and so on |
   | `0.0%` | `Profit Margin`, `Share of All Products`, `Growth`, `Fair Growth` |
   | `#,##0` | `Orders`, `Items Sold`, `Large Orders` |

## 7. Load the theme

Lesson: [Report Design](CONCEPTS.md#report-design)

Select **Design > Import theme** and choose [`theme/shop-theme.json`](theme/shop-theme.json). The theme brings the colors, the text sizes and the round corners. In older versions, look for **View > Themes > Browse for themes**.

## 8. Draw the pages

Lessons: [Your First Visuals](CONCEPTS.md#your-first-visuals), [Filters and Slicers](CONCEPTS.md#filters-and-slicers)

Select the **+** at the bottom for a new page, and right-click the tab to rename it. For each visual, choose its icon in the **Visualizations** pane. Then drag the fields from the **Data** pane.

| Page | Visual | Fields |
|---|---|---|
| Overview | Card | Values: `Total Sales`, `Orders`, `Average Order`, `Profit Margin` |
| Overview | Line chart | X-axis: `Date[Year Month]`, Y-axis: `Total Sales` |
| Overview | Clustered bar chart | Y-axis: `Products[Product]`, X-axis: `Total Sales` |
| Overview | Slicer | `Date[Year]` |
| Overview | Slicer | `Customers[Division]` |
| Products | Matrix | Rows: `Products[Category]`, `Products[Product]`. Values: `Total Sales`, `Profit Margin`, `Share of All Products`, `Product Rank` |
| Years | Matrix | Rows: `Date[Year]`, `Date[Month]`. Values: `Total Sales`, `Sales Last Year`, `Growth`, `Sales Same Days Last Year`, `Fair Growth`, `Sales by Delivery Date` |
| Areas | Clustered bar chart | Y-axis: `Customers[Division]`, X-axis: `Total Sales` |
| Areas | Table | `Customers[Division]`, `Total Sales`, `Best Product` |

Then make the pages easy to read:

1. **Line chart:** select **More options (…) > Sort axis > Year Month**, and then **Sort ascending**.
2. **Card:** in the **Format** pane, open **Visual > Callout values > Values** and set **Display units** to **None**. Otherwise you see 2.86M instead of ৳2,858,420.
3. **Slicers:** in the **Format** pane, open **Visual > Slicer settings > Options** and choose a style, for example **Tile** for the years.
4. **Titles:** write what the reader sees, for example "Sales by month". Add **Alt text** to each chart for people who use a screen reader.
5. **Matrix "Products":** open a category with the **+**. The rank starts again in each category, because the filter of the category stays. Tea set has rank 1 in Kitchen. In a table with only `Products[Product]`, it has rank 3.
6. **Matrix "Years":** ignore `Growth` and `Fair Growth` in the row "Total". They compare three years with two.

## 9. Compare your numbers

Choose no slicer, only the year 2026, or only the division Dhaka. Your report must show the same numbers as this table. Some of these measures aren't on your pages yet. Put them into another card to see them.

| Measure | No slicer | Year 2026 | Division Dhaka |
|---|---|---|---|
| Total Sales | ৳2,858,420 | ৳1,069,630 | ৳1,348,230 |
| Orders | 1,091 | 397 | 513 |
| Items Sold | 3,282 | 1,181 | 1,577 |
| Average Order | ৳2,620 | ৳2,694 | ৳2,628 |
| Total Cost | ৳1,937,350 | ৳688,300 | ৳913,770 |
| Profit | ৳921,070 | ৳381,330 | ৳434,460 |
| Profit Margin | 32.2% | 35.7% | 32.2% |
| Online Sales | ৳1,222,510 | ৳522,960 | ৳519,450 |
| Large Orders | 134 | 49 | 65 |
| Average Daily Sales | ৳4,418 | ৳4,884 | ৳3,529 |
| Best Product | Nakshi kantha | Nakshi kantha | Floor rug |

The years:

| Year | Total Sales | Sales Last Year | Growth | Sales Same Days Last Year | Fair Growth |
|---|---|---|---|---|---|
| 2024 | ৳791,820 | (blank) | (blank) | (blank) | (blank) |
| 2025 | ৳996,970 | ৳791,820 | 25.9% | ৳791,820 | 25.9% |
| 2026 | ৳1,069,630 | ৳996,970 | 7.3% | ৳897,810 | 19.1% |

The categories and the divisions:

| Category | Total Sales | Share of All Products |
|---|---|---|
| Decor | ৳437,550 | 15.3% |
| Kitchen | ৳724,950 | 25.4% |
| Lighting | ৳432,840 | 15.1% |
| Textiles | ৳1,263,080 | 44.2% |

| Division | Total Sales | Best Product |
|---|---|---|
| Chattogram | ৳557,290 | Nakshi kantha |
| Dhaka | ৳1,348,230 | Floor rug |
| Khulna | ৳466,500 | Nakshi kantha |
| Rajshahi | ৳199,090 | Floor rug |
| Sylhet | ৳287,310 | Floor rug |

In December 2026, `Total Sales` is empty, because the data ends on 30 November. `Sales by Delivery Date` shows ৳13,730 for orders that arrived in December.

For any other choice, ask the script. `python check_totals.py --year 2025 --category Kitchen` does the same as two slicers.

## 10. Decide who sees what

Lesson: [Row-Level Security](CONCEPTS.md#row-level-security)

1. Select **Modeling > Manage roles > New**. Name the role `Dhaka office`, choose the table `Customers` and select **Switch to DAX editor**. Paste the first rule from [`measures/roles.dax`](measures/roles.dax).
2. Make a second role called `Area manager` with the second rule. Select **Save**.
3. Test them with **Modeling > View as**. For `Area manager`, also check **Other user** and enter the address.

| View as | Total Sales |
|---|---|
| Dhaka office | ৳1,348,230 |
| Area manager, kamal@example.com | ৳557,290 |
| Area manager, tanvir@example.com | ৳665,590 |

## 11. Publish the report

Lesson: [Publishing and Refreshing](CONCEPTS.md#publishing-and-refreshing)

This step is optional and needs a work or school account.

1. Select **Home > Publish** and choose **My workspace**.
2. Open the report at [app.powerbi.com](https://app.powerbi.com). Only you can see it there.
3. The data comes from files on your computer. For a refresh in the service, you need an on-premises data gateway, or you move the files to OneDrive or SharePoint for work or school.

Don't use **Publish to web** with real data of a shop. It makes the report and the data behind it public.

## 12. If something is wrong

| What you see | Likely reason |
|---|---|
| A query can't find the folder or a file | The path in `DataFolder` is wrong. Copy it again from the address bar of the folder |
| `The name 'CleanText' wasn't recognized` | A query is missing, or its name has a typing mistake |
| A question about privacy levels | Power BI wants to know if data from two sources may meet. These files belong together, so choose **Organizational** for all of them |
| Total Sales is ৳2,986,380 | Nothing was cleaned: double rows and cancelled orders are still in |
| Total Sales is ৳2,871,050 | The double rows are still in. Check the step `NoDuplicates` |
| Total Sales is ৳407,770 | The empty discounts weren't replaced by 0. Check the step `NoGaps` |
| Every category shows ৳2,858,420 | The relationship between `Products` and `Sales` is missing |
| The months are in the order Apr, Aug, Dec | `Month` isn't sorted by `Month No` |
| `Total Sales` for December 2026 is ৳13,730 instead of empty | The active line from `Date` goes to `DeliveryDate`. It must go to `OrderDate` |
| `Sales by Delivery Date` shows an error with **View as** | Power BI doesn't always allow `USERELATIONSHIP` together with row-level security. Take this measure out of the matrix while you test the roles |
