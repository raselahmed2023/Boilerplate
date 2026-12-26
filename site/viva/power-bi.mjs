// Oral exam questions for each lesson, with an answer to say aloud.
export default {
  "what-power-bi-is": [
    {
      q: ["What is Power BI, and which parts does it have?", "Power BI কী, আর এর কী কী অংশ আছে?"],
      a: ["Power BI is Microsoft's tool for business intelligence. I build a report in Power BI Desktop, a free program for Windows. I publish and share it in the Power BI service, which is a website. My colleagues can also read it on the phone. The reports are interactive: one click on a division, and all charts show only this division.", "Power BI হলো Microsoft-এর Business Intelligence টুল। আমি রিপোর্ট বানাই Power BI Desktop-এ, যা Windows-এর জন্য বিনা মূল্যের একটি প্রোগ্রাম। প্রকাশ ও শেয়ার করি Power BI service-এ, সেটি একটি ওয়েবসাইট। সহকর্মীরা ফোনেও রিপোর্ট পড়তে পারেন। রিপোর্টে ক্লিক করা যায়: একটি বিভাগে ক্লিক করলে সব চার্ট শুধু সেই বিভাগের হিসাব দেখায়।"],
    },
    {
      q: ["When would you use Power BI instead of Excel?", "Excel-এর বদলে Power BI কখন ব্যবহার করবেন?"],
      a: ["I use Excel to type data and for a quick sum. I choose Power BI when the same report is needed again and again. The steps for cleaning are saved, so I only refresh, and the new data goes through all of them. It also connects several large tables, and many people can read the same report in the browser.", "তথ্য লেখা বা চটজলদি একটি যোগফলের জন্য Excel ব্যবহার করি। একই রিপোর্ট বারবার লাগলে বেছে নিই Power BI। তথ্য পরিষ্কার করার ধাপগুলো জমা থাকে, তাই শুধু Refresh করলেই নতুন তথ্য সব ধাপ পার হয়ে আসে। বড় কয়েকটি টেবিল একসঙ্গে যুক্ত করা যায়, আর একই রিপোর্ট অনেকে ব্রাউজারে পড়তে পারেন।"],
    },
  ],
  "getting-data": [
    {
      q: ["What is the difference between Import and DirectQuery?", "Import ও DirectQuery-র মধ্যে পার্থক্য কী?"],
      a: ["With Import, Power BI copies the data into the report. It answers fast, but it shows the state of the last refresh. With DirectQuery, the data stays in the database, and each visual asks for it. That fits very large or quickly changing data, but the report is often slower. I start with Import, because it's right for most reports.", "Import তথ্যের একটি কপি রিপোর্টে নিয়ে আসে। এতে উত্তর আসে দ্রুত, তবে দেখা যায় শেষ Refresh-এর সময়কার তথ্য। DirectQuery-তে তথ্য ডেটাবেসেই থাকে, আর প্রতিটি Visual সেখান থেকে চেয়ে নেয়। তথ্য খুব বড় হলে বা দ্রুত বদলালে এটি মানায়, তবে রিপোর্ট প্রায়ই ধীর হয়। আমি Import দিয়ে শুরু করি, কারণ বেশির ভাগ রিপোর্টে এটিই ঠিক।"],
    },
    {
      q: ["What do you check when you load a CSV file?", "একটি CSV ফাইল আনার সময় কী কী মিলিয়ে দেখেন?"],
      a: ["I look at the encoding first: Bangla text needs UTF-8. Then I check the character between the columns and the types that Power BI guessed. Dates are the most dangerous part. `03/04/2026` is 3 April here, but 4 March with American settings, and there is no error. So I set the type with **Using locale** and choose English (United Kingdom).", "আগে দেখি অক্ষরগুলো কোন Encoding-এ রাখা। বাংলা লেখার জন্য UTF-8 লাগে। তারপর দেখি কলামের মাঝখানের চিহ্ন আর Power BI যে Type অনুমান করেছে তা। সবচেয়ে বেশি বিপদ তারিখে। `03/04/2026` আমাদের কাছে ৩ এপ্রিল, কিন্তু আমেরিকার নিয়মে ৪ মার্চ, আর কোনো ত্রুটিও দেখা যায় না। তাই **Using locale** দিয়ে English (United Kingdom) বেছে নিই।"],
    },
  ],
  "power-query": [
    {
      q: ["What is Power Query, and what are the applied steps?", "Power Query কী, আর Applied Steps বলতে কী বোঝায়?"],
      a: ["Power Query is the part of Power BI that prepares the data. Each change, such as removing duplicates or setting a type, becomes a step in the list **Applied Steps**. The original file stays as it is. At every refresh, all steps run again from top to bottom, so I clean the data once and never by hand again.", "Power BI-এর যে অংশ তথ্য প্রস্তুত করে, তার নাম Power Query। একই সারি বাদ দেওয়া বা Type ঠিক করার মতো প্রতিটি কাজ **Applied Steps** তালিকায় একটি ধাপ হয়ে জমা হয়। মূল ফাইল বদলায় না। প্রতিবার Refresh-এ সব ধাপ ওপর থেকে নিচে আবার চলে। তাই তথ্য একবার পরিষ্কার করলেই হয়, হাতে আর করতে হয় না।"],
    },
    {
      q: ["What is the difference between Append and Merge?", "Append ও Merge-এর মধ্যে পার্থক্য কী?"],
      a: ["Append puts one table below the other, so I get more rows. I use it for the sales of January and February, which have the same columns. Merge puts two tables side by side with the help of a common key, so I get more columns. I use it to bring the name of the area into the table of customers.", "Append একটি টেবিলের নিচে আরেকটি বসায়, তাই সারি বাড়ে। জানুয়ারি ও ফেব্রুয়ারির বিক্রির কলাম একই, তাই সেখানে এটি ব্যবহার করি। Merge একই Key ধরে দুটি টেবিলকে পাশাপাশি মেলায়, তাই কলাম বাড়ে। ক্রেতাদের টেবিলে এলাকার নাম আনতে এটি কাজে লাগে।"],
    },
  ],
  "first-visuals": [
    {
      q: ["How do you choose the right visual?", "ঠিক Visual-টি কীভাবে বেছে নেন?"],
      a: ["I start with the question. For one total, I take a card. To compare products, I take a bar chart, sorted by size. For a change over time, I take a line chart. If readers need the exact numbers, I use a table or a matrix. I avoid pie charts with many slices, because nobody can compare the angles.", "আগে প্রশ্নটি ভাবি। একটি মোট সংখ্যা দেখাতে Card নিই। পণ্যের তুলনা করতে নিই আকার অনুযায়ী সাজানো Bar chart। সময়ের সঙ্গে পরিবর্তন দেখাতে Line chart। পাঠকের নিখুঁত সংখ্যা দরকার হলে Table বা Matrix দিই। অনেক টুকরার Pie chart এড়িয়ে চলি, কারণ কোণের মাপ চোখে তুলনা করা যায় না।"],
    },
    {
      q: ["What happens when somebody clicks on a bar in your report?", "রিপোর্টের একটি বারে কেউ ক্লিক করলে কী হয়?"],
      a: ["The visuals on a page work together. If I click on the bar of one product, the other visuals show the numbers of this product too, for example its line over the months. A second click on the same bar brings everything back. If a chart shouldn't react, I change that with **Edit interactions**.", "একই পৃষ্ঠার Visual-গুলো একসঙ্গে কাজ করে। একটি পণ্যের বারে ক্লিক করলে অন্যগুলোও সেই পণ্যের হিসাব দেখায়, যেমন মাসে মাসে তার বিক্রির রেখা। একই বারে আবার ক্লিক করলে সব আগের মতো হয়ে যায়। কোনো চার্ট যেন না বদলায়, তা ঠিক করি **Edit interactions** দিয়ে।"],
    },
  ],
  "filters-and-slicers": [
    {
      q: ["What is the difference between a slicer and the Filters pane?", "Slicer ও Filters pane-এর মধ্যে পার্থক্য কী?"],
      a: ["Both decide which rows count. A slicer stands on the page, so readers see it and choose a year or a division themselves. In the Filters pane, I decide as the author, for one visual, one page or all pages. A slicer is easy to notice. A filter in the pane is easy to miss, so I write an important one into the title.", "কোন সারিগুলো গোনা হবে, দুটিই তা ঠিক করে। Slicer থাকে পৃষ্ঠার ওপরেই, তাই পাঠক তা দেখেন এবং নিজে বছর বা বিভাগ বেছে নেন। Filters pane-এ ঠিক করি আমি নিজে, রিপোর্টের নির্মাতা হিসেবে: একটি Visual, একটি পৃষ্ঠা বা সব পৃষ্ঠার জন্য। Slicer সহজে চোখে পড়ে, Pane-এর Filter পড়ে না। তাই জরুরি Filter-টি শিরোনামেও লিখে দিই।"],
    },
    {
      q: ["Two slicers are set. Which rows remain?", "দুটি Slicer-এ মান বাছা আছে। কোন সারিগুলো থাকবে?"],
      a: ["Only the rows for which both are true. With the year 2026 and the division Dhaka, I see the sales from Dhaka in 2026. Inside one slicer it is different: if I choose Dhaka and Sylhet there, a row counts when it belongs to one or the other. So different slicers mean \"and\", and values in the same slicer mean \"or\".", "যে সারিতে দুটি শর্তই মেলে, শুধু সেগুলো। ২০২৬ সাল ও ঢাকা বিভাগ বেছে নিলে দেখি ২০২৬ সালে ঢাকার বিক্রি। একটি Slicer-এর ভেতরে নিয়মটি আলাদা। সেখানে ঢাকা ও সিলেট বেছে নিলে যেকোনো একটির সারি হলেই তা গোনা হয়। অর্থাৎ আলাদা Slicer মানে \"এবং\", আর একই Slicer-এর কয়েকটি মান মানে \"অথবা\"।"],
    },
  ],
  "data-model": [
    {
      q: ["What is a data model in Power BI?", "Power BI-তে Data Model বলতে কী বোঝায়?"],
      a: ["It is the set of all tables with the relationships between them. In my shop report, `Sales` is connected with `Products`, `Customers` and `Date`. Because of these lines, I can choose a category from `Products` and see its amounts from `Sales`. Each fact is stored once. If a product gets a new name, I change one cell and not hundreds of rows.", "সব টেবিল ও তাদের Relationship মিলেই Data Model। আমার দোকানের রিপোর্টে `Sales` যুক্ত আছে `Products`, `Customers` ও `Date`-এর সঙ্গে। এই রেখাগুলোর জন্যই `Products` থেকে একটি Category বেছে নিয়ে `Sales`-এ তার টাকার অঙ্ক দেখতে পাই। প্রতিটি তথ্য এক জায়গায় থাকে। পণ্যের নাম বদলালে একটি ঘর বদলাই, শত শত সারি নয়।"],
    },
    {
      q: ["Every row of your table shows the same total. What is wrong?", "টেবিলের প্রতিটি সারিতে একই যোগফল দেখা যাচ্ছে। সমস্যা কোথায়?"],
      a: ["Most likely, the relationship is missing. The table shows categories from `Products` and amounts from `Sales`. Without a line between them, the category can't filter the sales, so each row shows the total of the whole shop. I open Model view and connect `Products[ProductID]` with `Sales[ProductID]`. Then every category shows its own sales.", "সম্ভবত Relationship নেই। টেবিলে Category আসছে `Products` থেকে, টাকার অঙ্ক `Sales` থেকে। মাঝখানে রেখা না থাকলে Category দিয়ে বিক্রি Filter হয় না, তাই প্রতিটি সারিতে পুরো দোকানের যোগফল আসে। আমি Model view খুলে `Products[ProductID]`-কে `Sales[ProductID]`-এর সঙ্গে যুক্ত করি। তারপর প্রতিটি Category নিজের বিক্রি দেখায়।"],
    },
  ],
  "star-schema": [
    {
      q: ["Explain the star schema.", "Star Schema ব্যাখ্যা করুন।"],
      a: ["A star schema has one fact table in the middle and dimension tables around it. The fact table says what happened, with keys and numbers, for example one row for each sale. The dimensions explain it: products, customers and dates. I calculate with the facts and filter with the dimensions. The formulas stay short, and the report is fast.", "Star Schema-তে মাঝখানে থাকে একটি Fact Table, চারপাশে Dimension Table। কী ঘটেছে তা থাকে Fact Table-এ, Key ও সংখ্যাসহ, যেমন প্রতিটি বিক্রির জন্য একটি সারি। Dimension তার বর্ণনা দেয়: পণ্য, ক্রেতা, তারিখ। হিসাব করি Fact দিয়ে, Filter করি Dimension দিয়ে। এতে Formula ছোট থাকে, রিপোর্টও দ্রুত চলে।"],
    },
    {
      q: ["What is the grain of a fact table, and why does it matter?", "Fact Table-এর Grain কী, আর তা জানা জরুরি কেন?"],
      a: ["The grain says what one row means. In my table, a row is one product in one order. Every number must fit that. The delivery fee belongs to the whole order. If I write it into each row, an order with three products counts the fee three times. So I put such numbers into another table with one row for each order.", "একটি সারি মানে কী, Grain তা বলে। আমার টেবিলে একটি সারি মানে একটি অর্ডারের একটি পণ্য। সব সংখ্যাকেই এর সঙ্গে মিলতে হবে। ডেলিভারি খরচ পুরো অর্ডারের। প্রতিটি সারিতে তা লিখলে তিন পণ্যের একটি অর্ডারে খরচটি তিনবার গোনা হয়। তাই এমন সংখ্যা রাখি আলাদা টেবিলে, যেখানে প্রতি অর্ডারে একটি সারি।"],
    },
  ],
  relationships: [
    {
      q: ["What is an inactive relationship, and how do you use it?", "Inactive Relationship কী, আর এটি কীভাবে ব্যবহার করেন?"],
      a: ["Between two tables, only one relationship can be active. My sales have an order date and a delivery date, and both belong to the date table. The line to the order date is active. The other one is dashed and waits. If I want to count by delivery date, I write a measure with `CALCULATE` and `USERELATIONSHIP`, and it uses the second line.", "দুটি টেবিলের মধ্যে একটিই Relationship Active হতে পারে। আমার বিক্রিতে অর্ডারের তারিখ আছে, ডেলিভারির তারিখও আছে, দুটিই Date Table-এর সঙ্গে যুক্ত। অর্ডারের তারিখের রেখাটি Active। অন্যটি ভাঙা ভাঙা, সেটি অপেক্ষায় থাকে। ডেলিভারির তারিখ অনুযায়ী গুনতে `CALCULATE` ও `USERELATIONSHIP` দিয়ে একটি Measure লিখি, তখন দ্বিতীয় রেখাটি কাজে লাগে।"],
    },
    {
      q: ["Why don't you set every relationship to filter in both directions?", "সব Relationship-এ দুই দিকেই Filter চালু রাখেন না কেন?"],
      a: ["With **Both**, filters can reach a table in several ways, and then the numbers are hard to explain. The report also gets slower. I keep **Single**, so filters go from the \"one\" side to the \"many\" side. If a slicer should show only products with sales, I put a measure into its filter and choose **is not blank**.", "**Both** দিলে Filter একটি টেবিলে কয়েক পথে পৌঁছাতে পারে, তখন সংখ্যাগুলো কেন এমন, তা বোঝানো কঠিন হয়। রিপোর্টও ধীর হয়ে যায়। তাই **Single** রাখি, Filter তখন যায় শুধু \"one\" দিক থেকে \"many\" দিকে। Slicer-এ শুধু বিক্রি হওয়া পণ্য দেখাতে চাইলে তার Filter-এ একটি Measure দিয়ে **is not blank** বেছে নিই।"],
    },
  ],
  "measures-vs-columns": [
    {
      q: ["What is the difference between a measure and a calculated column?", "Measure ও Calculated Column-এর মধ্যে পার্থক্য কী?"],
      a: ["A calculated column is calculated for each row during the refresh, and the values are stored. I use it for slicers and groups, such as a price band. A measure stores only its formula. It is calculated when a visual needs it, for the rows that the filters leave. So for totals, averages and percentages that follow the slicers, I write measures.", "Calculated Column-এর হিসাব হয় Refresh-এর সময়, প্রতিটি সারির জন্য, আর মানগুলো জমা থাকে। Slicer ও ভাগ করার কাজে এটি নিই, যেমন দামের স্তর। Measure জমা রাখে শুধু Formula। কোনো Visual চাইলে তখন হিসাব হয়, Filter-এর পরে যে সারিগুলো থাকে সেগুলো নিয়ে। তাই Slicer-এর সঙ্গে বদলাবে এমন যোগফল, গড় ও শতকরা হিসাবের জন্য Measure লিখি।"],
    },
    {
      q: ["Why do you calculate the profit margin in a measure?", "লাভের হার Measure-এ হিসাব করেন কেন?"],
      a: ["A percentage must come from the totals. If I calculate the margin of each sale in a column and take the average, a sale of ৳100 counts as much as one of ৳10,000, and the result is wrong. In the measure, I divide the total profit by the total sales with `DIVIDE`. That is right for every filter, and an empty month gives a blank instead of an error.", "শতকরা হিসাব করতে হয় মোট সংখ্যা থেকে। কলামে প্রতিটি বিক্রির হার বের করে গড় নিলে ৳100-এর বিক্রি আর ৳10,000-এর বিক্রির গুরুত্ব সমান হয়ে যায়, ফলও ভুল আসে। Measure-এ `DIVIDE` দিয়ে মোট লাভকে মোট বিক্রি দিয়ে ভাগ করি। যে Filter-ই থাকুক, তা ঠিক থাকে। আর যে মাসে বিক্রি নেই, সেখানে ত্রুটির বদলে ফাঁকা ঘর দেখা যায়।"],
    },
  ],
  calculate: [
    {
      q: ["What does `CALCULATE` do?", "`CALCULATE` কী করে?"],
      a: ["It changes the filter context and then calculates. The first argument is the calculation, for example `[Total Sales]`. The others change the filters: they replace one, remove some or use another relationship. With `Sales[Channel] = \"Website\"`, I get the sales of the website, whatever channel the row of the visual shows. Nearly every more advanced measure uses it.", "এটি Filter Context বদলায়, তারপর হিসাব করে। প্রথমে থাকে হিসাবটি, যেমন `[Total Sales]`। বাকি অংশগুলো Filter বদলায়: কোনোটির জায়গা নেয়, কিছু সরিয়ে দেয় বা অন্য একটি Relationship ব্যবহার করে। `Sales[Channel] = \"Website\"` লিখলে Visual-এর সারিতে যে Channel-ই থাকুক, Website-এর বিক্রি পাই। একটু কঠিন প্রায় সব Measure-এই এটি লাগে।"],
    },
    {
      q: ["How do you calculate the share of a category in all sales?", "মোট বিক্রিতে একটি Category-র ভাগ কীভাবে বের করেন?"],
      a: ["I divide the sales of the category by the sales of all products. For the second number, I write `CALCULATE ( [Total Sales], REMOVEFILTERS ( Products ) )`. This removes the filter of the row, but keeps the year and the division from the slicers. So the shares add up to 100% for every selection. I use `DIVIDE`, because it gives a blank instead of an error for zero.", "Category-র বিক্রিকে সব পণ্যের বিক্রি দিয়ে ভাগ করি। দ্বিতীয় সংখ্যাটির জন্য লিখি `CALCULATE ( [Total Sales], REMOVEFILTERS ( Products ) )`। এতে সারির Filter সরে যায়, কিন্তু Slicer-এর বছর ও বিভাগ থেকে যায়। তাই যা-ই বেছে নেওয়া হোক, ভাগগুলোর যোগফল 100% থাকে। ভাগ করি `DIVIDE` দিয়ে, কারণ শূন্য দিয়ে ভাগ পড়লে এটি ত্রুটির বদলে ফাঁকা ফল দেয়।"],
    },
  ],
  "date-table": [
    {
      q: ["Why does a report need its own date table?", "রিপোর্টে আলাদা একটি Date Table লাগে কেন?"],
      a: ["The sales table contains only days on which something was sold. A date table has every day without gaps, and functions such as `SAMEPERIODLASTYEAR` need that. One slicer can then filter all tables with a date. I can also add what I need, for example the fiscal year from July to June. After making it, I mark it as a date table.", "বিক্রির টেবিলে শুধু সেই দিনগুলো থাকে, যেদিন কিছু বিক্রি হয়েছে। Date Table-এ কোনো ফাঁক ছাড়া প্রতিটি দিন থাকে, আর `SAMEPERIODLASTYEAR`-এর মতো Function-এর তা দরকার হয়। একটি Slicer দিয়েই তখন তারিখ আছে এমন সব টেবিল Filter করা যায়। দরকারি কলামও যোগ করা যায়, যেমন জুলাই থেকে জুন পর্যন্ত অর্থবছর। বানানোর পর টেবিলটিকে Date Table হিসেবে চিহ্নিত করি।"],
    },
    {
      q: ["Your chart shows April before January. How do you repair it?", "চার্টে জানুয়ারির আগে এপ্রিল দেখা যাচ্ছে। কীভাবে ঠিক করবেন?"],
      a: ["Month names are text, so Power BI sorts them by the alphabet. My date table also has the column `Month No` with the numbers 1 to 12. I select the column `Month`, open **Column tools > Sort by column** and choose `Month No`. After that, every visual shows the months in the right order. I do the same with the days of the week.", "মাসের নাম আসলে লেখা, তাই Power BI তা বর্ণমালার ক্রমে সাজায়। আমার Date Table-এ `Month No` নামে একটি কলামও আছে, যেখানে ১ থেকে ১২ পর্যন্ত সংখ্যা থাকে। আমি `Month` কলামটি বেছে নিয়ে **Column tools > Sort by column** খুলি এবং `Month No` দিই। এরপর সব Visual-এ মাসগুলো ঠিক ক্রমে আসে। সপ্তাহের বারগুলোর জন্যও একই কাজ করি।"],
    },
  ],
  "time-intelligence": [
    {
      q: ["How do you compare sales with the same period last year?", "গত বছরের একই সময়ের সঙ্গে বিক্রির তুলনা কীভাবে করেন?"],
      a: ["I need a marked date table. Then I write `CALCULATE ( [Total Sales], SAMEPERIODLASTYEAR ( 'Date'[Date] ) )`. The function takes the days of the current row and moves them back one year. In the row March 2026, I get the sales of March 2025. Growth is the difference between the two, divided by the sales of last year.", "এর জন্য চিহ্নিত করা একটি Date Table লাগে। তারপর লিখি `CALCULATE ( [Total Sales], SAMEPERIODLASTYEAR ( 'Date'[Date] ) )`। Function-টি চলতি সারির দিনগুলোকে এক বছর পিছিয়ে দেয়। মার্চ ২০২৬-এর সারিতে তাই মার্চ ২০২৫-এর বিক্রি পাই। দুই বিক্রির পার্থক্যকে গত বছরের বিক্রি দিয়ে ভাগ করলে পাওয়া যায় বৃদ্ধির হার।"],
    },
    {
      q: ["Why can a comparison of two years be unfair?", "দুই বছরের তুলনা কখন অন্যায্য হয়?"],
      a: ["Often the current year isn't finished. If my data ends in November, I would compare eleven months with twelve, and the growth looks too small. So I count last year only up to the same day. Holidays matter as well. Eid moves by about eleven days each year, so sales can go from April to March although the shop didn't change.", "প্রায়ই চলতি বছর তখনো শেষ হয় না। তথ্য নভেম্বর পর্যন্ত থাকলে এগারো মাসকে তুলনা করা হয় বারো মাসের সঙ্গে, আর বৃদ্ধি কম দেখায়। তাই আগের বছরও শুধু একই দিন পর্যন্ত গুনি। উৎসবের কথাও ভাবতে হয়। ঈদ প্রতি বছর প্রায় এগারো দিন এগিয়ে আসে। তাই দোকানে কিছু না বদলালেও এপ্রিলের বিক্রি মার্চে চলে যেতে পারে।"],
    },
  ],
  "report-design": [
    {
      q: ["What makes a report page easy to read?", "একটি রিপোর্টের পৃষ্ঠা কীভাবে সহজে পড়ার মতো হয়?"],
      a: ["I give each page one topic and put the most important numbers at the top left, because people begin there. The titles say what the reader sees, such as \"Sales by month\". Bars start at zero, and the same thing has the same color on every page. I use only a few visuals. More detail goes to a page of its own.", "প্রতিটি পৃষ্ঠায় একটি বিষয় রাখি। সবচেয়ে জরুরি সংখ্যাগুলো দিই ওপরে বাঁ দিকে, কারণ মানুষ সেখান থেকেই পড়া শুরু করে। শিরোনামে লিখি পাঠক কী দেখছেন, যেমন \"মাস অনুযায়ী বিক্রি\"। বার শুরু হয় শূন্য থেকে, আর একই জিনিসের রং সব পৃষ্ঠায় একই থাকে। Visual রাখি অল্প কয়েকটি। বিস্তারিত তথ্যের জন্য আলাদা পৃষ্ঠা দিই।"],
    },
    {
      q: ["How do you make a report that everybody can use?", "সবাই ব্যবহার করতে পারেন এমন রিপোর্ট কীভাবে বানান?"],
      a: ["Many people can't tell red from green, so I never show good and bad only with color. I add a sign or a word. I choose colors with a strong contrast and large enough text. Every chart gets an alt text, which a screen reader reads aloud. For phones, I arrange the page once more under **View > Mobile layout**.", "অনেকে লাল ও সবুজ আলাদা করতে পারেন না। তাই ভালো-মন্দ শুধু রং দিয়ে দেখাই না, সঙ্গে একটি চিহ্ন বা শব্দ দিই। এমন রং নিই যা স্পষ্ট ফুটে ওঠে, আর লেখাও যথেষ্ট বড় রাখি। প্রতিটি চার্টে Alt text দিই, যা Screen Reader পড়ে শোনায়। ফোনের জন্য **View > Mobile layout**-এ পৃষ্ঠাটি আরেকবার সাজাই।"],
    },
  ],
  "row-and-filter-context": [
    {
      q: ["What is the difference between row context and filter context?", "Row Context ও Filter Context-এর মধ্যে পার্থক্য কী?"],
      a: ["The filter context is the set of filters that are active for a number. They come from the visual, the slicers and `CALCULATE`. The row context is the current row of a table. It exists in calculated columns and inside functions such as `SUMX` and `FILTER`. A row context filters nothing. To get a value from a related table there, I use `RELATED`.", "একটি সংখ্যার জন্য যত Filter চালু থাকে, সব মিলিয়ে তার Filter Context। এগুলো আসে Visual, Slicer ও `CALCULATE` থেকে। Row Context মানে টেবিলের চলতি সারি। এটি থাকে Calculated Column-এ এবং `SUMX` ও `FILTER`-এর মতো Function-এর ভেতরে। Row Context কিছুই Filter করে না। সেখানে যুক্ত টেবিলের কোনো মান লাগলে `RELATED` ব্যবহার করি।"],
    },
    {
      q: ["What is context transition?", "Context Transition কী?"],
      a: ["`CALCULATE` turns the current row into filters. That is context transition. A measure has a hidden `CALCULATE` around it, so it happens there too. If I go through a list of order numbers with `FILTER` and use `[Total Sales]`, I get the total of each order. With `SUM ( Sales[Amount] )` instead, I would get the same total for every order, because nothing filters it.", "`CALCULATE` চলতি সারিকে Filter বানিয়ে ফেলে, এটিই Context Transition। Measure-এর চারপাশে একটি অদৃশ্য `CALCULATE` থাকে, তাই সেখানেও এটি ঘটে। `FILTER` দিয়ে অর্ডার নম্বরের তালিকা ধরে এগিয়ে `[Total Sales]` লিখলে প্রতিটি অর্ডারের নিজের যোগফল পাই। তার বদলে `SUM ( Sales[Amount] )` লিখলে সব অর্ডারে একই যোগফল আসত, কারণ কিছুই Filter হয় না।"],
    },
  ],
  "variables-and-iterators": [
    {
      q: ["Why do you use variables in DAX?", "DAX-এ Variable ব্যবহার করেন কেন?"],
      a: ["A variable gives a result a name, so a long formula is easier to read. It is calculated only once, even if I use it several times. It also helps me find mistakes: I write its name after `RETURN` and see its value. One rule is important. A variable is fixed after it was calculated, so `CALCULATE` can't change it any more.", "Variable একটি ফলকে নাম দেয়, তাই লম্বা Formula পড়া সহজ হয়। কয়েকবার ব্যবহার করলেও হিসাব হয় একবারই। ভুল খুঁজতেও সুবিধা: `RETURN`-এর পরে নামটি লিখলেই তার মান দেখা যায়। একটি নিয়ম মনে রাখি। হিসাব হয়ে গেলে Variable আর বদলায় না, তাই `CALCULATE` দিয়েও তা বদলানো যায় না।"],
    },
    {
      q: ["What is the difference between `SUM` and `SUMX`?", "`SUM` ও `SUMX`-এর মধ্যে পার্থক্য কী?"],
      a: ["`SUM` adds up one column. `SUMX` goes through a table row by row, calculates something in each row and adds up the results. For the total cost, I need the quantity times the cost of the product in every row, so I use `SUMX`. If I multiplied the two totals instead, the result would be wrong. For a column that exists already, `SUM` is enough.", "`SUM` একটি কলাম যোগ করে। `SUMX` টেবিলের সারি ধরে ধরে এগোয়, প্রতিটি সারিতে কিছু হিসাব করে, তারপর ফলগুলো যোগ করে। মোট খরচ বের করতে প্রতিটি সারিতে পরিমাণকে পণ্যের কেনা দাম দিয়ে গুণ করতে হয়, তাই `SUMX` নিই। দুটি যোগফল গুণ করলে ফল ভুল হতো। কলামটি আগে থেকেই থাকলে `SUM`-ই যথেষ্ট।"],
    },
  ],
  "power-query-functions": [
    {
      q: ["When do you write your own function in Power Query?", "Power Query-তে নিজের Function কখন লেখেন?"],
      a: ["I write one when several files or columns need the same steps. In my project, the function `ReadSales` takes a file, reads it as UTF-8 and sets the types. The query calls it for every file in the folder. If the format changes, I repair one place. I also decide what happens with `null`, because a function that expects a text gives an error there.", "কয়েকটি ফাইল বা কলামে একই ধাপ লাগলে Function লিখি। আমার প্রকল্পে `ReadSales` একটি ফাইল নেয়, UTF-8 হিসেবে পড়ে এবং Type ঠিক করে দেয়। Query ফোল্ডারের প্রতিটি ফাইলের জন্য এটি চালায়। ফাইলের ধরন বদলালে এক জায়গায় ঠিক করলেই হয়। `null` পেলে কী হবে, তা-ও ঠিক করে দিই, কারণ শুধু Text নেয় এমন Function সেখানে ত্রুটি দেয়।"],
    },
    {
      q: ["What is a parameter, and what is it good for?", "Parameter কী, আর এটি কী কাজে লাগে?"],
      a: ["A parameter is a value with a name that I can change without touching the code. I use one for the path of the data folder. All queries build their paths from it. If another person opens the report, that person changes only this value. After publishing, I can change it in the settings of the semantic model as well.", "Parameter হলো নাম দেওয়া একটি মান, যা কোডে হাত না দিয়েই বদলানো যায়। তথ্যের ফোল্ডারের Path রাখতে আমি একটি ব্যবহার করি। সব Query সেখান থেকেই নিজের Path বানায়। অন্য কেউ রিপোর্টটি খুললে তাঁকে শুধু এই মানটি বদলাতে হয়। প্রকাশ করার পর Semantic Model-এর Settings থেকেও এটি বদলানো যায়।"],
    },
  ],
  "row-level-security": [
    {
      q: ["What is row-level security, and how do you set it up?", "Row-Level Security কী, আর এটি কীভাবে চালু করেন?"],
      a: ["It shows different rows of the same report to different people. In Desktop, I define a role with a condition, for example `[Division] = \"Dhaka\"` on the table `Customers`. The rule follows the relationships, so the sales are limited too. I test the role with **View as**. After publishing, I add people to the role in the service.", "এতে একই রিপোর্টে একেকজন একেক সারি দেখেন। Desktop-এ একটি শর্ত দিয়ে Role বানাই, যেমন `Customers` টেবিলে `[Division] = \"Dhaka\"`। নিয়মটি Relationship ধরে এগোয়, তাই বিক্রিও সীমিত হয়ে যায়। **View as** দিয়ে Role-টি পরীক্ষা করি। প্রকাশ করার পর Service-এ গিয়ে Role-এ মানুষ যোগ করি।"],
    },
    {
      q: ["What is the difference between static and dynamic security?", "Static ও Dynamic নিয়মের মধ্যে পার্থক্য কী?"],
      a: ["With a static rule, the value is written in the role, so I need one role for each division. With a dynamic rule, one role is enough. It compares a column of the data with `USERPRINCIPALNAME ()`, the address of the person who signed in. If a manager changes, I change the address in the data. In both cases, the rules limit only Viewers of the workspace.", "Static নিয়মে মানটি Role-এর ভেতরেই লেখা থাকে, তাই প্রতিটি বিভাগের জন্য আলাদা Role লাগে। Dynamic নিয়মে একটি Role-ই যথেষ্ট। যিনি লগইন করেছেন, তাঁর ঠিকানা দেয় `USERPRINCIPALNAME ()`, আর নিয়মটি তা তথ্যের একটি কলামের সঙ্গে মেলায়। দায়িত্বে নতুন কেউ এলে তথ্যের ঠিকানাটি বদলাই। দুই ক্ষেত্রেই নিয়ম খাটে শুধু Workspace-এর Viewer-দের জন্য।"],
    },
  ],
  "publishing-and-refresh": [
    {
      q: ["What happens when you publish a report?", "একটি রিপোর্ট প্রকাশ করলে কী হয়?"],
      a: ["Desktop sends the file to a workspace in the Power BI service. There, I find two things: the semantic model with the data and the measures, and the report with the pages. If I publish the same file again, it replaces the model. To let colleagues read it, I share the report or publish an app. I never use **Publish to web** for data of the company.", "Desktop ফাইলটি Power BI service-এর একটি Workspace-এ পাঠায়। সেখানে দুটি জিনিস পাওয়া যায়: তথ্য ও Measure নিয়ে Semantic Model, আর পৃষ্ঠাগুলো নিয়ে রিপোর্ট। একই ফাইল আবার প্রকাশ করলে আগের Model-এর জায়গায় নতুনটি বসে। সহকর্মীদের পড়তে দিতে রিপোর্টটি শেয়ার করি বা একটি App প্রকাশ করি। প্রতিষ্ঠানের তথ্যে কখনো **Publish to web** ব্যবহার করি না।"],
    },
    {
      q: ["How does a published report get new data?", "প্রকাশ করা রিপোর্টে নতুন তথ্য কীভাবে আসে?"],
      a: ["With Import, the service shows the state of the last refresh. I plan a scheduled refresh in the settings of the semantic model, up to eight times a day with Pro. For files on a computer in the office, I need an on-premises data gateway, and that computer must be running. If the files are in OneDrive or SharePoint for work, a sign-in is enough.", "Import-এ Service দেখায় শেষ Refresh-এর সময়কার তথ্য। Semantic Model-এর Settings-এ Scheduled Refresh ঠিক করে দিই, Pro থাকলে দিনে আটবার পর্যন্ত। ফাইল অফিসের কোনো কম্পিউটারে থাকলে On-premises Data Gateway লাগে, আর কম্পিউটারটি চালু থাকতে হয়। ফাইল অফিসের OneDrive বা SharePoint-এ থাকলে শুধু লগইন করলেই চলে।"],
    },
  ],
  performance: [
    {
      q: ["A report page is slow. What do you do first?", "রিপোর্টের একটি পৃষ্ঠা ধীর। আগে কী করেন?"],
      a: ["I measure before I change anything. I open Performance Analyzer, start the recording and refresh the visuals. If the time of the DAX query is long, I look at the measure or the model. If the visual display takes long, I show fewer points. If most of it is \"Other\", the visuals wait for each other, so I put fewer of them on the page.", "কিছু বদলানোর আগে মেপে দেখি। Performance Analyzer খুলে Start recording চাপি, তারপর Visual-গুলো Refresh করি। DAX query-তে বেশি সময় গেলে Measure বা Model দেখি। Visual display-তে বেশি গেলে কম বিন্দু দেখাই। বেশির ভাগ সময় \"Other\"-এ গেলে বুঝি, Visual-গুলো একে অন্যের জন্য অপেক্ষা করছে, তাই পৃষ্ঠায় সেগুলোর সংখ্যা কমাই।"],
    },
    {
      q: ["How do you make a model smaller?", "একটি Model কীভাবে ছোট করেন?"],
      a: ["Power BI compresses each column, and a column with few different values gets very small. So I remove columns that nobody uses, above all long texts and times with seconds. I leave out old years that nobody asks for. I split date and time into two columns and turn off **Auto date/time**. New columns I make in Power Query rather than in DAX.", "Power BI প্রতিটি কলাম চেপে ছোট করে, আর আলাদা মান কম হলে কলামটি খুব ছোট হয়। তাই যে কলাম কেউ ব্যবহার করে না, তা বাদ দিই, বিশেষ করে লম্বা লেখা ও সেকেন্ডসহ সময়। যে পুরোনো বছর কারও লাগে না, তা-ও রাখি না। তারিখ ও সময় দুই কলামে ভাগ করি, **Auto date/time** বন্ধ রাখি। নতুন কলাম DAX-এ না বানিয়ে Power Query-তে বানাই।"],
    },
  ],
};
