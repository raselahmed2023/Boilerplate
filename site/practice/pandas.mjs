export default {
  "series-and-dataframe": [
    {
      q: ["What does `orders[\"area\"]` give you?", "`orders[\"area\"]` লিখলে কী পাওয়া যায়?"],
      a: [["A Series with its index", "Index-সহ একটি Series"], ["A plain list of texts", "সাধারণ একটি List"], ["A table with one column", "এক কলামের একটি টেবিল"]],
      why: ["One pair of brackets gives the column itself. Two pairs, `orders[[\"area\"]]`, give a table with one column.", "এক জোড়া বন্ধনী দিলে কলামটিই পাওয়া যায়। দুই জোড়া দিলে, অর্থাৎ `orders[[\"area\"]]` লিখলে, আসে এক কলামের একটি টেবিল।"],
    },
    {
      q: ["The column `quantity` contains the texts \"1\" and \"2\". What does `orders[\"quantity\"] * 2` give?", "`quantity` কলামে \"1\" ও \"2\" আছে লেখা হিসেবে। `orders[\"quantity\"] * 2` কী দেবে?"],
      a: ["`11`, `22`", "`2`, `4`", ["A `TypeError`", "একটি `TypeError`"]],
      why: ["pandas repeats texts. Look at `dtypes` first, and turn the column into numbers.", "লেখাকে গুণ করলে pandas সেটি বারবার লেখে। আগে `dtypes` দেখুন এবং কলামটিকে সংখ্যা বানিয়ে নিন।"],
    },
    {
      q: ["`sold = pd.Series([5, 1], index=[\"mug\", \"rug\"])` and `returned = pd.Series([1, 2], index=[\"rug\", \"mug\"])`. What does `sold - returned` show for `mug`?", "`sold = pd.Series([5, 1], index=[\"mug\", \"rug\"])` আর `returned = pd.Series([1, 2], index=[\"rug\", \"mug\"])`। `sold - returned` লিখলে `mug`-এর পাশে কত দেখাবে?"],
      a: ["`3`", "`4`", "`NaN`"],
      why: ["pandas matches the labels, so it's 5 − 2. By position, it would be 5 − 1.", "pandas মান মেলায় Label দেখে, তাই হিসাবটি ৫ − ২। অবস্থান দেখে মেলালে হতো ৫ − ১।"],
    },
  ],
  "reading-files": [
    {
      q: ["The product code `007` becomes 7 when you read the file. How do you prevent that?", "ফাইল পড়ার পর পণ্যের কোড `007` হয়ে যাচ্ছে ৭। কীভাবে ঠেকাবেন?"],
      a: ["`dtype={\"code\": \"str\"}`", "`index_col=\"code\"`", "`encoding=\"utf-8-sig\"`"],
      why: ["pandas sees only digits and takes the code for a number. With `dtype`, you decide the type yourself.", "শুধু অঙ্ক দেখে pandas কোডটিকে সংখ্যা ধরে নেয়। `dtype` দিয়ে ধরনটি আপনি নিজে ঠিক করে দেন।"],
    },
    {
      q: ["You read a file that you saved yourself, and there is a new column `Unnamed: 0`. What happened?", "নিজের সংরক্ষণ করা ফাইল আবার পড়লেন। এখন সেখানে `Unnamed: 0` নামে একটি বাড়তি কলাম। কী হয়েছিল?"],
      a: [["The index was saved as well", "সঙ্গে Index-ও সংরক্ষণ হয়েছিল"], ["The first line was empty", "প্রথম লাইনটি ফাঁকা ছিল"], ["Two columns had the same name", "দুটি কলামের নাম এক ছিল"]],
      why: ["Write `to_csv(\"orders.csv\", index=False)`, unless you need the index in the file.", "ফাইলে Index-এর দরকার না থাকলে লিখুন `to_csv(\"orders.csv\", index=False)`।"],
    },
    {
      q: ["Three monthly lists have the same columns. Which function puts them one below the other?", "তিন মাসের তিনটি তালিকার কলামগুলো একই। কোন Function এগুলোকে একটির নিচে আরেকটি বসায়?"],
      a: ["`pd.concat`", "`pd.merge`", "`pd.melt`"],
      why: ["`concat` adds rows. `merge` puts tables side by side with the help of a key.", "`concat` সারি যোগ করে। আর `merge` কোনো একটি Key মিলিয়ে টেবিলগুলোকে পাশাপাশি বসায়।"],
    },
  ],
  "selecting-data": [
    {
      q: ["The index of `products` is `RUG-01`, `LMP-01`, `MUG-01`, `BAG-01`. How many rows does `products.loc[\"LMP-01\":\"BAG-01\"]` give?", "`products`-এর Index হলো `RUG-01`, `LMP-01`, `MUG-01`, `BAG-01`। `products.loc[\"LMP-01\":\"BAG-01\"]` লিখলে কয়টি সারি পাওয়া যাবে?"],
      a: [["3", "৩টি"], ["2", "২টি"], ["4", "৪টি"]],
      why: ["With `loc`, the end is included. `products.iloc[1:3]` would give only two rows.", "`loc`-এ শেষের Label-টিও থাকে। `products.iloc[1:3]` লিখলে পেতেন মাত্র দুটি সারি।"],
    },
    {
      q: ["You sorted `orders` by amount. How do you get the row that is now at the top?", "`orders`-কে টাকার অঙ্ক অনুযায়ী সাজালেন। এখন যে সারিটি সবার ওপরে, সেটি কীভাবে পাবেন?"],
      a: ["`orders.iloc[0]`", "`orders.loc[0]`", "`orders[0]`"],
      why: ["Rows keep their labels, so `loc[0]` finds the row that was first before. `orders[0]` looks for a column.", "সাজানোর পরও সারির Label বদলায় না। তাই `loc[0]` দেয় আগে যেটি প্রথম ছিল সেটি। আর `orders[0]` খোঁজে একটি কলাম।"],
    },
    {
      q: ["What does `orders[[\"area\", \"status\"]]` give?", "`orders[[\"area\", \"status\"]]` কী দেয়?"],
      a: [["A table with two columns", "দুই কলামের একটি টেবিল"], ["The status of the row `area`", "`area` নামের সারির `status`"], ["Two separate Series", "আলাদা দুটি Series"]],
      why: ["The inner brackets are a list of column names. For one row and one column, write `loc[row, column]`.", "ভেতরের বন্ধনীটি কলামের নামের একটি List। একটি সারি ও একটি কলামের মান চাইলে লিখুন `loc[row, column]`।"],
    },
  ],
  "filtering-rows": [
    {
      q: ["`a = orders[\"status\"] == \"delivered\"` and `b = orders[\"area\"] == \"Dhaka\"`. Which line gives the delivered orders from Dhaka?", "`a = orders[\"status\"] == \"delivered\"` আর `b = orders[\"area\"] == \"Dhaka\"`। ঢাকায় পৌঁছানো অর্ডারগুলো কোন লাইনে পাওয়া যায়?"],
      a: ["`orders[a & b]`", "`orders[a and b]`", "`orders[a, b]`"],
      why: ["`and` needs a single yes or no, but a mask has one for each row.", "`and`-এর লাগে একটিমাত্র হ্যাঁ বা না, অথচ Mask-এ প্রতিটি সারির জন্য আলাদা উত্তর থাকে।"],
    },
    {
      q: ["What does `(orders[\"area\"] == \"Dhaka\").sum()` tell you?", "`(orders[\"area\"] == \"Dhaka\").sum()` থেকে কী জানা যায়?"],
      a: [["How many orders are from Dhaka", "ঢাকার অর্ডার কয়টি"], ["How much money Dhaka brought in", "ঢাকা থেকে কত টাকা এসেছে"], ["How many orders there are in total", "সব মিলিয়ে অর্ডার কয়টি"]],
      why: ["`True` counts as 1 and `False` as 0, so the sum counts the matching rows.", "`True` গোনা হয় ১ হিসেবে আর `False` ০ হিসেবে, তাই যোগফল হলো মিলে যাওয়া সারির সংখ্যা।"],
    },
    {
      q: ["`area` is the column `orders[\"area\"]`. Which mask finds the orders from Sylhet and from Khulna?", "`area` হলো `orders[\"area\"]` কলামটি। সিলেট ও খুলনা দুই জায়গার অর্ডারই খুঁজে পেতে কোন Mask লাগবে?"],
      a: ["`area.isin([\"Sylhet\", \"Khulna\"])`", "`area == [\"Sylhet\", \"Khulna\"]`", "`area == \"Sylhet\" or \"Khulna\"`"],
      why: ["`isin` compares each value with the whole list. `==` with a list compares row by row, and `or` needs a single answer.", "`isin` প্রতিটি মান পুরো তালিকার সঙ্গে মেলায়। তালিকার সঙ্গে `==` লিখলে তুলনা হয় সারি ধরে ধরে, আর `or`-এর লাগে একটিমাত্র উত্তর।"],
    },
  ],
  "new-columns": [
    {
      q: ["`amount` is a column. Orders from ৳3,000 on should be \"large\", all others \"small\". Which line works?", "`amount` একটি কলাম। ৳৩,০০০ বা তার বেশি টাকার অর্ডার হবে \"large\", বাকি সব \"small\"। কোন লাইনটি কাজ করবে?"],
      a: ["`np.where(amount >= 3000, \"large\", \"small\")`", "`\"large\" if amount >= 3000 else \"small\"`", "`amount.map({3000: \"large\", 0: \"small\"})`"],
      why: ["`np.where` chooses for each row. A normal `if` needs a single answer and raises an error here.", "`np.where` প্রতিটি সারির জন্য আলাদা করে বেছে নেয়। সাধারণ `if`-এর লাগে একটিমাত্র উত্তর, তাই এখানে ত্রুটি হয়।"],
    },
    {
      q: ["In `orders.assign(amount=…, total=…)`, `total` should be the new amount plus 60. What do you write?", "`orders.assign(amount=…, total=…)`-এ `total` হবে নতুন `amount`-এর চেয়ে ৬০ বেশি। কী লিখবেন?"],
      a: ["`total=pd.col(\"amount\") + 60`", "`total=orders[\"amount\"] + 60`", "`total=\"amount\" + 60`"],
      why: ["`orders` has no such column yet. `pd.col` stands for the column of the table that is being made.", "`orders`-এ কলামটি এখনো নেই। যে টেবিলটি তৈরি হচ্ছে, `pd.col` তার কলামকে বোঝায়।"],
    },
    {
      q: ["100,000 orders need the column `amount`. Which way is the fastest?", "এক লাখ অর্ডারে `amount` কলামটি যোগ করতে হবে। সবচেয়ে দ্রুত কোনটি?"],
      a: ["`orders[\"quantity\"] * orders[\"price\"]`", "`orders.apply(multiply, axis=\"columns\")`", "`for number, row in orders.iterrows():`"],
      why: ["pandas multiplies the whole columns in compiled code. The other two call Python for each row.", "pandas পুরো কলাম গুণ করে Compiled কোডে। বাকি দুটিতে প্রতিটি সারির জন্য Python-এর কোড চলে।"],
    },
  ],
  "sorting-and-counting": [
    {
      q: ["You write `orders.sort_values(\"amount\")` and then `print(orders)`. What do you see?", "প্রথমে লিখলেন `orders.sort_values(\"amount\")`, তারপর `print(orders)`। কী দেখবেন?"],
      a: [["The old order of the rows", "সারিগুলোর আগের ক্রম"], ["The smallest amount at the top", "সবচেয়ে কম টাকার অর্ডার ওপরে"], ["The largest amount at the top", "সবচেয়ে বেশি টাকার অর্ডার ওপরে"]],
      why: ["The method returns a sorted table. Keep it: `orders = orders.sort_values(\"amount\")`.", "Method-টি সাজানো একটি টেবিল ফেরত দেয়। সেটি রেখে দিন: `orders = orders.sort_values(\"amount\")`।"],
    },
    {
      q: ["`area` is a column with gaps. Which line counts the orders of each area and also the gaps?", "`area` কলামে কিছু মান ফাঁকা। কোন লাইনে প্রতিটি এলাকার অর্ডার গোনা হয়, সঙ্গে ফাঁকা মানও?"],
      a: ["`area.value_counts(dropna=False)`", "`area.value_counts(normalize=True)`", "`area.nunique(dropna=False)`"],
      why: ["Without `dropna=False`, the gaps are left out. `nunique` only says how many different areas there are.", "`dropna=False` না দিলে ফাঁকা মান বাদ পড়ে। আর `nunique` শুধু জানায় কয়টি আলাদা এলাকা আছে।"],
    },
    {
      q: ["The amounts were read as text: \"850\", \"4800\", \"180\". In which order does `sort_values` put them?", "টাকার অঙ্কগুলো লেখা হিসেবে পড়া হয়েছে: \"850\", \"4800\", \"180\"। `sort_values` এগুলোকে কোন ক্রমে সাজাবে?"],
      a: ["`180`, `4800`, `850`", "`180`, `850`, `4800`", "`4800`, `850`, `180`"],
      why: ["Texts are compared character by character, and \"4\" comes before \"8\". Turn them into numbers first.", "লেখা তুলনা করা হয় অক্ষর ধরে ধরে, আর \"4\" আসে \"8\"-এর আগে। তাই আগে সংখ্যা বানিয়ে নিন।"],
    },
  ],
  "missing-values": [
    {
      q: ["A column holds 2, 1 and a gap. What does `mean()` give?", "একটি কলামে আছে ২, ১ ও একটি ফাঁকা মান। `mean()` কত দেবে?"],
      a: ["`1.5`", "`1.0`", "`NaN`"],
      why: ["Averages leave gaps out: 3 divided by 2. After `fillna(0)`, it would be 1.0.", "গড়ের হিসাবে ফাঁকা মান বাদ যায়: ৩ ভাগ ২। আগে `fillna(0)` করলে পাওয়া যেত ১.০।"],
    },
    {
      q: ["Since one quantity is missing, the column shows 2.0 instead of 2. Which type holds whole numbers and gaps?", "একটি পরিমাণ লেখা নেই বলে কলামে ২-এর জায়গায় দেখাচ্ছে ২.০। কোন ধরনে পূর্ণ সংখ্যা ও ফাঁকা মান দুটিই রাখা যায়?"],
      a: ["`Int64`", "`int32`", "`float64`"],
      why: ["With a capital I, the type marks a gap as `<NA>`. `float64` is what you have now.", "বড় হাতের I থাকলে ফাঁকা মান `<NA>` হিসেবে রাখা যায়। এখন যা আছে, সেটিই `float64`।"],
    },
    {
      q: ["How do you count the orders without an area?", "এলাকা লেখা নেই এমন অর্ডার কয়টি, কীভাবে গুনবেন?"],
      a: ["`orders[\"area\"].isna().sum()`", "`orders[\"area\"].isna().count()`", "`(orders[\"area\"] == None).sum()`"],
      why: ["`count` would count every row, because `False` is a value too. A comparison with `==` never finds a gap.", "`False`-ও একটি মান, তাই `count` দিলে সব সারিই গোনা হয়। আর `==` দিয়ে কখনো ফাঁকা মান খুঁজে পাওয়া যায় না।"],
    },
  ],
  "group-by": [
    {
      q: ["What does `sales.groupby(\"month\")[\"amount\"].sum()` give?", "`sales.groupby(\"month\")[\"amount\"].sum()` কী দেয়?"],
      a: [["One total for each month", "প্রতি মাসের একটি যোগফল"], ["One total for all months", "সব মাসের একটি যোগফল"], ["One total for each order", "প্রতি অর্ডারের একটি যোগফল"]],
      why: ["`groupby` splits the rows by month, and `sum` makes one number out of each group.", "`groupby` সারিগুলোকে মাস ধরে ভাগ করে, আর `sum` প্রতিটি দল থেকে একটি সংখ্যা বানায়।"],
    },
    {
      q: ["Every order needs a column with the total of its month beside it. What do you use after `groupby`?", "প্রতিটি অর্ডারের পাশে তার মাসের মোট বিক্রি লিখতে চান। `groupby`-এর পরে কী লিখবেন?"],
      a: ["`transform(\"sum\")`", "`agg(\"sum\")`", "`sum()`"],
      why: ["`transform` returns a value for each row. The other two leave one row for each month.", "`transform` প্রতিটি সারির জন্য একটি মান দেয়। বাকি দুটিতে প্রতি মাসের জন্য থাকে একটি সারি।"],
    },
    {
      q: ["All areas together make ৳140,000, but the whole table makes ৳150,000. What is the most likely reason?", "সব এলাকার বিক্রি যোগ করলে হয় ৳১,৪০,০০০, অথচ পুরো টেবিলের বিক্রি ৳১,৫০,০০০। সবচেয়ে সম্ভাব্য কারণ কোনটি?"],
      a: [["Some orders have no area", "কিছু অর্ডারে এলাকা লেখা নেই"], ["Some areas have the same total", "কিছু এলাকার যোগফল সমান"], ["Some groups were rounded down", "কিছু যোগফল কমিয়ে লেখা হয়েছে"]],
      why: ["`groupby` leaves out rows whose group is missing. With `dropna=False`, they stay.", "যে সারিতে দলের নাম ফাঁকা, `groupby` সেটি বাদ দেয়। `dropna=False` দিলে থেকে যায়।"],
    },
  ],
  "merging-tables": [
    {
      q: ["`products` has each code once. Two of 100 orders have a code that isn't in it. How many rows does `orders.merge(products, on=\"code\")` give?", "`products`-এ প্রতিটি কোড একবার আছে। ১০০টি অর্ডারের দুটিতে এমন কোড, যা সেখানে নেই। `orders.merge(products, on=\"code\")` দিলে কয়টি সারি হবে?"],
      a: [["98", "৯৮টি"], ["100", "১০০টি"], ["102", "১০২টি"]],
      why: ["Without `how`, only keys in both tables stay. `how=\"left\"` keeps all 100 orders.", "`how` না লিখলে শুধু সেই Key-গুলো থাকে, যেগুলো দুটি টেবিলেই আছে। `how=\"left\"` দিলে ১০০টি অর্ডারই থাকে।"],
    },
    {
      q: ["`orders.merge(products, how=\"left\", on=\"code\")` has more rows than `orders`. Why?", "`orders.merge(products, how=\"left\", on=\"code\")`-এর সারি `orders`-এর চেয়ে বেশি। কেন?"],
      a: [["A code is in `products` twice", "`products`-এ একটি কোড দুবার আছে"], ["A code is in `orders` twice", "`orders`-এ একটি কোড দুবার আছে"], ["A code isn't in `products`", "`products`-এ একটি কোড নেই"]],
      why: ["Each order gets a row for every match. `validate=\"many_to_one\"` finds this mistake for you.", "যতগুলো মিল পাওয়া যায়, অর্ডারটির ততগুলো সারি হয়। `validate=\"many_to_one\"` দিলে ভুলটি নিজে থেকেই ধরা পড়ে।"],
    },
    {
      q: ["You look for the products that nobody has ordered. Which `how` fits in `products.merge(orders, how=…, on=\"code\")`?", "যেসব পণ্য কেউ অর্ডার করেননি, সেগুলো খুঁজছেন। `products.merge(orders, how=…, on=\"code\")`-এ কোন `how` মানায়?"],
      a: ["`\"left_anti\"`", "`\"inner\"`", "`\"outer\"`"],
      why: ["It keeps the rows of the left table that have no partner in the right one.", "বাঁ দিকের টেবিলের যেসব সারির জোড়া ডান দিকে নেই, এটি শুধু সেগুলোই রাখে।"],
    },
  ],
  "dates-and-times": [
    {
      q: ["What does `pd.to_datetime(\"05/10/2026\")` give?", "`pd.to_datetime(\"05/10/2026\")` কোন তারিখ দেয়?"],
      a: [["10 May 2026", "১০ মে ২০২৬"], ["5 October 2026", "৫ অক্টোবর ২০২৬"], "`NaT`"],
      why: ["Without a format, pandas expects the month first. Write `format=\"%d/%m/%Y\"`.", "`format` না দিলে pandas ধরে নেয় মাস আগে লেখা। তাই `format=\"%d/%m/%Y\"` দিন।"],
    },
    {
      q: ["One date in the list is `32/10/2026`. What becomes of it with `errors=\"coerce\"`?", "তালিকার একটি তারিখ `32/10/2026`। `errors=\"coerce\"` দিলে সেটির কী হয়?"],
      a: [["It becomes `NaT`", "সেটি `NaT` হয়ে যায়"], ["It becomes 1 November", "সেটি ১ নভেম্বর হয়ে যায়"], ["It stays as a text", "সেটি লেখা হিসেবেই থাকে"]],
      why: ["The program goes on, and later you can find the gap with `isna()`.", "প্রোগ্রাম থামে না, আর পরে `isna()` দিয়ে ফাঁকা জায়গাটি খুঁজে নেওয়া যায়।"],
    },
    {
      q: ["On Friday, nobody bought anything. Which line shows this day with a 0?", "শুক্রবার কেউ কিছু কেনেননি। কোন লাইনে দিনটি ০ হিসেবে দেখা যায়?"],
      a: ["`sales.resample(\"D\", on=\"day\")[\"amount\"].sum()`", "`sales.groupby(\"day\", dropna=False)[\"amount\"].sum()`", "`sales.pivot_table(index=\"day\", values=\"amount\")`"],
      why: ["`resample` goes through every day of the calendar. The other two know only the days in the table.", "`resample` ক্যালেন্ডারের প্রতিটি দিন ধরে এগোয়। বাকি দুটি শুধু টেবিলে থাকা দিনগুলোই চেনে।"],
    },
  ],
  "text-columns": [
    {
      q: ["`price = pd.Series([\"1,250\"])`. What does `price.replace(\",\", \"\")` give?", "`price = pd.Series([\"1,250\"])`। `price.replace(\",\", \"\")` লিখলে কী পাওয়া যায়?"],
      a: ["`1,250`", "`1250`", "`1 250`"],
      why: ["`replace` compares whole values, and no value is only a comma. `price.str.replace(\",\", \"\")` looks inside the text.", "`replace` পুরো মান মেলায়, আর এখানে শুধু একটি কমা দিয়ে কোনো মান নেই। লেখার ভেতরে খোঁজে `price.str.replace(\",\", \"\")`।"],
    },
    {
      q: ["The text is \"12 pcs\". What does `.str.extract(r\"([0-9]+)\")` take out?", "লেখাটি হলো \"12 pcs\"। `.str.extract(r\"([0-9]+)\")` কোন অংশটি বের করে?"],
      a: ["`12`", "`1`", "`pcs`"],
      why: ["`[0-9]` stands for a digit, and `+` means one or more of them.", "`[0-9]` মানে একটি অঙ্ক, আর `+` মানে এমন এক বা একাধিক।"],
    },
    {
      q: ["A column contains \"dhaka \", \"Dhaka\" and \"DHAKA\". What makes all three equal?", "একটি কলামে আছে \"dhaka \", \"Dhaka\" ও \"DHAKA\"। কী করলে তিনটিই এক হয়ে যাবে?"],
      a: ["`.str.strip().str.title()`", "`.str.title()`", "`.str.replace(\"dhaka\", \"Dhaka\")`"],
      why: ["`title` alone leaves the space at the end, and \"Dhaka \" isn't the same as \"Dhaka\".", "শুধু `title` দিলে শেষের ফাঁকা জায়গাটি থেকে যায়, আর \"Dhaka \" ও \"Dhaka\" এক নয়।"],
    },
  ],
  "pivot-and-melt": [
    {
      q: ["Two orders of ৳2,400 and ৳900 belong to the same category and month. You forget `aggfunc` in `pivot_table`. What does it show there?", "৳২,৪০০ ও ৳৯০০-এর দুটি অর্ডার একই বিভাগ ও মাসের। `pivot_table`-এ `aggfunc` লিখতে ভুলে গেলেন। ওই ঘরে কত দেখাবে?"],
      a: ["`1650`", "`3300`", "`2`"],
      why: ["Without `aggfunc`, you get the average. For totals, write `aggfunc=\"sum\"`.", "`aggfunc` না দিলে গড় আসে। যোগফল চাইলে লিখুন `aggfunc=\"sum\"`।"],
    },
    {
      q: ["A table has the columns `category`, `2026-10` and `2026-11`. What does `melt(id_vars=\"category\")` make of it?", "একটি টেবিলের কলাম `category`, `2026-10` ও `2026-11`। `melt(id_vars=\"category\")` একে কী বানায়?"],
      a: [["One row for each category and month", "প্রতিটি বিভাগ ও মাসের জন্য একটি সারি"], ["One column for each category and month", "প্রতিটি বিভাগ ও মাসের জন্য একটি কলাম"], ["One total for each category and month", "প্রতিটি বিভাগ ও মাসের জন্য একটি যোগফল"]],
      why: ["The names of the month columns go into one new column, and the numbers into a second one.", "মাসের কলামগুলোর নাম যায় নতুন একটি কলামে, আর সংখ্যাগুলো যায় আরেকটিতে।"],
    },
    {
      q: ["`sales.pivot(…)` stops with \"Index contains duplicate entries\". Which method fits here?", "`sales.pivot(…)` থেমে গিয়ে বলছে \"Index contains duplicate entries\"। এখানে কোন Method মানায়?"],
      a: ["`pivot_table`", "`melt`", "`reset_index`"],
      why: ["Several values belong in one place. `pivot_table` can combine them, but `pivot` can't.", "এক ঘরে কয়েকটি মান পড়েছে। `pivot_table` সেগুলো মিলিয়ে একটি মান বানাতে পারে, `pivot` পারে না।"],
    },
  ],
  "cleaning-data": [
    {
      q: ["The list contains `\"W-1\"` and `\"W-1 \"` with a space at the end. What does `drop_duplicates(subset=\"order_id\")` do?", "তালিকায় আছে `\"W-1\"` ও `\"W-1 \"`, দ্বিতীয়টির শেষে একটি ফাঁকা জায়গা। `drop_duplicates(subset=\"order_id\")` কী করবে?"],
      a: [["It keeps both rows", "দুটি সারিই রাখবে"], ["It keeps the first row", "প্রথম সারিটি রাখবে"], ["It keeps neither row", "কোনো সারিই রাখবে না"]],
      why: ["To pandas, these are two different texts. So tidy the texts before you look for duplicates.", "pandas-এর কাছে এ দুটি আলাদা লেখা। তাই একই অর্ডার দুবার আছে কি না দেখার আগে লেখাগুলো গুছিয়ে নিন।"],
    },
    {
      q: ["Most customers buy one to six pieces, but one order says 200. What should the program do?", "বেশির ভাগ ক্রেতা এক থেকে ছয়টি জিনিস কেনেন, কিন্তু একটি অর্ডারে লেখা ২০০। প্রোগ্রামের কী করা উচিত?"],
      a: [["Put it aside with a reason", "কারণ লিখে আলাদা করে রাখা"], ["Delete it from the list", "তালিকা থেকে মুছে দেওয়া"], ["Change it to six pieces", "সংখ্যাটি বদলে ছয় করা"]],
      why: ["It may be a typing mistake or a real order. Only a person who knows the shop can find out.", "এটি লেখার ভুল হতে পারে, আবার সত্যিকারের অর্ডারও হতে পারে। দোকান যিনি চেনেন, তিনিই তা জানতে পারেন।"],
    },
    {
      q: ["Which step comes first?", "কোন কাজটি সবার আগে করবেন?"],
      a: [["Count gaps and spellings", "ফাঁকা মান ও নানা বানান গোনা"], ["Fill every gap with a value", "সব ফাঁকা জায়গায় মান বসানো"], ["Remove the rows with gaps", "ফাঁকা মান থাকা সারি মোছা"]],
      why: ["First find out what is wrong. Otherwise, you may remove rows that were useful.", "কোথায় কী ভুল, আগে তা জানা দরকার। নইলে কাজের সারিও বাদ পড়ে যেতে পারে।"],
    },
  ],
  plotting: [
    {
      q: ["You want to show how the sales changed over twelve months. Which chart fits best?", "বারো মাসে বিক্রি কীভাবে বদলেছে, তা দেখাতে চান। কোন চার্ট সবচেয়ে মানায়?"],
      a: ["`.plot.line()`", "`.plot.hist()`", "`.plot.scatter()`"],
      why: ["A line shows a change over time. A histogram shows how values are spread.", "সময়ের সঙ্গে পরিবর্তন দেখা যায় রেখায়। মানগুলো কেমন ছড়ানো, তা দেখায় Histogram।"],
    },
    {
      q: ["The month names in your chart are in Bangla, but you see empty boxes. What is missing?", "চার্টে মাসের নাম বাংলায় লিখেছেন, কিন্তু দেখা যাচ্ছে ফাঁকা বাক্স। কিসের অভাব?"],
      a: [["A font with Bangla letters", "বাংলা অক্ষর আছে এমন Font"], ["A file saved as `utf-8-sig`", "`utf-8-sig`-এ রাখা ফাইল"], ["A larger size of the figure", "আরও বড় মাপের ছবি"]],
      why: ["Matplotlib's usual font has no Bangla letters. Add another one to `font.family`.", "matplotlib-এর সাধারণ Font-এ বাংলা অক্ষর নেই। `font.family`-তে আরেকটি Font যোগ করুন।"],
    },
    {
      q: ["The sales were ৳140,000 and ৳150,000. A bar chart starts at ৳135,000. What does it seem to say?", "দুই মাসের বিক্রি ৳১,৪০,০০০ ও ৳১,৫০,০০০। স্তম্ভের চার্টটি শুরু হয়েছে ৳১,৩৫,০০০ থেকে। দেখে কী মনে হবে?"],
      a: [["Sales have tripled", "বিক্রি তিন গুণ হয়েছে"], ["Sales are nearly the same", "বিক্রি প্রায় একই আছে"], ["Sales have fallen a little", "বিক্রি একটু কমেছে"]],
      why: ["One bar is 5,000 long and the other 15,000. People compare the length, so bars must start at zero.", "একটি স্তম্ভের উচ্চতা ৫,০০০, অন্যটির ১৫,০০০। মানুষ উচ্চতা দেখেই তুলনা করে, তাই স্তম্ভ শূন্য থেকে শুরু হতে হবে।"],
    },
  ],
  "window-functions": [
    {
      q: ["What does `sales.rolling(7).mean()` give for the third row?", "`sales.rolling(7).mean()` তৃতীয় সারিতে কী দেয়?"],
      a: ["`NaN`", ["The average of 3 rows", "৩টি সারির গড়"], ["The average of all rows", "সব সারির গড়"]],
      why: ["The window needs seven rows and isn't full yet. `min_periods=1` accepts smaller windows.", "Window-তে সাতটি সারি লাগে, তখনো তা ভরেনি। `min_periods=1` দিলে ছোট Window-ও চলে।"],
    },
    {
      q: ["After each order, you want to see how much this customer has spent so far. What follows `sales.groupby(\"customer\")[\"amount\"]`?", "প্রতিটি অর্ডারের পাশে দেখতে চান, ওই ক্রেতা এ পর্যন্ত মোট কত টাকা খরচ করেছেন। `sales.groupby(\"customer\")[\"amount\"]`-এর পরে কী লিখবেন?"],
      a: ["`.cumsum()`", "`.sum()`", "`.diff()`"],
      why: ["`cumsum` adds up row by row and starts again for each customer. Sort by date first.", "`cumsum` এক সারি থেকে পরের সারিতে যোগ করে চলে এবং প্রতিটি ক্রেতার জন্য নতুন করে শুরু হয়। আগে তারিখ অনুযায়ী সাজিয়ে নিন।"],
    },
    {
      q: ["Two days without sales aren't in the table. How much time does `rolling(7)` cover there?", "বিক্রি না হওয়া দুটি দিন টেবিলে নেই। সেখানে `rolling(7)` কতটা সময় জুড়ে হিসাব করে?"],
      a: [["More than seven days", "সাত দিনের বেশি"], ["Exactly seven days", "ঠিক সাত দিন"], ["Fewer than seven days", "সাত দিনের কম"]],
      why: ["It counts seven rows. With dates in the index, `rolling(\"7D\")` always means seven days.", "এটি সাতটি সারি গোনে। Index-এ তারিখ থাকলে `rolling(\"7D\")` সব সময় সাত দিনই বোঝায়।"],
    },
  ],
  "method-chaining": [
    {
      q: ["What does `.pipe(add_vat, percent=15)` do in a chain?", "ধাপগুলোর মাঝে `.pipe(add_vat, percent=15)` কী করে?"],
      a: [["It calls `add_vat(table, percent=15)`", "`add_vat(table, percent=15)` চালায়"], ["It adds the columns `add_vat` and `percent`", "`add_vat` ও `percent` কলাম যোগ করে"], ["It calls `add_vat` once for each row", "প্রতিটি সারির জন্য `add_vat` চালায়"]],
      why: ["`pipe` passes the whole table to your function and goes on with what it returns.", "`pipe` পুরো টেবিলটি আপনার Function-কে দেয়, আর সেটি যা ফেরত দেয় তা নিয়েই পরের ধাপে যায়।"],
    },
    {
      q: ["`sales.assign(double=sales[\"amount\"] * 2).loc[sales[\"double\"] > 1000]` raises a `KeyError`. Why?", "`sales.assign(double=sales[\"amount\"] * 2).loc[sales[\"double\"] > 1000]` লিখলে `KeyError` হয়। কেন?"],
      a: [["`sales` has no column `double`", "`sales`-এ `double` কলাম নেই"], ["`loc` can't follow `assign`", "`assign`-এর পরে `loc` চলে না"], ["`double` is a reserved name", "`double` নামটি রাখা যায় না"]],
      why: ["The new column exists only inside the chain. Write `.loc[pd.col(\"double\") > 1000]`.", "নতুন কলামটি আছে শুধু মাঝপথের টেবিলে। লিখুন `.loc[pd.col(\"double\") > 1000]`।"],
    },
    {
      q: ["A chain of eight steps gives a wrong number. How do you find the step?", "আট ধাপের কোডটি একটি ভুল সংখ্যা দিচ্ছে। কোন ধাপে ভুল, কীভাবে খুঁজবেন?"],
      a: [["Run it only up to a certain line", "নির্দিষ্ট একটি লাইন পর্যন্ত চালিয়ে"], ["Write all steps in a single line", "সব ধাপ এক লাইনে লিখে"], ["Add `inplace=True` to each step", "প্রতিটি ধাপে `inplace=True` দিয়ে"]],
      why: ["Turn the later lines into comments, or print the `shape` with a small function in `pipe`.", "পরের লাইনগুলো মন্তব্য বানিয়ে দিন, অথবা `pipe`-এ ছোট একটি Function দিয়ে `shape` দেখে নিন।"],
    },
  ],
  "copy-on-write": [
    {
      q: ["`part = sales[sales[\"amount\"] > 800]`, then `part[\"amount\"] = 0`. What happens to `sales` in pandas 3?", "`part = sales[sales[\"amount\"] > 800]`, তারপর `part[\"amount\"] = 0`। pandas 3-এ `sales`-এর কী হয়?"],
      a: [["It stays the same", "আগের মতোই থাকে"], ["Its large amounts become 0", "বড় অঙ্কগুলো ০ হয়ে যায়"], ["Its large amounts disappear", "বড় অঙ্কের সারি মুছে যায়"]],
      why: ["Every result behaves like a copy, so a change in `part` never reaches `sales`.", "প্রতিটি ফলাফল কপির মতো আচরণ করে, তাই `part`-এর পরিবর্তন কখনো `sales`-এ পৌঁছায় না।"],
    },
    {
      q: ["Which line really changes `sales`?", "কোন লাইনটি সত্যিই `sales`-কে বদলায়?"],
      a: ["`sales.loc[mask, \"amount\"] = 500`", "`sales[mask][\"amount\"] = 500`", "`sales[\"amount\"][mask] = 500`"],
      why: ["`loc` does it in one step. The other two write into a copy that nobody keeps.", "`loc` কাজটি এক ধাপে করে। বাকি দুটি এমন কপিতে লেখে, যা কেউ রাখে না।"],
    },
    {
      q: ["`renamed = sales.rename(columns={\"amount\": \"taka\"})`. When does pandas copy the amounts?", "`renamed = sales.rename(columns={\"amount\": \"taka\"})`। টাকার অঙ্কগুলো pandas কখন কপি করে?"],
      a: [["When one of the tables changes", "কোনো একটি টেবিল বদলালে"], ["Immediately, in the same line", "সঙ্গে সঙ্গে, এই লাইনেই"], ["When you print `renamed`", "`renamed` ছাপালে"]],
      why: ["Until then, both tables share the memory. That is where the name Copy-on-Write comes from.", "তার আগে দুটি টেবিল একই মেমোরি ব্যবহার করে। Copy-on-Write নামটি এসেছে এখান থেকেই।"],
    },
  ],
  "large-files-and-types": [
    {
      q: ["`area` has a million rows, but only ten different names. Which type needs the least memory?", "`area` কলামে দশ লাখ সারি, কিন্তু আলাদা নাম মাত্র দশটি। কোন ধরনে মেমোরি সবচেয়ে কম লাগে?"],
      a: ["`category`", "`str`", "`object`"],
      why: ["Each name is stored once, and each row holds only a small number.", "প্রতিটি নাম একবারই রাখা হয়, আর প্রতিটি সারিতে থাকে শুধু ছোট একটি সংখ্যা।"],
    },
    {
      q: ["`pieces = pd.Series([3], dtype=\"int8\")`. What does `pieces * 50` contain?", "`pieces = pd.Series([3], dtype=\"int8\")`। `pieces * 50`-এ কত থাকবে?"],
      a: ["`-106`", "`150`", "`127`"],
      why: ["`int8` ends at 127, and larger results start again from below. Write `astype(\"int64\")` first.", "`int8`-এর সীমা ১২৭, ফল তার চেয়ে বড় হলে আবার নিচ থেকে শুরু হয়। আগে `astype(\"int64\")` লিখুন।"],
    },
    {
      q: ["A file is larger than your memory, and you need the total of each area. What helps?", "ফাইলটি মেমোরির চেয়ে বড়, আর আপনার দরকার প্রতিটি এলাকার যোগফল। কী কাজে লাগবে?"],
      a: ["`pd.read_csv(path, chunksize=100_000)`", "`pd.read_csv(path).head(100_000)`", "`pd.read_csv(path, low_memory=False)`"],
      why: ["You get one part after another and add up the totals. `head` would first read the whole file.", "ফাইলটি অংশে অংশে আসে, আর আপনি যোগফলগুলো যোগ করতে থাকেন। `head`-এর বেলায় আগে পুরো ফাইলই পড়তে হয়।"],
    },
  ],
  "testing-data": [
    {
      q: ["`result` and `expected` are two tables. How do you compare them in a test?", "`result` ও `expected` দুটি টেবিল। পরীক্ষায় এ দুটির তুলনা কীভাবে করবেন?"],
      a: ["`assert_frame_equal(result, expected)`", "`assert result == expected`", "`assert result is expected`"],
      why: ["It also says where the tables differ. `==` gives a whole table of answers, and `assert` needs one.", "কোথায় মিলছে না, এটি তা-ও জানায়। `==` দেয় পুরো এক টেবিল উত্তর, অথচ `assert`-এর লাগে একটি।"],
    },
    {
      q: ["There were 317 orders before the `merge` and 331 after it. Which check finds that?", "`merge`-এর আগে ছিল ৩১৭টি অর্ডার, পরে ৩৩১টি। কোন যাচাইয়ে এটি ধরা পড়ে?"],
      a: ["`len(after) == len(before)`", "`after[\"name\"].notna().all()`", "`\"name\" in after.columns`"],
      why: ["A product that is listed twice adds rows, but it leaves no gap and no column out.", "তালিকায় কোনো পণ্য দুবার থাকলে সারি বাড়ে, কিন্তু কোনো মান ফাঁকা হয় না, কোনো কলামও বাদ যায় না।"],
    },
    {
      q: ["All your tests pass. Why does the program still check each new list?", "সব পরীক্ষা ঠিকঠাক চলছে। তবু প্রোগ্রাম প্রতিটি নতুন তালিকা যাচাই করে কেন?"],
      a: [["New lists bring new mistakes", "নতুন তালিকায় নতুন ভুল আসে"], ["Tests change the real lists", "পরীক্ষা আসল তালিকা বদলে দেয়"], ["pandas forgets the old types", "pandas আগের Type ভুলে যায়"]],
      why: ["Tests use small tables that you made up yourself. They can't know what the next file contains.", "পরীক্ষায় থাকে আপনার নিজের বানানো ছোট টেবিল। পরের ফাইলে কী থাকবে, পরীক্ষা তা জানে না।"],
    },
  ],
};
