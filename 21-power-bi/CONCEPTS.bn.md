# Power BI-এর ধারণাসমূহ

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

Power BI টেবিলের তথ্য থেকে এমন রিপোর্ট বানায়, যেখানে পাঠক ক্লিক করে নিজের প্রশ্নের উত্তর খুঁজে নিতে পারেন। এখানকার ধারণাগুলো ঘর সাজানোর জিনিসের একটি দোকানের বিক্রির রিপোর্ট থেকে নেওয়া। কোথায় ক্লিক করে রিপোর্টটি বানাতে হয়, তা ধাপে ধাপে বলা আছে [নির্দেশিকায়](GUIDE.bn.md)। একটি Python Script একই সংখ্যাগুলো হিসাব করে, তাই নিজেরটি মিলিয়ে নিতে পারবেন। Menu-র নামগুলো ডিসেম্বর ২০২৬-এর ইংরেজি সংস্করণের।

<!-- contents -->
**প্রাথমিক স্তর:** [Power BI কী](#power-bi-কী) · [তথ্য আনা](#তথ্য-আনা) · [Power Query দিয়ে তথ্য পরিষ্কার](#power-query-দিয়ে-তথ্য-পরিষ্কার) · [প্রথম Visual](#প্রথম-visual) · [Filter ও Slicer](#filter-ও-slicer) · [Data Model](#data-model)

**মধ্যম স্তর:** [Star Schema](#star-schema) · [Relationship-এর খুঁটিনাটি](#relationship-এর-খুঁটিনাটি) · [Measure ও Calculated Column](#measure-ও-calculated-column) · [CALCULATE](#calculate) · [Date Table](#date-table) · [Time Intelligence](#time-intelligence) · [রিপোর্টের নকশা](#রিপোর্টের-নকশা)

**উচ্চতর স্তর:** [Row Context ও Filter Context](#row-context-ও-filter-context) · [Variable ও Iterator](#variable-ও-iterator) · [Power Query-তে নিজের Function](#power-query-তে-নিজের-function) · [Row-Level Security](#row-level-security) · [রিপোর্ট প্রকাশ ও Refresh](#রিপোর্ট-প্রকাশ-ও-refresh) · [রিপোর্টের গতি](#রিপোর্টের-গতি)
<!-- /contents -->

## Power BI কী
<!-- id: what-power-bi-is; level: beginner -->

**Power BI** হলো Microsoft-এর **Business Intelligence** টুল। ব্যবসার তথ্য থেকে প্রশ্নের উত্তর বের করাকেই Business Intelligence বলে: কোন পণ্য সবচেয়ে বেশি চলে? গত বছরের চেয়ে আয় কি বেড়েছে? এই রিপোর্ট শুধু দেখার জন্য নয়, এতে ক্লিকও করা যায়। "Dhaka"-তে ক্লিক করলে পৃষ্ঠার সব চার্ট শুধু ঢাকার হিসাব দেখায়।

| অংশ | যে কাজে লাগে |
|---|---|
| **Power BI Desktop** | Windows-এর জন্য বিনা মূল্যের প্রোগ্রাম। রিপোর্ট বানানো হয় এখানে |
| **Power BI service** | app.powerbi.com ওয়েবসাইট। রিপোর্ট প্রকাশ, শেয়ার ও Refresh করা হয় এখানে |
| **Power BI Mobile** | ফোনে রিপোর্ট পড়ার অ্যাপ |

ভেতরে দুটি ভাষা কাজ করে। **M** তথ্য প্রস্তুত করে, আর **DAX** তা দিয়ে হিসাব করে। শুরুতে শুধু ক্লিক করেই কাজ চলে, ভাষা দুটি ধীরে ধীরে শিখে নিলেই হয়।

তথ্য হাতে লেখা আর চটজলদি যোগ-বিয়োগের জন্য Excel ভালো। কিন্তু একই রিপোর্ট প্রতি মাসে লাগলে Power BI বেশি সুবিধার। **Refresh** চাপলেই নতুন তথ্য নিয়ে সব ধাপ আবার চলে।

macOS-এ Desktop চলে না। সেখানে Windows আছে এমন একটি কম্পিউটার বা Virtual Machine ব্যবহার করুন, অথবা অফিস বা শিক্ষাপ্রতিষ্ঠানের অ্যাকাউন্ট দিয়ে ব্রাউজারে রিপোর্ট বানান।

<!-- example -->
### বাস্তব উদাহরণ: ফাইল থেকে রিপোর্ট

```text The way of the data in this project
data/       CSV files from the shop's program      raw and messy
queries/    Power Query, written in M              clean tables
measures/   DAX                                    Total Sales, Profit, Growth
theme/      colors and text sizes                  one look for all pages
shop.pbix   the report                             cards, charts and slicers
```

রিপোর্ট বানানো হয় এই ক্রমেই। প্রকল্পের প্রতিটি ফোল্ডার একটি করে ধাপের জন্য, আর পাঠগুলোও একই পথে এগিয়েছে।

<!-- mistake -->
### সাধারণ ভুল: চার্ট দিয়ে শুরু করা

সংখ্যা ভুল হলেও চার্ট দেখতে ঠিকই লাগে। এই দোকানের ফাইলগুলো পরিষ্কার না করে আনলে রিপোর্টে বিক্রি দেখায় ৳2,986,380। আসল বিক্রি ৳2,858,420, কারণ ফাইলে বাতিল হওয়া অর্ডার আছে, আর কিছু সারি আছে দুবার করে। আগে তথ্য দেখুন, তারপর চার্ট আঁকুন।

## তথ্য আনা
<!-- id: getting-data; level: beginner -->

Power BI কোথা থেকে তথ্য পড়তে পারে, তার তালিকা আছে **Home > Get data**-তে: CSV ফাইল, Excel, ফোল্ডার, ডেটাবেস, ওয়েবসাইট এবং আরও অনেক অনলাইন সেবা। তালিকার প্রতিটি নাম একটি **Connector**। ফাইল বেছে নিলে তথ্যের একটি নমুনা আর দুটি বোতাম দেখা যায়। **Load** টেবিলটি যেমন আছে তেমনই নিয়ে আসে। **Transform Data** আগে Power Query খোলে। তথ্য আপনার চেনা না হলে দ্বিতীয়টি বেছে নিন।

CSV ফাইলের নমুনা দেখার সময় তিনটি জিনিস মিলিয়ে নিন:

- **File Origin:** অক্ষরগুলো কোন নিয়মে রাখা আছে। বাংলা লেখার জন্য `65001: Unicode (UTF-8)` লাগে।
- **Delimiter:** দুই কলামের মাঝখানের চিহ্ন।
- **Data Type Detection:** কোনটি সংখ্যা আর কোনটি তারিখ, Power BI তা প্রথম ২০০ সারি দেখে অনুমান করে।

এরপর তথ্য ব্যবহারের প্রধান উপায় দুটি। **Import** তথ্যের একটি কপি রিপোর্টে রাখে। এটি দ্রুত, আর বেশির ভাগ রিপোর্টের জন্য এটিই ঠিক। **DirectQuery** তথ্য ডেটাবেসেই রেখে দেয় এবং প্রতিবার সেখান থেকে চেয়ে নেয়।

প্রতি মাসে নতুন ফাইল এলে **Folder** নামের Connector-টি নিন। এটি একটি ফোল্ডারের সব ফাইল মিলিয়ে একটি টেবিল বানায়, আর প্রতিবার Refresh-এ নতুন ফাইলগুলোও চলে আসে।

<!-- example -->
### বাস্তব উদাহরণ: ক্লিক করলে Power BI যা লিখে দেয়

```powerquery queries/Products.pq
let
    Source = Csv.Document(File.Contents(DataFolder & "\products.csv"), [Delimiter = ",", Encoding = 65001]),
    Headers = Table.PromoteHeaders(Source, [PromoteAllScalars = true]),
    Typed = Table.TransformColumnTypes(Headers, {
        {"ProductID", type text}, {"Product", type text}, {"ProductBn", type text}, {"Category", type text},
        {"CostPrice", Currency.Type}, {"ListPrice", Currency.Type}
    }, "en-GB"),
```

ফাইল আনলে Power BI নিজেই এমন লাইন লেখে। প্রথমটি ফাইলকে UTF-8 হিসেবে পড়ে, তাই `নকশি কাঁথা` ঠিকঠাক পড়া যায়। দ্বিতীয়টি প্রথম সারিকে কলামের নাম বানায়। তৃতীয়টি প্রতিটি কলামের Type ঠিক করে দেয়।

<!-- mistake -->
### সাধারণ ভুল: তারিখে দিন ও মাস উল্টে যাওয়া

বাংলাদেশে `03/04/2026` মানে ৩ এপ্রিল, কিন্তু আমেরিকার নিয়মে চলা কম্পিউটারে তা ৪ মার্চ। দুটি দিনই ক্যালেন্ডারে আছে, তাই এখানে Power BI কোনো ত্রুটি দেখায় না। এই দোকানের ২,২১৪টি সারির মধ্যে ৭৪৮টিতে তারিখ ভুল হয়ে যেত। নিজে থেকে যোগ হওয়া **Changed Type** ধাপটি মুছে দিন। তারপর কলামটিতে ডান ক্লিক করে **Change type > Using locale** বেছে নিন, আর সেখানে **Date** ও **English (United Kingdom)** দিন।

## Power Query দিয়ে তথ্য পরিষ্কার
<!-- id: power-query; level: beginner -->

রিপোর্টে যাওয়ার আগে তথ্য গুছিয়ে দেয় **Power Query**। এটি খুলুন **Home > Transform data** দিয়ে। মূল ফাইলগুলো যেমন আছে তেমনই থাকে। আপনি যা বদলান, তার প্রতিটি **Applied Steps** তালিকায় একটি লাইন হয়ে জমা হয়। প্রতিবার Refresh-এ ধাপগুলো ওপর থেকে নিচে আবার চলে।

| সমস্যা | যা বেছে নেবেন |
|---|---|
| সংখ্যা এসেছে লেখা হিসেবে | কলামের নামের পাশের ছোট চিহ্ন, তারপর Type |
| লেখার আগে-পরে ফাঁকা জায়গা | **Transform > Format > Trim** |
| `TEXTILES` ও `textiles` | **Transform > Format > Capitalize Each Word** |
| একই সারি দুবার এসেছে | আগে সব কলাম বেছে নিন, তারপর **Home > Remove rows > Remove duplicates** |
| ঘর ফাঁকা | **Transform > Replace values** |
| কিছু সারির দরকার নেই | কলামের শিরোনামের তীরচিহ্ন |
| একটি টেবিলের নিচে আরেকটি বসাতে হবে | **Home > Append queries** |
| একই Key আছে এমন দুটি টেবিল মেলাতে হবে | **Home > Merge queries** |

ধাপের পাশের কাটা চিহ্নে ক্লিক করলে ধাপটি মুছে যায়। প্রতিটি ধাপের পেছনে M ভাষার একটি লাইন থাকে। **View > Advanced Editor** খুললে সব লাইন একসঙ্গে দেখা যায়। টেবিল পরিষ্কার হয়ে গেলে **Close & Apply** বেছে নিন।

<!-- example -->
### বাস্তব উদাহরণ: প্রতিটি Category-র একটিই নাম

```powerquery queries/Products.pq
Trimmed = Table.TransformColumns(Typed, {{"Category", Text.Trim, type text}}),
Capitalized = Table.TransformColumns(Trimmed, {{"Category", Text.Proper, type text}})
```

পণ্যের তালিকাটি কয়েকজন মিলে লিখেছেন। তাই ১৬টি পণ্যের Category মাত্র ৪টি হলেও সেগুলো লেখা হয়েছে ১২ রকমে। প্রথম ধাপটি ফাঁকা জায়গা সরায়, দ্বিতীয়টি `TEXTILES`-কে `Textiles` বানায়। ধাপ দুটি না থাকলে শুরুতে ফাঁকা জায়গাসহ " Lighting" রিপোর্টে আলাদা একটি Category হয়ে যেত।

<!-- mistake -->
### সাধারণ ভুল: ফাঁকা ঘর দিয়ে হিসাব করা

M ভাষায় ফাঁকা ঘর মানে `null`, আর দাম থেকে `null` বিয়োগ করলে ফলও `null`। এই দোকানের বেশির ভাগ বিক্রিতে কোনো ছাড় নেই। `null` না বদলালে ২,১২২টি সারির মধ্যে মাত্র ৩৩৩টিতে টাকার অঙ্ক আসত, আর রিপোর্টে বিক্রি দেখাত ৳407,770। কোনো ত্রুটিও দেখা যেত না। তাই হিসাবের আগে `null`-এর জায়গায় ০ বসিয়ে নিন।

## প্রথম Visual
<!-- id: first-visuals; level: beginner -->

পৃষ্ঠার যা কিছু তথ্য দেখায়, তা-ই একটি **Visual**। **Visualizations** pane থেকে একটি বেছে নিন, তারপর **Data** pane থেকে Field টেনে এনে তাতে ছাড়ুন। কোনটি মানাবে, তা নির্ভর করে প্রশ্নের ওপর:

| প্রশ্ন | Visual |
|---|---|
| মোট কত? | **Card** |
| কোনটি সবচেয়ে বড়? | **Bar chart**, আকার অনুযায়ী সাজানো |
| সময়ের সঙ্গে কীভাবে বদলায়? | **Line chart** |
| প্রতিটির নিখুঁত সংখ্যা কত? | **Table**, আর ভাগ ভাগ করে দেখাতে **Matrix** |

`Sales[Amount]`-এর মতো কোনো সংখ্যা Visual-এ টেনে আনলে Power BI নিজেই যোগ করে। Field-এর পাশের ছোট তীরচিহ্ন থেকে যোগফলের বদলে গড় বা গণনা বেছে নেওয়া যায়। যে সংখ্যা বারবার লাগে, তার জন্য কয়েক পাঠ পরেই `Total Sales`-এর মতো একটি **Measure** লিখবেন।

Pane-এর দ্বিতীয় Tab **Format visual**। শিরোনাম, রং ও লেখার চেহারা বদলানো যায় সেখানে।

একই পৃষ্ঠার Visual-গুলো একসঙ্গে কাজ করে। একটি বারে ক্লিক করলে বাকিগুলোও সেই পণ্যের হিসাব দেখায়। আবার ক্লিক করলে আগের অবস্থা ফিরে আসে।

<!-- example -->
### বাস্তব উদাহরণ: মালিকের জন্য দুটি চার্ট

```text Build visual
Line chart
  X-axis    Date[Year Month]
  Y-axis    Total Sales

Clustered bar chart
  Y-axis    Products[Product]
  X-axis    Total Sales
```

রেখাটি সবচেয়ে ওপরে ওঠে ঈদের আগে, যেমন মার্চ ২০২৬-এ ৳188,270। আর বারগুলো দেখলে বোঝা যায়, সবচেয়ে বেশি টাকা আসে নকশি কাঁথা থেকে, ৳348,280। চার্ট দুটি দুটি প্রশ্নের উত্তর দেয়: "কখন?" আর "কোনটি?"

<!-- mistake -->
### সাধারণ ভুল: অনেক টুকরার Pie chart

মানুষ বারের দৈর্ঘ্য সহজে তুলনা করতে পারে, কিন্তু কোণের মাপ পারে না। ১৬টি পণ্যের Pie chart দেখে বোঝা যায় না, Tea set এগিয়ে আছে নাকি Bed sheet set। তার চেয়ে সাজানো একটি Bar chart ব্যবহার করুন। কোনো কিছুর দুই-তিনটি ভাগ দেখাতে Pie chart চলে।

## Filter ও Slicer
<!-- id: filters-and-slicers; level: beginner -->

কোন সারিগুলো হিসাবে আসবে, তা ঠিক করে **Filter**। এটি দেওয়া যায় কয়েক জায়গায়:

| জায়গা | যখন ব্যবহার করবেন |
|---|---|
| **Slicer** | পাঠক পৃষ্ঠাতেই বেছে নেবেন, যেমন কোন বছর |
| চার্টে ক্লিক | পাঠক একটি বার আরও কাছ থেকে দেখতে চান |
| **Filters** pane | একটি Visual, একটি পৃষ্ঠা বা সব পৃষ্ঠার জন্য আপনি নিজে ঠিক করে দেবেন |
| **Drillthrough** | ডান ক্লিক করলে একটি পণ্যের বিস্তারিত পৃষ্ঠা খুলবে |

Slicer হতে পারে একটি তালিকা, Dropdown, Tile অথবা "এত থেকে এত" এমন একটি সীমা। ধরনগুলো পাবেন **Format** pane-এর **Slicer settings > Options**-এ। একাধিক মান বাছতে Ctrl চেপে ধরে ক্লিক করুন। Slicer শুধু নিজের পৃষ্ঠাতেই কাজ করে। অন্য পৃষ্ঠার সঙ্গে যুক্ত করতে চাইলে **View > Sync slicers** ব্যবহার করুন।

কয়েকটি Filter একসঙ্গে কাজ করে। ২০২৬ সাল ও ঢাকা বিভাগ বেছে নিলে থাকে শুধু সেই সারিগুলো, যেখানে দুটিই মেলে। তবে একই Slicer-এ দুটি মান নিলে যেকোনো একটি মিললেই চলে।

একটি চার্টে ক্লিক করলে আরেকটি চার্ট যেন না বদলায়, তার ব্যবস্থা আছে **Format > Edit interactions**-এ।

<!-- example -->
### বাস্তব উদাহরণ: দুটি Slicer-এর ফল মিলিয়ে দেখা

```bash Terminal
python check_totals.py --year 2026 --division Dhaka
```

রিপোর্টের দুটি Slicer যে Filter দেয়, Script-টিও সেগুলোই দেয়, আর মোট বিক্রি দেখায় ৳496,300। আপনার রিপোর্টে 2026 ও Dhaka বেছে নিন। Card-এ অন্য সংখ্যা এলে Relationship ও Power Query-র ধাপগুলো পরীক্ষা করুন।

<!-- mistake -->
### সাধারণ ভুল: যে Filter কারও চোখে পড়ে না

পরীক্ষা করতে গিয়ে কেউ সব পৃষ্ঠায় একটি Filter দিলেন, পরে সরাতে ভুলে গেলেন। তখন সব সংখ্যাই কম দেখায়, অথচ কেন কম, পৃষ্ঠায় তার কোনো ইঙ্গিত থাকে না। প্রকাশ করার আগে **Filters** pane দেখে নিন। কোনো Filter রাখতেই হলে শিরোনামে লিখে দিন, যেমন "ওয়েবসাইট বাদে বিক্রি"।

## Data Model
<!-- id: data-model; level: beginner -->

সব টেবিল আর তাদের মাঝখানের রেখা মিলে হয় **Data Model**। রেখাগুলোর নাম **Relationship**। এগুলো আছে বলেই একটি চার্ট `Products`-এর প্রতিটি Category-র পাশে `Sales` থেকে টাকার অঙ্ক দেখাতে পারে।

সব তথ্য একটি বড় টেবিলে রাখলে কী হতো? প্রতিটি বিক্রির সারিতে পণ্যের নাম, Category ও কেনা দাম বারবার লিখতে হতো। নকশি কাঁথার নাম বদলাতে হলে হাত দিতে হতো ৮২টি সারিতে। Model-এ বদলাতে হয় মাত্র একটি ঘর।

Relationship এমন দুটি কলামকে যুক্ত করে, যেখানে একই মান থাকে। `Products[ProductID]`-এ প্রতিটি পণ্য একবার আছে। `Sales[ProductID]`-এ আছে প্রতিটি বিক্রির জন্য একবার করে। এমন সম্পর্ককে বলে **One-to-Many**। Filter যায় "one" দিক থেকে "many" দিকে: একটি Category বেছে নিলে শুধু তার বিক্রিগুলোই থাকে।

বাঁ দিকে তিনটি View আছে। পৃষ্ঠা আঁকবেন **Report view**-তে, সারি দেখবেন **Table view**-তে, আর টেবিল যুক্ত করবেন **Model view**-তে।

তথ্য আনার সময় Power BI একই নামের কলাম খুঁজে নিজেই যুক্ত করে দেয়। কাজটি ঠিক হয়েছে কি না, Model view-তে দেখে নিন। Formula-তে কলাম লেখা হয় `Table[Column]` আকারে, যেমন `Sales[Amount]`।

<!-- example -->
### বাস্তব উদাহরণ: দোকানের Model

```mermaid README.md
erDiagram
    Products ||--o{ Sales : "are sold in"
    Customers ||--o{ Sales : "buy in"
    Date ||--o{ Sales : "is the order date of"
    Date ||--o{ Sales : "is the delivery date of (inactive)"
```

`||` মানে "one" দিক, আর `o{` মানে "many" দিক। মাঝখানে আছে `Sales`, আর তিনটি টেবিল তার বর্ণনা দেয়: কী বিক্রি হলো, কার কাছে এবং কবে। সব কলামসহ ছবিটি [README](README.bn.md#টেবিলগুলো)-তে আছে।

<!-- mistake -->
### সাধারণ ভুল: প্রতিটি সারিতে একই সংখ্যা

টেবিলে প্রতিটি Category-র পাশেই ৳2,858,420 দেখা গেলে বুঝবেন, `Products` ও `Sales`-এর মধ্যে Relationship নেই। Filter তখন বিক্রি পর্যন্ত পৌঁছাতে পারে না, তাই প্রতিটি সারিতে পুরো দোকানের যোগফল আসে। Model view-তে রেখাটি টেনে দিলেই সংখ্যাগুলো ঠিক হয়ে যায়।

## Star Schema
<!-- id: star-schema; level: intermediate -->

ভালো Model-এ দুই ধরনের টেবিল থাকে:

| | **Fact Table** | **Dimension Table** |
|---|---|---|
| কী থাকে | যা ঘটেছে: প্রতিটি বিক্রির জন্য একটি সারি | যা নিয়ে ঘটেছে: পণ্য, ক্রেতা, দিন |
| কত দ্রুত বাড়ে | প্রতিদিন | ধীরে ধীরে |
| কলাম | Key ও সংখ্যা | নাম ও ভাগ |
| কোন কাজে লাগে | হিসাব করতে | Slicer, অক্ষ ও শিরোনামে |
| এখানে | `Sales` | `Products`, `Customers`, `Date` |

মাঝখানে Fact Table আর চারপাশে Dimension রাখলে ছবিটি দেখতে তারার মতো হয়। এভাবে সাজালে Formula ছোট থাকে, রিপোর্টও দ্রুত চলে। Power BI-এর জন্য Microsoft নিজেও এই নকশার পরামর্শ দেয়।

আগে ঠিক করুন, Fact Table-এর একটি সারি মানে কী। একে বলে টেবিলের **Grain**। এখানে একটি সারি মানে একটি অর্ডারের একটি পণ্য। টেবিলের প্রতিটি সংখ্যাকে এই Grain-এর সঙ্গে মিলতে হবে।

একটি Dimension থেকে আরেকটি Dimension-এ যেতে হলে, যেমন `Customers` থেকে `Areas`-এ, নকশাটিকে বলে **Snowflake**। তাতেও কাজ চলে। তবে পাঠককে বেশি টেবিল দেখতে হয়, আর Filter-কে যেতে হয় ঘুরপথে। পারলে দুটি টেবিল মিলিয়ে একটি করে নিন।

<!-- example -->
### বাস্তব উদাহরণ: এলাকার তথ্য ক্রেতার টেবিলে আনা

```powerquery queries/Customers.pq
WithArea = Table.NestedJoin(OneRowEach, {"AreaID"}, Areas, {"AreaID"}, "AreaRow", JoinKind.LeftOuter),
Expanded = Table.ExpandTableColumn(WithArea, "AreaRow", {"Area", "Division", "ManagerEmail"}),
Result = Table.RemoveColumns(Expanded, {"AreaID"})
```

**Merge queries** ব্যবহার করলে এই ধাপগুলোই তৈরি হয়। তালিকায় কোনো এলাকা না থাকলেও `LeftOuter` সব ক্রেতাকে রেখে দেয়। এরপর রিপোর্টে `Areas` আর লাগে না। Query-টিতে ডান ক্লিক করে **Enable load**-এর টিক তুলে দিন।

<!-- mistake -->
### সাধারণ ভুল: অন্য Grain-এর সংখ্যা রাখা

ধরুন `Sales`-এর প্রতিটি সারিতে পুরো অর্ডারের ডেলিভারি খরচও লেখা আছে। ১,০৯১টি অর্ডারের মধ্যে ৬৭১টির একাধিক সারি আছে, তাই `SUM` সেগুলোর খরচ দুই, তিন বা চারবার গুনত। যে সংখ্যা পুরো অর্ডারের, তা রাখুন আলাদা একটি Fact Table-এ, যেখানে প্রতি অর্ডারে একটি সারি।

## Relationship-এর খুঁটিনাটি
<!-- id: relationships; level: intermediate -->

Model view-তে কোনো রেখায় ডাবল ক্লিক করলে সেটি কীভাবে কাজ করে তা দেখা ও বদলানো যায়:

| যা বেছে নেওয়া যায় | অর্থ | পরামর্শ |
|---|---|---|
| **Many to one** | একটি পণ্যের অনেকগুলো বিক্রি | এটিই স্বাভাবিক। "One" দিকের প্রতিটি মান আলাদা হতে হবে |
| **One to one** | দুই দিকেই প্রতিটি মান আলাদা | সাধারণত দুটি মিলিয়ে একটি টেবিল করাই ভালো |
| **Many to many** | কোনো দিকেই মানগুলো আলাদা নয় | প্রায়ই এর মানে, কিছু সারি দুবার আছে। আগে তথ্য পরিষ্কার করুন |
| **Single** | Filter যায় শুধু "many" দিকে | এটিই রাখুন |
| **Both** | Filter দুই দিকেই যায় | শুধু বিশেষ প্রয়োজনে |

বিক্রি হওয়া একটি পণ্য `Products`-এ না-ও থাকতে পারে। Power BI তখন "one" দিকে একটি ফাঁকা সারি যোগ করে, আর সেই বিক্রির টাকা দেখা যায় "(Blank)"-এর পাশে। তাই Slicer-এ "(Blank)" দেখলে বুঝবেন, তালিকা থেকে কিছু একটা বাদ পড়েছে।

দুটি টেবিলের মধ্যে একটিই Relationship **Active** হতে পারে। তার রেখাটি টানা। বাকিগুলো **Inactive**, সেগুলোর রেখা ভাঙা ভাঙা। কোনো Measure `USERELATIONSHIP` দিয়ে না চাওয়া পর্যন্ত সেগুলো কাজে আসে না।

<!-- example -->
### বাস্তব উদাহরণ: অর্ডারের দিন, নাকি ডেলিভারির দিন

```dax measures/02-calculate.dax
Sales by Delivery Date =
CALCULATE (
    [Total Sales],
    USERELATIONSHIP ( Sales[DeliveryDate], 'Date'[Date] )
)
```

Active রেখাটি `Date` থেকে `OrderDate`-এ গেছে, তাই `Total Sales` গোনে অর্ডারের দিন অনুযায়ী। এই Measure তার বদলে ভাঙা রেখাটি ব্যবহার করে। ডিসেম্বর ২০২৬-এ `Total Sales` ফাঁকা, কিন্তু `Sales by Delivery Date` দেখায় ৳13,730। এই অর্ডারগুলো এসেছিল নভেম্বরে, পৌঁছেছে ডিসেম্বরে।

<!-- mistake -->
### সাধারণ ভুল: Slicer ছোট করতে "Both" বেছে নেওয়া

ধরুন আপনি চান, একটি বিভাগ বেছে নিলে পণ্যের Slicer-এ শুধু সেখানে বিক্রি হওয়া পণ্যগুলোই থাকবে। **Both** দিলে তা হয় ঠিকই, কিন্তু Filter তখন এমন সব পথে যায় যা কেউ ভাবেনি, রিপোর্টও ধীর হয়ে পড়ে। তাই **Single**-ই রাখুন। Slicer-টির Filter-এ `Orders` নামের Measure-টি দিয়ে **is not blank** বেছে নিন।

## Measure ও Calculated Column
<!-- id: measures-vs-columns; level: intermediate -->

দুটিই DAX-এ লেখা হয়, কিন্তু হিসাব হয় আলাদা সময়ে:

| | **Calculated Column** | **Measure** |
|---|---|---|
| হিসাব হয় | Refresh-এর সময়, প্রতিটি সারির জন্য | কোনো Visual চাইলে |
| জমা থাকে | হ্যাঁ, তাই ফাইল বড় হয় | না, শুধু Formula থাকে |
| যা দেখতে পায় | নিজের সারির মান | Filter-এর পরে যত সারি থাকে, সব |
| যেখানে মানায় | Slicer, অক্ষ, ভাগ | যোগফল, গড়, শতকরা হিসাব |
| এখানে | `Price Band` | `Profit Margin` |

একটি সহজ নিয়ম আছে। Slicer-এ ক্লিক করলে ফল বদলানোর কথা হলে Measure লিখুন। ফলটি দিয়ে Filter বা ভাগ করতে চাইলে কলাম বানান। কলামটি Power Query-তে বানানো গেলে সেখানেই বানান।

কলাম লিখুন টেবিলের নামসহ, `Sales[Amount]`। Measure লিখুন টেবিলের নাম ছাড়া, `[Total Sales]`। তাহলে দেখেই বোঝা যায় কোনটি কী।

আরও একটি উপায় আছে, **Visual Calculation**। এটি শুধু একটি Visual-এর নিজের, যেমন একটি টেবিলে সারির পর সারি বাড়তে থাকা যোগফল।

<!-- example -->
### বাস্তব উদাহরণ: দোকানের মূল Measure-গুলো

```dax measures/01-basics.dax
Average Order = DIVIDE ( [Total Sales], [Orders] )

Total Cost = SUMX ( Sales, Sales[Quantity] * RELATED ( Products[CostPrice] ) )

Profit = [Total Sales] - [Total Cost]

Profit Margin = DIVIDE ( [Profit], [Total Sales] )
```

একটি Measure আরেকটি Measure ব্যবহার করতে পারে, তাই প্রতিটি Formula ছোট থাকে। `RELATED` পণ্যের কেনা দাম আনে `Products` থেকে। শূন্য দিয়ে ভাগ করার অবস্থা হলে `DIVIDE` ফাঁকা ফল দেয়।

<!-- mistake -->
### সাধারণ ভুল: শতকরা হারের গড় নেওয়া

ধরুন একটি কলামে প্রতিটি বিক্রির লাভের হার বের করলেন, আর রিপোর্ট তার গড় নিল। পাবেন 34.7%, অথচ আসল হার 32.2%। এমন গড়ে ছোট বিক্রি আর বড় বিক্রির গুরুত্ব সমান হয়ে যায়। তার বদলে একটি Measure-এ মোট লাভকে মোট বিক্রি দিয়ে ভাগ করুন।

## CALCULATE
<!-- id: calculate; level: intermediate -->

রিপোর্টের প্রতিটি সংখ্যার একটি **Filter Context** আছে। সারি, কলাম, Slicer ও পৃষ্ঠা থেকে আসা সব Filter মিলে এটি তৈরি হয়। `CALCULATE` আগে এই Context বদলায়, তারপর হিসাব করে। DAX-এর সবচেয়ে গুরুত্বপূর্ণ Function এটিই।

`CALCULATE ( [Total Sales], … )`-এ প্রথমে থাকে হিসাবটি, তারপর পরিবর্তনগুলো:

| যা লিখবেন | Filter-এর যা হয় |
|---|---|
| `Sales[Channel] = "Website"` | এই কলামের আগের Filter সরিয়ে তার জায়গা নেয় |
| `KEEPFILTERS ( Sales[Channel] = "Website" )` | আগের Filter-এর সঙ্গে শর্তটি যোগ হয় |
| `REMOVEFILTERS ( Products )` | এই টেবিলের সব Filter সরে যায় |
| `ALLSELECTED ( Products )` | Visual-এর Filter সরে যায়, Slicer-এরগুলো থাকে |
| `USERELATIONSHIP ( …, … )` | একটি Inactive Relationship ব্যবহার হয় |

একাধিক পরিবর্তন দিলে সেগুলো কয়েকটি Slicer-এর মতো একসঙ্গে কাজ করে। অন্য টেবিলের Filter যেমন ছিল তেমনই থাকে। প্রতি বছরের জন্য একটি সারি আছে এমন টেবিলে `REMOVEFILTERS ( Products )` দিলেও শুধু সেই বছরের বিক্রিই গোনা হয়।

<!-- example -->
### বাস্তব উদাহরণ: মোট বিক্রিতে প্রতিটি Category-র ভাগ

```dax measures/02-calculate.dax
Share of All Products =
DIVIDE (
    [Total Sales],
    CALCULATE ( [Total Sales], REMOVEFILTERS ( Products ) )
)
```

"Textiles" সারিতে প্রথম অংশটি ৳1,263,080। দ্বিতীয় অংশটি সারির Filter মানে না, তাই দেয় সব পণ্যের বিক্রি, ৳2,858,420। ফল 44.2%। একটি বছর বেছে নিলে দুটি অংশই বদলায়, আর ভাগগুলোর যোগফল তখনো 100% থাকে।

<!-- mistake -->
### সাধারণ ভুল: আগের Filter যে সরে যায়, তা ভুলে যাওয়া

`Online Sales` গোনে Facebook ও Website থেকে আসা বিক্রি। `Sales[Channel]`-এর সঙ্গে এটি একটি টেবিলে রাখলে প্রতিটি সারিতেই ৳1,222,510 দেখা যায়, এমনকি "Shop"-এর সারিতেও। কারণ শর্তটি সারির Filter-এর জায়গা নিয়ে নিয়েছে। শর্তটি `KEEPFILTERS`-এর ভেতরে লিখলে "Shop" ফাঁকা হয়ে যায়, আর বাকি সারিগুলো যার যার বিক্রি দেখায়।

## Date Table
<!-- id: date-table; level: intermediate -->

**Date Table**-এ প্রতিটি দিনের জন্য একটি সারি থাকে, সঙ্গে বছর, মাস ও বারের মতো কলাম। এটি অন্য যেকোনো Dimension-এর মতোই, আর প্রায় সব রিপোর্টেই লাগে:

- যেদিন বিক্রি নেই, সেই দিনটিও এতে থাকে, যেমন ঈদের ছুটি।
- তারিখ আছে এমন সব টেবিল একটি Slicer দিয়েই Filter করা যায়।
- "গত বছরের একই সময়"-এর হিসাব করে যেসব Function, সেগুলোর প্রতিটি দিন দরকার হয়।
- Power BI যা জানে না, তা যোগ করা যায়, যেমন জুলাই থেকে জুন পর্যন্ত অর্থবছর।

একই তারিখ দুবার থাকা চলবে না, মাঝে ফাঁক থাকা চলবে না, আর বছরগুলো পুরো হতে হবে। টেবিলটি বানানোর পর তিনটি কাজ করুন:

1. **Mark as date table** বেছে নিয়ে `Date` কলামটি দেখিয়ে দিন।
2. `Date[Date]`-কে `Sales[OrderDate]`-এর সঙ্গে যুক্ত করুন।
3. **Column tools > Sort by column** দিয়ে `Month`-কে `Month No` অনুযায়ী সাজান। নইলে জানুয়ারির আগে এপ্রিল চলে আসে।

প্রতিটি তারিখের কলামের জন্য Power BI নিজেও একটি করে লুকানো Date Table বানাতে পারে। এই ব্যবস্থার নাম **Auto date/time**। এটি বন্ধ করে দিন, কারণ এতে ফাইল বড় হয়, আর আপনার অর্থবছর এটি জানে না।

<!-- example -->
### বাস্তব উদাহরণ: দিন, মাস ও অর্থবছর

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

দিনগুলো বানায় `CALENDAR`, বাকি কলাম যোগ করে `ADDCOLUMNS`। `EDATE` একটি তারিখকে ছয় মাস এগিয়ে দেয়। ১ জুলাই ২০২৬ তখন হয় ১ জানুয়ারি ২০২৭, তাই দিনটি পড়ে `FY 2027`-এ। নতুন বিক্রি এলে টেবিলটি নিজেই বড় হয়।

<!-- mistake -->
### সাধারণ ভুল: দিন বাছার কাজ `CALENDARAUTO`-র হাতে ছেড়ে দেওয়া

`CALENDARAUTO` Model-এর সব তারিখের কলাম দেখে, `Customers[JoinedOn]`-ও। কয়েকজন ক্রেতা যুক্ত হয়েছেন ২০২৩ সালে, তাই Slicer-এ এমন একটি বছর আসত, যে বছরে কোনো বিক্রিই নেই। জন্মতারিখের কলাম থাকলে টেবিলটি শুরু হতো কয়েক দশক আগে। প্রথম ও শেষ দিন নিজেই ঠিক করে দিন।

## Time Intelligence
<!-- id: time-intelligence; level: intermediate -->

এক সময়ের সঙ্গে আরেক সময়ের তুলনা করাকে বলে **Time Intelligence**। এর Function-গুলো চলতি সারির তারিখ নিয়ে সেগুলোকে আগে-পরে সরায় বা সময়টা লম্বা করে:

| Function | যে দিনগুলো গোনা হয় |
|---|---|
| `TOTALYTD ( [Total Sales], 'Date'[Date] )` | ১ জানুয়ারি থেকে সারিটির শেষ দিন পর্যন্ত |
| `TOTALYTD ( [Total Sales], 'Date'[Date], "6/30" )` | ১ জুলাই থেকে, বাংলাদেশের অর্থবছরের জন্য |
| `SAMEPERIODLASTYEAR ( 'Date'[Date] )` | এক বছর আগের একই দিনগুলো |
| `DATEADD ( 'Date'[Date], -1, MONTH )` | এক মাস আগের একই দিনগুলো |

সবগুলোর জন্যই একটি Date Table লাগে, যেটিকে আপনি Date Table হিসেবে চিহ্নিত করেছেন। সব সময় `'Date'[Date]` কলামটিই দিন, `Sales`-এর তারিখ কখনোই নয়।

এগুলো **Classic** Function। এরা বছর, তিন মাসের ভাগ (Quarter) ও মাস চেনে, কিন্তু সপ্তাহ চেনে না। নতুন ধরনটির নাম **Calendar-based** Time Intelligence, যা দিয়ে সপ্তাহেরও তুলনা করা যায়। ডিসেম্বর ২০২৬-এ এটি ছিল পরীক্ষামূলক (Preview), তাই এখনো বদলাতে পারে।

<!-- example -->
### বাস্তব উদাহরণ: নভেম্বরে বসে ন্যায্য তুলনা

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

তথ্য আছে ৩০ নভেম্বর ২০২৬ পর্যন্ত। `Growth` এই এগারো মাসকে ২০২৫ সালের বারো মাসের সঙ্গে তুলনা করে দেখায় 7.3%। দ্বিতীয় Measure-টি ২০২৫ সালকেও গোনে শুধু ৩০ নভেম্বর পর্যন্ত। সেই হিসাবে দোকানের বিক্রি বেড়েছে 19.1%।

<!-- mistake -->
### সাধারণ ভুল: ঈদ সরে গেলেও মাসে মাসে তুলনা করা

ঈদুল ফিতর ২০২৪ সালে ছিল ১১ এপ্রিল, ২০২৫ সালে ৩১ মার্চ। তাই রিপোর্টে মার্চ ২০২৫ আগের বছরের মার্চের চেয়ে 39.6% ভালো দেখায়, আর এপ্রিল দেখায় 19.2% খারাপ। দোকানে কিছুই বদলায়নি, বদলেছে শুধু ঈদের তারিখ। দুই মাস মিলিয়ে তুলনা করুন, অথবা ঈদের আগের চার সপ্তাহ।

## রিপোর্টের নকশা
<!-- id: report-design; level: intermediate -->

পাঠক যেন কয়েক সেকেন্ডেই নিজের উত্তর খুঁজে পান। এই নিয়মগুলো কাজে দেয়:

- **এক পৃষ্ঠায় এক বিষয়।** সবচেয়ে জরুরি সংখ্যাগুলো ওপরে বাঁ দিকে রাখুন, কারণ মানুষ সেখান থেকেই পড়া শুরু করে।
- **স্পষ্ট শিরোনাম।** "Sum of Amount by Product"-এর চেয়ে "পণ্য অনুযায়ী বিক্রি" ভালো।
- **অক্ষে কারচুপি নয়।** বার শুরু হবে শূন্য থেকে। নইলে সামান্য পার্থক্যও বিশাল দেখায়।
- **রঙের একটি মানে থাকুক।** একই জিনিসের রং সব পৃষ্ঠায় একই রাখুন।
- **শুধু রঙের ওপর ভরসা নয়।** অনেকে লাল ও সবুজ আলাদা করতে পারেন না। সঙ্গে একটি চিহ্ন বা শব্দ দিন।
- **একই Format।** Measure-এ `৳#,##0` বা `0.0%` ঠিক করে দিলে সব Visual তা-ই মেনে চলে।
- **সবাই যেন পড়তে পারেন।** যাঁরা Screen Reader ব্যবহার করেন, তাঁদের জন্য প্রতিটি চার্টে **Alt text** লিখুন। এমন রং নিন, যা স্পষ্ট ফুটে ওঠে।
- **ফোন।** **View > Mobile layout**-এ গিয়ে পৃষ্ঠাটি ফোনের জন্য আরেকবার সাজান।

**Theme** হলো একটি JSON ফাইল, যেখানে রং, লেখার আকার ও Visual-এর চেহারা ঠিক করা থাকে। এটি আনুন **Design > Import theme** দিয়ে। এই এক ফাইলেই আপনার সব রিপোর্টের চেহারা এক রকম হয়।

<!-- example -->
### বাস্তব উদাহরণ: দোকানের Theme

```json theme/shop-theme.json
"name": "Home shop",
"dataColors": ["#0F766E", "#C2410C", "#4338CA", "#A16207", "#BE185D", "#0369A1", "#4D7C0F", "#6D28D9"],
"good": "#15803D",
"neutral": "#A16207",
"bad": "#B91C1C",
```

চার্টের ভাগগুলোতে Power BI এই ক্রমেই রং বসায়। সব রংই যথেষ্ট গাঢ়, তাই সাদার ওপর স্পষ্ট দেখা যায়। কোনো Visual ফলাফলের ভালো-মন্দ দেখালে, যেমন লক্ষ্য পূরণ হলো কি না, তখন কাজে লাগে `good` ও `bad`।

<!-- mistake -->
### সাধারণ ভুল: সবকিছু এক পৃষ্ঠায় রাখা

এক পৃষ্ঠায় পনেরোটি Visual থাকলে কোথায় তাকাতে হবে, কেউ বোঝে না। প্রতিটি Visual আবার Model-এর কাছে নিজের সংখ্যাগুলো চায়, তাই পৃষ্ঠাও ধীর হয়ে যায়। আগে সারসংক্ষেপ দেখান। পণ্য, বছর ও এলাকা রাখুন আলাদা আলাদা পৃষ্ঠায়।

## Row Context ও Filter Context
<!-- id: row-and-filter-context; level: advanced -->

DAX প্রতিটি Formula হিসাব করে একটি **Context**-এর ভেতরে। Context দুই রকম:

| | **Filter Context** | **Row Context** |
|---|---|---|
| কী | এই মুহূর্তে যত Filter চালু আছে | টেবিলের "চলতি সারি" |
| কোথা থেকে আসে | Visual-এর সারি ও কলাম, Slicer, `CALCULATE` | Calculated Column, `FILTER` এবং `SUMX`-এর মতো Function |
| Relationship ধরে এগোয় | হ্যাঁ, "many" দিকে | না। মান আনতে `RELATED` লাগে |

Row Context কিছুই Filter করে না। `Products`-এর একটি Calculated Column-এ `SUM ( Sales[Amount] )` লিখলে প্রতিটি সারিতে ৳2,858,420 আসে, কারণ সেখানে কোনো Filter চালু নেই।

`CALCULATE` লিখলে অবস্থা বদলায়। এটি চলতি সারিকে Filter বানিয়ে ফেলে। এর নাম **Context Transition**। প্রতিটি Measure-এর চারপাশে একটি অদৃশ্য `CALCULATE` থাকে। তাই একই কলামে `[Total Sales]` লিখলে পাওয়া যায় ওই সারির পণ্যের বিক্রি।

কোনো Formula পড়ার সময় প্রতিটি অংশের জন্য দুটি প্রশ্ন করুন: এখানে কোন কোন Filter চালু আছে? কোনো চলতি সারি আছে কি?

<!-- example -->
### বাস্তব উদাহরণ: বড় অর্ডার গোনা

```dax measures/04-context.dax
Large Orders =
COUNTROWS ( FILTER ( VALUES ( Sales[OrderNo] ), [Total Sales] >= 5000 ) )
```

`VALUES` প্রতিটি অর্ডার নম্বর একবার করে দেয়। `FILTER` এই তালিকার সারি ধরে ধরে এগোয়, তাই তার একটি চলতি সারি থাকে। `[Total Sales]` একটি Measure, তাই চলতি সারিটি Filter হয়ে যায়, আর পাওয়া যায় একটি অর্ডারের মোট টাকা। ১,০৯১টি অর্ডারের মধ্যে ১৩৪টি ৳5,000 বা তার বেশি।

<!-- mistake -->
### সাধারণ ভুল: Measure-এর বদলে Formula লেখা

`FILTER`-এর ভেতরে `SUM ( Sales[Amount] ) >= 5000` লিখলে অদৃশ্য `CALCULATE`-টি থাকে না। চলতি সারির অর্ডার তখন কিছুই Filter করে না, আর সব অর্ডারের জন্য যোগফল আসে একই: ৳2,858,420। ফলে ১,০৯১টি অর্ডারই বড় বলে গোনা হয়। Measure-টি ব্যবহার করুন, অথবা `CALCULATE ( SUM ( … ) )` লিখুন।

## Variable ও Iterator
<!-- id: variables-and-iterators; level: advanced -->

`VAR` একটি ফলকে নাম দেয়, আর শেষে কী পাওয়া যাবে তা বলে `RETURN`। Variable থাকলে Formula পড়া সহজ হয়, আর প্রতিটি Variable-এর হিসাব DAX একবারই করে। ভুল খুঁজতে হলে `RETURN`-এর পরে একটি Variable-এর নাম লিখে তার মান দেখে নিন।

**Iterator** একটি টেবিলের সারি ধরে ধরে এগোয়, প্রতিটি সারিতে কিছু একটা হিসাব করে, শেষে ফলগুলো মিলিয়ে দেয়। বেশির ভাগের নামের শেষে `X` থাকে:

| Function | ফল |
|---|---|
| `SUMX`, `AVERAGEX` | সারিগুলোর ফলের যোগফল বা গড় |
| `MINX`, `MAXX` | সবচেয়ে ছোট বা সবচেয়ে বড় ফল |
| `RANKX` | বড়-ছোটর ক্রমে কততম |
| `CONCATENATEX` | সব ফল জুড়ে একটি লেখা |
| `FILTER`, `TOPN` | একটি মান নয়, পরের ধাপের জন্য কিছু সারি |

`SUM ( Sales[Amount] )` আসলে `SUMX ( Sales, Sales[Amount] )`-এর ছোট রূপ। প্রতিটি সারির নিজস্ব হিসাব থাকলে বড় রূপটি লাগে, যেমন পরিমাণ গুণ কেনা দাম। যত ছোট টেবিলে কাজ চলে, তত ছোটটিই নিন: `VALUES ( Products[Product] )`-এ সারি মাত্র ১৬টি, `Sales`-এ দুই হাজারের বেশি।

<!-- example -->
### বাস্তব উদাহরণ: সবচেয়ে বেশি বিক্রি হওয়া পণ্যের নাম

```dax measures/04-context.dax
Best Product =
VAR Ranked = TOPN ( 1, VALUES ( Products[Product] ), [Total Sales] )
VAR Sold = [Total Sales]
RETURN
    IF ( Sold > 0, CONCATENATEX ( Ranked, Products[Product], ", " ) )
```

যে পণ্যের বিক্রি সবচেয়ে বেশি, `TOPN` শুধু সেটি রাখে। দুটি পণ্য সমান হলে দুটিই ফেরত আসে, আর `CONCATENATEX` মাঝে কমা দিয়ে লেখে। শর্তটি না থাকলে যে মাসে বিক্রি নেই, সেখানে ১৬টি পণ্যই দেখা যেত, কারণ তখন সবগুলো সমান। পুরো দোকানের জন্য ফল "Nakshi kantha", আর ঢাকার জন্য "Floor rug"।

<!-- mistake -->
### সাধারণ ভুল: `CALCULATE` দিয়ে Variable বদলানোর চেষ্টা

একবার হিসাব হয়ে গেলে Variable আর বদলায় না। `VAR Sold = [Total Sales]` লেখার পর `CALCULATE ( Sold, SAMEPERIODLASTYEAR ( 'Date'[Date] ) )` দিলেও এ বছরের বিক্রিই আসে। `CALCULATE`-এর ভেতরে Measure-টিই লিখুন, আর তার ফল রাখুন দ্বিতীয় একটি Variable-এ।

## Power Query-তে নিজের Function
<!-- id: power-query-functions; level: advanced -->

একই ধাপ কয়েকটি ফাইল বা কলামে লাগলে সেগুলো একবারই লিখুন, একটি **Function** হিসেবে। M ভাষায় Function-এর শুরুতে বন্ধনীর ভেতরে থাকে Input, তারপর `=>`, তারপর হিসাব:

`(price as number, quantity as number) as number => price * quantity`

- `as number` দিয়ে Type বলা হয়। `as nullable text` লিখলে ফাঁকা ঘরও নেওয়া যায়।
- `let`-এর পরে থাকে ধাপগুলো, আর `in`-এর পরে ফলটির নাম।
- `each` হলো এক Input-এর Function লেখার ছোট রূপ, যেখানে Input-টির নাম `_`। তাই `each _ <> ""` মানে "ফাঁকা নয়", আর `each [Quantity] > 1` সারির একটি কলাম দেখে।
- `??` দিয়ে `null`-এর জায়গায় অন্য মান বসানো যায়, যেমন `[Discount] ?? 0`।

Function নিজেও একটি Query। একটি Blank Query-তে কোডটি বসান, অথবা কোনো Query-তে ডান ক্লিক করে **Create Function** বেছে নিন। এরপর তা Formula-তে লিখুন, অথবা **Add Column > Invoke Custom Function** বেছে নিন।

**Parameter** হলো এমন একটি মান, যা কোডে হাত না দিয়েই বদলানো যায়। `DataFolder`-এ আছে ফাইলগুলোর Path, আর সব Query সেটিই ব্যবহার করে।

<!-- example -->
### বাস্তব উদাহরণ: সব ফাইল একই নিয়মে পড়া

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

`Sales` নামের Query প্রতিটি ফাইলের জন্য এটি চালায়: `Table.Combine(List.Transform(OnlyCsv[Content], ReadSales))`। ফোল্ডারে `2027.csv` রাখলে পরের Refresh-এ সেটিও পড়া হবে।

<!-- mistake -->
### সাধারণ ভুল: ফাঁকা ঘরের কথা ভুলে যাওয়া

Function-এ `value as text` লেখা থাকলে প্রতিটি ফাঁকা ঘরে ত্রুটি আসে: `We cannot convert the value null to type Text.` তাই এই প্রকল্পের `CleanText` নেয় `nullable text`, আর নাম ফাঁকা থাকলে `null`-ই ফেরত দেয়। পুরো কলামে ব্যবহারের আগে Function-টি একটি ফাঁকা মান দিয়ে পরীক্ষা করুন।

## Row-Level Security
<!-- id: row-level-security; level: advanced -->

**Row-Level Security** (RLS) থাকলে একই রিপোর্টে একেকজন একেক সারি দেখেন। চট্টগ্রামের দায়িত্বে যিনি, তিনি দেখেন শুধু চট্টগ্রামের হিসাব। এর জন্য একটি **Role** বানিয়ে কোনো টেবিলের ওপর একটি শর্ত দিতে হয়। যে সারিতে শর্তটি সত্য, শুধু সেটিই দেখা যায়।

| | **Static** | **Dynamic** |
|---|---|---|
| নিয়ম | `[Division] = "Dhaka"` | `[ManagerEmail] = USERPRINCIPALNAME ()` |
| Role কয়টি | প্রতিটি বিভাগের জন্য একটি | সবার জন্য একটিই |
| দায়িত্বে নতুন কেউ এলে | Role-এর সদস্য বদলাতে হয় | তথ্যের ভেতরের ঠিকানা বদলাতে হয় |

নিয়মটি Relationship ধরে এগোয়। তাই `Customers`-এর ওপর দেওয়া নিয়ম `Sales`-কেও সীমিত করে। লুকানো সারি কোনো Measure-ই ফিরিয়ে আনতে পারে না, `REMOVEFILTERS` দিয়েও নয়। এমন রিপোর্টে `USERELATIONSHIP` আছে এমন Measure-এ Power BI ত্রুটিও দেখাতে পারে, তাই সেগুলোও পরীক্ষা করুন।

1. **Modeling > Manage roles**-এ Role বানান।
2. **Modeling > View as** দিয়ে পরীক্ষা করুন।
3. রিপোর্টটি প্রকাশ করুন।
4. Service-এ গিয়ে Semantic Model-এর Menu থেকে **Security** খুলুন এবং Role-এ মানুষ যোগ করুন।

<!-- example -->
### বাস্তব উদাহরণ: সব এলাকার দায়িত্বপ্রাপ্তদের জন্য একটি Role

```dax measures/roles.dax
// Role: Dhaka office
[Division] = "Dhaka"

// Role: Area manager
[ManagerEmail] = USERPRINCIPALNAME ()
```

যিনি যে ঠিকানা দিয়ে লগইন করেছেন, `USERPRINCIPALNAME` সেটি জানায়। kamal@example.com দেখেন চট্টগ্রামের বিক্রি, ৳557,290। tanvir@example.com-এর দায়িত্বে দুটি বিভাগ, তিনি দেখেন ৳665,590। কেউ এই Role-এ আছেন, কিন্তু তাঁর ঠিকানা তথ্যে নেই, এমন হলে তিনি কোনো বিক্রিই দেখতে পান না।

<!-- mistake -->
### সাধারণ ভুল: সহকর্মীকে বেশি অধিকার দেওয়া

RLS কাজ করে শুধু তাঁদের জন্য, Workspace-এ যাঁদের ভূমিকা **Viewer**। Admin, Member ও Contributor সব সারিই দেখতে পান। তাই শুধু পড়ার সুযোগ দিতে কাউকে Contributor বানাবেন না। কলাম বা পৃষ্ঠা লুকিয়ে রাখলেও তথ্য সুরক্ষিত হয় না, কারণ পেছনের তথ্য তবু বের করা যায়।

## রিপোর্ট প্রকাশ ও Refresh
<!-- id: publishing-and-refresh; level: advanced -->

**Home > Publish** আপনার ফাইলটি Power BI service-এর একটি **Workspace**-এ পাঠায়। সেখানে এটি দুই ভাগ হয়ে যায়। তথ্য, Relationship ও Measure নিয়ে হয় **Semantic Model**, আর পৃষ্ঠাগুলো নিয়ে হয় **Report**। একটি Model থেকে কয়েকটি রিপোর্ট বানানো যায়।

Import ব্যবহার করলে Service দেখায় শেষ Refresh-এর সময়কার তথ্য। Semantic Model-এর Settings-এ গিয়ে **Scheduled Refresh** ঠিক করা যায়: Pro License-এ দিনে ৮ বার পর্যন্ত, Premium-এ ৪৮ বার পর্যন্ত। এর জন্য কী লাগবে, তা নির্ভর করে তথ্য কোথায় আছে তার ওপর:

| তথ্য যেখানে আছে | যা লাগবে |
|---|---|
| আপনার কম্পিউটারের ফাইল, অফিসের ডেটাবেস | **On-premises Data Gateway**, এমন একটি প্রোগ্রাম যা তথ্য পৌঁছে দেয়। যে কম্পিউটারে এটি চলে, সেটি চালু থাকতে হবে |
| অফিস বা শিক্ষাপ্রতিষ্ঠানের OneDrive বা SharePoint, অনলাইন সেবা | শুধু লগইন |

বিনা মূল্যের License দিয়ে আপনি একাই কাজ করেন, **My workspace**-এ। শেয়ার করতে হলে সাধারণত আপনার ও পাঠকের, দুজনেরই Pro লাগে। পাঠক অনেক হলে Workspace থেকে একটি **App** প্রকাশ করুন। দুই মাস কেউ রিপোর্ট না দেখলে Power BI নিয়মিত Refresh থামিয়ে দেয়।

<!-- example -->
### বাস্তব উদাহরণ: যে Path বদলানো যায়

```powerquery queries/DataFolder.pq
// A parameter. Change the path to the data folder on your computer.
"C:\Projects\Boilerplate\21-power-bi\data" meta [IsParameterQuery = true, Type = "Text", IsParameterQueryRequired = true]
```

`DataFolder` নামের Parameter-টি Power BI এভাবেই জমা রাখে, আর সব Query এটিই ব্যবহার করে। ফাইলগুলো অন্য কম্পিউটারে গেলে Service-এ একটি মান বদলালেই হয়, Semantic Model-এর Settings-এ **Parameters** অংশে। রিপোর্ট আবার প্রকাশ করতে হয় না। শুধু Gateway-কেও নতুন Path-টি জানাতে হয়।

<!-- mistake -->
### সাধারণ ভুল: "Publish to web" দিয়ে শেয়ার করা

কাউকে একটি লিংক পাঠানোর সহজ উপায় বলে মনে হয় একে। কিন্তু এতে রিপোর্টটি সবার জন্য খুলে যায়। ইন্টারনেটের যে কেউ লগইন ছাড়াই তা দেখতে পারেন, চার্টের পেছনের তথ্যও বের করতে পারেন। সহকর্মীদের জন্য **Share** বা একটি App ব্যবহার করুন। "Publish to web" রাখুন এমন তথ্যের জন্য, যা এমনিতেই সবাই জানতে পারে।

## রিপোর্টের গতি
<!-- id: performance; level: advanced -->

আগে দেখুন, কোনটি ধীর। **Optimize > Performance Analyzer > Start recording** বেছে নিন, তারপর **Refresh visuals**। প্রতিটি Visual-এর জন্য তিনটি সময় দেখা যায়:

| সময় | বেশি হলে যা করবেন |
|---|---|
| **DAX query** | Measure বা Model ভালো করুন |
| **Visual display** | কম বিন্দু দেখান, অথবা আরও সরল একটি Visual নিন |
| **Other** | এটি অন্য Visual-এর জন্য অপেক্ষা করছে। পৃষ্ঠায় Visual কমান |

বেশির ভাগ রিপোর্টে সবচেয়ে বেশি কাজ দেয় ছোট একটি Model। Power BI প্রতিটি কলাম চেপে ছোট করে রাখে। কলামে আলাদা মান যত কম, জায়গাও লাগে তত কম:

- যে কলাম কেউ ব্যবহার করে না, তা বাদ দিন। লম্বা লেখার কলাম দিয়ে শুরু করুন।
- যে সারি কারও লাগে না, তা বাদ দিন, যেমন অনেক পুরোনো বছর।
- তারিখ ও সময় দুই কলামে ভাগ করুন।
- **Auto date/time** বন্ধ করুন।
- নতুন কলাম DAX-এ না বানিয়ে Power Query-তে বানান।

তথ্য ডেটাবেসে থাকলে শুরুর দিকেই Filter করুন। Power Query তখন শর্তটি ডেটাবেসকে জানিয়ে দেয়, আর ডেটাবেস কম সারি পাঠায়। একে বলে **Query Folding**। খুব বড় টেবিলের বেলায় **Incremental Refresh** শুধু নতুন দিনগুলোর তথ্য আনে।

<!-- example -->
### বাস্তব উদাহরণ: একটি Visual-এর পেছনের Query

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

এই কলামগুলো নিয়ে বানানো একটি টেবিল প্রায় এমন Query-ই পাঠায়। Performance Analyzer-এ **Run in DAX query view** বেছে নিলে আসল Query-টি খোলে। সেখানে একটি একটি করে Measure বাদ দিয়ে আবার চালালে বোঝা যায়, সময়টা কোনটি নিচ্ছে।

<!-- mistake -->
### সাধারণ ভুল: পুরো টেবিল Filter করা

`CALCULATE ( [Total Sales], FILTER ( Sales, Sales[Channel] = "Website" ) )` লিখলে `Sales`-এর সব সারি ধরে এগোতে হয়, সব কলামও সঙ্গে থাকে। শুধু `Sales[Channel] = "Website"` শর্তটি লিখলে একটি কলামই লাগে, আর বড় Model-এ তা অনেক দ্রুত। শর্তে কোনো Measure বা একাধিক টেবিলের কলাম থাকলেই কেবল `CALCULATE`-এর ভেতরে `FILTER` ব্যবহার করুন।
