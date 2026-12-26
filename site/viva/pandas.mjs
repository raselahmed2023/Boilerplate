// Oral exam questions for each lesson, with an answer to say aloud.
export default {
  "series-and-dataframe": [
    {
      q: ["What is the difference between a Series and a DataFrame?", "Series ও DataFrame-এর মধ্যে পার্থক্য কী?"],
      a: ["A Series is one column: values of one type, with a label for each of them. A DataFrame is a table made of several such columns that share one index. `orders[\"area\"]` gives me a Series, and `orders[[\"area\", \"status\"]]` gives me a smaller DataFrame. A single row is a Series too. Its labels are then the names of the columns.", "Series হলো একটি কলাম: একই ধরনের কিছু মান, আর প্রতিটির সঙ্গে একটি Label। DataFrame হলো এমন কয়েকটি কলাম নিয়ে একটি টেবিল, যেখানে সবার Index এক। `orders[\"area\"]` লিখলে পাই একটি Series, আর `orders[[\"area\", \"status\"]]` লিখলে ছোট একটি DataFrame। একটি সারি আলাদা করে নিলে সেটিও Series হয়, তখন তার Label হয় কলামের নামগুলো।"],
    },
    {
      q: ["You get a new file. What do you look at first?", "নতুন একটি ফাইল পেলে সবার আগে কী কী দেখেন?"],
      a: ["I look at `shape`, so I know how many rows and columns there are, and `head()` shows me what the values look like. Then I check `dtypes`. If a column of numbers is text, something in it isn't a number. `isna().sum()` counts the gaps, and `value_counts()` shows different spellings of the same name. Only then do I start to calculate.", "আগে `shape` দেখি, তাতে সারি ও কলামের সংখ্যা জানা যায়। `head()` দেখায় মানগুলো দেখতে কেমন। এরপর দেখি `dtypes`। সংখ্যার কলাম যদি লেখা হিসেবে আসে, তাহলে ভেতরে এমন কিছু আছে যা সংখ্যা নয়। `isna().sum()` ফাঁকা মান গোনে, আর `value_counts()`-এ একই নামের নানা বানান ধরা পড়ে। হিসাব শুরু করি এসবের পরে।"],
    },
  ],
  "reading-files": [
    {
      q: ["pandas guesses the types in a CSV file. When do you set them yourself?", "CSV ফাইলের Type pandas নিজেই অনুমান করে। কখন আপনি নিজে তা বলে দেন?"],
      a: ["When a guess would damage the data. A product code such as `007` becomes the number 7, so I write `dtype={\"code\": \"str\"}`. For dates, I use `parse_dates`. If a list is messy, with prices such as `৳1,250`, I read everything as text and convert it later in my own code. Then nothing changes without me noticing.", "যখন ভুল অনুমানে তথ্য নষ্ট হতে পারে। যেমন পণ্যের কোড `007` সংখ্যা হয়ে গেলে থাকে শুধু ৭, তাই লিখি `dtype={\"code\": \"str\"}`। তারিখের জন্য দিই `parse_dates`। তালিকা অগোছালো হলে, যেমন দাম লেখা `৳1,250`, সবকিছু লেখা হিসেবে পড়ি আর পরে নিজের কোডে বদলে নিই। তাতে আমার অজান্তে কিছু বদলায় না।"],
    },
    {
      q: ["How do you put the lists of twelve months together?", "বারো মাসের তালিকা কীভাবে একসঙ্গে করেন?"],
      a: ["I find the files with `glob` and read each one with the same options. `pd.concat` then puts the tables one below the other, and `ignore_index=True` numbers the rows again from 0. I also pass `usecols`, so the program stops if one of the files has lost a column. At the end, I check that the number of rows is the sum of all files.", "`glob` দিয়ে ফাইলগুলো খুঁজে প্রতিটি একই নিয়মে পড়ি। এরপর `pd.concat` টেবিলগুলো একটির নিচে আরেকটি বসায়, আর `ignore_index=True` দিলে সারির নম্বর আবার ০ থেকে শুরু হয়। `usecols`-ও দিই, যাতে কোনো ফাইলে একটি কলাম না থাকলে প্রোগ্রাম থেমে যায়। শেষে দেখি, মোট সারির সংখ্যা সব ফাইলের যোগফলের সমান কি না।"],
    },
  ],
  "selecting-data": [
    {
      q: ["What is the difference between `loc` and `iloc`?", "`loc` ও `iloc`-এর মধ্যে পার্থক্য কী?"],
      a: ["`loc` chooses by labels, and `iloc` by position, counted from 0. `products.loc[\"RUG-01\", \"price\"]` gives the price of the rug, wherever it stands in the table. `products.iloc[0]` gives the first row, whatever its label is. Ranges differ as well: `loc[\"A\":\"C\"]` includes C, but `iloc[0:3]` stops before position 3.", "`loc` বেছে নেয় Label দেখে, আর `iloc` অবস্থান দেখে, যার গণনা শুরু ০ থেকে। `products.loc[\"RUG-01\", \"price\"]` কার্পেটের দাম দেয়, সেটি টেবিলের যেখানেই থাকুক। `products.iloc[0]` দেয় প্রথম সারি, তার Label যা-ই হোক। সীমা লেখার বেলায়ও তফাত আছে: `loc[\"A\":\"C\"]`-তে C থাকে, কিন্তু `iloc[0:3]` ৩ নম্বর অবস্থানের আগেই থামে।"],
    },
    {
      q: ["What is the index for, and when do you set one yourself?", "Index কী কাজে লাগে, আর কখন নিজে একটি ঠিক করে দেন?"],
      a: ["The index gives every row a label. pandas uses it to find rows and to match two Series in a calculation. If one column names each row clearly, such as the product code, I make it the index with `set_index(\"code\")`. Then I can look up a product with `loc`. `reset_index()` turns the labels back into a column.", "Index প্রতিটি সারিকে একটি Label দেয়। pandas এটি দিয়ে সারি খোঁজে, আবার হিসাবের সময় দুটি Series-এর মান মেলায়। কোনো একটি কলাম দিয়ে প্রতিটি সারিকে আলাদা করে চেনা গেলে, যেমন পণ্যের কোড, `set_index(\"code\")` দিয়ে সেটিকেই Index বানাই। তখন `loc` দিয়ে পণ্য খোঁজা যায়। `reset_index()` Label-গুলোকে আবার কলাম বানিয়ে দেয়।"],
    },
  ],
  "filtering-rows": [
    {
      q: ["How does filtering with a mask work?", "Mask দিয়ে সারি বাছাই কীভাবে কাজ করে?"],
      a: ["A comparison such as `orders[\"amount\"] > 500` gives `True` or `False` for each row. I put this mask into square brackets, and pandas keeps the rows with `True`. I join conditions with `&` or `|`, each in its own brackets, and `~` turns a mask around. The result is a new table, so the other orders aren't lost.", "`orders[\"amount\"] > 500`-এর মতো তুলনা প্রতিটি সারির জন্য `True` বা `False` দেয়। এই Mask তৃতীয় বন্ধনীতে দিলে pandas শুধু `True` সারিগুলো রাখে। কয়েকটি শর্ত জোড়া দিই `&` বা `|` দিয়ে, প্রতিটি শর্ত আলাদা বন্ধনীতে। `~` Mask-কে উল্টে দেয়। ফলাফল নতুন একটি টেবিল, তাই বাদ পড়া অর্ডারগুলো হারিয়ে যায় না।"],
    },
    {
      q: ["Why doesn't `and` work between two conditions in pandas?", "pandas-এ দুটি শর্তের মাঝে `and` কাজ করে না কেন?"],
      a: ["`and` belongs to Python and asks whether the left side as a whole is true. A mask has one answer for each row, so pandas raises an error and says that the truth value is ambiguous. `&` compares row by row. I write brackets around each comparison, because Python would otherwise work out the `&` first.", "`and` Python-এর নিজস্ব শব্দ। এটি জানতে চায়, বাঁ পাশের পুরোটা মিলিয়ে সত্য কি না। কিন্তু Mask-এ প্রতিটি সারির উত্তর আলাদা, তাই pandas ত্রুটি দেখিয়ে জানায় যে একটিমাত্র উত্তর দেওয়া যাচ্ছে না। `&` মেলায় সারি ধরে ধরে। প্রতিটি তুলনার চারপাশে বন্ধনী দিই, নইলে Python আগে `&`-এর হিসাব করে ফেলে।"],
    },
  ],
  "new-columns": [
    {
      q: ["Why don't you use a loop to calculate a new column?", "নতুন কলামের হিসাবে Loop ব্যবহার করেন না কেন?"],
      a: ["pandas calculates with whole columns in compiled code. `orders[\"quantity\"] * orders[\"unit_price\"]` is short, and with 100,000 rows it takes about a millisecond. A loop with `iterrows`, or `apply` for each row, takes more than a second. For conditions, I use `np.where` or `case_when`, and `map` looks something up. A loop is my last choice.", "pandas পুরো কলামের হিসাব একবারে করে, Compiled কোডে। `orders[\"quantity\"] * orders[\"unit_price\"]` লিখতে ছোট, আর এক লাখ সারিতে লাগে মাত্র এক মিলিসেকেন্ডের মতো। `iterrows` দিয়ে Loop চালালে বা প্রতিটি সারিতে `apply` ডাকলে লাগে এক সেকেন্ডের বেশি। শর্ত থাকলে নিই `np.where` বা `case_when`, কিছু খুঁজে বসাতে `map`। Loop একেবারে শেষ উপায়।"],
    },
    {
      q: ["What is the difference between `orders[\"total\"] = …` and `orders.assign(total=…)`?", "`orders[\"total\"] = …` ও `orders.assign(total=…)`-এর মধ্যে পার্থক্য কী?"],
      a: ["The first one changes the table itself. The second one returns a new table with one more column, and `orders` stays as it was. I use `assign` in functions and in chains, because then nobody is surprised that their table has changed. If I forget to keep the result of `assign`, the new column is lost. That is a typical mistake.", "প্রথমটি টেবিলটিকেই বদলে দেয়। দ্বিতীয়টি একটি বাড়তি কলামসহ নতুন টেবিল ফেরত দেয়, `orders` আগের মতোই থাকে। Function-এর ভেতরে এবং একটানা কয়েকটি ধাপ লেখার সময় আমি `assign` নিই, তাতে অন্য কারও টেবিল হঠাৎ বদলে যায় না। তবে ফলাফলটি কোথাও না রাখলে নতুন কলামটি হারিয়ে যায়। এই ভুল অনেকেরই হয়।"],
    },
  ],
  "sorting-and-counting": [
    {
      q: ["How do you find the five largest orders?", "সবচেয়ে বড় পাঁচটি অর্ডার কীভাবে বের করেন?"],
      a: ["`orders.nlargest(5, \"amount\")` gives them directly. If I need a rule for equal amounts, I sort by two columns: `sort_values([\"amount\", \"ordered_on\"], ascending=[False, True])`, and then `head(5)`. The older order then comes first. Before that, I check that the column really holds numbers. Texts are sorted character by character, and \"850\" comes after \"4800\".", "`orders.nlargest(5, \"amount\")` সরাসরি এগুলো দেয়। টাকার অঙ্ক সমান হলে কোনটি আগে থাকবে তা ঠিক করতে দুটি কলাম ধরে সাজাই: `sort_values([\"amount\", \"ordered_on\"], ascending=[False, True])`, তারপর `head(5)`। তখন পুরোনো অর্ডারটি আগে আসে। কলামে সত্যিই সংখ্যা আছে কি না, তা আগে দেখে নিই। লেখা সাজানো হয় অক্ষর ধরে, তাই \"850\" বসে \"4800\"-এর পরে।"],
    },
    {
      q: ["What can you learn from `value_counts`?", "`value_counts` থেকে কী কী জানা যায়?"],
      a: ["It counts how often each value appears and puts the most frequent one first. For a report, it tells me how many orders were paid in cash, and `normalize=True` gives the shares. While I clean a list, it shows me different spellings, such as `Dhaka` and `dhaka`. I add `dropna=False`, because otherwise I don't see the gaps.", "কোন মান কতবার আছে, এটি তা গোনে এবং যেটি সবচেয়ে বেশিবার আছে সেটি আগে দেখায়। প্রতিবেদনের জন্য জানতে পারি কয়টি অর্ডারের দাম নগদে দেওয়া হয়েছে, আর `normalize=True` দিলে পাই তার ভাগ। তালিকা পরিষ্কার করার সময় ধরা পড়ে একই নামের নানা বানান, যেমন `Dhaka` ও `dhaka`। সঙ্গে `dropna=False` দিই, নইলে ফাঁকা মান দেখা যায় না।"],
    },
  ],
  "missing-values": [
    {
      q: ["A column has gaps. How do you decide what to do with them?", "একটি কলামে কিছু মান নেই। কী করবেন, তা কীভাবে ঠিক করেন?"],
      a: ["I ask what a gap means here. If I know the value from another place, such as the price list, I fill it in. If the row is useful without it, I give the gap a name, such as \"Unknown\" for the area. If the row is useless, I leave it out and count it. I don't write 0, because 0 claims something that I don't know.", "আগে ভাবি, মানটি না থাকার অর্থ কী। অন্য কোথাও থেকে জানা গেলে, যেমন দামের তালিকা থেকে, সেটি বসাই। মানটি ছাড়াও সারিটি কাজে লাগলে ফাঁকা জায়গার একটি নাম দিই, যেমন এলাকার জন্য \"Unknown\"। সারিটি একেবারে অচল হলে বাদ দিই এবং কয়টি বাদ গেল গুনে রাখি। শূন্য বসাই না, কারণ তাতে এমন কিছু দাবি করা হয় যা আমি জানি না।"],
    },
    {
      q: ["Why do whole numbers become decimals when one value is missing?", "একটি মান না থাকলেই পূর্ণ সংখ্যা দশমিক হয়ে যায় কেন?"],
      a: ["The type `int64` has no way to store a gap. `NaN` belongs to the decimal numbers, so pandas changes the whole column to `float64`, and 2 becomes 2.0. If I need whole numbers and gaps, I use `Int64` with a capital I. It marks a gap as `<NA>`. This also keeps very large numbers exact, which `float64` can't do.", "`int64`-এ ফাঁকা মান রাখার কোনো উপায় নেই। `NaN` দশমিক সংখ্যার জগতের জিনিস, তাই pandas পুরো কলামকে `float64` বানায়, আর ২ হয়ে যায় ২.০। পূর্ণ সংখ্যার সঙ্গে ফাঁকা মানও রাখতে হলে নিই `Int64`, বড় হাতের I দিয়ে। সেখানে ফাঁকা জায়গায় দেখা যায় `<NA>`। এতে খুব বড় সংখ্যাও নিখুঁত থাকে, `float64`-এ যা সব সময় থাকে না।"],
    },
  ],
  "group-by": [
    {
      q: ["Explain with an example what `groupby` does.", "উদাহরণ দিয়ে `groupby`-এর কাজ বুঝিয়ে বলুন।"],
      a: ["It splits the rows into groups, calculates something for each group and combines the results. For the report, I group the sales by month. `agg` then gives me the number of orders, the number of different customers, the total and the average, each under a name that I choose. The months become the index. With `as_index=False`, they stay an ordinary column.", "`groupby` সারিগুলোকে দলে ভাগ করে, প্রতিটি দলের হিসাব করে এবং ফলাফলগুলো একসঙ্গে জোড়া দেয়। প্রতিবেদনের জন্য আমি বিক্রিকে মাস ধরে ভাগ করি। এরপর `agg` দেয় অর্ডারের সংখ্যা, আলাদা ক্রেতার সংখ্যা, মোট বিক্রি ও গড়, প্রতিটি আমার দেওয়া নামে। মাসগুলো হয়ে যায় Index। `as_index=False` দিলে সেগুলো সাধারণ কলামই থাকে।"],
    },
    {
      q: ["When do you use `transform` instead of `agg`?", "কখন `agg`-এর বদলে `transform` ব্যবহার করেন?"],
      a: ["`agg` leaves one row for each group. `transform` returns a value for every row of the old table, so I can put it beside the orders as a new column. I use it to compare a row with its group, for example to work out one order's share of the month's sales. With `agg`, I would have to merge the totals back into the table first.", "`agg` প্রতিটি দলের জন্য একটি সারি রাখে। `transform` পুরোনো টেবিলের প্রতিটি সারির জন্য একটি মান দেয়, তাই নতুন কলাম হিসেবে সেটি অর্ডারের পাশে বসানো যায়। একটি সারিকে তার দলের সঙ্গে তুলনা করতে এটি লাগে, যেমন মাসের মোট বিক্রিতে একটি অর্ডারের ভাগ কত। `agg` নিলে আগে `merge` দিয়ে যোগফলগুলো আবার টেবিলে আনতে হতো।"],
    },
  ],
  "merging-tables": [
    {
      q: ["Which kinds of `merge` do you know, and which one do you use most?", "কোন কোন ধরনের `merge` জানেন, আর কোনটি বেশি ব্যবহার করেন?"],
      a: ["`\"inner\"` keeps only keys that are in both tables, `\"left\"` keeps every row of the left table, and `\"outer\"` keeps everything. `\"left_anti\"` gives the rows without a partner. I mostly use `\"left\"`, with the orders on the left. Then no order disappears if its product is missing in the list. Afterwards, I look for gaps in the new columns.", "`\"inner\"` রাখে শুধু সেসব Key, যেগুলো দুটি টেবিলেই আছে। `\"left\"` বাঁ দিকের সব সারি রাখে, আর `\"outer\"` রাখে সবকিছু। যেসব সারির জোড়া নেই, সেগুলো দেয় `\"left_anti\"`। আমি বেশি নিই `\"left\"`, আর অর্ডারগুলো রাখি বাঁ দিকে। তাহলে তালিকায় কোনো পণ্য না থাকলেও অর্ডারটি হারায় না। এরপর দেখি, নতুন কলামে কোনো মান ফাঁকা আছে কি না।"],
    },
    {
      q: ["After a merge, your table has more rows than before. What happened, and how do you prevent it?", "`merge`-এর পর টেবিলে সারি বেড়ে গেছে। কী ঘটেছে, আর এটি কীভাবে ঠেকান?"],
      a: ["A key appears more than once in the right table. If a product is listed twice, each of its orders gets two rows, and the sales are counted twice. Nothing looks wrong, so I pass `validate=\"many_to_one\"`, and pandas raises a `MergeError`. Then I find the doubled codes with `duplicated()` and ask which line is right before I delete one.", "ডান দিকের টেবিলে কোনো Key একাধিকবার আছে। একটি পণ্য দুবার লেখা থাকলে তার প্রতিটি অর্ডারের দুটি সারি হয়, বিক্রিও গোনা হয় দুবার। দেখে কিছু বোঝা যায় না, তাই `validate=\"many_to_one\"` দিই। তখন pandas `MergeError` দিয়ে থেমে যায়। এরপর `duplicated()` দিয়ে কোডগুলো খুঁজি, আর কোন লাইনটি ঠিক তা জেনে অন্যটি মুছি।"],
    },
  ],
  "dates-and-times": [
    {
      q: ["Why do you always give `to_datetime` a format?", "`to_datetime`-এ সব সময় `format` দেন কেন?"],
      a: ["A text such as 05/10/2026 can mean 5 October or 10 May. Without a format, pandas takes the month first, and I get wrong months without an error. With `format=\"%d/%m/%Y\"`, there is only one reading, and a date that doesn't fit is reported. If a list has two styles, I read it twice with `errors=\"coerce\"` and put the results together with `fillna`.", "05/10/2026 মানে ৫ অক্টোবর হতে পারে, আবার ১০ মে-ও হতে পারে। `format` না দিলে pandas প্রথম সংখ্যাটিকে মাস ধরে নেয়, আর কোনো ত্রুটি ছাড়াই ভুল মাস আসে। `format=\"%d/%m/%Y\"` দিলে অর্থ একটিই থাকে, আর তারিখ না মিললে ত্রুটি দেখা যায়। তালিকায় দুই রকম লেখা থাকলে `errors=\"coerce\"` দিয়ে দুবার পড়ি, তারপর `fillna` দিয়ে ফল দুটি একসঙ্গে করি।"],
    },
    {
      q: ["What is the difference between `resample` and `groupby`?", "`resample` ও `groupby`-এর মধ্যে পার্থক্য কী?"],
      a: ["Both make groups. `groupby` uses the values in the table, so a day without an order is missing in the result. `resample` goes through the calendar, and such a day appears with a total of 0. A short code sets the size of the groups: `\"D\"` is a day, `\"W\"` a week and `\"ME\"` a month, named after its last day. `resample` needs a real date column.", "দুটিই দল বানায়। `groupby` শুধু টেবিলের মানগুলো দেখে, তাই যেদিন কোনো অর্ডার নেই, ফলাফলে সেই দিনও থাকে না। `resample` ক্যালেন্ডার ধরে এগোয়, তাই দিনটি ০ নিয়ে থেকে যায়। দল কত বড় হবে, ছোট একটি কোড তা বলে দেয়: `\"D\"` দিন, `\"W\"` সপ্তাহ আর `\"ME\"` মাস, যার নাম হয় মাসের শেষ তারিখ দিয়ে। `resample`-এর জন্য আসল তারিখের কলাম লাগে।"],
    },
  ],
  "text-columns": [
    {
      q: ["How do you turn texts such as \"৳1,250\" and \"850.00\" into numbers?", "\"৳1,250\" ও \"850.00\"-এর মতো লেখাকে কীভাবে সংখ্যা বানান?"],
      a: ["I do it in three steps. First, `.str.replace(\",\", \"\")` removes the commas. Then `.str.extract` takes out the number with a regular expression, so the ৳ sign or a word such as \"pcs\" doesn't matter. At the end, `pd.to_numeric` makes real numbers. A text without digits becomes a gap. I count these gaps, because each one is a value that I couldn't read.", "তিন ধাপে করি। আগে `.str.replace(\",\", \"\")` দিয়ে কমা সরাই। এরপর `.str.extract` একটি Regular Expression দিয়ে শুধু সংখ্যাটি বের করে আনে, তাই ৳ চিহ্ন বা \"pcs\" থাকলেও সমস্যা হয় না। শেষে `pd.to_numeric` সেটিকে আসল সংখ্যা বানায়। যে লেখায় কোনো অঙ্ক নেই, সেটি ফাঁকা হয়ে যায়। এমন ফাঁকা জায়গা গুনে রাখি, কারণ প্রতিটির অর্থ একটি মান পড়া যায়নি।"],
    },
    {
      q: ["What is the difference between `replace` and `str.replace`?", "`replace` ও `str.replace`-এর মধ্যে পার্থক্য কী?"],
      a: ["`replace` compares the whole value. I use it to change one name into another, such as \"Barisal\" to \"Barishal\", and a dictionary holds many such pairs. `str.replace` looks inside each text and changes a part of it, such as the comma in a price. If I mix them up, there is no error. `replace(\",\", \"\")` finds no value that is only a comma and changes nothing.", "`replace` পুরো মানটি মেলায়। এক নামের জায়গায় আরেক নাম বসাতে এটি নিই, যেমন \"Barisal\"-এর বদলে \"Barishal\"। এমন অনেক জোড়া একটি Dict-এ রাখা যায়। `str.replace` প্রতিটি লেখার ভেতরে খোঁজে এবং একটি অংশ বদলায়, যেমন দামের কমা। দুটি গুলিয়ে ফেললে কোনো ত্রুটি আসে না। `replace(\",\", \"\")` শুধু একটি কমা দিয়ে লেখা কোনো মান খুঁজে পায় না, তাই কিছুই বদলায় না।"],
    },
  ],
  "pivot-and-melt": [
    {
      q: ["What do long and wide mean, and when do you use which?", "Long ও Wide টেবিল বলতে কী বোঝায়, আর কখন কোনটি ব্যবহার করেন?"],
      a: ["In a long table, each value has its own row: category, month, sales. In a wide one, the months are columns, and each category has one row. I work with the long shape, because `groupby` and `merge` need the month as a column. At the end, I make the wide shape for people to read. `pivot_table` goes one way, and `melt` goes back.", "Long টেবিলে প্রতিটি মানের নিজের একটি সারি থাকে: বিভাগ, মাস, বিক্রি। Wide টেবিলে মাসগুলো কলাম হয়ে যায়, আর প্রতিটি বিভাগের সারি থাকে একটি। কাজের সময় Long রাখি, কারণ `groupby` ও `merge`-এ মাসকে একটি কলামে পাওয়া দরকার। শেষে মানুষের পড়ার জন্য Wide বানাই। `pivot_table` এক দিকে নিয়ে যায়, আর `melt` ফিরিয়ে আনে।"],
    },
    {
      q: ["What is the difference between `pivot` and `pivot_table`?", "`pivot` ও `pivot_table`-এর মধ্যে পার্থক্য কী?"],
      a: ["Both make a wide table. `pivot` only moves values, so each place may have one value, and two orders in the same category and month raise an error. `pivot_table` combines such values with `aggfunc`. If I don't set it, I get averages and not totals, so I always write it down. `fill_value=0` fills the places without a sale.", "দুটিই Wide টেবিল বানায়। `pivot` শুধু মানগুলোর জায়গা বদলায়, তাই এক ঘরে একটির বেশি মান থাকতে পারে না। একই বিভাগ ও মাসে দুটি অর্ডার পড়লে ত্রুটি হয়। `pivot_table` এমন মানগুলোকে `aggfunc` দিয়ে একটি মানে আনে। এটি না দিলে যোগফল নয়, গড় আসে, তাই সব সময় লিখে দিই। যে ঘরে বিক্রি নেই, `fill_value=0` সেখানে শূন্য বসায়।"],
    },
  ],
  "cleaning-data": [
    {
      q: ["How do you clean a messy list?", "অগোছালো একটি তালিকা কীভাবে পরিষ্কার করেন?"],
      a: ["First, I look at it and count gaps and spellings. I read everything as text and tidy the texts, because all later steps depend on them. Then I turn them into numbers and dates, remove duplicates and fill gaps where I know the answer. Rows that can't be right go into their own list, with the reason. All of this is code, and the raw files stay as they are.", "আগে তালিকাটি দেখি, ফাঁকা মান আর নানা বানান গুনি। সবকিছু লেখা হিসেবে পড়ে লেখাগুলো গুছিয়ে নিই, কারণ পরের সব ধাপ এর ওপর নির্ভর করে। এরপর সেগুলোকে সংখ্যা ও তারিখ বানাই, দুবার থাকা অর্ডার একবার রাখি, আর উত্তর জানা থাকলে ফাঁকা মান বসাই। যে সারি ঠিক হতে পারে না, তা কারণসহ আলাদা তালিকায় যায়। সব কাজ হয় কোডে, মূল ফাইলে হাত দিই না।"],
    },
    {
      q: ["Why don't you delete rows that look wrong?", "যে সারি দেখে ভুল মনে হয়, সেটি মুছে দেন না কেন?"],
      a: ["Because I don't know what is true. 200 mugs can be a typing mistake, but a hotel may also have ordered them. If the program deletes the row silently, the total may be too small, and nobody finds out why. So I save such rows in a separate list with the reason. Somebody from the shop checks them, and the report says how many there are.", "কারণ আসল ঘটনা আমি জানি না। ২০০টি মগ লেখার ভুল হতে পারে, আবার কোনো হোটেলও অর্ডার দিয়ে থাকতে পারে। প্রোগ্রাম চুপচাপ সারিটি মুছে দিলে মোট বিক্রি কম দেখাতে পারে, আর তার কারণ কেউ জানতে পারে না। তাই এমন সারি কারণসহ আলাদা তালিকায় রাখি। দোকানের কেউ সেগুলো দেখে নেন, আর কয়টি আছে তা প্রতিবেদনে লেখা থাকে।"],
    },
  ],
  plotting: [
    {
      q: ["How do you choose the right chart?", "কোন চার্ট মানাবে, তা কীভাবে ঠিক করেন?"],
      a: ["I start with the question. For a change over time, I draw a line. To compare categories, I use bars that are sorted by size and start at zero. A histogram shows how one number is spread, and points show whether two numbers belong together. Then I add a title and the unit. If there are only three or four numbers, a small table is often better.", "শুরু করি প্রশ্নটি দিয়ে। সময়ের সঙ্গে কী বদলেছে তা দেখাতে আঁকি রেখা। কয়েকটি বিভাগের তুলনায় নিই স্তম্ভ, বড় থেকে ছোট সাজিয়ে আর শূন্য থেকে শুরু করে। একটি সংখ্যার মানগুলো কেমন ছড়ানো, তা দেখায় Histogram। দুটি সংখ্যার মধ্যে সম্পর্ক আছে কি না, তা বোঝা যায় বিন্দুতে। এরপর শিরোনাম ও একক লিখি। সংখ্যা মাত্র তিন-চারটি হলে অনেক সময় ছোট একটি ছকই ভালো।"],
    },
    {
      q: ["What do pandas and matplotlib each do when you draw a chart?", "চার্ট আঁকার সময় pandas কী করে, আর matplotlib কী করে?"],
      a: ["pandas prepares the numbers. I group or pivot the sales until the index is the horizontal axis and each column is one line or one colour. `.plot` then calls matplotlib, which draws the picture. I create the figure and the axes with `plt.subplots()` and pass `ax=axes`, so that I can add a title and a unit. `savefig` writes the picture into a file.", "pandas সংখ্যাগুলো তৈরি করে দেয়। `groupby` বা `pivot_table` দিয়ে এমন টেবিল বানাই, যার Index বসে নিচের অক্ষে, আর প্রতিটি কলাম হয় একটি রেখা বা একটি রং। এরপর `.plot` ডাকে matplotlib-কে, আর ছবিটি আঁকে সে-ই। `plt.subplots()` দিয়ে Figure ও Axes বানিয়ে `ax=axes` দিই, যাতে শিরোনাম ও একক যোগ করা যায়। `savefig` ছবিটি ফাইলে রাখে।"],
    },
  ],
  "window-functions": [
    {
      q: ["How is a window function different from `groupby` with `sum`?", "`groupby`-এর সঙ্গে `sum` আর Window Function-এর মধ্যে পার্থক্য কী?"],
      a: ["`groupby` with `sum` makes one row out of each group. A window function keeps every row and adds something from the rows around it: the average of the last seven days, the total so far or the change since yesterday. I use it to see a trend. Single days jump up and down, but an average of seven days shows the direction. The rows must be sorted first.", "`groupby`-এর সঙ্গে `sum` দিলে প্রতিটি দল থেকে একটি সারি হয়। Window Function-এ সব সারি থেকে যায়, আর পাশে বসে আশপাশের সারি থেকে করা হিসাব: গত সাত দিনের গড়, এ পর্যন্ত মোট, বা আগের দিনের তুলনায় পরিবর্তন। বিক্রি কোন দিকে যাচ্ছে, তা বুঝতে এটি লাগে। একেক দিনের বিক্রি ওঠানামা করে, কিন্তু সাত দিনের গড়ে দিকটি বোঝা যায়। আগে সারিগুলো সাজিয়ে নিতে হয়।"],
    },
    {
      q: ["How do you find the days between two orders of the same customer?", "একই ক্রেতার দুটি অর্ডারের মাঝে কত দিন, তা কীভাবে বের করেন?"],
      a: ["I sort the orders by date and write `orders.groupby(\"customer\")[\"ordered_on\"].diff().dt.days`. `diff` compares each row with the previous one, and `groupby` makes sure that the previous one belongs to the same customer. The first order of each customer has nothing before it, so there is a gap. The median of the result tells me when customers usually come back.", "অর্ডারগুলো তারিখ অনুযায়ী সাজিয়ে লিখি `orders.groupby(\"customer\")[\"ordered_on\"].diff().dt.days`। `diff` প্রতিটি সারিকে আগেরটির সঙ্গে মেলায়, আর `groupby` থাকায় আগেরটি সব সময় একই ক্রেতার হয়। প্রতিটি ক্রেতার প্রথম অর্ডারের আগে কিছু নেই, তাই সেখানে মান ফাঁকা থাকে। ফলাফলের Median দেখে বুঝি, ক্রেতারা সাধারণত কত দিন পরে আবার আসেন।"],
    },
  ],
  "method-chaining": [
    {
      q: ["What are the advantages and disadvantages of method chaining?", "Method Chaining-এর সুবিধা ও অসুবিধা কী?"],
      a: ["I can read the steps from top to bottom, and I don't need names such as `orders2`, which are easy to mix up. The first table never changes. On the other hand, I can't see what happens in the middle. So I run the chain only up to a certain line, or I add a `pipe` that prints the shape. Very long chains I split into functions.", "ধাপগুলো ওপর থেকে নিচে পড়া যায়, আর `orders2`-এর মতো নাম লাগে না, যেগুলো সহজেই গুলিয়ে যায়। শুরুর টেবিলটিও বদলায় না। অসুবিধা হলো, মাঝখানে কী ঘটছে তা দেখা যায় না। তাই নির্দিষ্ট একটি লাইন পর্যন্ত চালিয়ে দেখি, অথবা এমন একটি `pipe` যোগ করি যা `shape` দেখায়। ধাপ খুব বেশি হয়ে গেলে কয়েকটি Function-এ ভাগ করে নিই।"],
    },
    {
      q: ["What does `pd.col` do, and what did people write before?", "`pd.col` কী করে, আর আগে এর জায়গায় কী লেখা হতো?"],
      a: ["`pd.col(\"amount\")` stands for a column of the table that this step receives. I need it because a table in the middle of a chain has no name. Before pandas 3.0, people wrote `lambda table: table[\"amount\"]`, which still works. If I write `sales[\"amount\"]` instead, I get the column of the first table. Its values may be old, and pandas doesn't warn me.", "এই ধাপে যে টেবিল এসে পৌঁছায়, `pd.col(\"amount\")` তার `amount` কলামকে বোঝায়। মাঝপথে টেবিলের কোনো নাম থাকে না, তাই এটি লাগে। pandas 3.0-এর আগে লেখা হতো `lambda table: table[\"amount\"]`, যা এখনো চলে। এর বদলে `sales[\"amount\"]` লিখলে আসে শুরুর টেবিলের কলাম। তার মান পুরোনো হতে পারে, অথচ pandas কোনো সতর্কবার্তা দেয় না।"],
    },
  ],
  "copy-on-write": [
    {
      q: ["What does Copy-on-Write mean in pandas 3?", "pandas 3-এ Copy-on-Write বলতে কী বোঝায়?"],
      a: ["Every result behaves like a copy. If I take a part of a table and change it, the first table stays the same. pandas doesn't copy at once, though. Both share the memory until one of them changes, so the rule is safe and still fast. In older versions, the first table sometimes changed as well. That is where the `SettingWithCopyWarning` came from.", "প্রতিটি ফলাফল কপির মতো আচরণ করে। টেবিলের একটি অংশ নিয়ে বদলালে মূল টেবিল একই থাকে। তবে pandas সঙ্গে সঙ্গে কপি করে না। কোনো একটি না বদলানো পর্যন্ত দুটিই একই মেমোরি ব্যবহার করে, তাই নিয়মটি নিরাপদ, আবার দ্রুতও। আগের সংস্করণে মূল টেবিলও কখনো কখনো বদলে যেত। `SettingWithCopyWarning` নামের সতর্কবার্তাটি আসত সে কারণেই।"],
    },
    {
      q: ["What is chained assignment, and what do you write instead?", "Chained Assignment কী, আর তার বদলে কী লেখেন?"],
      a: ["It means changing a table in two steps, such as `sales[mask][\"amount\"] = 0`. The first pair of brackets gives a new table, and the zeros go into that one and are lost. pandas warns with a `ChainedAssignmentError`. I write `sales.loc[mask, \"amount\"] = 0`, which does it in one step. `inplace=True` on a single column has the same problem.", "এর অর্থ একটি টেবিলকে দুই ধাপে বদলানোর চেষ্টা, যেমন `sales[mask][\"amount\"] = 0`। প্রথম বন্ধনী নতুন একটি টেবিল দেয়, শূন্যগুলো বসে সেটিতে, তারপর হারিয়ে যায়। pandas তখন `ChainedAssignmentError` দিয়ে সতর্ক করে। আমি লিখি `sales.loc[mask, \"amount\"] = 0`, কাজটি তখন এক ধাপেই হয়। একটি কলামের ওপর `inplace=True` লিখলেও একই সমস্যা।"],
    },
  ],
  "large-files-and-types": [
    {
      q: ["A file doesn't fit into memory. What can you do?", "একটি ফাইল মেমোরিতে ধরছে না। কী কী করা যায়?"],
      a: ["First, I read only the columns that I need, with `usecols`, and give them smaller types. Texts that repeat become `category`. If that isn't enough, I read the file in parts with `chunksize` and add up the results. Data that I need often goes into a Parquet file, which is smaller and can be read column by column. If it keeps growing, I use a database.", "আগে `usecols` দিয়ে শুধু দরকারি কলামগুলো পড়ি আর সেগুলোকে ছোট Type দিই। যে লেখা বারবার আসে, সেটিকে `category` বানাই। তাতেও না হলে `chunksize` দিয়ে অংশে অংশে পড়ি এবং ফলাফলগুলো যোগ করি। যে তথ্য প্রায়ই লাগে, তা Parquet ফাইলে রাখি। সেটি ছোট, আর সেখান থেকে শুধু দরকারি কলামটি পড়া যায়। তথ্য বাড়তেই থাকলে ডেটাবেস ব্যবহার করি।"],
    },
    {
      q: ["What is the risk of small number types?", "ছোট সংখ্যার Type ব্যবহারে ঝুঁকি কোথায়?"],
      a: ["Each type has a largest value, 127 for `int8`. A quantity of 3 fits, but 3 times 50 doesn't, and the result becomes −106 without an error. So I choose a type with room for my results, not only for the values in the file. `sum` changes to `int64` by itself, but a multiplication doesn't. There, I write `astype(\"int64\")` first.", "প্রতিটি Type-এর একটি সর্বোচ্চ মান আছে, `int8`-এর বেলায় ১২৭। ৩ তাতে ধরে, কিন্তু ৩ × ৫০ ধরে না, আর ফল হয় −১০৬। কোনো ত্রুটিও দেখা যায় না। তাই শুধু ফাইলের মান নয়, ফলাফলের কথাও ভেবে Type বাছি। `sum` নিজেই `int64`-এ চলে যায়, কিন্তু গুণের বেলায় তা হয় না। সেখানে আগে `astype(\"int64\")` লিখি।"],
    },
  ],
  "testing-data": [
    {
      q: ["What is the difference between testing your code and checking your data?", "কোড পরীক্ষা করা ও তথ্য যাচাই করার মধ্যে পার্থক্য কী?"],
      a: ["A test uses a small table that I made myself, so I know the right answer. I run it when I change the code. A check of the data runs every time, with the real lists, because they bring mistakes that I haven't thought of: a doubled order, a missing price, a quantity of 200. The code can be right and the report still wrong, so I need both.", "পরীক্ষায় থাকে নিজের বানানো ছোট একটি টেবিল, তাই ঠিক উত্তরটি আগে থেকেই জানা। কোড বদলালে সেটি চালাই। আর তথ্য যাচাই চলে প্রতিবার, আসল তালিকা নিয়ে। কারণ সেখানে এমন ভুল আসে যা আগে ভাবিনি: একই অর্ডার দুবার, দাম লেখা নেই, পরিমাণ ২০০। কোড ঠিক থাকলেও প্রতিবেদন ভুল হতে পারে, তাই দুটিই দরকার।"],
    },
    {
      q: ["Which rules do you check before you trust a report?", "প্রতিবেদনে ভরসা করার আগে কোন কোন নিয়ম মিলিয়ে দেখেন?"],
      a: ["No order number may appear twice. The columns that I calculate with may have no gaps, and quantities must be in a sensible range. A merge must not change the number of rows. I also compare one total with a number that I know from another place. If a rule is broken, the program stops with a message, because a wrong report is worse than none.", "একই অর্ডার নম্বর দুবার থাকা চলবে না। যেসব কলাম দিয়ে হিসাব হয়, সেগুলোতে ফাঁকা মান থাকবে না, আর পরিমাণ বিশ্বাসযোগ্য সীমার মধ্যে থাকবে। `merge`-এর পর সারির সংখ্যা বদলানো চলবে না। একটি যোগফল অন্য কোথাও থেকে জানা সংখ্যার সঙ্গেও মেলাই। নিয়ম না মিললে প্রোগ্রাম বার্তা দিয়ে থেমে যায়, কারণ ভুল প্রতিবেদনের চেয়ে প্রতিবেদন না থাকা ভালো।"],
    },
  ],
};
