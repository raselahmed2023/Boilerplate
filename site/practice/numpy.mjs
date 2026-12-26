export default {
  "arrays-and-shapes": [
    {
      q: ["`rain` holds 30 days (rows) in 6 districts (columns). What is `rain.shape`?", "`rain`-এ ৬টি জেলার (কলাম) ৩০ দিনের (সারি) হিসাব আছে। `rain.shape` কী হবে?"],
      a: ["`(30, 6)`", "`(6, 30)`", "`180`"],
      why: ["The rows come first, then the columns. The number 180 is `rain.size`.", "আগে আসে সারির সংখ্যা, তারপর কলামের। আর ১৮০ হলো `rain.size`।"],
    },
    {
      q: ["What is the shape of `np.array([[5, 7, 9]])`?", "`np.array([[5, 7, 9]])`-এর Shape কী?"],
      a: ["`(1, 3)`", "`(3,)`", "`(3, 1)`"],
      why: ["Two opening brackets mean two axes: one row with three columns.", "শুরুতে দুটি বন্ধনী মানে দুটি Axis: একটি সারি, তাতে তিনটি কলাম।"],
    },
    {
      q: ["Why does NumPy calculate faster than a Python list?", "Python-এর List-এর চেয়ে NumPy দ্রুত হিসাব করে কেন?"],
      a: [["All values have one type and lie in one block", "সব মান একই ধরনের এবং একসঙ্গে একটি ব্লকে থাকে"], ["It rounds every value to a short whole number", "প্রতিটি মানকে ছোট একটি পূর্ণ সংখ্যা বানিয়ে নেয়"], ["It keeps only the values that it needs right now", "শুধু এই মুহূর্তে দরকারি মানগুলোই রেখে দেয়"]],
      why: ["Compiled code can run through such a block without checking each value first.", "এমন ব্লকের ওপর দিয়ে Compiled কোড সরাসরি চলে যেতে পারে, প্রতিটি মানের ধরন আলাদা করে দেখতে হয় না।"],
    },
  ],
  "creating-arrays": [
    {
      q: ["What does `np.arange(0, 6, 2)` give?", "`np.arange(0, 6, 2)` লিখলে কী পাওয়া যায়?"],
      a: ["`[0 2 4]`", "`[0 2 4 6]`", "`[0 3 6]`"],
      why: ["`arange` leaves the end out, like `range` in Python.", "Python-এর `range`-এর মতো `arange`-ও শেষের মানটি বাদ দেয়।"],
    },
    {
      q: ["You need five values from 0 to 1, with the 1 itself. Which one fits?", "০ থেকে ১ পর্যন্ত পাঁচটি মান দরকার, ১-ও থাকতে হবে। কোনটি মানায়?"],
      a: ["`np.linspace(0, 1, 5)`", "`np.arange(0, 1, 5)`", "`np.zeros((0, 1, 5))`"],
      why: ["`linspace` takes the number of values and includes the end. The third number of `arange` is the step.", "`linspace`-এ মানের সংখ্যা দিতে হয় এবং শেষের মানটিও থাকে। `arange`-এর তৃতীয় সংখ্যাটি হলো ধাপ।"],
    },
    {
      q: ["A colleague creates `total = np.empty(6)` and starts at once with `total += rain[0]`. What is wrong?", "এক সহকর্মী `total = np.empty(6)` লিখে সঙ্গে সঙ্গে `total += rain[0]` চালালেন। ভুলটি কোথায়?"],
      a: [["`empty` may contain any old numbers", "`empty`-তে আগের যেকোনো সংখ্যা থাকতে পারে"], ["`empty` creates an array without places", "`empty` এমন Array বানায়, যাতে কোনো ঘর নেই"], ["`empty` works only with whole numbers", "`empty` শুধু পূর্ণ সংখ্যার সঙ্গে কাজ করে"]],
      why: ["The memory is not cleared. To add something up, start with `np.zeros(6)`.", "মেমোরি পরিষ্কার করা হয় না। যোগ করতে হলে `np.zeros(6)` দিয়ে শুরু করুন।"],
    },
  ],
  "indexing-and-slicing": [
    {
      q: ["`rain` has the shape `(365, 6)`. How do you get all days of the first district?", "`rain`-এর Shape `(365, 6)`। প্রথম জেলার সব দিন কীভাবে পাবেন?"],
      a: ["`rain[:, 0]`", "`rain[0, :]`", "`rain[:][0]`"],
      why: ["The row comes first, so `:` stands before the comma. The other two give the first day.", "আগে সারি লিখতে হয়, তাই কমার আগে `:`। বাকি দুটি প্রথম দিনের হিসাব দেয়।"],
    },
    {
      q: ["`x = np.array([10, 20, 30, 40, 50])`. What does `x[1:4]` give?", "`x = np.array([10, 20, 30, 40, 50])`। `x[1:4]` কী দেবে?"],
      a: ["`[20 30 40]`", "`[10 20 30 40]`", "`[20 30 40 50]`"],
      why: ["Counting starts at 0, and position 4 is left out.", "গণনা শুরু হয় ০ থেকে, আর ৪ নম্বর অবস্থানটি বাদ পড়ে।"],
    },
    {
      q: ["What does `table[[0, 2], [1, 3]]` pick?", "`table[[0, 2], [1, 3]]` কী কী বেছে নেয়?"],
      a: [["The two values at (0, 1) and (2, 3)", "(0, 1) ও (2, 3) অবস্থানের দুটি মান"], ["The four values where the rows and columns meet", "ওই সারি ও কলামগুলোর মিলনস্থলের চারটি মান"], ["The rows 0 and 2 with all of their columns", "০ ও ২ নম্বর সারির সব কলামের মান"]],
      why: ["Two lists are paired by position. For the block of four, write `table[np.ix_([0, 2], [1, 3])]`.", "দুটি List অবস্থান অনুযায়ী জোড়া বাঁধে। চারটি মানের ব্লক চাইলে লিখুন `table[np.ix_([0, 2], [1, 3])]`।"],
    },
  ],
  "data-types": [
    {
      q: ["What is the dtype of `np.array([1, 2, 2.5])`?", "`np.array([1, 2, 2.5])`-এর dtype কী?"],
      a: ["`float64`", "`int64`", ["`int64` and `float64` mixed", "`int64` ও `float64` মেশানো"]],
      why: ["An array has only one type, and 2.5 needs decimals. So all three values become `float64`.", "একটি Array-তে Type একটিই, আর ২.৫-এর জন্য দশমিক লাগে। তাই তিনটি মানই `float64` হয়।"],
    },
    {
      q: ["`counts = np.array([1, 2, 3])`, then `counts[0] = 9.9`. What is in `counts[0]` now?", "`counts = np.array([1, 2, 3])`, তারপর `counts[0] = 9.9`। এখন `counts[0]`-এ কী আছে?"],
      a: ["`9`", "`9.9`", "`10`"],
      why: ["The array holds whole numbers, so the decimals are cut off without a warning.", "Array-টি পূর্ণ সংখ্যার, তাই দশমিকের অংশ কোনো সতর্কবার্তা ছাড়াই বাদ পড়ে।"],
    },
    {
      q: ["Pixels are stored as `uint8`. After `image + 100`, bright places are suddenly dark. Why?", "ছবির Pixel রাখা আছে `uint8` হিসেবে। `image + 100` করার পর উজ্জ্বল জায়গাগুলো হঠাৎ কালো হয়ে গেল। কেন?"],
      a: [["Values over 255 start again at 0", "২৫৫-এর বেশি হলে মান আবার ০ থেকে শুরু হয়"], ["Values over 255 are changed to `nan`", "২৫৫-এর বেশি হলে মান `nan` হয়ে যায়"], ["Values over 255 are cut down to 255", "২৫৫-এর বেশি হলে মান ২৫৫-তে আটকে যায়"]],
      why: ["This is an overflow. Convert to a larger type first, for example with `image.astype(np.int16)`.", "একে বলে Overflow। আগে বড় কোনো Type-এ বদলে নিন, যেমন `image.astype(np.int16)`।"],
    },
  ],
  "vectorized-math": [
    {
      q: ["What does `np.array([3, 5]) * 2` give?", "`np.array([3, 5]) * 2` কী দেয়?"],
      a: ["`[ 6 10]`", "`[3 5 3 5]`", "`16`"],
      why: ["An array multiplies each value. Only a list would be repeated.", "Array-তে প্রতিটি মান গুণ হয়। List হলে সেটি দুবার লেখা হতো।"],
    },
    {
      q: ["`prices` is an array. How do you take 10% off every price?", "`prices` একটি Array। প্রতিটি দাম ১০% কমাবেন কীভাবে?"],
      a: ["`prices * 0.9`", "`for p in prices: p * 0.9`", "`math.prod(prices, 0.9)`"],
      why: ["One line works on all prices. The loop calculates new values but doesn't keep them.", "এক লাইনই সব দামের ওপর কাজ করে। Loop-টি নতুন মান হিসাব করে ঠিকই, কিন্তু কোথাও রাখে না।"],
    },
    {
      q: ["You run `np.array([5.0, 0.0]) / 0` on your computer. What happens?", "নিজের কম্পিউটারে `np.array([5.0, 0.0]) / 0` চালালেন। কী হবে?"],
      a: [["You get `[inf nan]` and a warning", "`[inf nan]` ও একটি সতর্কবার্তা আসবে"], ["The program stops with an exception", "একটি Exception হয়ে প্রোগ্রাম থামবে"], ["You get `[0. 0.]` without a warning", "সতর্কবার্তা ছাড়াই `[0. 0.]` আসবে"]],
      why: ["NumPy goes on calculating. So look at every `RuntimeWarning`, and find out where the zero comes from. The editor on this website doesn't show the warning.", "NumPy হিসাব চালিয়ে যায়। তাই `RuntimeWarning` দেখলে শূন্যটি কোথা থেকে এল, তা খুঁজে বের করুন। এই ওয়েবসাইটের Editor-এ সতর্কবার্তাটি দেখা যায় না।"],
    },
  ],
  "aggregation-and-axis": [
    {
      q: ["`rain` has the shape `(365, 6)`. What is the shape of `rain.mean(axis=0)`?", "`rain`-এর Shape `(365, 6)`। `rain.mean(axis=0)`-এর Shape কী?"],
      a: ["`(6,)`", "`(365,)`", "`(1, 365)`"],
      why: ["Axis 0 disappears, so one average is left for each of the six columns.", "Axis 0 মিলিয়ে যায়, তাই ছয়টি কলামের প্রতিটির জন্য একটি করে গড় থাকে।"],
    },
    {
      q: ["`sales` has one row for each day and one column for each shop. You want the total of each day. What do you write?", "`sales`-এ প্রতিদিনের জন্য একটি সারি, প্রতি দোকানের জন্য একটি কলাম। প্রতিদিনের মোট বিক্রি চাইলে কী লিখবেন?"],
      a: ["`sales.sum(axis=1)`", "`sales.sum(axis=0)`", "`sales.sum()`"],
      why: ["The shops should disappear, and they are axis 1.", "দোকানগুলোর Axis মিলিয়ে যেতে হবে, আর সেটি Axis 1।"],
    },
    {
      q: ["What does `np.array([4, 9, 2]).argmax()` give?", "`np.array([4, 9, 2]).argmax()` কী দেয়?"],
      a: ["`1`", "`9`", "`2`"],
      why: ["`argmax` gives the position of the largest value, and counting starts at 0. `max` would give 9.", "`argmax` দেয় সবচেয়ে বড় মানের অবস্থান, আর গণনা শুরু ০ থেকে। `max` দিলে পেতেন ৯।"],
    },
  ],
  "boolean-masks": [
    {
      q: ["`x = np.array([5, 60, 80])`. What does `x[x > 50]` give?", "`x = np.array([5, 60, 80])`। `x[x > 50]` কী দেবে?"],
      a: ["`[60 80]`", "`[False True True]`", "`[1 2]`"],
      why: ["The mask is `[False True True]`. In square brackets, it picks the values themselves.", "`[False True True]` হলো Mask। তৃতীয় বন্ধনীর ভেতরে দিলে সেটি আসল মানগুলো বেছে নেয়।"],
    },
    {
      q: ["Which line finds the days with 10 to 50 mm?", "১০ থেকে ৫০ মিলিমিটার বৃষ্টির দিনগুলো কোন লাইনে পাওয়া যায়?"],
      a: ["`(rain >= 10) & (rain <= 50)`", "`rain >= 10 and rain <= 50`", "`rain >= 10 & rain <= 50`"],
      why: ["`and` needs one single yes or no. Without the brackets, Python calculates `10 & rain` first.", "`and`-এর দরকার একটিমাত্র হ্যাঁ বা না। আর বন্ধনী না দিলে Python আগে `10 & rain` হিসাব করে।"],
    },
    {
      q: ["Every price below 100 should become 100, and the old array must stay as it is. What do you write?", "১০০-র কম প্রতিটি দাম ১০০ হবে, কিন্তু পুরোনো Array-টি বদলাবে না। কী লিখবেন?"],
      a: ["`np.where(p < 100, 100, p)`", "`p[p < 100] = 100`", "`np.clip(p, 100, None, out=p)`"],
      why: ["`where` creates a new array. The other two lines write into `p` itself.", "`where` নতুন Array বানায়। বাকি দুটি লাইন সরাসরি `p`-এর ভেতরে লেখে।"],
    },
  ],
  broadcasting: [
    {
      q: ["Which shape can you add to `(12, 6)`?", "`(12, 6)`-এর সঙ্গে কোন Shape যোগ করা যায়?"],
      a: ["`(12, 1)`", "`(12,)`", "`(6, 12)`"],
      why: ["Compare from the right: 6 and 1 fit, 12 and 12 are equal. For `(12,)`, NumPy compares 6 with 12.", "ডান দিক থেকে মেলান: ৬ ও ১ মানায়, ১২ ও ১২ সমান। `(12,)` হলে NumPy ৬-এর সঙ্গে ১২ মেলায়।"],
    },
    {
      q: ["`a` has the shape `(4, 1)` and `b` has `(3,)`. What is the shape of `a * b`?", "`a`-এর Shape `(4, 1)`, `b`-এর `(3,)`। `a * b`-এর Shape কী?"],
      a: ["`(4, 3)`", "`(4, 1)`", ["It raises a `ValueError`", "`ValueError` হবে"]],
      why: ["The 1 becomes 3, and the missing length becomes 4. So every value meets every other one.", "১ বেড়ে ৩ হয়, আর যে দিকটি নেই সেটি হয় ৪। ফলে প্রতিটি মান অন্য প্রতিটির সঙ্গে গুণ হয়।"],
    },
    {
      q: ["`rain / rain.sum(axis=1)` raises a `ValueError` for a table `(365, 6)`. What helps?", "`(365, 6)` ছকে `rain / rain.sum(axis=1)` লিখলে `ValueError` হয়। কী করলে ঠিক হবে?"],
      a: [["Add `keepdims=True` to the sum", "যোগফলে `keepdims=True` দিলে"], ["Convert the sum to `float32`", "যোগফলকে `float32` বানালে"], ["Sort the sum before dividing", "ভাগ করার আগে যোগফল সাজালে"]],
      why: ["The sum then has the shape `(365, 1)`, and this fits `(365, 6)`.", "তখন যোগফলের Shape হয় `(365, 1)`, যা `(365, 6)`-এর সঙ্গে মানায়।"],
    },
  ],
  "reshape-and-stack": [
    {
      q: ["`x` has 24 values. What is the shape of `x.reshape(-1, 6)`?", "`x`-এ ২৪টি মান আছে। `x.reshape(-1, 6)`-এর Shape কী?"],
      a: ["`(4, 6)`", "`(6, 4)`", "`(1, 6)`"],
      why: ["NumPy works out the `-1`: 24 divided by 6 is 4.", "`-1`-এর জায়গায় কী বসবে, NumPy তা বের করে নেয়: ২৪ ভাগ ৬ সমান ৪।"],
    },
    {
      q: ["The rows of a table should become its columns. What do you write?", "একটি ছকের সারিগুলোকে কলাম বানাতে চান। কী লিখবেন?"],
      a: ["`table.T`", "`table.reshape(-1)`", "`table.ravel()`"],
      why: ["Only `T` swaps the two directions. `reshape` and `ravel` keep the reading order.", "দুটি দিক অদলবদল করে শুধু `T`। `reshape` ও `ravel` পড়ার ক্রম একই রাখে।"],
    },
    {
      q: ["`a` and `b` both have the shape `(3,)`. What is the shape of `np.stack([a, b])`?", "`a` ও `b` দুটিরই Shape `(3,)`। `np.stack([a, b])`-এর Shape কী?"],
      a: ["`(2, 3)`", "`(6,)`", "`(3, 3)`"],
      why: ["`stack` adds a new axis at the front. `np.concatenate` would give `(6,)`.", "`stack` সামনে নতুন একটি Axis যোগ করে। `np.concatenate` দিলে পেতেন `(6,)`।"],
    },
  ],
  "sorting-and-unique": [
    {
      q: ["What does `np.argsort(np.array([30, 10, 20]))` give?", "`np.argsort(np.array([30, 10, 20]))` কী দেয়?"],
      a: ["`[1 2 0]`", "`[10 20 30]`", "`[2 0 1]`"],
      why: ["The smallest value is at position 1, the next at 2, and the largest at 0.", "সবচেয়ে ছোট মানটি আছে ১ নম্বরে, পরেরটি ২ নম্বরে, আর সবচেয়ে বড়টি ০ নম্বরে।"],
    },
    {
      q: ["You write `y = x.sort()`. What is in `y`?", "আপনি লিখলেন `y = x.sort()`। `y`-তে কী আছে?"],
      a: ["`None`", ["A sorted copy of `x`", "`x`-এর সাজানো কপি"], ["The positions of `x`", "`x`-এর অবস্থানগুলো"]],
      why: ["`x.sort()` sorts `x` itself and returns nothing. For a copy, use `np.sort(x)`.", "`x.sort()` সরাসরি `x`-কে সাজায়, কিছু ফেরত দেয় না। কপি চাইলে `np.sort(x)` লিখুন।"],
    },
    {
      q: ["`areas` has the area of each of 5,000 orders. You want to know how many orders came from each area. What fits?", "`areas`-এ ৫,০০০ অর্ডারের প্রতিটির এলাকা আছে। কোন এলাকা থেকে কয়টি অর্ডার এসেছে জানতে চান। কোনটি মানায়?"],
      a: ["`np.unique(areas, return_counts=True)`", "`np.argsort(areas, kind=\"stable\")[::-1]`", "`np.isin(areas, np.sort(areas)).sum()`"],
      why: ["You get the names of the areas and, next to them, how often each one occurs.", "এতে এলাকাগুলোর নাম পাওয়া যায়, সঙ্গে প্রতিটি কতবার এসেছে তা-ও।"],
    },
  ],
  "random-numbers": [
    {
      q: ["Which numbers can `rng.integers(1, 7)` give?", "`rng.integers(1, 7)` কোন কোন সংখ্যা দিতে পারে?"],
      a: [["1 to 6", "১ থেকে ৬"], ["1 to 7", "১ থেকে ৭"], ["0 to 6", "০ থেকে ৬"]],
      why: ["The start is included and the end is left out, as in `range`.", "`range`-এর মতোই শুরুর সংখ্যাটি থাকে, শেষেরটি বাদ পড়ে।"],
    },
    {
      q: ["Your test sometimes passes and sometimes fails, because the function uses random numbers. What helps?", "Function-এ Random সংখ্যা থাকায় আপনার পরীক্ষা কখনো পাস করে, কখনো করে না। কী করলে ঠিক হবে?"],
      a: [["Pass in a generator with a fixed seed", "নির্দিষ্ট Seed দেওয়া একটি Generator পাঠানো"], ["Run the test until it passes three times", "তিনবার পাস না করা পর্যন্ত পরীক্ষা চালানো"], ["Create a generator without any seed", "কোনো Seed ছাড়া Generator তৈরি করা"]],
      why: ["The same seed gives the same numbers, so the test always sees the same case.", "একই Seed দিলে একই সংখ্যা আসে, তাই পরীক্ষাটি প্রতিবার একই অবস্থা দেখে।"],
    },
    {
      q: ["`for i in range(3): print(np.random.default_rng(5).random())` prints one number three times. Why?", "`for i in range(3): print(np.random.default_rng(5).random())` একই সংখ্যা তিনবার দেখাল। কেন?"],
      a: [["Each round starts a new generator", "প্রতিবার নতুন একটি Generator শুরু হয়"], ["The loop runs only a single time", "Loop-টি আসলে মাত্র একবারই চলে"], ["The seed 5 is too small a number", "Seed হিসেবে ৫ সংখ্যাটি খুবই ছোট"]],
      why: ["With the same seed, every new generator begins with the same number. Create it once, before the loop.", "একই Seed দিলে প্রতিটি নতুন Generator একই সংখ্যা দিয়ে শুরু করে। Loop-এর আগে একবারই সেটি তৈরি করুন।"],
    },
  ],
  "missing-values": [
    {
      q: ["What does `np.array([4.0, np.nan, 6.0]).sum()` give?", "`np.array([4.0, np.nan, 6.0]).sum()` কী দেয়?"],
      a: ["`nan`", "`10.0`", "`ValueError`"],
      why: ["One `nan` is enough to make the whole sum `nan`. `np.nansum` would give 10.", "একটি মান `nan` হলেই পুরো যোগফল `nan` হয়। `np.nansum` দিলে পেতেন ১০।"],
    },
    {
      q: ["How do you count the gaps in `x`?", "`x`-এ কয়টি মান নেই, তা কীভাবে গুনবেন?"],
      a: ["`np.count_nonzero(np.isnan(x))`", "`np.count_nonzero(x == np.nan)`", "`np.count_nonzero(np.nansum(x))`"],
      why: ["`x == np.nan` is false everywhere, because `nan` isn't equal to anything.", "`x == np.nan` সব জায়গায় মিথ্যা, কারণ `nan` কোনো কিছুর সমান নয়।"],
    },
    {
      q: ["A station was broken for the whole of May, and the report shows 0 mm for it. What is the cause?", "একটি স্টেশন পুরো মে মাস নষ্ট ছিল, অথচ প্রতিবেদনে ওই মাসের বৃষ্টি ০ মিলিমিটার। কারণ কী?"],
      a: [["`np.nansum` of only gaps is 0", "শুধু ফাঁকা মানের `np.nansum` হয় ০"], ["`np.isnan` changes gaps to 0", "`np.isnan` ফাঁকা মানকে ০ বানায়"], ["`np.nan` is the same as 0", "`np.nan` আর ০ একই জিনিস"]],
      why: ["Report the number of missing days next to the total. Otherwise the month looks dry.", "যোগফলের পাশে কয় দিনের হিসাব নেই তা-ও দেখান। নইলে মনে হবে মাসটি শুকনো ছিল।"],
    },
  ],
  "views-and-copies": [
    {
      q: ["`x = np.array([1, 2, 3, 4])`, `y = x[:2]`, `y[0] = 9`. What is `x` now?", "`x = np.array([1, 2, 3, 4])`, `y = x[:2]`, `y[0] = 9`। এখন `x` কী?"],
      a: ["`[9 2 3 4]`", "`[1 2 3 4]`", "`[9 2]`"],
      why: ["A slice is a view of the same memory, so the change is visible in both.", "Slice একই মেমোরির View, তাই পরিবর্তনটি দুই জায়গাতেই দেখা যায়।"],
    },
    {
      q: ["Which one gives a copy?", "কোনটি কপি দেয়?"],
      a: ["`x[x > 0]`", "`x[10:20]`", "`x.T`"],
      why: ["The values that a mask picks have no regular distance in the memory, so they must be copied.", "Mask যেসব মান বেছে নেয়, মেমোরিতে সেগুলোর দূরত্ব সমান নয়, তাই কপি করতেই হয়।"],
    },
    {
      q: ["Your function sets negative values to 0 and gets a slice of the caller's data. How do you protect that data?", "আপনার Function ঋণাত্মক মানকে ০ বানায়, আর তাকে দেওয়া হয় অন্যের তথ্যের একটি Slice। সেই তথ্য কীভাবে রক্ষা করবেন?"],
      a: [["Start with `values = values.copy()`", "শুরুতে `values = values.copy()` লিখে"], ["Start with `values = values[:]`", "শুরুতে `values = values[:]` লিখে"], ["Start with `values = values.T`", "শুরুতে `values = values.T` লিখে"]],
      why: ["The other two are only views. With a Python list, `[:]` makes a copy, but with an array it doesn't.", "বাকি দুটি শুধু View। Python-এর List-এ `[:]` কপি বানায়, কিন্তু Array-তে বানায় না।"],
    },
  ],
  "linear-algebra": [
    {
      q: ["`A` has the shape `(4, 3)` and `B` has `(3, 2)`. What is the shape of `A @ B`?", "`A`-এর Shape `(4, 3)`, `B`-এর `(3, 2)`। `A @ B`-এর Shape কী?"],
      a: ["`(4, 2)`", "`(3, 3)`", ["It raises a `ValueError`", "`ValueError` হবে"]],
      why: ["The inner lengths are both 3, so they fit and disappear. The outer ones are left.", "ভেতরের দুটি দৈর্ঘ্যই ৩, তাই গুণ করা যায়, আর ফলাফলে সেগুলো আর থাকে না। থাকে শুধু বাইরের দুটি।"],
    },
    {
      q: ["`quantities` is `[3, 2]` and `prices` is `[100, 50]`, both arrays. What gives the total of the order?", "`quantities` হলো `[3, 2]` আর `prices` হলো `[100, 50]`, দুটিই Array। অর্ডারের মোট দাম কোনটি দেয়?"],
      a: ["`quantities @ prices`", "`quantities * prices`", "`quantities + prices`"],
      why: ["`@` multiplies the pairs and adds them up: 400. `*` stops at `[300 100]`.", "`@` জোড়ায় জোড়ায় গুণ করে সব যোগ করে: ৪০০। `*` থেমে যায় `[300 100]`-তেই।"],
    },
    {
      q: ["You have 50 measured points and look for the straight line that fits best. Which function fits?", "৫০টি মাপা বিন্দু আছে, আর যে সরলরেখা সবচেয়ে ভালো মেলে সেটি চান। কোন Function মানায়?"],
      a: ["`np.linalg.lstsq`", "`np.linalg.solve`", "`np.linalg.inv`"],
      why: ["No line goes through all 50 points. `solve` and `inv` need a square matrix with an exact answer.", "কোনো রেখাই ৫০টি বিন্দুর সবগুলো ছুঁয়ে যায় না। `solve` ও `inv`-এর লাগে বর্গাকার Matrix, যার নিখুঁত উত্তর আছে।"],
    },
  ],
  "memory-and-speed": [
    {
      q: ["How much memory do a million `float32` values need?", "দশ লাখ `float32` মানের জন্য কত মেমোরি লাগে?"],
      a: [["4 million bytes", "৪০ লাখ Byte"], ["8 million bytes", "৮০ লাখ Byte"], ["32 million bytes", "৩ কোটি ২০ লাখ Byte"]],
      why: ["32 bits are 4 bytes. `x.nbytes` shows this number for any array.", "৩২ Bit মানে ৪ Byte। যেকোনো Array-র জন্য `x.nbytes` এই সংখ্যাটি দেখায়।"],
    },
    {
      q: ["Your Python function is slow on a large array, so you wrap it in `np.vectorize`. What changes?", "বড় Array-তে আপনার Python Function ধীর, তাই সেটিকে `np.vectorize` দিয়ে মুড়ে দিলেন। কী বদলাবে?"],
      a: [["The code is shorter, but still slow", "কোড ছোট হবে, কিন্তু ধীরই থাকবে"], ["The function is compiled and is fast", "Function-টি Compile হয়ে দ্রুত চলবে"], ["The work is shared by all processors", "কাজটি সব Processor-এ ভাগ হয়ে যাবে"]],
      why: ["Inside, it is still a Python loop. Use NumPy's own operations instead.", "ভেতরে এখনো Python-এর Loop-ই চলে। তার বদলে NumPy-এর নিজের হিসাবগুলো ব্যবহার করুন।"],
    },
    {
      q: ["A loop adds 10,000 values with `x = np.append(x, value)`. Why is it slow?", "একটি Loop ১০,০০০ মান যোগ করে `x = np.append(x, value)` দিয়ে। এটি ধীর কেন?"],
      a: [["Each round copies all the old values", "প্রতিবার আগের সব মান কপি হয়"], ["Each round sorts all the old values", "প্রতিবার আগের সব মান সাজানো হয়"], ["Each round saves the array to disk", "প্রতিবার Array-টি ডিস্কে লেখা হয়"]],
      why: ["An array can't grow. Create it in its full size, or collect the values in a list first.", "Array-র আকার বাড়ে না। শুরুতেই পুরো আকারে তৈরি করুন, অথবা আগে একটি List-এ মানগুলো জমা করুন।"],
    },
  ],
  "saving-and-memmap": [
    {
      q: ["You want to keep three arrays with names in one file. Which format fits?", "নামসহ তিনটি Array এক ফাইলে রাখতে চান। কোন ধরনের ফাইল মানায়?"],
      a: ["`.npz`", "`.npy`", "`.csv`"],
      why: ["`np.savez_compressed` puts several arrays into one file. An `.npy` file holds only one.", "`np.savez_compressed` কয়েকটি Array এক ফাইলে রাখে। `.npy` ফাইলে থাকে একটিই।"],
    },
    {
      q: ["A file has 40 GB, and your computer has 8 GB of memory. How do you add up its values?", "ফাইলটি ৪০ GB, আর আপনার কম্পিউটারের মেমোরি ৮ GB। এর মানগুলো কীভাবে যোগ করবেন?"],
      a: [["Open it with `mmap_mode=\"r\"`, and read it in pieces", "`mmap_mode=\"r\"` দিয়ে খুলে অংশে অংশে পড়ে"], ["Load it with `np.load`, and then delete one half", "`np.load` দিয়ে এনে অর্ধেক মুছে ফেলে"], ["Open it with `np.loadtxt`, and round all values", "`np.loadtxt` দিয়ে খুলে সব মান Round করে"]],
      why: ["The operating system then reads only the piece that you are working on.", "তখন Operating System শুধু সেই অংশটুকুই পড়ে, যা নিয়ে আপনি কাজ করছেন।"],
    },
    {
      q: ["`np.load` refuses a file from an unknown website: \"Object arrays cannot be loaded when allow_pickle=False\". What do you do?", "অচেনা ওয়েবসাইটের একটি ফাইল `np.load` খুলল না: \"Object arrays cannot be loaded when allow_pickle=False\"। কী করবেন?"],
      a: [["Leave it, because it could run code", "খুলব না, কারণ এটি কোড চালাতে পারে"], ["Set `allow_pickle=True` and try again", "`allow_pickle=True` দিয়ে আবার চেষ্টা করব"], ["Rename it to `.npz` and load it then", "নাম বদলে `.npz` করে তারপর খুলব"]],
      why: ["Loading `pickle` data can run hidden code. Ask for the data as `.csv` or as an array of numbers.", "`pickle` খুললে লুকানো কোড চলতে পারে। তথ্যটি `.csv` হিসেবে বা সংখ্যার Array হিসেবে চেয়ে নিন।"],
    },
  ],
};
