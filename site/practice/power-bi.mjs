export default {
  "what-power-bi-is": [
    {
      q: ["You have a Windows computer. Which free program do you install to build reports?", "আপনার কম্পিউটারে Windows আছে। রিপোর্ট বানানোর জন্য বিনা মূল্যের কোন প্রোগ্রামটি ইনস্টল করবেন?"],
      a: ["Power BI Desktop", "Power BI Mobile", "Power BI service"],
      why: ["You build reports in Desktop. The service is a website for publishing and sharing them, and the phone app is for reading.", "রিপোর্ট বানানো হয় Desktop-এ। Service একটি ওয়েবসাইট, যেখানে রিপোর্ট প্রকাশ ও শেয়ার করা হয়, আর ফোনের অ্যাপ শুধু পড়ার জন্য।"],
    },
    {
      q: ["Which language does what?", "কোন ভাষার কী কাজ?"],
      a: [["M prepares the data, DAX calculates", "M তথ্য প্রস্তুত করে, DAX হিসাব করে"], ["DAX prepares the data, M calculates", "DAX তথ্য প্রস্তুত করে, M হিসাব করে"], ["M draws the charts, DAX prints them", "M চার্ট আঁকে, DAX তা ছাপায়"]],
      why: ["M belongs to Power Query, where tables are cleaned. DAX works in the finished model, for example in measures.", "M হলো Power Query-র ভাষা, যেখানে টেবিল পরিষ্কার করা হয়। DAX কাজ করে তৈরি Model-এ, যেমন Measure-এর ভেতরে।"],
    },
    {
      q: ["Your report shows ৳2,986,380, but the shop sold goods for ৳2,858,420. The files still contain cancelled orders and double rows. Where do you repair this?", "রিপোর্টে দেখাচ্ছে ৳2,986,380, অথচ দোকানের বিক্রি ৳2,858,420। ফাইলে এখনো বাতিল হওয়া অর্ডার ও দুবার লেখা সারি আছে। কোথায় ঠিক করবেন?"],
      a: [["In Power Query", "Power Query-তে"], ["In the title of the chart", "চার্টের শিরোনামে"], ["In the theme file", "Theme ফাইলে"]],
      why: ["A step in Power Query removes these rows for all visuals at once, and again at every refresh.", "Power Query-র একটি ধাপ সব Visual-এর জন্য একবারেই এই সারিগুলো বাদ দেয়, আর প্রতিবার Refresh-এও তা আবার করে।"],
    },
  ],
  "getting-data": [
    {
      q: ["The preview shows `à¦¨à¦•à¦¶à¦¿` instead of a Bangla name. What do you change?", "Preview-তে বাংলা নামের জায়গায় `à¦¨à¦•à¦¶à¦¿` দেখা যাচ্ছে। কী বদলাবেন?"],
      a: [["File Origin, to UTF-8", "File Origin বদলে UTF-8 করব"], ["Delimiter, to a semicolon", "Delimiter বদলে সেমিকোলন করব"], ["The font of the report", "রিপোর্টের ফন্ট বদলাব"]],
      why: ["The letters are stored as UTF-8 but were read with another table of characters. The delimiter only separates columns.", "অক্ষরগুলো UTF-8 হিসেবে রাখা, কিন্তু পড়া হয়েছে অন্য নিয়মে। Delimiter শুধু কলাম আলাদা করে।"],
    },
    {
      q: ["Every month, a new CSV file with the same columns arrives. Which connector fits best?", "প্রতি মাসে একই কলামের নতুন একটি CSV ফাইল আসে। কোন Connector সবচেয়ে মানায়?"],
      a: ["Folder", "Text/CSV", "Web"],
      why: ["Folder combines all files of a folder into one table. With Text/CSV, you'd have to add every new file yourself.", "Folder একটি ফোল্ডারের সব ফাইল মিলিয়ে একটি টেবিল বানায়। Text/CSV নিলে প্রতিটি নতুন ফাইল নিজে যোগ করতে হতো।"],
    },
    {
      q: ["The file says `03/04/2026` and means 3 April. The computer has American settings. What do you get without **Using locale**?", "ফাইলে `03/04/2026` মানে ৩ এপ্রিল। কম্পিউটারে আমেরিকার নিয়ম চালু আছে। **Using locale** ব্যবহার না করলে কী পাবেন?"],
      a: [["4 March, and no error", "৪ মার্চ, ত্রুটি ছাড়াই"], ["3 April, as in the file", "৩ এপ্রিল, ফাইলে যেমন আছে"], ["An error in this cell", "এই ঘরে একটি ত্রুটি"]],
      why: ["The month comes first in the American order, and 4 March exists. Only a date such as 25/12/2026 gives an error.", "আমেরিকার নিয়মে মাস আগে আসে, আর ৪ মার্চ বলে একটি দিন আছে। শুধু 25/12/2026-এর মতো তারিখে ত্রুটি দেখা যায়।"],
    },
  ],
  "power-query": [
    {
      q: ["You delete a column in Power Query. What happens to the CSV file?", "Power Query-তে একটি কলাম মুছে দিলেন। CSV ফাইলের কী হবে?"],
      a: [["Nothing changes in it", "তাতে কিছুই বদলাবে না"], ["The column disappears there too", "সেখান থেকেও কলামটি মুছে যাবে"], ["It gets a backup copy", "এর একটি কপি তৈরি হবে"]],
      why: ["Power Query only reads the file. The deletion is a step that runs after reading, again at every refresh.", "Power Query ফাইলটি শুধু পড়ে। মুছে ফেলার কাজটি একটি ধাপ, যা প্রতিবার Refresh-এ ফাইল পড়ার পরে চলে।"],
    },
    {
      q: ["In M, what is the result of `2 * 1500 - null`?", "M-এ `2 * 1500 - null`-এর ফল কী?"],
      a: ["`null`", "`3000`", "`-1500`"],
      why: ["A calculation with `null` gives `null`. Replace empty cells with 0 first if 0 is what they mean.", "`null` দিয়ে হিসাব করলে ফলও `null` হয়। ফাঁকা ঘরের মানে যদি ০ হয়, তাহলে আগে সেখানে ০ বসিয়ে নিন।"],
    },
    {
      q: ["One row says `Kitchen`, another one says ` Kitchen` with a space in front. Which command makes them equal?", "এক সারিতে আছে `Kitchen`, আরেকটিতে শুরুতে ফাঁকা জায়গাসহ ` Kitchen`। কোন কমান্ডে দুটি এক হবে?"],
      a: ["Trim", "Remove duplicates", "Capitalize Each Word"],
      why: ["Trim removes spaces at the start and at the end. Remove duplicates would keep both, because the texts are different.", "Trim শুরু ও শেষের ফাঁকা জায়গা সরিয়ে দেয়। লেখা দুটি আলাদা বলে Remove duplicates দুটিকেই রেখে দিত।"],
    },
  ],
  "first-visuals": [
    {
      q: ["The owner asks: \"In which months do we sell the most?\" Which visual fits best?", "মালিক জানতে চান, কোন কোন মাসে সবচেয়ে বেশি বিক্রি হয়। কোন Visual সবচেয়ে মানায়?"],
      a: [["A line chart", "Line chart"], ["A pie chart", "Pie chart"], ["A card", "Card"]],
      why: ["A line shows how a number rises and falls over time. A card shows only one number.", "সময়ের সঙ্গে একটি সংখ্যা কীভাবে বাড়ে-কমে, Line chart তা দেখায়। Card দেখায় শুধু একটি সংখ্যা।"],
    },
    {
      q: ["You drag the column `Sales[Quantity]` into a card. What does Power BI show at first?", "`Sales[Quantity]` কলামটি একটি Card-এ টেনে আনলেন। Power BI শুরুতে কী দেখাবে?"],
      a: [["The sum of the column", "কলামটির যোগফল"], ["The value of the first row", "প্রথম সারির মান"], ["The number of rows", "সারির সংখ্যা"]],
      why: ["Power BI adds up numbers by itself. With the small arrow beside the field, you choose an average or a count instead.", "Power BI সংখ্যা পেলে নিজেই যোগ করে। Field-এর পাশের ছোট তীরচিহ্ন থেকে গড় বা গণনা বেছে নেওয়া যায়।"],
    },
    {
      q: ["You want to compare the sales of 16 products. What do you choose?", "১৬টি পণ্যের বিক্রি তুলনা করবেন। কোনটি বেছে নেবেন?"],
      a: [["A sorted bar chart", "আকার অনুযায়ী সাজানো Bar chart"], ["A pie chart with 16 slices", "১৬ টুকরার Pie chart"], ["A card for each product", "প্রতিটি পণ্যের জন্য একটি Card"]],
      why: ["Eyes compare the length of bars easily. The angles of many slices look almost the same.", "বারের দৈর্ঘ্য চোখে সহজেই তুলনা করা যায়। অনেক টুকরার কোণ দেখতে প্রায় একই রকম লাগে।"],
    },
  ],
  "filters-and-slicers": [
    {
      q: ["One slicer is set to 2026, another one to Dhaka. Which sales count?", "একটি Slicer-এ 2026, আরেকটিতে Dhaka বেছে নেওয়া আছে। কোন বিক্রিগুলো গোনা হবে?"],
      a: [["Sales from Dhaka in 2026", "২০২৬ সালে ঢাকার বিক্রি"], ["All sales of 2026, and all from Dhaka", "২০২৬ সালের সব বিক্রি এবং ঢাকার সব বিক্রি"], ["Only the slicer you clicked last", "শেষে যে Slicer-এ ক্লিক করেছেন শুধু সেটি"]],
      why: ["Different filters work together, so both conditions must be true. Two values in the same slicer mean \"one or the other\".", "আলাদা Filter একসঙ্গে কাজ করে, তাই দুটি শর্তই মিলতে হয়। একই Slicer-এ দুটি মান নিলে যেকোনো একটি মিললেই চলে।"],
    },
    {
      q: ["The slicer on the page \"Overview\" should also filter the page \"Products\". What do you use?", "\"Overview\" পৃষ্ঠার Slicer দিয়ে \"Products\" পৃষ্ঠাও Filter করতে চান। কী ব্যবহার করবেন?"],
      a: ["Sync slicers", "Edit interactions", "Drillthrough"],
      why: ["Sync slicers connects a slicer with other pages. Edit interactions decides how visuals on one page affect each other.", "Sync slicers একটি Slicer-কে অন্য পৃষ্ঠার সঙ্গে যুক্ত করে। একই পৃষ্ঠার Visual একে অন্যকে কীভাবে বদলাবে, তা ঠিক হয় Edit interactions-এ।"],
    },
    {
      q: ["All pages show too little, and no slicer is set. Where do you look first?", "সব পৃষ্ঠায় সংখ্যা কম দেখাচ্ছে, অথচ কোনো Slicer-এ কিছু বাছা নেই। আগে কোথায় দেখবেন?"],
      a: [["In the Filters pane", "Filters pane-এ"], ["In the theme", "Theme-এ"], ["In the title of the page", "পৃষ্ঠার শিরোনামে"]],
      why: ["Somebody may have left a filter under \"Filters on all pages\". It changes every number without a sign on the page.", "\"Filters on all pages\"-এ কেউ হয়তো একটি Filter রেখে দিয়েছেন। সেটি সব সংখ্যা বদলে দেয়, কিন্তু পৃষ্ঠায় তার কোনো চিহ্ন থাকে না।"],
    },
  ],
  "data-model": [
    {
      q: ["A table shows ৳2,858,420 beside each of the four categories. What is missing?", "একটি টেবিলে চারটি Category-র প্রতিটির পাশেই ৳2,858,420 দেখাচ্ছে। কী নেই?"],
      a: [["A relationship", "একটি Relationship"], ["A slicer for the categories", "Category-র জন্য একটি Slicer"], ["A measure for each category", "প্রতিটি Category-র আলাদা Measure"]],
      why: ["Without a line between `Products` and `Sales`, the filter can't reach the sales. Every row shows the total.", "`Products` ও `Sales`-এর মধ্যে কোনো রেখা না থাকলে Filter বিক্রি পর্যন্ত পৌঁছায় না। তাই প্রতিটি সারিতে মোট বিক্রি দেখা যায়।"],
    },
    {
      q: ["The shop has 120 customers, but only 78 different names. Which column connects `Customers` with `Sales`?", "দোকানের ১২০ জন ক্রেতা, কিন্তু আলাদা নাম মাত্র ৭৮টি। `Customers` ও `Sales`-কে কোন কলাম দিয়ে যুক্ত করবেন?"],
      a: ["`CustomerID`", "`Customer`", "`Division`"],
      why: ["The \"one\" side needs a different value in each row. Two people can have the same name, but never the same ID.", "\"One\" দিকের প্রতিটি সারিতে আলাদা মান লাগে। দুজনের নাম এক হতে পারে, কিন্তু ID কখনো এক হয় না।"],
    },
    {
      q: ["You choose the category Kitchen in a slicer. Which way does the filter go?", "একটি Slicer-এ Kitchen বেছে নিলেন। Filter কোন দিকে যায়?"],
      a: [["From `Products` to `Sales`", "`Products` থেকে `Sales`-এ"], ["From `Sales` to `Products`", "`Sales` থেকে `Products`-এ"], ["From `Products` to `Date`", "`Products` থেকে `Date`-এ"]],
      why: ["A filter flows from the \"one\" side to the \"many\" side: from one product to its many sales.", "Filter যায় \"one\" দিক থেকে \"many\" দিকে, অর্থাৎ একটি পণ্য থেকে তার অনেকগুলো বিক্রিতে।"],
    },
  ],
  "star-schema": [
    {
      q: ["Which one is a fact table?", "কোনটি Fact Table?"],
      a: [["`Sales`, one row for each sale", "`Sales`, প্রতিটি বিক্রির জন্য একটি সারি"], ["`Products`, one row for each product", "`Products`, প্রতিটি পণ্যের জন্য একটি সারি"], ["`Date`, one row for each day", "`Date`, প্রতিটি দিনের জন্য একটি সারি"]],
      why: ["A fact table holds what happened, with keys and numbers. The other two explain it, so they are dimensions.", "যা ঘটেছে তা থাকে Fact Table-এ, Key ও সংখ্যাসহ। বাকি দুটি তার বর্ণনা দেয়, তাই সেগুলো Dimension।"],
    },
    {
      q: ["An order has three rows in `Sales`, and each row contains its delivery fee of ৳100. What does `SUM` show for the fee?", "`Sales`-এ একটি অর্ডারের তিনটি সারি আছে, আর প্রতিটি সারিতে ডেলিভারি খরচ ৳100 লেখা। খরচের `SUM` কত দেখাবে?"],
      a: ["৳300", "৳100", "৳33"],
      why: ["The fee belongs to the order, but the table has one row for each product. Keep such numbers in a table with one row for each order.", "খরচটি পুরো অর্ডারের, কিন্তু টেবিলে প্রতিটি পণ্যের জন্য একটি সারি। এমন সংখ্যা রাখুন এমন টেবিলে, যেখানে প্রতি অর্ডারে একটি সারি।"],
    },
    {
      q: ["`Customers` leads to `Areas`, and nothing else uses `Areas`. How do you make the model simpler?", "`Customers` থেকে `Areas`-এ যেতে হয়, আর কোনো টেবিল `Areas` ব্যবহার করে না। Model কীভাবে সহজ করবেন?"],
      a: [["Merge the area into `Customers`", "এলাকার তথ্য `Customers`-এ মিলিয়ে দেব"], ["Copy the area into every row of `Sales`", "এলাকার তথ্য `Sales`-এর প্রতিটি সারিতে কপি করব"], ["Move the customers into `Areas`", "ক্রেতাদের তথ্য `Areas`-এ সরিয়ে নেব"]],
      why: ["Then there is one dimension for the customer, and a filter needs only one step to the sales.", "তখন ক্রেতার জন্য একটিই Dimension থাকে, আর Filter এক ধাপেই বিক্রিতে পৌঁছায়।"],
    },
  ],
  relationships: [
    {
      q: ["There are two lines between `Date` and `Sales`, and one is dashed. What does the dashed line mean?", "`Date` ও `Sales`-এর মধ্যে দুটি রেখা, একটি ভাঙা ভাঙা। এই রেখাটির মানে কী?"],
      a: [["It waits until a measure uses it", "Measure না চাইলে এটি কাজ করে না"], ["It is broken and must be drawn again", "এটি নষ্ট হয়ে গেছে, আবার আঁকতে হবে"], ["It filters in both directions", "এটি দুই দিকেই Filter পাঠায়"]],
      why: ["The relationship is inactive. Only one between two tables can be active, and `USERELATIONSHIP` switches to the other one.", "Relationship-টি Inactive। দুই টেবিলের মধ্যে একটিই Active হতে পারে, আর `USERELATIONSHIP` দিয়ে অন্যটি ব্যবহার করা যায়।"],
    },
    {
      q: ["A slicer for products contains \"(Blank)\". What is the likely reason?", "পণ্যের Slicer-এ \"(Blank)\" দেখা যাচ্ছে। সম্ভাব্য কারণ কী?"],
      a: [["A sold product is missing in `Products`", "বিক্রি হওয়া একটি পণ্য `Products`-এ নেই"], ["A product in `Products` was never sold", "`Products`-এর একটি পণ্য কখনো বিক্রি হয়নি"], ["The slicer contains too few products", "Slicer-এ পণ্যের সংখ্যা খুব কম"]],
      why: ["Power BI adds an empty row for sales whose key has no partner. Look for the missing ID in the product list.", "যে বিক্রির Key-র কোনো জোড়া নেই, তার জন্য Power BI একটি ফাঁকা সারি যোগ করে। পণ্যের তালিকায় কোন ID নেই, তা খুঁজুন।"],
    },
    {
      q: ["`Total Sales` for December is empty, but orders from November arrived in December. Which function counts them in December?", "ডিসেম্বরের `Total Sales` ফাঁকা, কিন্তু নভেম্বরের কিছু অর্ডার ডিসেম্বরে পৌঁছেছে। কোন Function দিয়ে সেগুলো ডিসেম্বরে গোনা যাবে?"],
      a: ["`USERELATIONSHIP`", "`RELATED`", "`REMOVEFILTERS`"],
      why: ["Inside `CALCULATE`, it uses the line to `DeliveryDate` instead of the line to `OrderDate`.", "`CALCULATE`-এর ভেতরে এটি `OrderDate`-এর রেখার বদলে `DeliveryDate`-এর রেখা ব্যবহার করে।"],
    },
  ],
  "measures-vs-columns": [
    {
      q: ["Readers want a slicer with the values High, Middle and Low. What do you make?", "পাঠকেরা High, Middle ও Low থেকে বেছে নেওয়ার একটি Slicer চান। কী বানাবেন?"],
      a: [["A calculated column", "Calculated Column"], ["A measure", "Measure"], ["A visual calculation", "Visual Calculation"]],
      why: ["A slicer needs values that are stored in rows. A measure has no value of its own until a visual asks for it.", "Slicer-এর জন্য সারিতে জমা থাকা মান লাগে। কোনো Visual না চাওয়া পর্যন্ত Measure-এর নিজের কোনো মান থাকে না।"],
    },
    {
      q: ["Sale A: ৳100 with ৳50 profit. Sale B: ৳900 with ৳90 profit. What is the profit margin of both together?", "বিক্রি ক: ৳100, লাভ ৳50। বিক্রি খ: ৳900, লাভ ৳90। দুটি মিলিয়ে লাভের হার কত?"],
      a: ["14%", "30%", "60%"],
      why: ["৳140 of ৳1,000 is 14%. The average of 50% and 10% would be 30%, because it gives the small sale too much weight.", "৳1,000-এর মধ্যে ৳140 মানে 14%। 50% ও 10%-এর গড় হতো 30%, কারণ তাতে ছোট বিক্রিটি বেশি গুরুত্ব পায়।"],
    },
    {
      q: ["When does Power BI calculate the measure `Profit Margin`?", "Power BI `Profit Margin` Measure-টির হিসাব কখন করে?"],
      a: [["When a visual needs it", "কোনো Visual চাইলে তখন"], ["Once, during the refresh", "একবার, Refresh-এর সময়"], ["When you save the file", "ফাইল সংরক্ষণ করার সময়"]],
      why: ["That is why a measure follows every slicer. A calculated column is fixed after the refresh.", "এ কারণেই Slicer বদলালে Measure-ও বদলায়। Refresh-এর পরে Calculated Column-এর মান আর বদলায় না।"],
    },
  ],
  calculate: [
    {
      q: ["A table has a row for each channel. What does `CALCULATE ( [Total Sales], Sales[Channel] = \"Website\" )` show in the row \"Shop\"?", "একটি টেবিলে প্রতিটি Channel-এর একটি সারি। \"Shop\" সারিতে `CALCULATE ( [Total Sales], Sales[Channel] = \"Website\" )` কী দেখাবে?"],
      a: [["The sales of the website", "Website-এর বিক্রি"], ["The sales of the shop", "Shop-এর বিক্রি"], ["An empty cell", "একটি ফাঁকা ঘর"]],
      why: ["The condition replaces the filter of the row, because both are about the same column. With `KEEPFILTERS`, the cell would be empty.", "শর্তটি সারির Filter-এর জায়গা নেয়, কারণ দুটিই একই কলামের। `KEEPFILTERS` দিলে ঘরটি ফাঁকা থাকত।"],
    },
    {
      q: ["You need the sales of all products, but still only for the chosen year. What do you write into `CALCULATE`?", "সব পণ্যের বিক্রি দরকার, তবে শুধু বেছে নেওয়া বছরের। `CALCULATE`-এর ভেতরে কী লিখবেন?"],
      a: ["`REMOVEFILTERS ( Products )`", "`REMOVEFILTERS ()`", "`KEEPFILTERS ( Products )`"],
      why: ["It removes only the filters on `Products`. With empty brackets, the filter on the year would disappear too.", "এটি শুধু `Products`-এর Filter সরায়। বন্ধনী ফাঁকা রাখলে বছরের Filter-ও চলে যেত।"],
    },
    {
      q: ["In which order does `CALCULATE` work?", "`CALCULATE` কোন ক্রমে কাজ করে?"],
      a: [["It changes the filters, then it calculates", "আগে Filter বদলায়, তারপর হিসাব করে"], ["It calculates, then it filters the result", "আগে হিসাব করে, তারপর ফলাফল Filter করে"], ["It calculates twice and compares the results", "দুবার হিসাব করে দুই ফলাফল মেলায়"]],
      why: ["The calculation stands first in the formula, but it sees the new filters.", "Formula-তে হিসাবটি আগে লেখা থাকলেও সেটি নতুন Filter অনুযায়ী চলে।"],
    },
  ],
  "date-table": [
    {
      q: ["The months in your chart come in the order April, August, December. What do you do?", "চার্টে মাসগুলো April, August, December ক্রমে আসছে। কী করবেন?"],
      a: [["Sort `Month` by `Month No`", "`Month`-কে `Month No` অনুযায়ী সাজাব"], ["Connect `Month` with `Sales`", "`Month`-কে `Sales`-এর সঙ্গে যুক্ত করব"], ["Turn on Auto date/time", "Auto date/time চালু করব"]],
      why: ["Month names are text, so they are sorted by the alphabet. **Sort by column** takes the order from the number.", "মাসের নাম লেখা হিসেবে থাকে, তাই বর্ণমালার ক্রমে সাজে। **Sort by column** দিলে ক্রমটি সংখ্যা থেকে নেওয়া হয়।"],
    },
    {
      q: ["The shop was closed for the three days of Eid. What does the date table contain for them?", "ঈদের তিন দিন দোকান বন্ধ ছিল। Date Table-এ এই দিনগুলোর জন্য কী থাকবে?"],
      a: [["Three rows, like for all days", "তিনটি সারি, অন্য সব দিনের মতো"], ["No rows, as nothing was sold", "কোনো সারি নয়, কারণ বিক্রি হয়নি"], ["One row for the whole holiday", "পুরো ছুটির জন্য একটি সারি"]],
      why: ["The table needs every day without gaps. The days without sales then show an empty value.", "টেবিলটিতে কোনো ফাঁক ছাড়া প্রতিটি দিন লাগে। যেসব দিনে বিক্রি নেই, সেখানে মান ফাঁকা থাকে।"],
    },
    {
      q: ["What does `\"FY \" & YEAR ( EDATE ( [Date], 6 ) )` give for 15 August 2026?", "১৫ আগস্ট ২০২৬-এর জন্য `\"FY \" & YEAR ( EDATE ( [Date], 6 ) )` কী দেবে?"],
      a: ["`FY 2027`", "`FY 2026`", "`FY 2032`"],
      why: ["`EDATE` moves the date by six months to 15 February 2027. The fiscal year from July 2026 to June 2027 is `FY 2027`.", "`EDATE` তারিখটিকে ছয় মাস এগিয়ে ১৫ ফেব্রুয়ারি ২০২৭ করে। জুলাই ২০২৬ থেকে জুন ২০২৭ পর্যন্ত অর্থবছর হলো `FY 2027`।"],
    },
  ],
  "time-intelligence": [
    {
      q: ["The data ends on 30 November 2026. Why is `Growth` for 2026 too small?", "তথ্য আছে ৩০ নভেম্বর ২০২৬ পর্যন্ত। ২০২৬ সালের `Growth` কম দেখাচ্ছে কেন?"],
      a: [["It compares eleven months with twelve", "এগারো মাসকে বারো মাসের সঙ্গে তুলনা করছে"], ["The shop never sells much in November", "দোকানে নভেম্বরে কখনোই বেশি বিক্রি হয় না"], ["The date table ends in December", "Date Table ডিসেম্বরে গিয়ে শেষ হয়"]],
      why: ["Last year is counted with its December. Compare only the days that both years have.", "আগের বছরের হিসাবে ডিসেম্বরও আছে। দুই বছরেই যে দিনগুলো আছে, শুধু সেগুলো তুলনা করুন।"],
    },
    {
      q: ["Which days does `TOTALYTD ( [Total Sales], 'Date'[Date], \"6/30\" )` count in the row September 2026?", "সেপ্টেম্বর ২০২৬-এর সারিতে `TOTALYTD ( [Total Sales], 'Date'[Date], \"6/30\" )` কোন দিনগুলো গোনে?"],
      a: [["1 July to 30 September 2026", "১ জুলাই থেকে ৩০ সেপ্টেম্বর ২০২৬"], ["1 January to 30 September 2026", "১ জানুয়ারি থেকে ৩০ সেপ্টেম্বর ২০২৬"], ["1 January to 30 June 2026", "১ জানুয়ারি থেকে ৩০ জুন ২০২৬"]],
      why: ["`\"6/30\"` is the last day of the fiscal year, so a new year begins on 1 July.", "`\"6/30\"` হলো অর্থবছরের শেষ দিন, তাই নতুন বছর শুরু হয় ১ জুলাই।"],
    },
    {
      q: ["What does `CALCULATE ( [Total Sales], DATEADD ( 'Date'[Date], -1, MONTH ) )` show in the row May 2026?", "মে ২০২৬-এর সারিতে `CALCULATE ( [Total Sales], DATEADD ( 'Date'[Date], -1, MONTH ) )` কী দেখাবে?"],
      a: [["The sales of April 2026", "এপ্রিল ২০২৬-এর বিক্রি"], ["The sales of May 2025", "মে ২০২৫-এর বিক্রি"], ["The sales of June 2026", "জুন ২০২৬-এর বিক্রি"]],
      why: ["`-1, MONTH` moves the days one month back. For the year before, write `-1, YEAR` or use `SAMEPERIODLASTYEAR`.", "`-1, MONTH` দিনগুলোকে এক মাস পিছিয়ে দেয়। আগের বছর চাইলে `-1, YEAR` লিখুন অথবা `SAMEPERIODLASTYEAR` ব্যবহার করুন।"],
    },
  ],
  "report-design": [
    {
      q: ["Two bars show ৳100,000 and ৳98,000. The axis starts at ৳97,000. What is the problem?", "দুটি বার দেখাচ্ছে ৳100,000 ও ৳98,000। অক্ষ শুরু হয়েছে ৳97,000 থেকে। সমস্যা কী?"],
      a: [["The difference looks far too big", "পার্থক্যটি অনেক বেশি বড় দেখায়"], ["The bars are longer than the page", "বারগুলো পৃষ্ঠার চেয়ে লম্বা হয়ে যায়"], ["The numbers are rounded wrongly", "সংখ্যাগুলো ভুলভাবে Round করা হয়েছে"]],
      why: ["One bar is three times as long as the other, but the numbers differ by only 2%. Bars should start at zero.", "একটি বার অন্যটির তিন গুণ লম্বা, অথচ সংখ্যার পার্থক্য মাত্র 2%। বার সব সময় শূন্য থেকে শুরু হওয়া উচিত।"],
    },
    {
      q: ["Every visual should write amounts like ৳2,400. Where do you set this once?", "সব Visual-এ টাকার অঙ্ক ৳2,400-এর মতো দেখাতে চান। এক জায়গায় কোথায় ঠিক করবেন?"],
      a: [["In the format of the measure", "Measure-এর Format-এ"], ["In the title of each page", "প্রতিটি পৃষ্ঠার শিরোনামে"], ["In the options of the slicer", "Slicer-এর Options-এ"]],
      why: ["A visual takes the format from the measure. The custom format for it is `৳#,##0`.", "Visual তার Format নেয় Measure থেকে। এর জন্য Custom format হলো `৳#,##0`।"],
    },
    {
      q: ["Good months are green, bad months are red, and nothing else shows the difference. Why is this a problem?", "ভালো মাস সবুজ, খারাপ মাস লাল, পার্থক্য বোঝার আর কোনো উপায় নেই। সমস্যা কেন?"],
      a: [["Some people see both colors alike", "কেউ কেউ দুটি রং একই রকম দেখেন"], ["A theme can't contain both colors", "একটি Theme-এ দুটি রং একসঙ্গে রাখা যায় না"], ["Power BI uses red only for errors", "Power BI লাল রং শুধু ত্রুটির জন্য রাখে"]],
      why: ["Color blindness for red and green is common. Add a sign, a word or the number itself.", "লাল ও সবুজ আলাদা করতে না পারার সমস্যা অনেকেরই আছে। সঙ্গে একটি চিহ্ন, শব্দ বা সংখ্যাটিও দিন।"],
    },
  ],
  "row-and-filter-context": [
    {
      q: ["In a calculated column of `Products`, you write `SUM ( Sales[Amount] )`. What stands in each row?", "`Products`-এর একটি Calculated Column-এ লিখলেন `SUM ( Sales[Amount] )`। প্রতিটি সারিতে কী থাকবে?"],
      a: [["The sales of the whole shop", "পুরো দোকানের বিক্রি"], ["The sales of this product", "এই পণ্যের বিক্রি"], ["The price of this product", "এই পণ্যের দাম"]],
      why: ["The current row is a row context, and that filters nothing. `[Total Sales]` or `CALCULATE` would give the sales of the product.", "চলতি সারিটি একটি Row Context, আর তা কিছুই Filter করে না। `[Total Sales]` বা `CALCULATE` লিখলে এই পণ্যের বিক্রি পাওয়া যেত।"],
    },
    {
      q: ["`COUNTROWS ( FILTER ( VALUES ( Sales[OrderNo] ), SUM ( Sales[Amount] ) >= 5000 ) )` counts all orders. What do you change?", "`COUNTROWS ( FILTER ( VALUES ( Sales[OrderNo] ), SUM ( Sales[Amount] ) >= 5000 ) )` সব অর্ডারই গুনছে। কী বদলাবেন?"],
      a: [["Use `[Total Sales]` instead of `SUM`", "`SUM`-এর বদলে `[Total Sales]` লিখব"], ["Use `DISTINCTCOUNT` instead of `COUNTROWS`", "`COUNTROWS`-এর বদলে `DISTINCTCOUNT` লিখব"], ["Use `Products` instead of `VALUES`", "`VALUES`-এর বদলে `Products` লিখব"]],
      why: ["A measure has a hidden `CALCULATE`, which turns the current order into a filter. `SUM` alone adds up all orders again in each row.", "Measure-এর ভেতরে একটি অদৃশ্য `CALCULATE` থাকে, যা চলতি অর্ডারকে Filter বানায়। শুধু `SUM` প্রতিটি সারিতেই সব অর্ডার যোগ করে।"],
    },
    {
      q: ["Where does a filter context come from?", "Filter Context কোথা থেকে আসে?"],
      a: [["Slicers, visuals and `CALCULATE`", "Slicer, Visual ও `CALCULATE` থেকে"], ["The order of the rows in a table", "টেবিলে সারিগুলো যে ক্রমে আছে তা থেকে"], ["The current row of `SUMX`", "`SUMX`-এর চলতি সারি থেকে"]],
      why: ["All filters that are active for a number form its filter context. The current row of `SUMX` is a row context.", "একটি সংখ্যার জন্য যত Filter চালু থাকে, সব মিলিয়ে তার Filter Context। `SUMX`-এর চলতি সারি হলো Row Context।"],
    },
  ],
  "variables-and-iterators": [
    {
      q: ["`Sales` has two rows: 2 lamps at ৳500 and 3 jugs at ৳100. What does `SUMX ( Sales, Sales[Quantity] * Sales[UnitPrice] )` give?", "`Sales`-এ দুটি সারি: ৳500 দামের ২টি ল্যাম্প ও ৳100 দামের ৩টি জগ। `SUMX ( Sales, Sales[Quantity] * Sales[UnitPrice] )` কত দেবে?"],
      a: ["৳1,300", "৳3,000", "৳600"],
      why: ["It multiplies in each row, ৳1,000 and ৳300, and then adds. Five pieces times ৳600 would be the wrong ৳3,000.", "এটি প্রতিটি সারিতে গুণ করে পায় ৳1,000 ও ৳300, তারপর যোগ করে। পাঁচটি পণ্য গুণ ৳600 করলে ভুল ফল ৳3,000 আসত।"],
    },
    {
      q: ["`VAR Sold = [Total Sales]` is followed by `RETURN CALCULATE ( Sold, Sales[Channel] = \"Website\" )`. What do you get?", "`VAR Sold = [Total Sales]`-এর পরে আছে `RETURN CALCULATE ( Sold, Sales[Channel] = \"Website\" )`। কী পাবেন?"],
      a: [["The sales of all channels", "সব Channel-এর বিক্রি"], ["The sales of the website", "ওয়েবসাইটের বিক্রি"], ["An error message", "একটি ত্রুটির বার্তা"]],
      why: ["`Sold` was calculated before `CALCULATE` changed the filters, and it stays fixed. Put the measure itself into `CALCULATE`.", "`CALCULATE` Filter বদলানোর আগেই `Sold`-এর হিসাব হয়ে গেছে, আর তা আর বদলায় না। `CALCULATE`-এর ভেতরে Measure-টিই লিখুন।"],
    },
    {
      q: ["A measure with three variables shows a wrong number. How do you look at the second variable?", "তিনটি Variable আছে এমন একটি Measure ভুল সংখ্যা দেখাচ্ছে। দ্বিতীয় Variable-এর মান কীভাবে দেখবেন?"],
      a: [["Write its name after `RETURN`", "`RETURN`-এর পরে নামটি লিখব"], ["Move it to the first line of the formula", "সেটিকে Formula-র প্রথম লাইনে নিয়ে যাব"], ["Write `SUM` in front of it", "তার আগে `SUM` লিখব"]],
      why: ["The measure then shows this value in every visual. Put the old line back afterwards.", "তখন Measure-টি প্রতিটি Visual-এ সেই মানই দেখায়। দেখা শেষে আগের লাইনটি ফিরিয়ে দিন।"],
    },
  ],
  "power-query-functions": [
    {
      q: ["`Words` contains `{\"\", \"rahim\", \"\", \"UDDIN\"}`. What does `List.Select(Words, each _ <> \"\")` give?", "`Words`-এ আছে `{\"\", \"rahim\", \"\", \"UDDIN\"}`। `List.Select(Words, each _ <> \"\")` কী দেবে?"],
      a: ["`{\"rahim\", \"UDDIN\"}`", "`{\"\", \"\"}`", "`{\"rahim\", \"\", \"UDDIN\"}`"],
      why: ["`each` checks every entry, called `_`, and keeps those that aren't empty.", "`each` প্রতিটি মান পরীক্ষা করে, যার নাম এখানে `_`, আর যেগুলো ফাঁকা নয় সেগুলো রেখে দেয়।"],
    },
    {
      q: ["The function `(value as text) => Text.Proper(value)` meets an empty cell. What happens?", "`(value as text) => Text.Proper(value)` Function-টি একটি ফাঁকা ঘর পেল। কী হবে?"],
      a: [["The cell shows an error", "ঘরটিতে ত্রুটি দেখা যাবে"], ["The cell shows \"Null\"", "ঘরটিতে \"Null\" লেখা থাকবে"], ["The row disappears", "সারিটি হারিয়ে যাবে"]],
      why: ["`null` isn't a text. Write `nullable text` and decide what the function gives back for `null`.", "`null` কোনো Text নয়। `nullable text` লিখুন এবং `null` পেলে Function কী ফেরত দেবে তা ঠিক করুন।"],
    },
    {
      q: ["The folder with the files moves to `D:\\shop`. Where do you change the path in this project?", "ফাইলের ফোল্ডারটি `D:\\shop`-এ সরানো হলো। এই প্রকল্পে Path কোথায় বদলাবেন?"],
      a: [["In the parameter `DataFolder`", "`DataFolder` Parameter-এ"], ["In the function `ReadSales`", "`ReadSales` Function-এ"], ["In each of the queries", "প্রতিটি Query-তে"]],
      why: ["All queries build their path from this parameter, so one change is enough.", "সব Query এই Parameter থেকেই নিজের Path বানায়, তাই এক জায়গায় বদলালেই হয়।"],
    },
  ],
  "row-level-security": [
    {
      q: ["The rule is `[ManagerEmail] = USERPRINCIPALNAME ()`. A new manager takes over Sylhet. What do you change?", "নিয়মটি হলো `[ManagerEmail] = USERPRINCIPALNAME ()`। সিলেটের দায়িত্ব নতুন একজন Manager নিলেন। কী বদলাবেন?"],
      a: [["The address in the data", "তথ্যের ভেতরের ঠিকানা"], ["The rule of the role", "Role-এর নিয়ম"], ["The measures of the report", "রিপোর্টের Measure"]],
      why: ["The rule compares the sign-in address with the column. With the new address in `areas.csv`, it works after the next refresh. The person must also be a member of the role.", "নিয়মটি লগইনের ঠিকানাকে কলামের সঙ্গে মেলায়। `areas.csv`-তে নতুন ঠিকানা দিলে পরের Refresh-এর পর থেকেই তা কাজ করে। তবে মানুষটিকে Role-এর সদস্যও হতে হবে।"],
    },
    {
      q: ["A colleague has the role Contributor in the workspace and opens a report with RLS. What does this person see?", "একজন সহকর্মী Workspace-এ Contributor। RLS আছে এমন একটি রিপোর্ট খুললে তিনি কী দেখবেন?"],
      a: [["All rows", "সব সারি"], ["Only their own division", "শুধু নিজের বিভাগ"], ["No rows", "কোনো সারি নয়"]],
      why: ["RLS limits only Viewers. Admins, Members and Contributors can see everything.", "RLS শুধু Viewer-দের জন্য কাজ করে। Admin, Member ও Contributor সবকিছুই দেখতে পান।"],
    },
    {
      q: ["You hide the column `CostPrice` in the report. Is it safe from curious readers?", "রিপোর্টে `CostPrice` কলামটি লুকিয়ে রাখলেন। কৌতূহলী পাঠকের কাছ থেকে এটি কি নিরাপদ?"],
      a: [["No, they can still reach it", "না, তাঁরা তবু এটি বের করতে পারেন"], ["Yes, hidden means locked", "হ্যাঁ, লুকানো মানেই বন্ধ"], ["Yes, if the page is hidden too", "হ্যাঁ, পৃষ্ঠাটিও লুকানো থাকলে"]],
      why: ["Hiding only makes the list of fields shorter. What readers must not see shouldn't be in the model that you share.", "লুকালে শুধু Field-এর তালিকা ছোট হয়। যা পাঠকের দেখা উচিত নয়, তা শেয়ার করা Model-এ না রাখাই ভালো।"],
    },
  ],
  "publishing-and-refresh": [
    {
      q: ["A report contains customer names, and five colleagues need it. Which command must you not use?", "একটি রিপোর্টে ক্রেতাদের নাম আছে, আর পাঁচজন সহকর্মীর সেটি দরকার। কোন কমান্ডটি ব্যবহার করা যাবে না?"],
      a: ["Publish to web", ["Share the report", "রিপোর্টটি Share করা"], ["Create an app", "একটি App তৈরি করা"]],
      why: ["Publish to web opens the report and its data to everybody on the internet, without a sign-in.", "Publish to web রিপোর্ট ও তার তথ্য লগইন ছাড়াই ইন্টারনেটের সবার জন্য খুলে দেয়।"],
    },
    {
      q: ["The report in the service should refresh every night. The CSV files are on a computer in the office. What do you need?", "Service-এর রিপোর্টটি প্রতি রাতে Refresh হতে হবে। CSV ফাইলগুলো অফিসের একটি কম্পিউটারে। কী লাগবে?"],
      a: [["A data gateway", "একটি Data Gateway"], ["A date table", "একটি Date Table"], ["A second report", "আরেকটি রিপোর্ট"]],
      why: ["The service can't look into your office. The gateway passes the data on, as long as its computer is running.", "Service সরাসরি আপনার অফিসের কম্পিউটারে ঢুকতে পারে না। কম্পিউটারটি চালু থাকলে Gateway তথ্য পৌঁছে দেয়।"],
    },
    {
      q: ["You published a model with Import. When do new sales appear in the service?", "Import দিয়ে তৈরি একটি Model প্রকাশ করেছেন। নতুন বিক্রি Service-এ কখন দেখা যাবে?"],
      a: [["After the next refresh", "পরের Refresh-এর পরে"], ["When somebody opens the report", "কেউ রিপোর্টটি খুললে"], ["When you change a slicer", "Slicer বদলালে"]],
      why: ["Import works with a copy of the data. Only a refresh renews this copy.", "Import তথ্যের একটি কপি নিয়ে কাজ করে। শুধু Refresh করলেই কপিটি নতুন হয়।"],
    },
  ],
  performance: [
    {
      q: ["Performance Analyzer shows 3 seconds for \"DAX query\" and almost nothing for the rest. What do you improve?", "Performance Analyzer-এ \"DAX query\" ৩ সেকেন্ড নিচ্ছে, বাকিগুলো প্রায় কিছুই নয়। কোনটি ভালো করবেন?"],
      a: [["The measure or the model", "Measure বা Model"], ["The colors of the visual", "Visual-এর রং"], ["The number of pages", "পৃষ্ঠার সংখ্যা"]],
      why: ["This time passes while the model calculates. Drawing would appear under \"Visual display\".", "এই সময়টুকু যায় Model-এর হিসাবে। আঁকার সময় দেখা যেত \"Visual display\"-এ।"],
    },
    {
      q: ["Which column makes a large model grow the most?", "বড় একটি Model-এর আকার সবচেয়ে বেশি বাড়ায় কোন কলাম?"],
      a: [["A date with the exact time", "ঠিক সময়সহ তারিখ"], ["A channel with three values", "তিনটি মানের Channel"], ["A year with four digits", "চার অঙ্কের বছর"]],
      why: ["It has a different value in almost every row, so Power BI can't compress it well.", "প্রায় প্রতিটি সারিতেই এর মান আলাদা, তাই Power BI একে ভালোভাবে ছোট করতে পারে না।"],
    },
    {
      q: ["Which filter should you use in a large model?", "বড় Model-এ কোন Filter-টি ব্যবহার করা উচিত?"],
      a: ["`CALCULATE ( [Total Sales], Sales[Channel] = \"Website\" )`", "`CALCULATE ( [Total Sales], FILTER ( Sales, Sales[Channel] = \"Website\" ) )`", "`SUMX ( FILTER ( Sales, Sales[Channel] = \"Website\" ), [Total Sales] )`"],
      why: ["It needs only one column. The other two go through `Sales` row by row.", "এতে শুধু একটি কলাম লাগে। বাকি দুটি `Sales` টেবিলের সারি ধরে ধরে এগোয়।"],
    },
  ],
};
