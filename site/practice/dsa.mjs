export default {
  "big-o": [
    {
      q: ["A function has a loop over all orders, and after it a second loop over all orders. What is its running time?", "একটি Function-এ সব অর্ডারের ওপর একটি Loop, তারপর সব অর্ডারের ওপর আরেকটি Loop আছে। এর সময় কত?"],
      a: ["O(n)", "O(n²)", "O(log n)"],
      why: ["The loops run one after the other, so it is n + n = 2n steps, and fixed factors are left out. Only a loop inside a loop gives O(n²).", "Loop দুটি একটির পর একটি চলে, তাই ধাপ হয় n + n = 2n, আর নির্দিষ্ট গুণক বাদ যায়। Loop-এর ভেতরে Loop থাকলে তবেই O(n²)।"],
    },
    {
      q: ["`for number in new: if number in old: print(number)`. Both are lists with n items. What is the running time?", "`for number in new: if number in old: print(number)`। দুটিই n টি মানের List। সময় কত?"],
      a: ["O(n²)", "O(n)", "O(n log n)"],
      why: ["`in` goes through the whole list `old` for each number. If `old` were a set, it would be O(n) on average.", "প্রতিটি সংখ্যার জন্য `in` পুরো `old` List দেখে। `old` একটি Set হলে গড়ে O(n) হতো।"],
    },
    {
      q: ["An O(n²) program needs 3 seconds for 10,000 orders. About how long for 20,000?", "একটি O(n²) প্রোগ্রামের ১০,০০০ অর্ডারে লাগে ৩ সেকেন্ড। ২০,০০০ অর্ডারে মোটামুটি কত লাগবে?"],
      a: [["12 seconds", "১২ সেকেন্ড"], ["6 seconds", "৬ সেকেন্ড"], ["9 seconds", "৯ সেকেন্ড"]],
      why: ["Twice as much data means 2² = 4 times as many steps.", "তথ্য দ্বিগুণ হলে ধাপ হয় 2² = 4 গুণ।"],
    },
  ],
  "arrays-and-lists": [
    {
      q: ["Which step is O(n) for a Python list?", "Python-এর List-এ কোন কাজটি O(n)?"],
      a: ["`items.insert(0, x)`", "`items[500]`", "`items.append(x)`"],
      why: ["Every value behind the new one must move one place. Reading by index is O(1), and `append` is O(1) amortized.", "নতুন মানের পেছনের সব মানকে এক ঘর করে সরতে হয়। Index দিয়ে পড়া O(1), আর `append` হলো Amortized O(1)।"],
    },
    {
      q: ["What does \"`append` is O(1) amortized\" mean?", "\"`append` হলো Amortized O(1)\" মানে কী?"],
      a: [["O(1) on average over many calls", "অনেকবার চালালে গড়ে O(1)"], ["O(1) for each single call", "প্রতিবারই ঠিক O(1)"], ["O(1) only while the list is short", "List ছোট থাকলেই কেবল O(1)"]],
      why: ["Now and then the block is full and everything is copied, which is O(n). Spread over all calls, that is a fixed cost for each.", "মাঝে মাঝে জায়গা ভরে গেলে সব মান কপি হয়, সেটি O(n)। সব ডাকের মধ্যে ভাগ করে দিলে প্রতিটির ভাগে পড়ে নির্দিষ্ট একটি খরচ।"],
    },
    {
      q: ["`shelf = [[0] * 2] * 2`, then `shelf[0][1] = 7`. What is in `shelf`?", "`shelf = [[0] * 2] * 2`, এরপর `shelf[0][1] = 7`। `shelf`-এ কী আছে?"],
      a: ["`[[0, 7], [0, 7]]`", "`[[0, 7], [0, 0]]`", "`[[7, 7], [0, 0]]`"],
      why: ["Both rows are the same list. Create each row on its own: `[[0] * 2 for _ in range(2)]`.", "দুটি সারি আসলে একই List। প্রতিটি সারি আলাদা করে তৈরি করুন: `[[0] * 2 for _ in range(2)]`।"],
    },
  ],
  strings: [
    {
      q: ["You build a text from 50,000 parts. Which way is the safest choice for speed?", "৫০,০০০টি অংশ থেকে একটি লেখা বানাবেন। গতির দিক থেকে কোনটি সবচেয়ে নিশ্চিত উপায়?"],
      a: ["`\"\".join(parts)`", "`text += part`", "`text = part + text`"],
      why: ["`join` creates the text once, in O(n). With `+`, Python may copy all earlier letters again and again.", "`join` লেখাটি একবারেই তৈরি করে, সময় O(n)। `+` দিয়ে জুড়লে আগের সব অক্ষর বারবার কপি হতে পারে।"],
    },
    {
      q: ["`name = \"mirpur\"`, then `name[0] = \"M\"`. What happens?", "`name = \"mirpur\"`, এরপর `name[0] = \"M\"`। কী হবে?"],
      a: [["Python raises a `TypeError`", "Python `TypeError` দেবে"], ["`name` becomes `\"Mirpur\"`", "`name` হয়ে যাবে `\"Mirpur\"`"], ["`name` stays the same, without an error", "ত্রুটি ছাড়াই `name` আগের মতো থাকবে"]],
      why: ["A string can't be changed. Build a new one, such as `\"M\" + name[1:]`.", "String বদলানো যায় না। নতুন একটি বানান, যেমন `\"M\" + name[1:]`।"],
    },
    {
      q: ["Two words with n letters each: are they anagrams? Which way is O(n)?", "n অক্ষরের দুটি শব্দ Anagram কি না, তা কোন উপায়ে O(n) সময়ে জানা যায়?"],
      a: [["Count the letters of both", "দুটির অক্ষর গুনে মেলানো"], ["Sort the letters of both", "দুটির অক্ষর সাজিয়ে মেলানো"], ["Compare each letter with each other letter", "প্রতিটি অক্ষর অন্য সব অক্ষরের সঙ্গে মেলানো"]],
      why: ["Counting looks at each letter once. Sorting works too, but takes O(n log n), and comparing all pairs takes O(n²).", "গুনতে গেলে প্রতিটি অক্ষর একবারই দেখতে হয়। সাজিয়েও হয়, তবে লাগে O(n log n), আর সব জোড়া মেলাতে O(n²)।"],
    },
  ],
  "hash-maps": [
    {
      q: ["Two different keys land in the same bucket. What does a hash map with chaining do?", "দুটি আলাদা Key একই Bucket-এ পড়ল। Chaining ব্যবহার করা Hash Map কী করবে?"],
      a: [["It keeps both in this bucket", "একই Bucket-এ দুটিই রাখবে"], ["It replaces the older pair", "আগেরটির জায়গায় নতুনটি বসাবে"], ["It raises a `KeyError`", "`KeyError` দেবে"]],
      why: ["Each bucket is a short list. When you search, the keys in it are compared one by one.", "প্রতিটি Bucket একটি ছোট তালিকা। খোঁজার সময় এর Key-গুলো একে একে মেলানো হয়।"],
    },
    {
      q: ["What is the worst case for finding a key in a hash map, and when does it happen?", "Hash Map-এ Key খোঁজার সবচেয়ে খারাপ সময় কত, আর কখন এমন হয়?"],
      a: [["O(n), if all keys share a bucket", "O(n), সব Key এক Bucket-এ পড়লে"], ["O(log n), if the keys are sorted", "O(log n), Key-গুলো সাজানো থাকলে"], ["O(1), it is always the same", "O(1), সব সময় একই"]],
      why: ["Then the hash map is no better than a list. A good hash function and growing in time make this very rare.", "তখন Hash Map আর List-এ তফাত থাকে না। ভালো Hash Function থাকলে এবং সময়মতো বড় হলে এমনটি খুব কমই ঘটে।"],
    },
    {
      q: ["Which one can be the key of a `dict`?", "কোনটি `dict`-এর Key হতে পারে?"],
      a: ["`(\"Mirpur\", 12)`", "`[\"Mirpur\", 12]`", "`{\"Mirpur\": 12}`"],
      why: ["A key must be hashable. A tuple of texts and numbers is. A list and a dict can change, so they aren't.", "Key-কে Hashable হতে হয়। লেখা ও সংখ্যার Tuple তা-ই। List ও Dict বদলানো যায়, তাই এগুলো Hashable নয়।"],
    },
  ],
  "stacks-and-queues": [
    {
      q: ["You push A, B and C on a stack, pop once and push D. What does the next pop give?", "একটি Stack-এ A, B ও C রাখলেন, একবার pop করলেন, তারপর D রাখলেন। এরপরের pop কী দেবে?"],
      a: ["D", "C", "A"],
      why: ["The first pop takes C. D is then the last one in, so it is the first one out.", "প্রথম pop নেয় C। এরপর সবার শেষে ঢুকেছে D, তাই আগে বের হয় সেটিই।"],
    },
    {
      q: ["Orders should be packed in the order in which they arrive. What do you use in Python?", "যে অর্ডার আগে আসে, সেটি আগে প্যাক হবে। Python-এ কী ব্যবহার করবেন?"],
      a: [["A `deque` with `popleft()`", "`deque` ও `popleft()`"], ["A `list` with `pop()`", "`list` ও `pop()`"], ["A `set` with `pop()`", "`set` ও `pop()`"]],
      why: ["That is a queue, and `popleft()` is O(1). `pop()` on a list takes the newest order, and a set has no order.", "এটি একটি Queue, আর `popleft()` হলো O(1)। List-এর `pop()` সবচেয়ে নতুন অর্ডারটি নেয়, আর Set-এ কোনো ক্রম নেই।"],
    },
    {
      q: ["In a circular queue with 5 places, the last parcel is at index 4. Where does the next one go, if there is room?", "৫ ঘরের একটি Circular Queue-তে শেষ পার্সেলটি আছে 4 নম্বর Index-এ। জায়গা থাকলে পরেরটি কোথায় যাবে?"],
      a: [["Index 0", "Index 0"], ["Index 5", "Index 5"], ["Index 3", "Index 3"]],
      why: ["(4 + 1) % 5 is 0. The queue goes on at the start, so no parcel has to move.", "(4 + 1) % 5 হলো 0। Queue আবার শুরু থেকে চলতে থাকে, তাই কোনো পার্সেল সরাতে হয় না।"],
    },
  ],
  "linked-lists": [
    {
      q: ["What is quicker in a linked list than in an array?", "Array-র তুলনায় Linked List-এ কোনটি দ্রুত হয়?"],
      a: [["Adding at the front", "শুরুতে যোগ করা"], ["Reading item number 500", "৫০০ নম্বর মানটি পড়া"], ["Searching for a value", "একটি মান খোঁজা"]],
      why: ["Only one pointer changes, so it is O(1). Reading by number is O(n), because you must walk there.", "শুধু একটি Pointer বদলায়, তাই O(1)। নম্বর ধরে পড়তে গেলে হেঁটে যেতে হয়, তাই O(n)।"],
    },
    {
      q: ["`before = None` stands above a loop with: `following = stop.next`, `stop.next = before`, `before, stop = stop, following`. What does the loop do?", "`before = None` লিখে একটি Loop শুরু হলো: `following = stop.next`, `stop.next = before`, `before, stop = stop, following`। Loop-টি কী করে?"],
      a: [["It reverses the list", "তালিকাটি উল্টে দেয়"], ["It copies the list", "তালিকাটি কপি করে"], ["It empties the list", "তালিকাটি খালি করে"]],
      why: ["Each node now points to the one before it. In the end, `before` is the new first node.", "প্রতিটি Node এখন তার আগেরটিকে নির্দেশ করে। শেষে `before`-ই হয় নতুন প্রথম Node।"],
    },
    {
      q: ["A slow pointer takes one step, a fast one takes two. They meet at the same node. What do you know?", "একটি Pointer এক ধাপ করে, আরেকটি দুই ধাপ করে এগোয়। দুটি একই Node-এ মিলে গেল। এতে কী বোঝা যায়?"],
      a: [["The list goes in a circle", "তালিকাটি চক্রে ঘুরছে"], ["The list is sorted", "তালিকাটি সাজানো"], ["The list has an even length", "তালিকার দৈর্ঘ্য জোড় সংখ্যা"]],
      why: ["Without a circle, the fast one would reach `None`. This needs O(n) time and only O(1) memory.", "চক্র না থাকলে দ্রুত Pointer-টি `None`-এ পৌঁছে যেত। এতে সময় লাগে O(n), আর মেমোরি মাত্র O(1)।"],
    },
  ],
  recursion: [
    {
      q: ["What happens if a recursive function has no base case?", "Recursive Function-এ Base Case না থাকলে কী হয়?"],
      a: [["Python stops it with a `RecursionError`", "Python `RecursionError` দিয়ে থামায়"], ["Python returns `None` after a while", "কিছুক্ষণ পর Python `None` ফেরত দেয়"], ["Python runs it only once", "Python এটি একবারই চালায়"]],
      why: ["The calls never end, and each one waits on the call stack. At about 1,000 open calls, Python gives up.", "ডাকা শেষ হয় না, আর প্রতিটি ডাক Call Stack-এ অপেক্ষা করে। প্রায় ১,০০০টি খোলা ডাকের পর Python থামিয়ে দেয়।"],
    },
    {
      q: ["`def f(n): return 0 if n == 0 else n + f(n - 1)`. What does `f(4)` give?", "`def f(n): return 0 if n == 0 else n + f(n - 1)`। `f(4)` কত?"],
      a: ["`10`", "`4`", "`24`"],
      why: ["4 + 3 + 2 + 1 + 0 = 10. It makes five calls, so time and memory are O(n).", "4 + 3 + 2 + 1 + 0 = 10। এতে পাঁচটি ডাক হয়, তাই সময় ও মেমোরি দুটিই O(n)।"],
    },
    {
      q: ["Which formula belongs to merge sort?", "Merge Sort-এর সূত্র কোনটি?"],
      a: ["T(n) = 2T(n/2) + O(n)", "T(n) = T(n − 1) + O(1)", "T(n) = T(n/2) + O(1)"],
      why: ["Two halves are sorted, then merged in O(n). The result is O(n log n). The last formula is binary search.", "দুই অর্ধেক আলাদা করে সাজানো হয়, তারপর O(n) সময়ে জোড়া হয়। ফল O(n log n)। শেষ সূত্রটি Binary Search-এর।"],
    },
  ],
  "binary-search": [
    {
      q: ["How many steps does binary search need at most for a million sorted values?", "দশ লাখ সাজানো মানের মধ্যে Binary Search-এর সবচেয়ে বেশি কত ধাপ লাগে?"],
      a: [["20", "২০"], ["1,000", "১,০০০"], ["500,000", "৫,০০,০০০"]],
      why: ["Each step halves the rest, and 2²⁰ is a little more than a million.", "প্রতিটি ধাপে বাকি অংশ অর্ধেক হয়, আর 2²⁰ দশ লাখের একটু বেশি।"],
    },
    {
      q: ["The orders are not sorted, and you must find one number a single time. What is quickest?", "অর্ডারগুলো সাজানো নেই, আর মাত্র একবার একটি নম্বর খুঁজতে হবে। কোনটি সবচেয়ে দ্রুত?"],
      a: [["Go through the list once", "List-টি একবার দেখে যাওয়া"], ["Sort it, then use binary search", "সাজিয়ে নিয়ে Binary Search চালানো"], ["Use binary search right away", "সরাসরি Binary Search চালানো"]],
      why: ["One pass is O(n), but sorting costs O(n log n). Binary search on unsorted data gives wrong answers.", "একবার দেখে যাওয়া O(n), কিন্তু সাজাতেই লাগে O(n log n)। এলোমেলো তথ্যে Binary Search ভুল উত্তর দেয়।"],
    },
    {
      q: ["What does `bisect_left([10, 20, 20, 30], 20)` give?", "`bisect_left([10, 20, 20, 30], 20)` কী দেয়?"],
      a: ["`1`", "`2`", "`3`"],
      why: ["It gives the first place whose value is at least 20. `bisect_right` would give 3.", "যে প্রথম জায়গার মান অন্তত 20, সেটির Index দেয়। `bisect_right` দিত 3।"],
    },
  ],
  sorting: [
    {
      q: ["Which algorithm needs O(n log n) even in the worst case?", "সবচেয়ে খারাপ অবস্থাতেও কোন অ্যালগরিদমের সময় O(n log n)?"],
      a: ["Merge sort", "Quick sort", "Insertion sort"],
      why: ["Merge sort always halves the list. Quick sort becomes O(n²) with bad pivots, and insertion sort with data in reverse order.", "Merge Sort সব সময় List অর্ধেক করে। Pivot খারাপ হলে Quick Sort হয় O(n²), আর তথ্য উল্টো ক্রমে থাকলে Insertion Sort-ও।"],
    },
    {
      q: ["Orders are sorted by time. You sort them by area with a stable method. What is true now?", "অর্ডারগুলো সময় অনুযায়ী সাজানো। এবার Stable কোনো পদ্ধতিতে এলাকা অনুযায়ী সাজালেন। এখন কোনটি ঠিক?"],
      a: [["Each area is still in order of time", "প্রতিটি এলাকার ভেতরে সময়ের ক্রম ঠিক আছে"], ["The order of time is lost everywhere", "সময়ের ক্রম সব জায়গায় হারিয়ে গেছে"], ["Areas with few orders come first", "কম অর্ডারের এলাকাগুলো আগে এসেছে"]],
      why: ["Stable means that equal items keep their order. Python's `sorted()` is stable.", "Stable মানে সমান মানগুলোর আগের ক্রম বজায় থাকে। Python-এর `sorted()` Stable।"],
    },
    {
      q: ["`numbers = [3, 1, 2].sort()`. What is in `numbers`?", "`numbers = [3, 1, 2].sort()`। `numbers`-এ কী আছে?"],
      a: ["`None`", "`[1, 2, 3]`", "`[3, 1, 2]`"],
      why: ["`sort()` changes the list and returns nothing. Use `sorted([3, 1, 2])` for a new list.", "`sort()` List-টিকেই বদলায়, কিছু ফেরত দেয় না। নতুন List চাইলে `sorted([3, 1, 2])` লিখুন।"],
    },
  ],
  "two-pointers": [
    {
      q: ["The list is sorted. The two outer weights together are too small. Which pointer moves?", "List-টি সাজানো। দুই প্রান্তের ওজন যোগ করে দেখা গেল কম হচ্ছে। কোন Pointer সরবে?"],
      a: [["The left one, to the right", "বাঁ দিকেরটি, ডানে"], ["The right one, to the left", "ডান দিকেরটি, বাঁয়ে"], ["Both, towards the middle", "দুটিই, মাঝের দিকে"]],
      why: ["Only a larger left value can raise the total. Moving both could miss the right pair.", "বাঁ দিকের মান বড় হলেই কেবল যোগফল বাড়ে। দুটি একসঙ্গে সরালে সঠিক জোড়া বাদ পড়তে পারে।"],
    },
    {
      q: ["You need the places of two prices that make ৳500. The list is not sorted. What fits best?", "যে দুটি দামে ৳500 হয়, List-এ সেগুলোর Index লাগবে। List-টি সাজানো নয়। কোনটি সবচেয়ে মানায়?"],
      a: [["One pass with a dict", "Dict নিয়ে একবার দেখে যাওয়া"], ["Two pointers from both ends", "দুই প্রান্ত থেকে দুটি Pointer"], ["Binary search for each price", "প্রতিটি দামের জন্য Binary Search"]],
      why: ["Sorting would lose the places, and the other two need sorted data. The dict gives O(n) time with O(n) memory.", "সাজালে আগের Index হারিয়ে যায়, আর বাকি দুটির জন্য সাজানো তথ্য লাগে। Dict-এ সময় O(n), মেমোরিও O(n)।"],
    },
    {
      q: ["What is the running time for three values with a certain total, if you sort and then use two pointers?", "আগে সাজিয়ে তারপর Two Pointers দিয়ে নির্দিষ্ট যোগফলের তিনটি মান খুঁজলে সময় কত?"],
      a: ["O(n²)", "O(n)", "O(n³)"],
      why: ["For each of the n first values, the two pointers need one pass of O(n). Sorting with O(n log n) is less than that.", "n টি প্রথম মানের প্রতিটির জন্য দুটি Pointer একবার O(n) পথ পার হয়। সাজানোর O(n log n) এর চেয়ে কম।"],
    },
  ],
  "sliding-window": [
    {
      q: ["The total of days 1 to 7 is known. How do you get days 2 to 8 in one step?", "১ থেকে ৭ তারিখের মোট জানা আছে। এক ধাপে ২ থেকে ৮ তারিখের মোট কীভাবে পাবেন?"],
      a: [["Add day 8, take away day 1", "৮ তারিখ যোগ, ১ তারিখ বিয়োগ"], ["Add day 8, take away day 7", "৮ তারিখ যোগ, ৭ তারিখ বিয়োগ"], ["Add up days 2 to 8 again", "২ থেকে ৮ তারিখ আবার যোগ"]],
      why: ["The window moves by one: a new value enters, the oldest one leaves. Adding up again would be O(k) for each step.", "Window এক ঘর সরে: নতুন একটি মান ঢোকে, সবচেয়ে পুরোনোটি বের হয়। আবার যোগ করলে প্রতি ধাপে O(k) লাগত।"],
    },
    {
      q: ["A sliding window has a `while` inside a `for`. Why is it still O(n)?", "Sliding Window-তে `for`-এর ভেতরে `while` থাকে। তবু সময় O(n) কেন?"],
      a: [["The left edge moves n times at most in total", "বাঁ প্রান্ত সব মিলিয়ে সর্বোচ্চ n বার সরে"], ["The `while` runs only once for each value", "প্রতিটি মানের জন্য `while` একবারই চলে"], ["The window has a fixed size", "Window-র আকার নির্দিষ্ট"]],
      why: ["Each value enters once and leaves at most once, so there are at most 2n moves in the whole run.", "প্রতিটি মান একবার ঢোকে আর সর্বোচ্চ একবার বের হয়, তাই পুরো কাজে নড়াচড়া সর্বোচ্চ 2n।"],
    },
    {
      q: ["Which task fits a sliding window?", "Sliding Window কোন কাজে মানায়?"],
      a: [["The longest run of days with total costs below ৳5,000", "টানা সবচেয়ে বেশি কত দিনের মোট খরচ ৳5,000-এর নিচে"], ["The two parcels with the largest weights", "সবচেয়ে ভারী দুটি পার্সেল"], ["The shortest way from Uttara to Badda", "উত্তরা থেকে বাড্ডার সবচেয়ে ছোট পথ"]],
      why: ["It asks for a part without gaps, and more days can only raise the cost. The others have nothing to do with neighbors in a list.", "এখানে মাঝে ফাঁক নেই এমন একটি অংশ চাওয়া হয়েছে, আর দিন বাড়লে খরচ কেবল বাড়ে। বাকি দুটি তালিকার পাশাপাশি মান নিয়ে নয়।"],
    },
  ],
  "binary-trees": [
    {
      q: ["The root is A, its left child is B and its right child is C. What does postorder give?", "Root হলো A, তার বাঁ Child B, ডান Child C। Postorder-এ কী পাওয়া যায়?"],
      a: ["B, C, A", "A, B, C", "B, A, C"],
      why: ["Postorder visits both sides first and then the node. A, B, C is preorder, and B, A, C is inorder.", "Postorder আগে দুই পাশ দেখে, তারপর Node-টি। A, B, C হলো Preorder, আর B, A, C হলো Inorder।"],
    },
    {
      q: ["How many nodes can a binary tree with 4 levels have at most?", "৪ স্তরের একটি Binary Tree-তে সবচেয়ে বেশি কয়টি Node থাকতে পারে?"],
      a: [["15", "১৫"], ["16", "১৬"], ["8", "৮"]],
      why: ["1 + 2 + 4 + 8 = 15, which is 2⁴ − 1. The last level alone has 8.", "1 + 2 + 4 + 8 = 15, অর্থাৎ 2⁴ − 1। শুধু শেষ স্তরেই থাকে ৮টি।"],
    },
    {
      q: ["Which structure do you need to visit a tree level by level?", "Tree-র Node-গুলো স্তর ধরে ধরে দেখতে কোন কাঠামো লাগে?"],
      a: [["A queue", "Queue"], ["A stack", "Stack"], ["A heap", "Heap"]],
      why: ["The children wait behind the nodes of the current level. With a stack, you would go down first.", "এই স্তরের Node-গুলোর পেছনে তাদের Child অপেক্ষা করে। Stack নিলে আগে নিচে নামা হতো।"],
    },
  ],
  "binary-search-trees": [
    {
      q: ["You add 1, 2, 3, 4, 5 in this order to a simple search tree. What is its height in levels?", "সাধারণ একটি Search Tree-তে 1, 2, 3, 4, 5 এই ক্রমে যোগ করলেন। এর উচ্চতা কত স্তর?"],
      a: [["5", "৫"], ["3", "৩"], ["2", "২"]],
      why: ["Each value goes to the right of the last one, so the tree is a chain, and searching is O(n). A balanced tree would have 3 levels.", "প্রতিটি মান আগেরটির ডানে যায়, তাই Tree-টি হয় একটি শিকল, আর খুঁজতে লাগে O(n)। ভারসাম্য থাকলে হতো ৩ স্তর।"],
    },
    {
      q: ["Which walk gives the values of a search tree from small to large?", "কোন ক্রমে দেখলে Search Tree-র মান ছোট থেকে বড় পাওয়া যায়?"],
      a: ["Inorder", "Preorder", "Postorder"],
      why: ["Inorder visits the smaller left side, then the node, then the larger right side.", "Inorder আগে ছোট মানের বাঁ দিক, তারপর Node, তারপর বড় মানের ডান দিক দেখে।"],
    },
    {
      q: ["You remove a node with two children. Which value can take its place?", "দুটি Child আছে এমন একটি Node মুছবেন। তার জায়গায় কোন মান বসতে পারে?"],
      a: [["The smallest one of its right side", "ডান দিকের সবচেয়ে ছোট মান"], ["The largest one of its right side", "ডান দিকের সবচেয়ে বড় মান"], ["Its left child, in every case", "সব ক্ষেত্রে তার বাঁ Child"]],
      why: ["It is larger than the whole left side and smaller than the rest of the right side. The largest one of the left side works too.", "এটি পুরো বাঁ দিকের চেয়ে বড়, আবার ডান দিকের বাকি সবার চেয়ে ছোট। বাঁ দিকের সবচেয়ে বড় মান দিয়েও হয়।"],
    },
  ],
  heaps: [
    {
      q: ["Which list is a min heap?", "কোন List-টি একটি Min Heap?"],
      a: ["`[2, 5, 3, 9, 6]`", "`[2, 5, 3, 4, 6]`", "`[3, 2, 5, 9, 6]`"],
      why: ["Every parent must not be larger than its children. In the second list, 5 stands above 4. In the third one, 3 stands above 2.", "কোনো Parent তার Child-এর চেয়ে বড় হতে পারবে না। দ্বিতীয়টিতে 5 আছে 4-এর ওপরে, তৃতীয়টিতে 3 আছে 2-এর ওপরে।"],
    },
    {
      q: ["Where are the children of index 3 in a heap that starts at index 0?", "Index 0 থেকে শুরু হওয়া Heap-এ 3 নম্বর Index-এর Child কোথায় থাকে?"],
      a: [["At 7 and 8", "7 ও 8-এ"], ["At 6 and 7", "6 ও 7-এ"], ["At 4 and 5", "4 ও 5-এ"]],
      why: ["2 · 3 + 1 = 7 and 2 · 3 + 2 = 8. The parent of index 3 is at (3 − 1) // 2 = 1.", "2 · 3 + 1 = 7 এবং 2 · 3 + 2 = 8। আর 3 নম্বরের Parent আছে (3 − 1) // 2 = 1-এ।"],
    },
    {
      q: ["You need the 10 highest fees out of a million. What saves the most memory?", "দশ লাখ চার্জের মধ্যে সবচেয়ে বেশি ১০টি দরকার। কোনটিতে মেমোরি সবচেয়ে কম লাগে?"],
      a: [["A min heap with 10 fees", "১০টি চার্জের Min Heap"], ["A sorted list of all fees", "সব চার্জের সাজানো List"], ["A max heap of all fees", "সব চার্জের Max Heap"]],
      why: ["Its smallest fee is at the top and leaves when a better one comes. That takes O(n log k) time and O(k) memory.", "সবচেয়ে ছোট চার্জটি থাকে ওপরে, আর তার চেয়ে ভালো কিছু এলে সেটিই বেরিয়ে যায়। সময় O(n log k), মেমোরি O(k)।"],
    },
  ],
  graphs: [
    {
      q: ["A map has 10,000 areas and 15,000 roads. How do you store it?", "একটি মানচিত্রে ১০,০০০ এলাকা ও ১৫,০০০ রাস্তা আছে। কীভাবে রাখবেন?"],
      a: [["As an adjacency list", "Adjacency List হিসেবে"], ["As an adjacency matrix", "Adjacency Matrix হিসেবে"], ["As a binary tree", "Binary Tree হিসেবে"]],
      why: ["The list has about 30,000 entries. A matrix would have 100 million places, nearly all of them empty.", "List-এ থাকবে প্রায় ৩০,০০০টি তথ্য। Matrix-এ লাগত ১০ কোটি ঘর, যার প্রায় সবই ফাঁকা।"],
    },
    {
      q: ["`city.setdefault(\"Uttara\", {})[\"Banani\"] = 25` is the only line for a road that works both ways. What goes wrong?", "দুই দিকেই চলা যায় এমন রাস্তার জন্য শুধু `city.setdefault(\"Uttara\", {})[\"Banani\"] = 25` লেখা হলো। সমস্যা কী?"],
      a: [["There is no way from Banani to Uttara", "বনানী থেকে উত্তরার পথ নেই"], ["Uttara loses its other roads", "উত্তরার অন্য রাস্তাগুলো মুছে যায়"], ["Python raises a `KeyError` in this line", "এই লাইনেই `KeyError` হয়"]],
      why: ["Without directions, each road must be stored at both ends. `setdefault` keeps the roads that are there already.", "দিকহীন রাস্তা দুই প্রান্তেই লিখে রাখতে হয়। আগে থেকে থাকা রাস্তা `setdefault` মোছে না।"],
    },
    {
      q: ["A connected graph without a cycle has 12 vertices. How many edges does it have?", "চক্র নেই এমন একটি সংযুক্ত Graph-এ ১২টি Vertex আছে। Edge কয়টি?"],
      a: [["11", "১১"], ["12", "১২"], ["24", "২৪"]],
      why: ["Such a graph is a tree, and a tree always has V − 1 edges.", "এমন Graph-ই হলো Tree, আর Tree-তে সব সময় V − 1টি Edge থাকে।"],
    },
  ],
  "bfs-and-dfs": [
    {
      q: ["You look for the way with the fewest changes of bus. Which search do you use?", "সবচেয়ে কমবার বাস বদলাতে হয় এমন পথ খুঁজছেন। কোন Search ব্যবহার করবেন?"],
      a: ["BFS", "DFS", ["Both find it", "দুটিতেই পাওয়া যায়"]],
      why: ["BFS reaches all places with one change before those with two. The first way that DFS finds may be a long detour.", "এক বদলে যাওয়া যায় এমন সব জায়গা BFS আগে দেখে, তারপর দুই বদলের জায়গা। DFS প্রথমে যে পথ পায়, সেটি অনেক ঘুরপথ হতে পারে।"],
    },
    {
      q: ["When should BFS mark an area as seen?", "BFS কখন একটি এলাকাকে দেখা হয়েছে বলে চিহ্ন দেবে?"],
      a: [["When it enters the queue", "Queue-তে ঢোকার সময়"], ["When it leaves the queue", "Queue থেকে বের হওয়ার সময়"], ["When all its neighbors are done", "তার সব প্রতিবেশীর কাজ শেষ হলে"]],
      why: ["Otherwise several neighbors add it again before its turn comes, and the queue grows without need.", "নইলে তার পালা আসার আগেই কয়েকটি প্রতিবেশী তাকে আবার যোগ করে, আর Queue অকারণে বড় হয়।"],
    },
    {
      q: ["For which graph does a topological order exist?", "কোন Graph-এর Topological Order থাকে?"],
      a: [["A directed graph without a cycle", "চক্র নেই এমন Directed Graph"], ["An undirected graph in one piece", "দিকহীন, তবে সংযুক্ত Graph"], ["A directed graph with one cycle", "একটি চক্র আছে এমন Directed Graph"]],
      why: ["If packing needs paying and paying needs packing, neither can come first.", "প্যাক করতে যদি আগে দাম দিতে হয়, আবার দাম দিতে আগে প্যাক করতে হয়, তাহলে কোনোটিই আগে আসতে পারে না।"],
    },
  ],
  backtracking: [
    {
      q: ["Every list in `loads` is empty at the end. Which line is wrong?", "শেষে `loads`-এর সব List খালি। কোন লাইনটি ভুল?"],
      a: ["`loads.append(chosen)`", "`chosen.append(weight)`", "`chosen.pop()`"],
      why: ["It saves the same list again and again, and the undo steps empty it. Save a copy: `chosen[:]`.", "এতে বারবার একই List জমা হয়, আর ফেরত যাওয়ার ধাপগুলো সেটি খালি করে দেয়। কপি জমা রাখুন: `chosen[:]`।"],
    },
    {
      q: ["What is pruning?", "Pruning কী?"],
      a: [["Leaving out choices that can't work", "কাজ হবে না এমন পথ আগেই বাদ দেওয়া"], ["Saving the results of earlier calls", "আগের ডাকগুলোর ফল জমিয়ে রাখা"], ["Sorting the results at the end", "শেষে ফলাফলগুলো সাজানো"]],
      why: ["If the van is too heavy already, no further parcel can repair that. The whole branch is skipped.", "ভ্যান এরই মধ্যে বেশি ভারী হলে আরও পার্সেল দিয়ে তা ঠিক হবে না। তাই পুরো শাখাটিই বাদ যায়।"],
    },
    {
      q: ["How many different choices are there from 10 parcels, if each one is taken or left?", "১০টি পার্সেলের প্রতিটি নেওয়া বা রেখে দেওয়া যায়। মোট কত রকম বাছাই সম্ভব?"],
      a: [["1,024", "১,০২৪"], ["100", "১০০"], ["20", "২০"]],
      why: ["Two options for each parcel make 2¹⁰. With 30 parcels, it is more than a billion.", "প্রতিটি পার্সেলে দুটি বিকল্প, তাই 2¹⁰। পার্সেল ৩০টি হলে সংখ্যাটি ১০০ কোটির বেশি।"],
    },
  ],
  "dynamic-programming": [
    {
      q: ["Which sign tells you that dynamic programming may help?", "কোন লক্ষণ দেখলে বোঝা যায় Dynamic Programming কাজে লাগতে পারে?"],
      a: [["The same smaller questions come up again", "একই ছোট প্রশ্ন বারবার আসে"], ["The data is already sorted by its size", "তথ্য আগে থেকেই আকার অনুযায়ী সাজানো"], ["Every possible solution must be printed", "সম্ভাব্য প্রতিটি সমাধান দেখাতে হয়"]],
      why: ["Then keeping the answers saves work. If the smaller questions are all different, as in merge sort, there is nothing to save.", "তখন উত্তর জমিয়ে রাখলে কাজ বাঁচে। Merge Sort-এর মতো সব ছোট প্রশ্ন আলাদা হলে জমিয়ে লাভ নেই।"],
    },
    {
      q: ["`best = [0, 1, 2, 1, 1]` holds the fewest notes for 0 to 4, with notes of 1, 3 and 4. What is `best[5]`?", "নোট 1, 3 ও 4 হলে 0 থেকে 4 পর্যন্ত সবচেয়ে কম নোট হলো `best = [0, 1, 2, 1, 1]`। `best[5]` কত?"],
      a: ["`2`", "`3`", "`1`"],
      why: ["1 + min(best[4], best[2], best[1]) = 1 + min(1, 2, 1) = 2, for example 4 + 1.", "1 + min(best[4], best[2], best[1]) = 1 + min(1, 2, 1) = 2, যেমন 4 + 1।"],
    },
    {
      q: ["The knapsack table has n + 1 rows and one column for each kilogram up to W. What is the running time?", "Knapsack-এর টেবিলে n + 1টি সারি, আর W পর্যন্ত প্রতি কেজির জন্য একটি করে কলাম। সময় কত?"],
      a: ["O(n · W)", "O(2ⁿ)", "O(n log W)"],
      why: ["There are about n · W cells, and each one takes O(1). Trying every choice of parcels would be O(2ⁿ).", "ঘর আছে প্রায় n · W টি, প্রতিটিতে লাগে O(1)। সব রকম বাছাই চেষ্টা করলে হতো O(2ⁿ)।"],
    },
  ],
  greedy: [
    {
      q: ["You want as many deliveries as possible without overlap. Which one do you take first?", "সময়ের সংঘর্ষ ছাড়া যত বেশি সম্ভব ডেলিভারি নিতে চান। কোনটি আগে নেবেন?"],
      a: [["The one that ends first", "যেটি সবার আগে শেষ হয়"], ["The one that starts first", "যেটি সবার আগে শুরু হয়"], ["The one that is shortest", "যেটিতে সবচেয়ে কম সময় লাগে"]],
      why: ["It leaves the most time for the others. An early start may last all day, and a short slot may overlap with two others.", "এতে বাকিদের জন্য সবচেয়ে বেশি সময় থাকে। আগে শুরু হওয়াটি সারা দিন চলতে পারে, আর ছোটটির সঙ্গেও অন্য দুটির সময়ের সংঘর্ষ হতে পারে।"],
    },
    {
      q: ["Notes of ৳10, ৳30 and ৳40, and you must pay ৳60. What does \"largest note first\" give?", "নোট আছে ৳10, ৳30 ও ৳40, দিতে হবে ৳60। \"আগে সবচেয়ে বড় নোট\" নিয়মে কী পাওয়া যায়?"],
      a: [["Three notes, but two would be enough", "তিনটি নোট, অথচ দুটিই যথেষ্ট"], ["Two notes, which is the best answer", "দুটি নোট, আর এটিই সেরা উত্তর"], ["No answer, because a note is missing", "কোনো উত্তর নয়, কারণ একটি নোট নেই"]],
      why: ["Greedy gives 40 + 10 + 10, but 30 + 30 is better. For such notes, use dynamic programming.", "Greedy দেয় 40 + 10 + 10, অথচ 30 + 30 আরও ভালো। এমন নোট হলে Dynamic Programming ব্যবহার করুন।"],
    },
    {
      q: ["For which task is a greedy algorithm always right?", "কোন কাজে Greedy Algorithm সব সময় ঠিক উত্তর দেয়?"],
      a: [["Filling a sack with rice and lentils by the gram", "গ্রাম মেপে চাল-ডাল দিয়ে বস্তা ভরা"], ["Filling a van with parcels that can't be divided", "ভাগ করা যায় না এমন পার্সেলে ভ্যান ভরা"], ["Finding the fewest notes for any set of notes", "যেকোনো নোটের বেলায় সবচেয়ে কম নোট বের করা"]],
      why: ["If goods can be divided, taking the most valuable per kilogram first is always best. The other two need dynamic programming.", "পণ্য ভাগ করা গেলে কেজিপ্রতি সবচেয়ে দামিটি আগে নেওয়াই সেরা। বাকি দুটির জন্য Dynamic Programming লাগে।"],
    },
  ],
  "shortest-paths": [
    {
      q: ["Some edges have a negative weight. Which algorithm do you use?", "কিছু Edge-এর Weight ঋণাত্মক। কোন অ্যালগরিদম ব্যবহার করবেন?"],
      a: ["Bellman-Ford", "Dijkstra", "BFS"],
      why: ["Dijkstra calls a vertex finished too early in that case. Bellman-Ford also notices negative cycles.", "এমন হলে Dijkstra কোনো Vertex-এর কাজ সময়ের আগেই শেষ ধরে নেয়। Bellman-Ford ঋণাত্মক চক্রও ধরতে পারে।"],
    },
    {
      q: ["Best totals so far: Banani 25, Mirpur 30. From Banani, a road of 10 minutes leads to Mirpur. What does Dijkstra change?", "এ পর্যন্ত সেরা সময়: বনানী 25, মিরপুর 30। বনানী থেকে ১০ মিনিটের একটি রাস্তা মিরপুরে গেছে। Dijkstra কী বদলাবে?"],
      a: [["Nothing, because 35 is worse than 30", "কিছুই না, কারণ 35 হলো 30-এর চেয়ে খারাপ"], ["Mirpur becomes 35, the newer total", "মিরপুর হবে 35, কারণ সেটি নতুন"], ["Mirpur becomes 10, the shorter road", "মিরপুর হবে 10, কারণ রাস্তাটি ছোট"]],
      why: ["A total is replaced only by a smaller one: 25 + 10 = 35 is not smaller than 30.", "আগের মোটের জায়গায় কেবল আরও ছোট মোট বসে। 25 + 10 = 35, যা 30-এর চেয়ে ছোট নয়।"],
    },
    {
      q: ["You need the shortest way between every pair of 200 areas. Which algorithm is made for that?", "২০০টি এলাকার প্রতিটি জোড়ার মধ্যে সবচেয়ে ছোট পথ দরকার। কোন অ্যালগরিদম এ কাজের জন্যই তৈরি?"],
      a: ["Floyd-Warshall", "Bellman-Ford", "Kruskal"],
      why: ["It gives all pairs in O(V³), here 8 million steps. Bellman-Ford starts from one place, and Kruskal builds a network.", "এটি O(V³) সময়ে সব জোড়ার উত্তর দেয়, এখানে ৮০ লাখ ধাপ। Bellman-Ford শুরু করে একটি জায়গা থেকে, আর Kruskal বানায় একটি Network।"],
    },
  ],
  tries: [
    {
      q: ["Which question does a trie answer better than a `set`?", "কোন প্রশ্নের উত্তর `set`-এর চেয়ে Trie ভালো দেয়?"],
      a: [["Which areas begin with \"ba\"?", "কোন এলাকাগুলো \"ba\" দিয়ে শুরু?"], ["Is \"Banani\" an area?", "\"Banani\" কি একটি এলাকা?"], ["How many areas are there?", "মোট কয়টি এলাকা আছে?"]],
      why: ["The trie goes to the node of \"ba\" and collects everything below. A set would have to check every area.", "Trie সোজা \"ba\"-এর Node-এ গিয়ে তার নিচের সবকিছু জড়ো করে। Set-এ প্রতিটি এলাকা দেখতে হতো।"],
    },
    {
      q: ["Only \"Mirpur\" was added, but `contains(\"Mir\")` gives `True`. What was forgotten?", "যোগ করা হয়েছে শুধু \"Mirpur\", অথচ `contains(\"Mir\")` দেয় `True`। কী ভুলে যাওয়া হয়েছে?"],
      a: [["To check the mark for the end of a word", "শব্দ শেষের চিহ্ন মিলিয়ে দেখতে"], ["To sort the letters of each node", "প্রতিটি Node-এর অক্ষর সাজাতে"], ["To write all letters in lower case", "সব অক্ষর ছোট হাতের করতে"]],
      why: ["The way m, i, r exists as a part of \"Mirpur\". Only the mark says that a word ends there.", "\"Mirpur\"-এর অংশ হিসেবে m, i, r পথটি আছে। সেখানে একটি শব্দ শেষ হয়েছে কি না, তা জানায় শুধু চিহ্নটি।"],
    },
    {
      q: ["A trie holds 100,000 names. How many steps does it take to look up a name with 8 letters?", "একটি Trie-তে ১,০০,০০০ নাম আছে। ৮ অক্ষরের একটি নাম খুঁজতে কত ধাপ লাগে?"],
      a: [["8 at most", "সর্বোচ্চ ৮"], ["About 17", "প্রায় ১৭"], ["100,000 at most", "সর্বোচ্চ ১,০০,০০০"]],
      why: ["There is one step for each letter, however many names there are. 17 would be binary search in a sorted list.", "নাম যতই থাকুক, প্রতি অক্ষরে এক ধাপ। সাজানো List-এ Binary Search করলে লাগত প্রায় ১৭ ধাপ।"],
    },
  ],
  "union-find": [
    {
      q: ["How do you check whether A and B are in the same group?", "A ও B একই দলে আছে কি না, কীভাবে দেখবেন?"],
      a: ["`find(a) == find(b)`", "`parent[a] == parent[b]`", "`size[a] == size[b]`"],
      why: ["Only the leader is the same for the whole group. The parents can differ if one item is further down.", "পুরো দলের জন্য একই থাকে শুধু Leader। কোনো সদস্য আরও নিচে থাকলে তার Parent আলাদা হতে পারে।"],
    },
    {
      q: ["Kruskal looks at a road whose two ends have the same leader already. What does it do?", "Kruskal এমন একটি রাস্তা দেখছে, যার দুই প্রান্তের Leader আগে থেকেই এক। এটি কী করবে?"],
      a: [["It skips the road", "রাস্তাটি বাদ দেবে"], ["It takes the road", "রাস্তাটি নেবে"], ["It removes the longest road", "সবচেয়ে লম্বা রাস্তাটি সরাবে"]],
      why: ["Both ends are connected already, so this road would only close a cycle and add minutes.", "দুই প্রান্ত আগে থেকেই যুক্ত, তাই রাস্তাটি শুধু একটি চক্র বানাত আর সময় বাড়াত।"],
    },
    {
      q: ["What does path compression do?", "Path Compression কী করে?"],
      a: [["It lets items point directly to the leader", "Leader-কে সরাসরি সবার Parent বানায়"], ["It puts the smaller group below the larger one", "ছোট দলকে বড় দলের নিচে রাখে"], ["It removes items that are no longer needed", "যা আর লাগবে না তা মুছে দেয়"]],
      why: ["The next `find` then needs only one step. Putting the smaller group below the larger one is union by size.", "তখন পরের `find`-এ এক ধাপই লাগে। ছোট দলকে বড় দলের নিচে রাখা হলো Union by Size।"],
    },
  ],
};
