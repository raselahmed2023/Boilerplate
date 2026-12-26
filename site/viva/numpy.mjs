// Oral exam questions for each lesson, with an answer to say aloud.
export default {
  "arrays-and-shapes": [
    {
      q: ["What is a NumPy array, and how is it different from a Python list?", "NumPy Array কী, আর Python-এর List থেকে এটি কীভাবে আলাদা?"],
      a: ["It is a block of values that all have the same type. A list can mix texts, numbers and other lists, and Python looks at each item separately. With an array, I write one line such as `rain / 25.4`, and compiled code does the work for all values. In return, all rows must have the same length.", "এটি একই ধরনের মানের একটি ব্লক। List-এ লেখা, সংখ্যা ও অন্য List মিশিয়ে রাখা যায়, আর Python প্রতিটি আলাদা করে দেখে। Array-তে আমি `rain / 25.4`-এর মতো একটি লাইন লিখি, আর Compiled কোড সব মানের কাজ করে দেয়। বিনিময়ে সব সারির দৈর্ঘ্য সমান হতে হয়।"],
    },
    {
      q: ["What does the shape of an array tell you, and why do you look at it first?", "Array-র Shape কী জানায়, আর সবার আগে এটি দেখেন কেন?"],
      a: ["It says how many values there are along each axis. `(365, 6)` means 365 rows and 6 columns. Most mistakes in NumPy are mistakes with shapes: a missing column, or rows and columns the wrong way round. If a result looks strange, I print the shapes of all arrays that took part, and I often see the problem at once.", "প্রতিটি Axis বরাবর কয়টি মান আছে, Shape তা জানায়। `(365, 6)` মানে ৩৬৫টি সারি ও ৬টি কলাম। NumPy-তে বেশির ভাগ ভুলই Shape-এর ভুল: একটি কলাম নেই, বা সারি আর কলাম উল্টে গেছে। ফল অদ্ভুত লাগলে আমি সব Array-র Shape দেখি, আর প্রায়ই সমস্যাটি সঙ্গে সঙ্গে ধরা পড়ে।"],
    },
  ],
  "creating-arrays": [
    {
      q: ["Which ways do you know to create an array?", "Array তৈরি করার কোন কোন উপায় জানেন?"],
      a: ["For a few values, I give a list to `np.array`. `np.zeros`, `np.ones` and `np.full` fill a given shape with one value. `np.arange` counts with a step, and `np.linspace` divides a range into a number of values. Real data usually comes from a file, for example with `np.loadtxt`.", "অল্প কয়েকটি মান হলে `np.array`-কে একটি List দিই। `np.zeros`, `np.ones` ও `np.full` একটি নির্দিষ্ট Shape-কে একই মান দিয়ে ভরে দেয়। `np.arange` নির্দিষ্ট ধাপে গোনে, আর `np.linspace` একটি সীমাকে নির্দিষ্ট সংখ্যক মানে ভাগ করে। আসল তথ্য সাধারণত ফাইল থেকেই আসে, যেমন `np.loadtxt` দিয়ে।"],
    },
    {
      q: ["When do you use `linspace` instead of `arange`?", "কখন `arange`-এর বদলে `linspace` ব্যবহার করেন?"],
      a: ["I use `arange` for whole steps, such as every second day. For steps like 0.1, I prefer `linspace`. The computer can't store 0.1 exactly, so `arange` sometimes gives one value too many. With `linspace`, I say how many values I want, and the end is included. That also suits the x values of a chart.", "ধাপ পূর্ণ সংখ্যা হলে `arange` নিই, যেমন এক দিন পরপর। ০.১-এর মতো ধাপ হলে `linspace` ভালো। কম্পিউটার ০.১ নিখুঁতভাবে রাখতে পারে না, তাই `arange` মাঝে মাঝে একটি মান বেশি দেয়। `linspace`-এ কয়টি মান চাই তা নিজেই বলে দিই, আর শেষের মানটিও থাকে। চার্টের x-এর মান বানাতেও এটি মানায়।"],
    },
  ],
  "indexing-and-slicing": [
    {
      q: ["How do you pick rows and columns from a two-dimensional array?", "দুই Axis-এর Array থেকে সারি ও কলাম কীভাবে বেছে নেন?"],
      a: ["I write one position for each axis in one pair of brackets, first the row, then the column. `rain[0, 2]` is one value, `rain[0]` is the first row, and `rain[:, 2]` is the third column. With a slice, such as `rain[31:59]`, I get the rows of February. The stop is left out, as with a Python list.", "একটি বন্ধনীর ভেতরে প্রতিটি Axis-এর জন্য একটি অবস্থান লিখি, আগে সারি, তারপর কলাম। `rain[0, 2]` একটি মান, `rain[0]` প্রথম সারি, আর `rain[:, 2]` তৃতীয় কলাম। Slice দিয়ে, যেমন `rain[31:59]` লিখে, ফেব্রুয়ারির সারিগুলো পাই। শেষের অবস্থানটি বাদ থাকে, ঠিক Python-এর List-এর মতো।"],
    },
    {
      q: ["What is fancy indexing?", "Fancy Indexing কী?"],
      a: ["It means picking with a list or an array of positions instead of a slice. `rain[[0, 364]]` gives the first and the last day, and I may choose any order or repeat a position. Two lists are paired: `x[[0, 1], [2, 3]]` gives two values. For a whole block, I use `np.ix_`. The result is always a copy.", "Slice-এর বদলে অবস্থানের একটি List বা Array দিয়ে মান বেছে নেওয়াকে Fancy Indexing বলে। `rain[[0, 364]]` দেয় প্রথম ও শেষ দিন। ক্রম ইচ্ছামতো দেওয়া যায়, একই অবস্থান বারবারও লেখা যায়। দুটি List দিলে সেগুলো জোড়া বাঁধে: `x[[0, 1], [2, 3]]` দেয় দুটি মান। পুরো ব্লক চাইলে `np.ix_` লাগে। ফলাফল সব সময় একটি কপি।"],
    },
  ],
  "data-types": [
    {
      q: ["Why does an array have only one dtype, and which ones do you use most?", "Array-তে dtype একটিই কেন, আর কোনগুলো বেশি ব্যবহার করেন?"],
      a: ["All values need the same number of bytes. Then NumPy can find each one by calculating, and compiled code can run through them quickly. I use `float64` for measurements, `int64` for counting and `bool` for masks. For very large data, I think about `float32`, which needs half the memory but keeps only about seven digits.", "প্রতিটি মানের জন্য সমান সংখ্যক Byte লাগে। তাতে NumPy হিসাব করেই প্রতিটি মানের জায়গা বের করতে পারে, আর Compiled কোড দ্রুত চলে। মাপার জন্য নিই `float64`, গোনার জন্য `int64`, আর Mask-এর জন্য `bool`। তথ্য খুব বড় হলে `float32`-এর কথা ভাবি, যার মেমোরি লাগে অর্ধেক, তবে অঙ্ক থাকে সাতটির মতো।"],
    },
    {
      q: ["What is an integer overflow, and how do you avoid it?", "Integer Overflow কী, আর এটি কীভাবে এড়ান?"],
      a: ["Every integer type has a largest value, 255 for `uint8`. If a result is larger, it starts again at the beginning, so 200 plus 100 becomes 44. NumPy gives no warning for arrays. Before I calculate with a small type, such as the pixels of a photo, I convert it to a larger one with `astype`.", "প্রতিটি Integer Type-এর একটি সর্বোচ্চ মান আছে, `uint8`-এর ক্ষেত্রে ২৫৫। ফল তার চেয়ে বড় হলে গণনা আবার শুরু থেকে চলে, তাই ২০০ আর ১০০ যোগ করলে হয় ৪৪। Array-র হিসাবে NumPy কোনো সতর্কবার্তা দেয় না। ছোট Type নিয়ে হিসাবের আগে, যেমন ছবির Pixel, আমি `astype` দিয়ে সেটিকে বড় Type-এ বদলে নিই।"],
    },
  ],
  "vectorized-math": [
    {
      q: ["What does vectorized code mean?", "Vectorized কোড বলতে কী বোঝায়?"],
      a: ["I write the calculation for the whole array and not for each value. `celsius * 1.8 + 32` converts a year of temperatures in one line. There is still a loop inside, but it runs in compiled code. So the program is shorter, easier to check and usually many times faster than a Python loop.", "এতে হিসাবটি প্রতিটি মানের জন্য নয়, পুরো Array-র জন্য একবারে লিখি। `celsius * 1.8 + 32` এক লাইনেই এক বছরের তাপমাত্রা বদলে দেয়। ভেতরে Loop থাকেই, তবে তা চলে Compiled কোডে। তাই প্রোগ্রাম ছোট হয়, যাচাই করা সহজ হয় এবং সাধারণত Python-এর Loop-এর চেয়ে বহু গুণ দ্রুত চলে।"],
    },
    {
      q: ["What is a ufunc?", "ufunc কী?"],
      a: ["It is a universal function: it works on each value of an array and gives back an array of the same shape. `np.sqrt`, `np.exp` and `np.maximum` are examples, and so is `+` between arrays. `out=` lets it write into an existing array. It also accepts single numbers, while the functions of Python's `math` module accept nothing else.", "ufunc মানে Universal Function: এটি Array-র প্রতিটি মানের ওপর কাজ করে একই Shape-এর Array ফেরত দেয়। `np.sqrt`, `np.exp` ও `np.maximum` এর উদাহরণ, দুটি Array-র মাঝের `+`-ও তা-ই। `out=` দিলে এটি আগে থেকে থাকা Array-তে লেখে। এটি একক সংখ্যাও নেয়, আর Python-এর `math` Module-এর Function নেয় শুধু একক সংখ্যা।"],
    },
  ],
  "aggregation-and-axis": [
    {
      q: ["Explain the difference between `axis=0` and `axis=1` with an example.", "উদাহরণ দিয়ে `axis=0` ও `axis=1`-এর পার্থক্য বোঝান।"],
      a: ["The axis that I name disappears. My table has 365 days as rows and 6 districts as columns. `rain.sum(axis=0)` adds up the days, so I get six totals, one for each district. `rain.sum(axis=1)` adds up the districts, so I get 365 totals, one for each day. I check it by looking at the shape of the result.", "যে Axis-এর নাম দিই, সেটিই মিলিয়ে যায়। ধরুন ছকে ৩৬৫ দিন হলো সারি আর ৬টি জেলা হলো কলাম। `rain.sum(axis=0)` দিনগুলো যোগ করে, তাই পাই ছয়টি যোগফল, প্রতি জেলার একটি। `rain.sum(axis=1)` জেলাগুলো যোগ করে, তাই পাই ৩৬৫টি, প্রতিদিনের একটি। ফলাফলের Shape দেখে আমি মিলিয়ে নিই।"],
    },
    {
      q: ["What is `keepdims=True` for?", "`keepdims=True` কেন লাগে?"],
      a: ["Normally the axis disappears after a sum, and `(365, 6)` becomes `(365,)`. With `keepdims=True`, it stays with the length 1, so the result is `(365, 1)`. Then I can use it directly with the original table, for example `rain / rain.sum(axis=1, keepdims=True)` for the share of each district.", "সাধারণত যোগফলের পর Axis-টি আর থাকে না, `(365, 6)` হয়ে যায় `(365,)`। `keepdims=True` দিলে সেটি ১ দৈর্ঘ্য নিয়ে থেকে যায়, ফলাফল হয় `(365, 1)`। তখন মূল ছকের সঙ্গে সরাসরি হিসাব করা যায়, যেমন প্রতিটি জেলার ভাগ বের করতে লিখি `rain / rain.sum(axis=1, keepdims=True)`।"],
    },
  ],
  "boolean-masks": [
    {
      q: ["What is a boolean mask, and what do you use it for?", "Boolean Mask কী, আর এটি কী কাজে লাগে?"],
      a: ["It is an array of `True` and `False`, which I get from a comparison such as `rain > 50`. In square brackets, it picks the values where it is true. I use it to filter, to count with `np.count_nonzero`, and to change certain values only, as in `rain[rain > 50] = 50`. It replaces a loop with an `if`.", "এটি `True` ও `False`-এর একটি Array, যা `rain > 50`-এর মতো তুলনা থেকে পাই। তৃতীয় বন্ধনীতে দিলে যেখানে মান সত্য, শুধু সেগুলো বেছে নেয়। আমি এটি দিয়ে বাছাই করি, `np.count_nonzero` দিয়ে গুনি, আর শুধু নির্দিষ্ট কিছু মান বদলাই, যেমন `rain[rain > 50] = 50`। `if`-সহ একটি Loop-এর জায়গা নেয় এটি।"],
    },
    {
      q: ["Why can't you write `and` between two masks?", "দুটি Mask-এর মাঝে `and` লেখা যায় না কেন?"],
      a: ["`and` asks each side for one single yes or no. A mask has many answers, so NumPy raises a `ValueError` and says that the truth value is ambiguous. `&` compares position by position instead. I put each comparison into brackets, because `&` is calculated before `>` and `<`. For \"or\" I use `|`, and for \"not\" `~`.", "`and` দুই পাশ থেকেই একটিমাত্র হ্যাঁ বা না চায়। Mask-এ উত্তর অনেকগুলো, তাই NumPy `ValueError` দিয়ে জানায় যে সত্য-মিথ্যা স্পষ্ট নয়। `&` কিন্তু অবস্থান ধরে ধরে মেলায়। প্রতিটি তুলনা আমি বন্ধনীতে রাখি, কারণ `>` ও `<`-এর আগে `&`-এর হিসাব হয়। \"অথবা\" বোঝাতে লিখি `|`, আর \"না\" বোঝাতে `~`।"],
    },
  ],
  broadcasting: [
    {
      q: ["What is broadcasting?", "Broadcasting কী?"],
      a: ["It is the rule that lets NumPy calculate with arrays of different shapes. NumPy compares the lengths from right to left. They fit if they are equal, or if one of them is 1 or missing. The smaller array is then used again and again, without a copy in memory. So I can subtract six averages from a table with 365 rows in one line.", "এটি এমন একটি নিয়ম, যার জোরে NumPy আলাদা Shape-এর Array নিয়ে হিসাব করতে পারে। NumPy ডান দিক থেকে দৈর্ঘ্যগুলো মেলায়। দুটি সমান হলে, অথবা একটি ১ হলে বা না থাকলে, তারা মানিয়ে যায়। তখন ছোট Array-টি মেমোরিতে কপি না করেই বারবার ব্যবহার হয়। তাই ৩৬৫ সারির ছক থেকে ছয়টি গড় এক লাইনেই বিয়োগ করা যায়।"],
    },
    {
      q: ["You want to subtract one value for each row, and NumPy reports a `ValueError`. What do you do?", "প্রতিটি সারি থেকে আলাদা একটি মান বিয়োগ করতে চান, কিন্তু NumPy `ValueError` দিল। কী করবেন?"],
      a: ["My values have the shape `(365,)`, and NumPy compares this length with the 6 columns. I need a column with the shape `(365, 1)`. I get it with `values[:, np.newaxis]`, or directly with `keepdims=True` when I calculate the mean. Now 1 fits 6, and 365 fits 365. Afterwards I check that the result is still `(365, 6)`.", "আমার মানগুলোর Shape `(365,)`, আর NumPy এই দৈর্ঘ্যটি মেলায় ৬টি কলামের সঙ্গে। আমার দরকার `(365, 1)` Shape-এর একটি কলাম। সেটি পাই `values[:, np.newaxis]` লিখে, অথবা গড় বের করার সময়ই `keepdims=True` দিয়ে। এখন ১ মেলে ৬-এর সঙ্গে, ৩৬৫ মেলে ৩৬৫-এর সঙ্গে। শেষে দেখে নিই, ফলাফল এখনো `(365, 6)` কি না।"],
    },
  ],
  "reshape-and-stack": [
    {
      q: ["What is the difference between `reshape` and transpose?", "`reshape` আর Transpose-এর পার্থক্য কী?"],
      a: ["`reshape` reads the values row by row and fills a new shape with them in the same order. Transpose, written `x.T`, swaps rows and columns, so the value at row 2, column 5 moves to row 5, column 2. Both can turn `(365, 6)` into `(6, 365)`. But after `reshape`, a row contains a mixture of all districts.", "`reshape` সারি ধরে ধরে মানগুলো পড়ে এবং একই ক্রমে নতুন Shape-এ সাজায়। Transpose, অর্থাৎ `x.T`, সারি ও কলাম অদলবদল করে, তাই ২ নম্বর সারির ৫ নম্বর কলামের মান চলে যায় ৫ নম্বর সারির ২ নম্বর কলামে। দুটি দিয়েই `(365, 6)` থেকে `(6, 365)` হয়। কিন্তু `reshape`-এর পর এক সারিতে সব জেলার মান মিশে যায়।"],
    },
    {
      q: ["When do you use `concatenate`, and when `stack`?", "কখন `concatenate` আর কখন `stack` ব্যবহার করেন?"],
      a: ["`np.concatenate` makes an existing axis longer. If I have the days of January and of February, I get one long list of days. `np.stack` creates a new axis. If I have twelve rows with six totals each, I get a table with the shape `(12, 6)`. For `stack`, all arrays must have exactly the same shape.", "`np.concatenate` আগে থেকে থাকা একটি Axis-কে লম্বা করে। জানুয়ারি ও ফেব্রুয়ারির দিনগুলো আলাদা থাকলে এটি দিয়ে একটানা সব দিন পাই। `np.stack` নতুন একটি Axis তৈরি করে। ছয়টি করে যোগফলের বারোটি সারি থাকলে পাই `(12, 6)` Shape-এর একটি ছক। `stack`-এর জন্য সব Array-র Shape হুবহু এক হতে হয়।"],
    },
  ],
  "sorting-and-unique": [
    {
      q: ["What does `argsort` do, and why is it often more useful than `sort`?", "`argsort` কী করে, আর অনেক সময় এটি `sort`-এর চেয়ে বেশি কাজে লাগে কেন?"],
      a: ["`argsort` gives the positions that would sort the array, not the values. If I sort only the totals, I no longer know which district each total belongs to. With `order = np.argsort(totals)`, I arrange the totals and the names in the same way: `totals[order]` and `names[order]`. For the largest first, I add `[::-1]`.", "`argsort` মান নয়, বরং কোন ক্রমে নিলে মানগুলো সাজানো হবে সেই অবস্থানগুলো দেয়। শুধু যোগফল সাজালে কোনটি কোন জেলার, তা আর জানা থাকে না। `order = np.argsort(totals)` লিখে যোগফল ও নাম দুটিই একইভাবে সাজাই: `totals[order]` ও `names[order]`। সবচেয়ে বড়টি আগে চাইলে `[::-1]` যোগ করি।"],
    },
    {
      q: ["How do you count how often each value occurs in an array?", "Array-তে কোন মান কতবার আছে, তা কীভাবে গোনেন?"],
      a: ["I call `np.unique(x, return_counts=True)`. It returns two arrays: the different values in sorted order, and how often each one occurs. For measurements such as millimetres, I first make groups with `np.digitize`, for example dry, light and heavy. Otherwise nearly every number is different, and counting says nothing.", "`np.unique(x, return_counts=True)` লিখি। এটি দুটি Array দেয়: সাজানো ক্রমে আলাদা মানগুলো, আর প্রতিটি কতবার এসেছে। মিলিমিটারের মতো মাপা সংখ্যা হলে আগে `np.digitize` দিয়ে দল বানাই, যেমন শুকনো, হালকা ও ভারী। নইলে প্রায় প্রতিটি সংখ্যাই আলাদা হয়, আর গুনে কিছু জানা যায় না।"],
    },
  ],
  "random-numbers": [
    {
      q: ["What is a seed, and when do you set one?", "Seed কী, আর কখন এটি দেন?"],
      a: ["The seed is the starting point of a generator: `np.random.default_rng(2025)`. The same seed gives the same numbers in every run. I set it for tests, for examples and for experiments that others should be able to repeat. If the numbers must be different each time, I leave it out. A different version of NumPy may give other numbers.", "Seed হলো Generator-এর শুরুর জায়গা: `np.random.default_rng(2025)`। একই Seed দিলে প্রতিবার একই সংখ্যা আসে। পরীক্ষা, উদাহরণ এবং অন্যরা যেন একই ফল পান এমন গবেষণার কাজে আমি এটি দিই। প্রতিবার আলাদা সংখ্যা দরকার হলে Seed দিই না। NumPy-এর সংস্করণ আলাদা হলে সংখ্যাও আলাদা হতে পারে।"],
    },
    {
      q: ["Why is `default_rng` better than the old `np.random.seed`?", "পুরোনো `np.random.seed`-এর চেয়ে `default_rng` ভালো কেন?"],
      a: ["`np.random.seed` changes one hidden generator that the whole program shares. If a library also draws numbers, my results change, and it's hard to find out why. With `default_rng`, I have my own generator and hand it to the functions that need it. Then I can see in every function where its random numbers come from.", "`np.random.seed` এমন একটি লুকানো Generator বদলায়, যা পুরো প্রোগ্রাম মিলে ব্যবহার করে। কোনো Library-ও সেখান থেকে সংখ্যা নিলে আমার ফল বদলে যায়, আর কারণ খুঁজে পাওয়া কঠিন হয়। `default_rng`-এ আমার নিজের Generator থাকে, যা দরকারি Function-গুলোকে দিয়ে দিই। তখন প্রতিটি Function দেখেই বোঝা যায়, তার Random সংখ্যা কোথা থেকে আসছে।"],
    },
  ],
  "missing-values": [
    {
      q: ["What is `nan`, and how does it behave in calculations?", "`nan` কী, আর হিসাবে এটি কেমন আচরণ করে?"],
      a: ["It stands for \"not a number\" and marks a missing value. It is a `float`, and it spreads: a sum or a mean with one `nan` is `nan` too. It isn't even equal to itself, so I look for it with `np.isnan` and not with `==`. To leave the gaps out, I use `np.nansum` or `np.nanmean`.", "`nan` মানে \"not a number\", অর্থাৎ যেখানে কোনো মান নেই তার চিহ্ন। এটি একটি `float`, আর এটি ছড়িয়ে পড়ে: একটি `nan` থাকলেই যোগফল বা গড়ও `nan` হয়। এটি নিজের সঙ্গেও সমান নয়, তাই `==` নয়, `np.isnan` দিয়ে খুঁজি। ফাঁকা জায়গা বাদ দিয়ে হিসাব করতে `np.nansum` বা `np.nanmean` ব্যবহার করি।"],
    },
    {
      q: ["Should you replace missing measurements with 0?", "না-থাকা মাপের জায়গায় কি ০ বসানো উচিত?"],
      a: ["Usually not. 0 mm of rain is a measurement: it says that the day was dry. A gap says that nobody knows. With zeros, the average becomes too small, and nobody can see why. I leave the gaps in the data, calculate without them and report how many there are. If I must fill them, I say how I did it.", "সাধারণত না। ০ মিলিমিটার বৃষ্টিও একটি মাপ: এর মানে দিনটি শুকনো ছিল। আর ফাঁকা জায়গার মানে, কী হয়েছিল কেউ জানে না। ০ বসালে গড় কমে যায়, অথচ কারণ কেউ দেখতে পায় না। তাই তথ্যে জায়গাগুলো ফাঁকাই রাখি, সেগুলো বাদ দিয়ে হিসাব করি এবং কয়টি নেই তা জানাই। বসাতেই হলে কীভাবে বসিয়েছি, তা বলে দিই।"],
    },
  ],
  "views-and-copies": [
    {
      q: ["What is the difference between a view and a copy?", "View আর Copy-র পার্থক্য কী?"],
      a: ["A view is a second array object that looks at the same memory. If I change it, the original changes too. A copy has its own memory. Slices and `x.T` give views, while masks and lists of positions give copies. If I'm not sure, I ask `np.shares_memory(a, b)`. When I want to change data safely, I call `.copy()` first.", "View হলো আরেকটি Array Object, যা একই মেমোরির দিকে তাকিয়ে থাকে। সেটি বদলালে মূলটিও বদলায়। Copy-র নিজের মেমোরি থাকে। Slice ও `x.T` দেয় View, আর Mask বা অবস্থানের List দেয় Copy। নিশ্চিত না হলে `np.shares_memory(a, b)` দিয়ে দেখি। নিরাপদে তথ্য বদলাতে চাইলে আগে `.copy()` ডেকে নিই।"],
    },
    {
      q: ["Why can NumPy transpose a huge array at once?", "NumPy বিশাল একটি Array মুহূর্তেই Transpose করতে পারে কীভাবে?"],
      a: ["It doesn't move any value. An array stores its data, its shape and its strides, which are the distances in bytes to the next value along each axis. For `x.T`, NumPy creates a view and swaps the shape and the strides. The data stays where it is. Only when I need the values in the new order, for example with `x.T.ravel()`, does NumPy copy them.", "কোনো মান সরাতেই হয় না। Array-তে থাকে তথ্য, Shape আর Stride, অর্থাৎ প্রতিটি Axis বরাবর পরের মানটি কত Byte দূরে। `x.T` লিখলে NumPy একটি View বানিয়ে শুধু Shape ও Stride অদলবদল করে। তথ্য যেখানে ছিল সেখানেই থাকে। মানগুলো নতুন ক্রমে পাশাপাশি লাগলে, যেমন `x.T.ravel()` লিখলে, তবেই NumPy কপি করে।"],
    },
  ],
  "linear-algebra": [
    {
      q: ["What does the `@` operator do, and when does it fit?", "`@` চিহ্নটি কী করে, আর কখন এটি মানায়?"],
      a: ["It multiplies matrices. Each row of the first is combined with each column of the second: multiply the pairs and add them up. So the number of columns of the first must equal the number of rows of the second. `(365, 3) @ (3, 6)` gives `(365, 6)`. A small example is an order: quantities `@` prices gives the total price.", "এটি Matrix গুণ করে। প্রথমটির প্রতিটি সারি দ্বিতীয়টির প্রতিটি কলামের সঙ্গে মেলে: জোড়ায় জোড়ায় গুণ করে সব যোগ করা হয়। তাই প্রথমটির কলামের সংখ্যা আর দ্বিতীয়টির সারির সংখ্যা সমান হতে হয়। `(365, 3) @ (3, 6)` থেকে হয় `(365, 6)`। ছোট একটি উদাহরণ হলো অর্ডার: পরিমাণ `@` দাম লিখলে মোট দাম পাওয়া যায়।"],
    },
    {
      q: ["What is the difference between `solve` and `lstsq`?", "`solve` ও `lstsq`-এর পার্থক্য কী?"],
      a: ["`np.linalg.solve` finds an exact answer. It needs as many equations as unknowns, for example two orders and two unknown prices. `np.linalg.lstsq` is for more measurements than unknowns, where no exact answer exists. It finds the values with the smallest sum of squared differences. I use it to fit a line or a curve to measured points.", "`np.linalg.solve` নিখুঁত উত্তর বের করে। এর জন্য যতগুলো অজানা, ততগুলোই সমীকরণ লাগে, যেমন দুটি অর্ডার আর দুটি অজানা দাম। অজানার চেয়ে মাপ বেশি হলে নিখুঁত উত্তর থাকে না, তখন লাগে `np.linalg.lstsq`। এটি এমন মান খোঁজে, যাতে পার্থক্যগুলোর বর্গের যোগফল সবচেয়ে কম হয়। মাপা বিন্দুর সঙ্গে রেখা বা বক্ররেখা মেলাতে আমি এটি ব্যবহার করি।"],
    },
  ],
  "memory-and-speed": [
    {
      q: ["Your NumPy program is too slow. What do you try, and in which order?", "আপনার NumPy প্রোগ্রাম খুব ধীর। কোন ক্রমে কী কী চেষ্টা করবেন?"],
      a: ["First I measure with `timeit` to find the slow part. Then I look for Python loops and for `np.append`, and replace them with operations on whole arrays. After that I think about memory: a smaller type such as `float32`, and `out=` for large results that are calculated again and again. After each change, I measure once more and check that the result is the same.", "প্রথমে `timeit` দিয়ে মেপে ধীর অংশটি খুঁজি। তারপর Python-এর Loop ও `np.append` খুঁজে সেগুলোর জায়গায় পুরো Array-র হিসাব বসাই। এরপর ভাবি মেমোরির কথা: `float32`-এর মতো ছোট Type, আর বারবার হিসাব হয় এমন বড় ফলের জন্য `out=`। প্রতিটি পরিবর্তনের পর আবার মাপি এবং ফল আগের মতোই আছে কি না দেখি।"],
    },
    {
      q: ["Why does the order of values in the memory matter for speed?", "মেমোরিতে মানগুলোর ক্রম গতির ওপর প্রভাব ফেলে কেন?"],
      a: ["The processor doesn't fetch single values. It fetches a small block, so the neighbours of a value arrive with it. In the usual C order, the values of a row are neighbours. If I go through an array row by row, the next value is already there. If I go down a column, each step jumps to another place, and the processor often has to wait.", "Processor একটি একটি করে মান আনে না। একবারে আনে ছোট একটি ব্লক, তাই পাশের মানগুলোও সঙ্গে চলে আসে। প্রচলিত C Order-এ এক সারির মানগুলো পাশাপাশি থাকে। সারি ধরে এগোলে পরের মানটি আগেই হাতে থাকে। কলাম ধরে নামলে প্রতি ধাপে মেমোরির অন্য জায়গায় যেতে হয়, আর Processor-কে প্রায়ই অপেক্ষা করতে হয়।"],
    },
  ],
  "saving-and-memmap": [
    {
      q: ["Which file format do you choose for arrays, and why?", "Array রাখার জন্য কোন ধরনের ফাইল বেছে নেন, আর কেন?"],
      a: ["For one array, I use `.npy`, and for several with names `.npz`. Both keep the shape, the type and every digit, and they load fast. I use `.csv` only when a person or another program has to read the data, because a text file is slow and forgets the type. If I don't trust a file, I never set `allow_pickle=True`.", "একটি Array হলে `.npy`, আর নামসহ কয়েকটি হলে `.npz`। দুটিই Shape, Type ও প্রতিটি অঙ্ক ঠিক রাখে এবং দ্রুত খোলে। মানুষ বা অন্য প্রোগ্রাম পড়বে, এমন হলে তবেই `.csv` নিই, কারণ Text ফাইল ধীর এবং তাতে Type-এর তথ্য থাকে না। যে ফাইলের ওপর ভরসা নেই, তাতে কখনো `allow_pickle=True` দিই না।"],
    },
    {
      q: ["What is a memory-mapped file, and when do you need one?", "Memory-mapped ফাইল কী, আর এটি কখন লাগে?"],
      a: ["It is a file on the disk that I use like an array. I open it with `np.load(path, mmap_mode=\"r\")`, and the operating system reads only the parts that I touch. I need it when a file is larger than the memory, or when I want only a few rows of it. I then work in pieces, for example thirty days at a time.", "এটি ডিস্কে থাকা এমন একটি ফাইল, যা Array-র মতোই ব্যবহার করা যায়। `np.load(path, mmap_mode=\"r\")` দিয়ে খুলি, আর Operating System শুধু সেই অংশটুকু পড়ে, যেটিতে আমি হাত দিই। ফাইল মেমোরির চেয়ে বড় হলে, অথবা তার অল্প কয়েকটি সারি দরকার হলে এটি লাগে। তখন ভাগে ভাগে কাজ করি, যেমন একবারে ত্রিশ দিন।"],
    },
  ],
};
