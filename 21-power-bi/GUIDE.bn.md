# ধাপে ধাপে রিপোর্ট বানানো

[English](GUIDE.md) | [বাংলা](GUIDE.bn.md)

এই নির্দেশিকা ধরে এগোলে ঘর সাজানোর জিনিসের একটি দোকানের রিপোর্ট তৈরি হবে। শুরু হবে ফাঁকা একটি ফাইল দিয়ে, শেষে থাকবে Card, চার্ট ও Slicer-সহ কয়েকটি পৃষ্ঠা। কোন ধাপের ব্যাখ্যা কোন পাঠে আছে, তা সঙ্গেই বলা আছে। সব শেষে নিজের সংখ্যাগুলো [নবম ধাপের](#৯-সংখ্যা-মিলিয়ে-দেখা) ছকের সঙ্গে মিলিয়ে নেবেন।

Menu ও বোতামের নামগুলো নেওয়া হয়েছে Microsoft-এর নথি থেকে, ডিসেম্বর ২০২৬-এর ইংরেজি সংস্করণের। Power BI প্রতি মাসেই একটু একটু বদলায়। কোনো বোতাম আগের জায়গায় না থাকলে একই নামে অন্য জায়গায় খুঁজুন।

## ১. Power BI Desktop ইনস্টল করা

**Windows:** Power BI Desktop বিনা মূল্যের। Windows 10 বা তার পরের সংস্করণ লাগবে, ৬৪-বিট। [Microsoft Store](https://aka.ms/pbidesktopstore) থেকে ইনস্টল করলে এটি নিজে নিজেই হালনাগাদ হয়। Store না থাকলে [Download Center](https://www.microsoft.com/download/details.aspx?id=58494) থেকে নিন। একাদশ ধাপের আগে কোনো অ্যাকাউন্ট লাগবে না।

**macOS:** Power BI Desktop শুধু Windows-এ চলে। আপনি তিনটির যেকোনো একটি বেছে নিতে পারেন:

- Windows আছে এমন একটি কম্পিউটার, যেমন শিক্ষাপ্রতিষ্ঠানের, অথবা আপনার Mac-এ একটি Windows Virtual Machine। তাহলে এই নির্দেশিকার সবকিছু হুবহু মিলবে।
- ব্রাউজার। অফিস বা শিক্ষাপ্রতিষ্ঠানের অ্যাকাউন্ট দিয়ে [app.powerbi.com](https://app.powerbi.com)-এ লগইন করুন। Gmail ঠিকানা দিয়ে হবে না। ওয়েবসাইট আপনার Mac-এর ফোল্ডার পড়তে পারে না, তাই **Text/CSV** Connector দিয়ে CSV ফাইলগুলো একটি একটি করে আপলোড করতে হবে। DAX Formula একই থাকবে। তবে এই পথের বর্ণনা এখানে নেই।
- Power BI ছাড়াই শেখা। পাঠগুলো পড়ুন, আর `python3 check_totals.py` দিয়ে সংখ্যাগুলো হিসাব করুন।

## ২. ফাঁকা একটি রিপোর্ট দিয়ে শুরু

1. Power BI Desktop খুলে নতুন একটি ফাঁকা রিপোর্ট তৈরি করুন।
2. **File > Options and settings > Options** বেছে নিন। **Current file**-এর নিচে **Data Load** খুলে **Auto date/time**-এর টিক তুলে দিন। চতুর্থ ধাপে আরও ভালো একটি Date Table বানাবেন।
3. ফাইলটি এই ফোল্ডারেই `shop.pbix` নামে সংরক্ষণ করুন। এমন ফাইলে তথ্যের একটি কপি থাকে, তাই এখানে Git এটিকে উপেক্ষা করে।

## ৩. তথ্য আনা ও পরিষ্কার করা

পাঠ: [তথ্য আনা](CONCEPTS.bn.md#তথ্য-আনা), [Power Query দিয়ে তথ্য পরিষ্কার](CONCEPTS.bn.md#power-query-দিয়ে-তথ্য-পরিষ্কার), [Power Query-তে নিজের Function](CONCEPTS.bn.md#power-query-তে-নিজের-function)

1. **Home > Transform data** বেছে নিন। Power Query Editor আলাদা একটি জানালায় খুলবে।
2. **Home > Manage Parameters > New Parameter** বেছে নিন। নাম দিন `DataFolder`, Type দিন **Text**। **Current Value**-তে লিখুন আপনার কম্পিউটারে `data` ফোল্ডারের Path, যেমন `C:\Projects\Boilerplate\21-power-bi\data`। শেষে `\` দেবেন না। তারপর **OK** চাপুন।
3. এই ছকের প্রতিটি লাইনের জন্য একটি Query বানান, ওপর থেকে নিচের ক্রমে। পরেরগুলো আগেরগুলোকে ব্যবহার করে।

   | নাম | যে লেখা পেস্ট করবেন | যা দেখা যাবে |
   |---|---|---|
   | `CleanText` | [`queries/CleanText.pq`](queries/CleanText.pq) | একটি Function |
   | `ReadSales` | [`queries/ReadSales.pq`](queries/ReadSales.pq) | একটি Function |
   | `Products` | [`queries/Products.pq`](queries/Products.pq) | ১৬টি সারি, ৪টি Category |
   | `Areas` | [`queries/Areas.pq`](queries/Areas.pq) | ১০টি সারি |
   | `Customers` | [`queries/Customers.pq`](queries/Customers.pq) | ১২০টি সারি |
   | `Sales` | [`queries/Sales.pq`](queries/Sales.pq) | ২,১২২টি সারি। Editor নমুনা হিসেবে শুধু প্রথম ১,০০০টি দেখায় |

   প্রতিটি লাইনের জন্য যা করবেন:
   1. **Home > New Source > Blank Query** বেছে নিন।
   2. **View > Advanced Editor** খুলুন। ভেতরের লেখা মুছে ফাইলের লেখাটি পেস্ট করুন এবং **Done** চাপুন।
   3. **Query Settings** pane-এ নামটি লিখুন, ছকে যেমন আছে ঠিক তেমন।

   Power BI যদি Privacy level নিয়ে প্রশ্ন করে, কী বেছে নেবেন তা আছে [দ্বাদশ ধাপে](#১২-কোথাও-সমস্যা-হলে)।
4. `Areas`-এ ডান ক্লিক করে **Enable load**-এর টিক তুলে দিন। টেবিলটি শুধু `Customers`-এর কাজে লাগে।
5. **Home > Close & Apply** বেছে নিন।

## ৪. Date Table বানানো

পাঠ: [Date Table](CONCEPTS.bn.md#date-table)

1. **Modeling > New table** বেছে নিন। [`measures/date-table.dax`](measures/date-table.dax) থেকে `Date =` থেকে শেষ পর্যন্ত Formula-টি পেস্ট করে Enter চাপুন। টেবিলে ১,০৯৬টি সারি থাকবে, ১ জানুয়ারি ২০২৪ থেকে ৩১ ডিসেম্বর ২০২৬ পর্যন্ত প্রতিটি দিনের জন্য একটি।
2. `Date` টেবিলে ডান ক্লিক করে **Mark as date table > Mark as date table** বেছে নিন। তারপর `Date` কলামটি দেখিয়ে দিন।
3. Report view-তে `Month` কলামটি বেছে নিন। তারপর **Column tools > Sort by column > Month No** বেছে নিন। `Weekday`-ও একইভাবে `Weekday No` অনুযায়ী সাজান।

## ৫. টেবিলগুলো যুক্ত করা

পাঠ: [Data Model](CONCEPTS.bn.md#data-model), [Relationship-এর খুঁটিনাটি](CONCEPTS.bn.md#relationship-এর-খুঁটিনাটি)

1. বাঁ দিকে **Model view** খুলুন। প্রথম দুটি রেখা Power BI হয়তো আগেই টেনে দিয়েছে।
2. মাউস দিয়ে এক কলাম থেকে আরেক কলামে টেনে এই চারটি রেখা বানান, এই ক্রমেই। দুটি টেবিলের মধ্যে প্রথম যে রেখাটি টানা হয়, সেটিই Active হয়। Settings নিয়ে কোনো জানালা খুললে তা নিশ্চিত করে দিন।

   | থেকে | পর্যন্ত | অবস্থা |
   |---|---|---|
   | `Products[ProductID]` | `Sales[ProductID]` | Active |
   | `Customers[CustomerID]` | `Sales[CustomerID]` | Active |
   | `Date[Date]` | `Sales[OrderDate]` | Active |
   | `Date[Date]` | `Sales[DeliveryDate]` | Inactive, ভাঙা ভাঙা রেখা |

3. প্রতিটি রেখায় ডাবল ক্লিক করে মিলিয়ে নিন: Many to one, `Sales` আছে "many" দিকে, আর Cross filter direction হলো **Single**।
4. এই কলামগুলো পাঠকের লাগে না। এগুলোতে ডান ক্লিক করে **Hide in report view** বেছে নিন: `Products[ProductID]`, `Customers[CustomerID]`, `Customers[ManagerEmail]`, `Sales[ProductID]`, `Sales[CustomerID]`, `Date[Month No]` ও `Date[Weekday No]`।

## ৬. কলাম ও Measure যোগ করা

পাঠ: [Measure ও Calculated Column](CONCEPTS.bn.md#measure-ও-calculated-column), [CALCULATE](CONCEPTS.bn.md#calculate), [Time Intelligence](CONCEPTS.bn.md#time-intelligence), [Row Context ও Filter Context](CONCEPTS.bn.md#row-context-ও-filter-context)

1. `Products` টেবিলে ডান ক্লিক করে **New column** বেছে নিন, তারপর [`measures/columns.dax`](measures/columns.dax) থেকে `Price Band` Formula-টি পেস্ট করুন। ৩টি পণ্য পাবেন `High`, ৬টি `Middle` ও ৭টি `Low`। একইভাবে `Sales` টেবিলে `Delivery Days` যোগ করুন।
2. এবার Measure। উপায় দুটি:
   - **একটি একটি করে, শেখার জন্য।** `Sales` টেবিলে ডান ক্লিক করে **New measure** বেছে নিন, একটি Formula পেস্ট করে Enter চাপুন। শুরু করুন [`01-basics.dax`](measures/01-basics.dax) দিয়ে। দুটি Formula-র মাঝখানে একটি ফাঁকা লাইন আছে।
   - **সব একসঙ্গে।** বাঁ দিকে **DAX query view** খুলুন, [`all-measures.dax`](measures/all-measures.dax)-এর পুরোটা পেস্ট করে **Run** চাপুন। ফলাফল নবম ধাপের বছরের ছকের সঙ্গে মিলিয়ে নিন। তারপর **Update model with changes** বেছে নিন।
3. Model view-তে একটি Measure বেছে নিন। **Properties** pane-এ **Format**-এ **Custom** দিয়ে নিচের একটি লিখুন:

   | Format | যেসব Measure-এর জন্য |
   |---|---|
   | `৳#,##0` | টাকার সবকিছু: `Total Sales`, `Average Order`, `Profit`, `Sales Last Year` ইত্যাদি |
   | `0.0%` | `Profit Margin`, `Share of All Products`, `Growth`, `Fair Growth` |
   | `#,##0` | `Orders`, `Items Sold`, `Large Orders` |

## ৭. Theme আনা

পাঠ: [রিপোর্টের নকশা](CONCEPTS.bn.md#রিপোর্টের-নকশা)

**Design > Import theme** বেছে নিয়ে [`theme/shop-theme.json`](theme/shop-theme.json) ফাইলটি দেখিয়ে দিন। রং, লেখার আকার ও গোল কোনা আসে এই Theme থেকেই। পুরোনো সংস্করণে খুঁজুন **View > Themes > Browse for themes**।

## ৮. পৃষ্ঠা সাজানো

পাঠ: [প্রথম Visual](CONCEPTS.bn.md#প্রথম-visual), [Filter ও Slicer](CONCEPTS.bn.md#filter-ও-slicer)

নতুন পৃষ্ঠার জন্য নিচের **+** চাপুন, আর নাম বদলাতে পৃষ্ঠার Tab-এ ডান ক্লিক করুন। প্রতিটি Visual-এর জন্য **Visualizations** pane থেকে তার চিহ্নটি বেছে নিন। তারপর **Data** pane থেকে Field-গুলো টেনে আনুন।

| পৃষ্ঠা | Visual | Field |
|---|---|---|
| Overview | Card | Values: `Total Sales`, `Orders`, `Average Order`, `Profit Margin` |
| Overview | Line chart | X-axis: `Date[Year Month]`, Y-axis: `Total Sales` |
| Overview | Clustered bar chart | Y-axis: `Products[Product]`, X-axis: `Total Sales` |
| Overview | Slicer | `Date[Year]` |
| Overview | Slicer | `Customers[Division]` |
| Products | Matrix | Rows: `Products[Category]`, `Products[Product]`। Values: `Total Sales`, `Profit Margin`, `Share of All Products`, `Product Rank` |
| Years | Matrix | Rows: `Date[Year]`, `Date[Month]`। Values: `Total Sales`, `Sales Last Year`, `Growth`, `Sales Same Days Last Year`, `Fair Growth`, `Sales by Delivery Date` |
| Areas | Clustered bar chart | Y-axis: `Customers[Division]`, X-axis: `Total Sales` |
| Areas | Table | `Customers[Division]`, `Total Sales`, `Best Product` |

এরপর পৃষ্ঠাগুলো পড়ার মতো গুছিয়ে নিন:

1. **Line chart:** **More options (…) > Sort axis > Year Month** বেছে নিন, তারপর **Sort ascending**।
2. **Card:** **Format** pane-এ **Visual > Callout values > Values** খুলে **Display units**-এ **None** দিন। নইলে ৳2,858,420-এর জায়গায় 2.86M দেখা যাবে।
3. **Slicer:** **Format** pane-এ **Visual > Slicer settings > Options** খুলে একটি ধরন বেছে নিন, যেমন বছরের জন্য **Tile**।
4. **শিরোনাম:** পাঠক কী দেখছেন তা লিখুন, যেমন "মাস অনুযায়ী বিক্রি"। যাঁরা Screen Reader ব্যবহার করেন, তাঁদের জন্য প্রতিটি চার্টে **Alt text** দিন।
5. **"Products" পৃষ্ঠার Matrix:** **+** চেপে একটি Category খুলুন। প্রতিটি Category-তে ক্রম আবার ১ থেকে শুরু হয়, কারণ Category-র Filter তখনো চালু থাকে। Kitchen-এর মধ্যে Tea set প্রথম। কিন্তু শুধু `Products[Product]` আছে এমন টেবিলে এটি তৃতীয়।
6. **"Years" পৃষ্ঠার Matrix:** "Total" সারির `Growth` ও `Fair Growth` ধরবেন না। সেখানে তিন বছরকে দুই বছরের সঙ্গে তুলনা করা হয়।

## ৯. সংখ্যা মিলিয়ে দেখা

প্রথমে কোনো Slicer-এ কিছু না বেছে, তারপর শুধু ২০২৬ সাল, তারপর শুধু ঢাকা বিভাগ বেছে মিলিয়ে দেখুন। আপনার রিপোর্টে এই ছকের সংখ্যাগুলোই আসতে হবে। এর কয়েকটি Measure আপনার পৃষ্ঠাগুলোতে এখনো নেই। সেগুলো দেখতে আরেকটি Card-এ রাখুন।

| Measure | Slicer ছাড়া | শুধু 2026 | শুধু Dhaka |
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

বছর অনুযায়ী:

| Year | Total Sales | Sales Last Year | Growth | Sales Same Days Last Year | Fair Growth |
|---|---|---|---|---|---|
| 2024 | ৳791,820 | (blank) | (blank) | (blank) | (blank) |
| 2025 | ৳996,970 | ৳791,820 | 25.9% | ৳791,820 | 25.9% |
| 2026 | ৳1,069,630 | ৳996,970 | 7.3% | ৳897,810 | 19.1% |

`(blank)` মানে ঘরটি ফাঁকা থাকবে।

Category ও বিভাগ অনুযায়ী:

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

ডিসেম্বর ২০২৬-এ `Total Sales` ফাঁকা, কারণ তথ্য আছে ৩০ নভেম্বর পর্যন্ত। যেসব অর্ডার ডিসেম্বরে পৌঁছেছে, `Sales by Delivery Date` সেগুলোর জন্য দেখায় ৳13,730।

অন্য কিছু বেছে নিলে কত আসার কথা, তা Script-টিকে জিজ্ঞাসা করুন। `python check_totals.py --year 2025 --category Kitchen` দুটি Slicer-এর কাজ করে।

## ১০. কে কী দেখবেন

পাঠ: [Row-Level Security](CONCEPTS.bn.md#row-level-security)

1. **Modeling > Manage roles > New** বেছে নিন। Role-এর নাম দিন `Dhaka office`, টেবিল হিসেবে `Customers` বেছে নিয়ে **Switch to DAX editor** চাপুন। [`measures/roles.dax`](measures/roles.dax) থেকে প্রথম নিয়মটি পেস্ট করুন।
2. দ্বিতীয় নিয়মটি দিয়ে `Area manager` নামে আরেকটি Role বানান। তারপর **Save** চাপুন।
3. **Modeling > View as** দিয়ে দুটিই পরীক্ষা করুন। `Area manager`-এর জন্য **Other user**-এও টিক দিয়ে ঠিকানাটি লিখুন।

| View as | Total Sales |
|---|---|
| Dhaka office | ৳1,348,230 |
| Area manager, kamal@example.com | ৳557,290 |
| Area manager, tanvir@example.com | ৳665,590 |

## ১১. রিপোর্ট প্রকাশ করা

পাঠ: [রিপোর্ট প্রকাশ ও Refresh](CONCEPTS.bn.md#রিপোর্ট-প্রকাশ-ও-refresh)

এই ধাপটি না করলেও চলে। করতে চাইলে অফিস বা শিক্ষাপ্রতিষ্ঠানের একটি অ্যাকাউন্ট লাগবে।

1. **Home > Publish** বেছে নিয়ে **My workspace** দিন।
2. রিপোর্টটি [app.powerbi.com](https://app.powerbi.com)-এ খুলুন। সেখানে এটি শুধু আপনিই দেখতে পাবেন।
3. তথ্য আসে আপনার কম্পিউটারের ফাইল থেকে। Service-এ Refresh করতে হলে একটি On-premises Data Gateway লাগবে, অথবা ফাইলগুলো অফিস বা শিক্ষাপ্রতিষ্ঠানের OneDrive বা SharePoint-এ রাখতে হবে।

দোকানের আসল তথ্য নিয়ে কখনো **Publish to web** ব্যবহার করবেন না। তাতে রিপোর্ট ও তার পেছনের তথ্য সবার জন্য খুলে যায়।

## ১২. কোথাও সমস্যা হলে

| যা দেখছেন | সম্ভাব্য কারণ |
|---|---|
| Query ফোল্ডার বা ফাইল খুঁজে পাচ্ছে না | `DataFolder`-এর Path ভুল। ফোল্ডারের Address bar থেকে আবার কপি করে নিন |
| `The name 'CleanText' wasn't recognized` | একটি Query বাদ পড়েছে, অথবা তার নামের বানান ভুল |
| Privacy level নিয়ে একটি প্রশ্ন | দুই জায়গার তথ্য একসঙ্গে ব্যবহার করা যাবে কি না, Power BI তা জানতে চায়। এই ফাইলগুলো একই দোকানের, তাই সবগুলোর জন্য **Organizational** বেছে নিন |
| Total Sales দেখাচ্ছে ৳2,986,380 | কিছুই পরিষ্কার করা হয়নি: দুবার থাকা সারি ও বাতিল হওয়া অর্ডার রয়ে গেছে |
| Total Sales দেখাচ্ছে ৳2,871,050 | দুবার থাকা সারিগুলো রয়ে গেছে। `NoDuplicates` ধাপটি পরীক্ষা করুন |
| Total Sales দেখাচ্ছে ৳407,770 | ফাঁকা ছাড়ের জায়গায় ০ বসানো হয়নি। `NoGaps` ধাপটি পরীক্ষা করুন |
| প্রতিটি Category-তে ৳2,858,420 | `Products` ও `Sales`-এর মধ্যে Relationship নেই |
| মাসগুলো Apr, Aug, Dec ক্রমে আসছে | `Month` এখনো `Month No` অনুযায়ী সাজানো হয়নি |
| ডিসেম্বর ২০২৬-এর `Total Sales` ফাঁকা নয়, দেখাচ্ছে ৳13,730 | `Date` থেকে Active রেখাটি `DeliveryDate`-এ গেছে। সেটি যেতে হবে `OrderDate`-এ |
| **View as**-এ `Sales by Delivery Date` ত্রুটি দেখাচ্ছে | Row-Level Security থাকলে Power BI সব সময় `USERELATIONSHIP` চালাতে দেয় না। Role পরীক্ষার সময় Measure-টি Matrix থেকে সরিয়ে রাখুন |
