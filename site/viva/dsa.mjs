// Oral exam questions for each lesson, with an answer to say aloud.
export default {
  "big-o": [
    {
      q: ["What does O(n log n) tell you, and what does it not tell you?", "O(n log n) দেখে কী বোঝা যায়, আর কী বোঝা যায় না?"],
      a: ["It tells me how the number of steps grows: with twice as much data, it takes a little more than twice as long. It doesn't tell me the time in seconds, because fixed factors are left out. For a short list, an O(n²) method can even be faster. That is why Timsort uses insertion sort for small parts.", "এটি বলে দেয় ধাপের সংখ্যা কীভাবে বাড়ে: তথ্য দ্বিগুণ হলে সময় লাগে দ্বিগুণের একটু বেশি। কিন্তু কত সেকেন্ড লাগবে তা বলে না, কারণ নির্দিষ্ট গুণকগুলো বাদ দেওয়া হয়। তালিকা ছোট হলে O(n²) পদ্ধতিও দ্রুত হতে পারে। এ কারণেই Timsort ছোট অংশগুলোতে Insertion Sort ব্যবহার করে।"],
    },
    {
      q: ["What is the difference between O, Ω and Θ?", "O, Ω ও Θ-এর মধ্যে পার্থক্য কী?"],
      a: ["O is an upper limit: the steps grow no faster than this. Ω is a lower limit: they grow at least this fast. Θ is used when both limits are the same. For example, any sort that only compares items is Ω(n log n) at worst, merge sort is O(n log n), so merge sort is Θ(n log n). These limits are not the same as best and worst case.", "O হলো ওপরের সীমা: ধাপ এর চেয়ে দ্রুত বাড়ে না। Ω হলো নিচের সীমা: ধাপ অন্তত এই গতিতে বাড়ে। দুটি সীমা এক হলে লেখা হয় Θ। যেমন শুধু তুলনা করে সাজায় এমন যেকোনো পদ্ধতি সবচেয়ে খারাপ অবস্থায় Ω(n log n), আর Merge Sort হলো O(n log n)। তাই Merge Sort হলো Θ(n log n)। তবে এগুলো আর সেরা বা সবচেয়ে খারাপ অবস্থা এক কথা নয়।"],
    },
  ],
  "arrays-and-lists": [
    {
      q: ["Why is reading `items[i]` O(1), but `insert(0, x)` O(n)?", "`items[i]` পড়া O(1), কিন্তু `insert(0, x)` O(n) কেন?"],
      a: ["The places lie side by side in memory and all have the same size. So the computer multiplies the index by this size, adds it to the start, and has the address in one step. When I insert at the front, each of the n values behind it must move one place, and that takes n steps.", "ঘরগুলো মেমোরিতে পাশাপাশি থাকে এবং সবগুলোর আকার সমান। তাই Index-কে সেই আকার দিয়ে গুণ করে শুরুর ঠিকানার সঙ্গে যোগ করলেই এক ধাপে জায়গাটি পাওয়া যায়। কিন্তু শুরুতে কিছু ঢোকালে পেছনের n টি মানের প্রতিটিকে এক ঘর করে সরতে হয়, তাতে লাগে n ধাপ।"],
    },
    {
      q: ["How can `append` be O(1), if the list must sometimes copy everything?", "মাঝে মাঝে সব কপি করতে হলে `append` O(1) হয় কীভাবে?"],
      a: ["A single `append` can be O(n), when the block is full. But the new block is larger by a certain factor, so the next copy comes much later. If the size doubles each time, n calls copy fewer than 2n values together. Shared among all calls, that is a fixed amount for each, and we call this O(1) amortized.", "জায়গা ভরে গেলে একটি `append` O(n) হতে পারে। কিন্তু নতুন জায়গাটি আগের তুলনায় একটি নির্দিষ্ট অনুপাতে বড় হয়, তাই পরের কপি আসে অনেক পরে। প্রতিবার আকার দ্বিগুণ হলে n বার যোগ করতে মোট 2n টির কম মান কপি হয়। সব ডাকের মধ্যে ভাগ করলে প্রতিটির ভাগে পড়ে নির্দিষ্ট একটি পরিমাণ। একেই বলে Amortized O(1)।"],
    },
  ],
  strings: [
    {
      q: ["Why is it a problem to build a long text with `+=` in a loop?", "Loop-এর ভেতরে `+=` দিয়ে লম্বা লেখা বানালে সমস্যা কী?"],
      a: ["A string is immutable, so `+=` creates a new string and copies the old letters into it. The copies become longer and longer, and in total that can be O(n²). Python sometimes avoids the copy, but I don't rely on it. I put the parts into a list and call `join` once at the end, which is O(n).", "String বদলানো যায় না, তাই `+=` নতুন একটি String বানিয়ে আগের অক্ষরগুলো তাতে কপি করে। কপিগুলো ক্রমেই লম্বা হয়, আর সব মিলিয়ে সময় O(n²) হতে পারে। Python কখনো কখনো এই কপি এড়াতে পারে, তবে আমি তার ওপর ভরসা করি না। অংশগুলো একটি List-এ রেখে শেষে একবার `join` চালাই, এতে লাগে O(n)।"],
    },
    {
      q: ["How do you check whether two words are anagrams?", "দুটি শব্দ Anagram কি না, কীভাবে যাচাই করবেন?"],
      a: ["First I ask whether capital letters and spaces count, and clean both words if they don't. Then I count the letters of each word with a `Counter` and compare the two. That is O(n) time. The memory depends only on how many different letters there are. Sorting both words and comparing them also works, but takes O(n log n).", "প্রথমে জেনে নিই বড় হাতের অক্ষর ও ফাঁকা জায়গা ধরা হবে কি না, না হলে শব্দ দুটি পরিষ্কার করি। এরপর `Counter` দিয়ে প্রতিটি শব্দের অক্ষর গুনে মিলিয়ে দেখি। এতে সময় লাগে O(n), আর মেমোরি নির্ভর করে শুধু কত রকম অক্ষর আছে তার ওপর। দুটি শব্দের অক্ষর সাজিয়েও মেলানো যায়, তবে তাতে O(n log n) লাগে।"],
    },
  ],
  "hash-maps": [
    {
      q: ["How does a hash map find a value so quickly?", "Hash Map এত দ্রুত মান খুঁজে পায় কীভাবে?"],
      a: ["A hash function turns the key into a number, and this number says in which bucket to look. So it doesn't search through all pairs, but goes to the right place at once. If the table grows in time, each bucket holds only a few pairs. That is why it takes O(1) on average, and O(n) only if nearly all keys collide.", "Hash Function Key-টিকে একটি সংখ্যায় বদলে দেয়, আর সেই সংখ্যা বলে দেয় কোন Bucket-এ খুঁজতে হবে। তাই সব জোড়া না দেখে সরাসরি ঠিক জায়গায় যাওয়া যায়। টেবিল সময়মতো বড় হলে প্রতিটি Bucket-এ অল্প কয়েকটি জোড়াই থাকে। এ জন্য গড়ে লাগে O(1), আর প্রায় সব Key-র Collision হলে তবেই O(n)।"],
    },
    {
      q: ["What is a collision, and how can it be handled?", "Collision কী, আর তা সামলানোর উপায় কী কী?"],
      a: ["A collision happens when two different keys belong in the same place. With chaining, each bucket holds a short list, and I compare the keys in it. With open addressing, the table looks for another free place by a fixed rule, and searching follows the same rule. Python's dict uses open addressing. In both cases, the table must grow before it is too full.", "দুটি আলাদা Key-র জায়গা একই হলে তাকে Collision বলে। Chaining পদ্ধতিতে প্রতিটি Bucket-এ একটি ছোট তালিকা থাকে, আর আমি তার Key-গুলো মিলিয়ে দেখি। Open Addressing পদ্ধতিতে একটি নির্দিষ্ট নিয়মে অন্য ফাঁকা জায়গা খোঁজা হয়, পড়ার সময়ও একই নিয়ম চলে। Python-এর dict এভাবেই কাজ করে। দুই ক্ষেত্রেই বেশি ভরে যাওয়ার আগে টেবিল বড় করতে হয়।"],
    },
  ],
  "stacks-and-queues": [
    {
      q: ["Where do you meet a stack and a queue in real programs?", "বাস্তব প্রোগ্রামে Stack ও Queue কোথায় দেখা যায়?"],
      a: ["The call stack is the best-known stack: the function that was called last finishes first. Undo buttons and checks for brackets use one too. A queue is used wherever things wait for their turn, such as print jobs, orders that wait for a courier, or messages between two programs. Breadth-first search needs a queue as well.", "সবচেয়ে পরিচিত Stack হলো Call Stack: যে Function সবার শেষে ডাকা হয়, সেটি আগে শেষ হয়। Undo বোতাম ও বন্ধনী মেলানোর কাজেও Stack লাগে। যেখানে পালা আসার অপেক্ষা আছে সেখানে Queue ব্যবহার হয়, যেমন প্রিন্টের কাজ, কুরিয়ারের অপেক্ষায় থাকা অর্ডার বা দুই প্রোগ্রামের মধ্যে বার্তা। Breadth-First Search-এও Queue লাগে।"],
    },
    {
      q: ["How would you build a queue from two stacks?", "দুটি Stack দিয়ে Queue কীভাবে বানাবেন?"],
      a: ["I push new items onto the first stack. To take one out, I look at the second stack. If it is empty, I move everything from the first to the second, which turns the order around, so the oldest item is on top. Then I pop. A single step can be O(n), but every item is moved only once, so it is O(1) amortized.", "নতুন মান প্রথম Stack-এ রাখি। একটি বের করতে হলে দ্বিতীয় Stack দেখি। সেটি খালি থাকলে প্রথমটির সব মান একে একে দ্বিতীয়টিতে নিই। এতে ক্রম উল্টে যায়, তাই সবচেয়ে পুরোনোটি ওপরে থাকে, আর সেটি pop করি। একবারের কাজ O(n) হতে পারে, কিন্তু প্রতিটি মান সরে মাত্র একবার, তাই এটি Amortized O(1)।"],
    },
  ],
  "linked-lists": [
    {
      q: ["When is a linked list better than an array, and when not?", "কখন Array-র চেয়ে Linked List ভালো, আর কখন নয়?"],
      a: ["It is better if I often add or remove at the front, or next to a node that I already have, because only pointers change. It is worse if I need item number i, since I must walk there. It also needs more memory for the pointers, and the nodes are spread out in memory, so walking through it is slower than through an array.", "শুরুতে বা হাতে থাকা কোনো Node-এর পাশে বারবার যোগ করা বা সরানো লাগলে এটি ভালো, কারণ শুধু Pointer বদলায়। কিন্তু i নম্বর মানটি চাইলে হেঁটে যেতে হয়, তাই তখন এটি খারাপ। Pointer-এর জন্য বাড়তি মেমোরিও লাগে। আর Node-গুলো মেমোরিতে ছড়িয়ে থাকে বলে পুরোটা পড়তে Array-র চেয়ে বেশি সময় লাগে।"],
    },
    {
      q: ["How do you find out whether a linked list has a loop?", "Linked List-এ চক্র আছে কি না, কীভাবে বের করবেন?"],
      a: ["I use two pointers. The slow one goes one step at a time, the fast one two. If the list ends, the fast one reaches `None`, and there is no loop. If there is a loop, the fast one comes closer by one node with each step until they meet. This takes O(n) time and O(1) memory. A set of visited nodes works too, but needs O(n) memory.", "দুটি Pointer নিই। একটি এক ধাপ করে যায়, অন্যটি দুই ধাপ করে। তালিকার শেষ থাকলে দ্রুতটি `None`-এ পৌঁছায়, অর্থাৎ চক্র নেই। চক্র থাকলে দ্রুতটি প্রতি ধাপে এক Node করে কাছে আসে এবং একসময় দুটি মিলে যায়। এতে সময় O(n), মেমোরি O(1)। দেখা Node-গুলো একটি Set-এ রেখেও করা যায়, তবে তাতে O(n) মেমোরি লাগে।"],
    },
  ],
  recursion: [
    {
      q: ["What is recursion, and what does every recursive function need?", "Recursion কী, আর প্রতিটি Recursive Function-এ কী কী থাকতে হয়?"],
      a: ["Recursion means that a function calls itself with a smaller problem. It needs a base case that it answers without another call, and every call must come closer to that base case. When I work out the weight of a box full of boxes, each box asks the smaller ones, and a box without boxes is the base case.", "একটি Function আরও ছোট সমস্যা নিয়ে নিজেকেই ডাকলে তাকে Recursion বলে। এর একটি Base Case থাকতে হয়, যার উত্তর আর কোনো ডাক ছাড়াই দেওয়া যায়, আর প্রতিটি ডাককে সেদিকে এগোতে হয়। বাক্সের ভেতরে বাক্স থাকলে মোট ওজন বের করার সময় প্রতিটি বাক্স ভেতরেরগুলোকে জিজ্ঞেস করে। যে বাক্সের ভেতরে আর বাক্স নেই, সেটিই Base Case।"],
    },
    {
      q: ["What are the disadvantages of recursion compared with a loop?", "Loop-এর তুলনায় Recursion-এর অসুবিধা কী?"],
      a: ["Every open call takes memory on the call stack, so the memory grows with the depth. Python stops at about 1,000 open calls, and it doesn't turn recursion into a loop by itself. A function call is also slower than one round of a loop. For trees that aren't deep, I still like recursion, because the code is shorter and clearer. Otherwise I keep my own stack in a list.", "প্রতিটি খোলা ডাক Call Stack-এ জায়গা নেয়, তাই গভীরতার সঙ্গে মেমোরি বাড়ে। প্রায় ১,০০০টি খোলা ডাকে Python থেমে যায়, আর সে নিজে থেকে Recursion-কে Loop বানিয়ে নেয় না। একটি Function ডাকতে Loop-এর এক পাকের চেয়ে বেশি সময়ও লাগে। তবু বেশি গভীর নয় এমন Tree-তে আমি Recursion পছন্দ করি, কারণ কোড ছোট ও স্পষ্ট হয়। নইলে List দিয়ে নিজের Stack রাখি।"],
    },
  ],
  "binary-search": [
    {
      q: ["Explain binary search and its running time.", "Binary Search কীভাবে কাজ করে এবং এর সময় কত, বুঝিয়ে বলুন।"],
      a: ["The data must be sorted. I look at the value in the middle. If it is too small, the answer can only be on the right, otherwise on the left, so half of the data is out. I repeat this until I find the value or nothing is left. A million values can be halved only about 20 times, so the time is O(log n), with O(1) memory.", "তথ্য সাজানো থাকতে হবে। আমি মাঝের মানটি দেখি। সেটি ছোট হলে উত্তর শুধু ডান দিকেই থাকতে পারে, বড় হলে বাঁ দিকে, তাই অর্ধেক তথ্য বাদ যায়। মান পাওয়া পর্যন্ত বা কিছু বাকি না থাকা পর্যন্ত এভাবে চলে। দশ লাখ মানকে মোটামুটি ২০ বারই অর্ধেক করা যায়, তাই সময় O(log n), আর মেমোরি O(1)।"],
    },
    {
      q: ["Can binary search help if there is no sorted list at all?", "সাজানো কোনো List না থাকলেও কি Binary Search কাজে লাগে?"],
      a: ["Yes, if the possible answers have an order. Say I want the smallest van that delivers everything in three trips. If 20 kg is enough, every larger van is enough too. So I test the middle size, and keep the smaller or the larger half. Each test is one pass over the parcels, so it takes O(n log s), where s is the total weight.", "হ্যাঁ, সম্ভাব্য উত্তরগুলোর একটি ক্রম থাকলেই লাগে। ধরুন, তিনবারে সব পৌঁছে দিতে পারে এমন সবচেয়ে ছোট ভ্যান চাই। ২০ কেজিতে হলে তার চেয়ে বড় সব ভ্যানেই হবে। তাই মাঝের মাপটি যাচাই করে ছোট বা বড় অর্ধেক রাখি। প্রতিবার যাচাইয়ে পার্সেলগুলো একবার দেখতে হয়, তাই মোট ওজন s হলে সময় O(n log s)।"],
    },
  ],
  sorting: [
    {
      q: ["Compare merge sort and quick sort.", "Merge Sort ও Quick Sort-এর তুলনা করুন।"],
      a: ["Both divide the data and take O(n log n) on average. Merge sort does the work when it joins two sorted halves. It is stable and never slower than O(n log n), but needs O(n) extra memory. Quick sort does the work before, when it puts values around a pivot. It works in place, but isn't stable, and bad pivots make it O(n²). A random pivot makes that very unlikely.", "দুটিই তথ্য ভাগ করে এবং গড়ে O(n log n) সময় নেয়। Merge Sort-এর আসল কাজ সাজানো দুই অর্ধেক জোড়া দেওয়ার সময়। এটি Stable এবং কখনোই O(n log n)-এর বেশি নেয় না, তবে O(n) বাড়তি মেমোরি লাগে। Quick Sort-এর কাজ আগে, যখন Pivot-এর দুই পাশে মান বসানো হয়। এতে আলাদা List লাগে না, তবে এটি Stable নয়, আর Pivot খারাপ হলে সময় হয় O(n²)। এলোমেলোভাবে Pivot নিলে এমনটি প্রায় ঘটেই না।"],
    },
    {
      q: ["What does stable mean, and when do you need it?", "Stable মানে কী, আর কখন এটি দরকার হয়?"],
      a: ["A sort is stable if equal items keep the order that they had before. I need it when I sort by two things. If I sort orders by time first and then by area with a stable sort, each area is still in order of time. In Python, `sorted` is stable, so this works. Heap sort and quick sort are not stable.", "সমান মানগুলো আগের ক্রমেই থাকলে সেই Sorting-কে Stable বলে। দুটি বিষয় ধরে সাজাতে হলে এটি দরকার হয়। অর্ডারগুলো আগে সময় অনুযায়ী, তারপর Stable পদ্ধতিতে এলাকা অনুযায়ী সাজালে প্রতিটি এলাকার ভেতরে সময়ের ক্রম ঠিক থাকে। Python-এর `sorted` Stable, তাই এভাবে করা যায়। Heap Sort ও Quick Sort Stable নয়।"],
    },
  ],
  "two-pointers": [
    {
      q: ["Why is it safe to move only one pointer at a time in a sorted list?", "সাজানো List-এ একবারে একটি Pointer সরালেই চলে, এটি নিরাপদ কেন?"],
      a: ["If the two outer values together are too large, the right value is too large with every other partner as well, because the left one is the smallest. So I can drop it without losing an answer. If the total is too small, the same is true for the left value. Each step removes one value for good, so after n steps at most I am done.", "দুই প্রান্তের যোগফল বেশি হলে ডান মানটি অন্য যেকোনোটির সঙ্গেও বেশি হবে, কারণ বাঁ মানটিই সবচেয়ে ছোট। তাই কোনো উত্তর না হারিয়ে সেটি বাদ দেওয়া যায়। যোগফল কম হলে বাঁ মানের বেলায়ও একই কথা। প্রতিটি ধাপে একটি মান চিরতরে বাদ যায়, তাই সর্বোচ্চ n ধাপেই কাজ শেষ।"],
    },
    {
      q: ["When do you use a hash map for a pair with a certain total, and when two pointers?", "নির্দিষ্ট যোগফলের জোড়া খুঁজতে কখন Hash Map, আর কখন Two Pointers ব্যবহার করবেন?"],
      a: ["If the list is sorted already, I take two pointers, because they need O(1) memory. If it isn't sorted, a dict finds the pair in O(n) time with O(n) memory, and I also get the original places. Sorting first would cost O(n log n). If memory is short and the places don't matter, sorting and then two pointers is still a good choice.", "List আগে থেকে সাজানো থাকলে Two Pointers নিই, কারণ মেমোরি লাগে O(1)। সাজানো না থাকলে Dict দিয়ে O(n) সময় ও O(n) মেমোরিতে জোড়াটি পাওয়া যায়, আগের Index-ও জানা থাকে। আগে সাজাতে গেলে O(n log n) লাগত। তবে মেমোরি কম থাকলে আর Index দরকার না হলে সাজিয়ে নিয়ে Two Pointers চালানোও ভালো।"],
    },
  ],
  "sliding-window": [
    {
      q: ["Explain the sliding window with an example.", "একটি উদাহরণ দিয়ে Sliding Window বুঝিয়ে বলুন।"],
      a: ["I want the best seven days in a row of a shop. I add up the first seven days once. Then I move the window by one day: I add the new day and take away the oldest one, and remember the best total. Each step is O(1), so the whole takes O(n). Adding up every window again would take O(n·k) for k days. The memory is O(1).", "একটি দোকানের টানা সাত দিনের সেরা বিক্রি বের করতে চাই। প্রথম সাত দিন একবার যোগ করি। এরপর Window এক দিন করে সরাই: নতুন দিনটি যোগ করি, সবচেয়ে পুরোনোটি বাদ দিই, আর সেরা যোগফলটি মনে রাখি। প্রতিটি ধাপ O(1), তাই পুরো কাজে লাগে O(n)। প্রতিবার নতুন করে যোগ করলে k দিনের জন্য লাগত O(n·k)। মেমোরি লাগে O(1)।"],
    },
    {
      q: ["When does a window of changing size give a wrong answer?", "আকার বদলায় এমন Window কখন ভুল উত্তর দেয়?"],
      a: ["The method relies on one thing: if a window breaks the rule, a larger one breaks it too, and making it smaller repairs it. With negative numbers and a limit for the sum, that isn't true, because a new value can bring the sum down again. Then I use running totals, often together with a hash map or a sorted structure.", "পদ্ধতিটি একটি বিষয়ের ওপর দাঁড়িয়ে: কোনো Window নিয়ম ভাঙলে তার চেয়ে বড়টিও ভাঙবে, আর ছোট করলে আবার ঠিক হবে। ঋণাত্মক সংখ্যা থাকলে আর যোগফলের সীমা থাকলে এটি খাটে না, কারণ নতুন একটি মান যোগফল আবার কমিয়ে দিতে পারে। তখন চলমান যোগফল ব্যবহার করি, অনেক সময় সঙ্গে Hash Map বা সাজানো কোনো কাঠামোও লাগে।"],
    },
  ],
  "binary-trees": [
    {
      q: ["Describe the ways to walk through a binary tree.", "Binary Tree-র Node-গুলো দেখার উপায়গুলো বলুন।"],
      a: ["Preorder visits the node before its two sides, inorder between them, and postorder after them. All three are depth-first. Level order goes from the top to the bottom, level by level, and needs a queue. Each takes O(n) time. I use postorder if a node needs the results of its children, for example to work out the size of a folder.", "Preorder দুই পাশের আগে Node-টি দেখে, Inorder দুই পাশের মাঝখানে, আর Postorder সবার শেষে। এই তিনটিই Depth-First। Level Order ওপর থেকে নিচে স্তর ধরে যায় এবং এতে Queue লাগে। প্রতিটির সময় O(n)। Child-এর ফল জানা না থাকলে যদি Node-এর কাজ না হয়, তাহলে Postorder ব্যবহার করি, যেমন ফোল্ডারের মোট আকার বের করতে।"],
    },
    {
      q: ["How do you work out the height of a binary tree, and what does it cost?", "Binary Tree-র উচ্চতা কীভাবে বের করবেন, আর তাতে কত খরচ?"],
      a: ["An empty tree has height 0. For any other node, I ask both sides for their height, take the larger one and add 1. Every node is visited once, so the time is O(n). The memory is the number of open calls, which is the height itself: about log n for a balanced tree and n for a chain. I also say whether I count nodes or edges.", "খালি Tree-র উচ্চতা 0। অন্য যেকোনো Node-এ দুই পাশের উচ্চতা জেনে বড়টির সঙ্গে 1 যোগ করি। প্রতিটি Node একবারই দেখা হয়, তাই সময় O(n)। মেমোরি লাগে যত ডাক একসঙ্গে খোলা থাকে তত, অর্থাৎ উচ্চতার সমান: ভারসাম্য থাকলে প্রায় log n, শিকলের মতো হলে n। Node গুনছি না Edge গুনছি, সেটিও বলে দিই।"],
    },
  ],
  "binary-search-trees": [
    {
      q: ["Why can searching in a binary search tree become slow, and what helps?", "Binary Search Tree-তে খোঁজা ধীর হয়ে যেতে পারে কেন, আর এর সমাধান কী?"],
      a: ["Searching goes down one level at each step, so it takes as long as the tree is high. If the values arrive in sorted order, each one goes to the right of the last, and the tree becomes a chain with height n. AVL trees and red-black trees notice this after each change and repair it with rotations. Their height stays O(log n), and so does the time.", "খোঁজার প্রতিটি ধাপে এক স্তর নিচে নামতে হয়, তাই সময় নির্ভর করে Tree-র উচ্চতার ওপর। মানগুলো সাজানো ক্রমে এলে প্রতিটি আগেরটির ডানে বসে, আর Tree হয়ে যায় n উচ্চতার একটি শিকল। AVL Tree ও Red-Black Tree প্রতিটি পরিবর্তনের পর তা ধরে এবং Rotation দিয়ে ঠিক করে। এতে উচ্চতা থাকে O(log n), সময়ও তা-ই।"],
    },
    {
      q: ["Why use a search tree, if a hash map finds a key in O(1)?", "Hash Map যদি O(1)-এ Key খুঁজে পায়, তাহলে Search Tree কেন?"],
      a: ["Because a hash map has no order. A balanced tree can give me all prices between ৳200 and ৳500, the smallest price, or the next larger one, each in about O(log n) plus the size of the result. A hash map would have to look at everything. That is also why databases build most indexes as a kind of tree, the B-tree.", "কারণ Hash Map-এ মানের কোনো ক্রম থাকে না। ভারসাম্য থাকা Tree থেকে ৳200 ও ৳500-এর মাঝের সব দাম, সবচেয়ে কম দাম বা ঠিক পরের বড় দামটি পাওয়া যায়। প্রতিটিতে লাগে প্রায় O(log n), সঙ্গে ফলাফলের সংখ্যা। Hash Map-এ এ জন্য সবকিছু দেখতে হতো। এ কারণেই ডেটাবেসের বেশির ভাগ Index বানানো হয় এক ধরনের Tree দিয়ে, যার নাম B-Tree।"],
    },
  ],
  heaps: [
    {
      q: ["What is a heap, and how is it stored?", "Heap কী, আর এটি কীভাবে রাখা হয়?"],
      a: ["A heap is a binary tree in which every parent is at most as large as its children, so the smallest item is at the top. All levels are filled from the left, so it fits into a list without gaps. The children of index i are at 2i + 1 and 2i + 2. No pointers are needed. It isn't fully sorted: two children of the same parent can be in any order.", "Heap এমন একটি Binary Tree, যেখানে কোনো Parent তার Child-এর চেয়ে বড় নয়, তাই সবচেয়ে ছোট মানটি থাকে ওপরে। প্রতিটি স্তর বাঁ দিক থেকে ভরা হয়, তাই ফাঁক ছাড়াই এটি একটি List-এ রাখা যায়। i নম্বরের Child থাকে 2i + 1 ও 2i + 2-এ, কোনো Pointer লাগে না। তবে পুরোটা সাজানো থাকে না: একই Parent-এর দুই Child যেকোনো ক্রমে থাকতে পারে।"],
    },
    {
      q: ["Why is building a heap from a list only O(n)?", "একটি List থেকে Heap বানাতে মাত্র O(n) লাগে কেন?"],
      a: ["`heapify` starts at the last parent and lets each item sink to its place. Half of the items are leaves and don't move at all. A quarter can sink one level, an eighth two levels, and so on. Only the root can sink through all levels. Added up, that is less than n steps, up to a fixed factor. Pushing n items one by one can take O(n log n).", "`heapify` শেষ Parent থেকে শুরু করে প্রতিটি মানকে তার জায়গায় নামায়। অর্ধেক মানই Leaf, সেগুলো একেবারেই নড়ে না। চার ভাগের এক ভাগ নামতে পারে এক স্তর, আট ভাগের এক ভাগ দুই স্তর, এভাবে চলে। সব স্তর পার হতে পারে শুধু Root। সব যোগ করলেও ধাপের সংখ্যা n-এর একটি নির্দিষ্ট গুণিতকের বেশি হয় না। একটি একটি করে n টি মান ঢোকালে O(n log n) লাগতে পারে।"],
    },
  ],
  graphs: [
    {
      q: ["When do you choose an adjacency list, and when a matrix?", "কখন Adjacency List, আর কখন Matrix বেছে নেবেন?"],
      a: ["Most graphs are sparse, so I take the list. It needs O(V + E) memory, and I get the neighbors of a vertex without looking at the others. A matrix always needs V² places. It is good for small graphs in which most vertices are connected, for a quick answer to \"is there an edge?\", and for algorithms such as Floyd-Warshall that work with a table anyway.", "বেশির ভাগ Graph-এ Edge কম থাকে, তাই আমি List নিই। এতে মেমোরি লাগে O(V + E), আর অন্যগুলো না দেখেই একটি Vertex-এর প্রতিবেশীদের পাওয়া যায়। Matrix-এ সব সময় V² ঘর লাগে। ছোট Graph-এ প্রায় সবাই যুক্ত থাকলে, Edge আছে কি না দ্রুত জানতে হলে, অথবা Floyd-Warshall-এর মতো টেবিল নিয়ে চলা অ্যালগরিদমে Matrix ভালো।"],
    },
    {
      q: ["What is the difference between a tree and a graph?", "Tree ও Graph-এর মধ্যে পার্থক্য কী?"],
      a: ["Every tree is a graph, but not every graph is a tree. A tree is connected and has no cycle, so there is exactly one way between two vertices, and it has V − 1 edges. A graph may have cycles, several parts, directions and weights. In code, that means that I must remember visited vertices in a graph. In a tree with children only, I don't have to.", "প্রতিটি Tree একটি Graph, কিন্তু প্রতিটি Graph Tree নয়। Tree পুরোটা সংযুক্ত এবং তাতে চক্র নেই, তাই দুটি Vertex-এর মধ্যে পথ ঠিক একটি, আর Edge থাকে V − 1টি। Graph-এ চক্র, আলাদা অংশ, দিক ও Weight থাকতে পারে। তাই Graph-এর কোডে কোন Vertex দেখা হয়েছে তা মনে রাখতে হয়। শুধু Child-এর দিকে যাওয়া যায় এমন Tree-তে তা লাগে না।"],
    },
  ],
  "bfs-and-dfs": [
    {
      q: ["What is the difference between BFS and DFS?", "BFS ও DFS-এর মধ্যে পার্থক্য কী?"],
      a: ["BFS uses a queue and visits everything at distance one, then at distance two, and so on. So it finds the way with the fewest edges. DFS uses a stack or recursion and follows one way to the end before it goes back. I use it to find cycles or a topological order. Both take O(V + E) time. BFS can need more memory in a wide graph, DFS in a deep one.", "BFS একটি Queue ব্যবহার করে এবং আগে এক ধাপ দূরের সব, তারপর দুই ধাপ দূরের সব দেখে। তাই সবচেয়ে কম Edge-এর পথ পাওয়া যায়। DFS ব্যবহার করে Stack বা Recursion, আর একটি পথের শেষ পর্যন্ত গিয়ে তবে ফেরে। চক্র বা Topological Order বের করতে আমি এটি নিই। দুটিতেই সময় O(V + E)। Graph চওড়া হলে BFS-এ, আর গভীর হলে DFS-এ বেশি মেমোরি লাগতে পারে।"],
    },
    {
      q: ["What is a topological sort, and where is it used?", "Topological Sort কী, আর এটি কোথায় কাজে লাগে?"],
      a: ["It puts the vertices of a directed graph in a line, so that every edge points forward. It exists only if there is no cycle. I use it for tasks that depend on each other: a package manager installs what a package needs first, and a timetable puts a course after its requirements. With DFS, I add a task to the list after everything it needs, in O(V + E).", "এটি Directed Graph-এর Vertex-গুলোকে এমনভাবে এক সারিতে রাখে, যেন প্রতিটি Edge সামনের দিকে যায়। চক্র না থাকলেই কেবল এটি সম্ভব। এক কাজ আরেকটির ওপর নির্ভর করলে এটি লাগে: Package Manager আগে ইনস্টল করে একটি Package-এর যা যা দরকার, আর যে কোর্স আগে শেষ করা দরকার, কোর্সের তালিকায় সেটি আগে থাকে। DFS দিয়ে একটি কাজের যা যা দরকার সব যোগ হওয়ার পর কাজটি তালিকায় দিই, সময় O(V + E)।"],
    },
  ],
  backtracking: [
    {
      q: ["How does backtracking work, and how is it different from trying everything?", "Backtracking কীভাবে কাজ করে, আর সবকিছু চেষ্টা করার সঙ্গে এর পার্থক্য কী?"],
      a: ["I build a solution step by step: I choose, go on with the rest, and undo the choice afterwards. Trying everything builds each complete answer and checks it at the end. Backtracking checks after every step and stops as soon as a rule is broken, so whole branches are never visited. For six queens that is 171 tries instead of 46,656. The worst case is still exponential.", "সমাধানটি ধাপে ধাপে বানাই: একটি বাছাই করি, বাকিটা নিয়ে এগোই, তারপর বাছাইটি ফিরিয়ে নিই। সবকিছু চেষ্টা করলে প্রতিটি পূর্ণ উত্তর বানিয়ে শেষে যাচাই করতে হয়। Backtracking প্রতিটি ধাপের পরই যাচাই করে এবং নিয়ম ভাঙলেই থামে, তাই পুরো একেকটি শাখা বাদ পড়ে। ছয়টি Queen বসাতে এতে লাগে ১৭১ বার চেষ্টা, নইলে লাগত ৪৬,৬৫৬ বার। তবে সবচেয়ে খারাপ অবস্থায় সময় তখনো Exponential।"],
    },
    {
      q: ["Name some typical tasks for backtracking and their running times.", "Backtracking-এর কয়েকটি পরিচিত কাজ ও সেগুলোর সময় বলুন।"],
      a: ["All subsets of n items: there are 2ⁿ, and copying each one makes it O(n·2ⁿ). All permutations: O(n·n!). The n queens on a chessboard, Sudoku and ways through a maze also belong here. The memory without the answers is O(n), the depth of the recursion. If the task asks only for a number or the best value, I first check whether dynamic programming fits.", "n টি জিনিসের সব Subset: সংখ্যায় 2ⁿ, আর প্রতিটি কপি করতে হয় বলে সময় O(n·2ⁿ)। সব Permutation: O(n·n!)। দাবার বোর্ডে n টি Queen বসানো, Sudoku ও গোলকধাঁধার পথ খোঁজাও এই ধরনের কাজ। উত্তরগুলো বাদ দিলে মেমোরি লাগে O(n), অর্থাৎ Recursion-এর গভীরতা। শুধু একটি সংখ্যা বা সেরা মান চাইলে আগে দেখি Dynamic Programming দিয়ে হয় কি না।"],
    },
  ],
  "dynamic-programming": [
    {
      q: ["How do you recognize a problem for dynamic programming?", "কোনো সমস্যায় Dynamic Programming লাগবে, তা কীভাবে বোঝেন?"],
      a: ["I look for two things. The same smaller questions must come up several times, and the best answer must be made of best answers to smaller questions. The words \"fewest\", \"most\" or \"in how many ways\" are a hint. I write the slow recursion first. If it is called again and again with the same values, I add a cache or fill a table.", "দুটি বিষয় খুঁজি। একই ছোট প্রশ্ন কয়েকবার আসতে হবে, আর সেরা উত্তরটি ছোট প্রশ্নের সেরা উত্তর দিয়ে তৈরি হতে হবে। \"সবচেয়ে কম\", \"সবচেয়ে বেশি\" বা \"কত উপায়ে\" কথাগুলো এর ইঙ্গিত দেয়। আগে ধীর Recursion-টি লিখি। একই মান দিয়ে সেটি বারবার ডাকা হলে Cache যোগ করি বা টেবিল ভরি।"],
    },
    {
      q: ["Compare memoization and tabulation.", "Memoization ও Tabulation-এর তুলনা করুন।"],
      a: ["Memoization keeps the recursion and adds a cache. It is easy to write and solves only the questions that are really needed, but deep recursion can hit Python's limit. Tabulation fills a table in a loop, from the smallest question up. I must find the right order myself, but there is no call stack, and often I can keep only the last row to save memory. The Big O is usually the same.", "Memoization-এ Recursion থাকে, সঙ্গে যোগ হয় Cache। এটি লেখা সহজ, আর যে প্রশ্নগুলো সত্যিই লাগে শুধু সেগুলোর উত্তর বের করে, তবে গভীর Recursion Python-এর সীমায় আটকে যেতে পারে। Tabulation সবচেয়ে ছোট প্রশ্ন থেকে শুরু করে Loop দিয়ে টেবিল ভরে। ঠিক ক্রমটি নিজে বের করতে হয়, তবে Call Stack লাগে না, আর অনেক সময় শুধু শেষ সারিটি রেখে মেমোরি বাঁচানো যায়। Big O সাধারণত একই।"],
    },
  ],
  greedy: [
    {
      q: ["What is a greedy algorithm, and how do you know that it is right?", "Greedy Algorithm কী, আর এটি ঠিক কি না কীভাবে জানবেন?"],
      a: ["It takes the best-looking choice at each step and never changes it. To show that it is right, I use an exchange argument: I take any best solution, swap its first choice for the greedy one, and show that it doesn't get worse. For the most deliveries, the slot that ends first can always replace the first slot of another plan. If I find one counterexample, the algorithm is wrong.", "এটি প্রতিটি ধাপে যে বাছাই সবচেয়ে ভালো দেখায় সেটিই নেয় এবং পরে আর বদলায় না। ঠিক কি না দেখাতে Exchange Argument ব্যবহার করি: যেকোনো সেরা সমাধানের প্রথম বাছাইয়ের জায়গায় Greedy বাছাইটি বসিয়ে দেখাই যে ফল খারাপ হয় না। যেমন যে ডেলিভারি আগে শেষ হয়, সেটি অন্য যেকোনো পরিকল্পনার প্রথমটির জায়গা নিতে পারে। একটিও পাল্টা উদাহরণ পেলে অ্যালগরিদমটি ভুল।"],
    },
    {
      q: ["Why does greedy work for the fractional knapsack, but not for the 0/1 knapsack?", "Fractional Knapsack-এ Greedy চলে, কিন্তু 0/1 Knapsack-এ চলে না কেন?"],
      a: ["If I can divide goods, I fill the bag with the most valuable kilograms first, and no space is left. In the 0/1 version, a parcel goes in whole or not at all. The most valuable per kilogram may leave a gap that nothing fits. With 10 kg, a 6 kg parcel for ৳66 blocks two parcels of 5 kg for ৳50 each. So I need dynamic programming there.", "পণ্য ভাগ করা গেলে আগে সবচেয়ে দামি কেজিগুলো ভরি, তাই কোনো জায়গা ফাঁকা থাকে না। 0/1 Knapsack-এ পার্সেল হয় পুরোটা যাবে, নয় একেবারেই যাবে না। কেজিপ্রতি সবচেয়ে দামিটি নিলে এমন ফাঁক থাকতে পারে, যেখানে আর কিছু ধরে না। ১০ কেজির ভ্যানে ৳66-এর ৬ কেজির পার্সেল নিলে ৳50 করে ৫ কেজির দুটি পার্সেল আর নেওয়া যায় না। তাই সেখানে Dynamic Programming লাগে।"],
    },
  ],
  "shortest-paths": [
    {
      q: ["Explain Dijkstra's algorithm.", "Dijkstra-র অ্যালগরিদম বুঝিয়ে বলুন।"],
      a: ["The start has distance 0, everything else is infinite. I always take the vertex with the smallest known distance from a heap. For each neighbor, I check whether the way through this vertex is shorter, and if so, I write down the new distance and put it into the heap. When a vertex comes out for the first time, it is finished. With a heap, it takes O((V + E) log V), and no weight may be negative.", "শুরুর জায়গার দূরত্ব 0, বাকি সব অসীম। Heap থেকে সব সময় সবচেয়ে কম জানা দূরত্বের Vertex-টি নিই। প্রতিটি প্রতিবেশীর বেলায় দেখি এই Vertex হয়ে গেলে পথ ছোট হয় কি না। হলে নতুন দূরত্ব লিখে Heap-এ দিই। কোনো Vertex প্রথমবার বের হলেই তার কাজ শেষ। Heap থাকলে সময় O((V + E) log V), আর কোনো Weight ঋণাত্মক হতে পারবে না।"],
    },
    {
      q: ["Why does Dijkstra fail with negative weights, and what does Bellman-Ford do differently?", "ঋণাত্মক Weight-এ Dijkstra ভুল করে কেন, আর Bellman-Ford আলাদা কী করে?"],
      a: ["Dijkstra believes that a vertex with the smallest distance can't get any better, because every other way is longer already. A negative edge can break that later. Bellman-Ford doesn't decide early: it looks at all edges V − 1 times, because a shortest path has at most V − 1 edges. If a distance still gets smaller after that, there is a negative cycle. The price is O(V · E).", "Dijkstra ধরে নেয়, সবচেয়ে কম দূরত্বের Vertex-টি আর ভালো হতে পারে না, কারণ অন্য সব পথ এরই মধ্যে লম্বা। পরে একটি ঋণাত্মক Edge এলে এই ধারণা ভেঙে যায়। Bellman-Ford আগেভাগে সিদ্ধান্ত নেয় না। সবচেয়ে ছোট পথে সর্বোচ্চ V − 1টি Edge থাকে, তাই এটি সব Edge V − 1 বার দেখে। এরপরও দূরত্ব কমলে বুঝতে হবে ঋণাত্মক চক্র আছে। এতে সময় লাগে O(V · E)।"],
    },
  ],
  tries: [
    {
      q: ["What is a trie, and when do you prefer it to a hash map?", "Trie কী, আর কখন Hash Map-এর বদলে এটি নেবেন?"],
      a: ["A trie is a tree in which every step down is one letter, and words with the same beginning share their way. Looking up a word with m letters takes O(m), however many words there are. A hash map is as quick for complete words. I prefer the trie if I need all words that begin with certain letters, such as suggestions in a search box.", "Trie এমন একটি Tree, যেখানে প্রতি ধাপ নিচে নামা মানে একটি অক্ষর, আর একই শুরুর শব্দগুলো একই পথ ভাগ করে নেয়। m অক্ষরের শব্দ খুঁজতে লাগে O(m), শব্দ যতই থাকুক। পুরো শব্দ খুঁজতে Hash Map-ও একই রকম দ্রুত। কিন্তু নির্দিষ্ট অক্ষর দিয়ে শুরু হওয়া সব শব্দ চাইলে, যেমন খোঁজার বাক্সে পরামর্শ দেখাতে, আমি Trie নিই।"],
    },
    {
      q: ["Why does a node need a mark for the end of a word, and what does a trie cost?", "Node-এ শব্দ শেষের চিহ্ন লাগে কেন, আর Trie-র খরচ কী?"],
      a: ["One word can be the beginning of another, like \"Mirpur\" and \"Mirpur DOHS\". Only the mark tells me that a word ends in the middle of the way. Without it, every beginning would count as a word. The cost is memory: at worst one node for every letter of all words. In Python, each node with its dict takes far more than the letter itself.", "একটি শব্দ আরেকটির শুরু হতে পারে, যেমন \"Mirpur\" ও \"Mirpur DOHS\"। পথের মাঝখানে একটি শব্দ শেষ হয়েছে, তা জানায় শুধু চিহ্নটি। এটি না থাকলে যেকোনো শুরুর অংশই শব্দ বলে ধরা হতো। খরচ হলো মেমোরি: সবচেয়ে খারাপ অবস্থায় সব শব্দের প্রতিটি অক্ষরের জন্য একটি Node। Python-এ Dict-সহ প্রতিটি Node অক্ষরটির তুলনায় অনেক বেশি জায়গা নেয়।"],
    },
  ],
  "union-find": [
    {
      q: ["What is union-find, and how do its two improvements work?", "Union-Find কী, আর এর দুটি উন্নতি কীভাবে কাজ করে?"],
      a: ["It keeps items in groups. `find` gives the leader of an item's group, and `union` joins two groups. Every item points to a parent, up to the leader. With union by size, the smaller group goes below the larger one, so the trees stay low. With path compression, `find` lets all items on the way point to the leader directly. Together, a step is almost O(1), amortized.", "এটি জিনিসগুলোকে দলে ভাগ করে রাখে। `find` জানায় কোনো জিনিসের দলের Leader কে, আর `union` দুটি দল জোড়া দেয়। প্রতিটি জিনিস একটি Parent-কে নির্দেশ করে, সবার ওপরে থাকে Leader। Union by Size-এ ছোট দল বড় দলের নিচে যায়, তাই Tree উঁচু হয় না। Path Compression-এ `find` পথের সবার Parent হিসেবে সরাসরি Leader-কে বসিয়ে দেয়। দুটি মিলিয়ে একেকটি কাজ প্রায় O(1), Amortized হিসাবে।"],
    },
    {
      q: ["How does Kruskal's algorithm build a minimum spanning tree?", "Kruskal-এর অ্যালগরিদম Minimum Spanning Tree কীভাবে বানায়?"],
      a: ["I sort all edges from light to heavy. Then I go through them and take an edge only if its two ends are in different groups, which union-find tells me. Otherwise it would close a cycle. After V − 1 edges, everything is connected with the smallest total. Sorting is the slowest part, so it is O(E log E). Prim's algorithm grows one tree with a heap instead.", "সব Edge ছোট থেকে বড় Weight অনুযায়ী সাজাই। এরপর একে একে দেখি এবং দুই প্রান্ত আলাদা দলে থাকলে তবেই Edge-টি নিই। আলাদা কি না তা জানায় Union-Find। একই দলে থাকলে চক্র তৈরি হতো। V − 1টি Edge নেওয়া হলে সবচেয়ে কম মোটে সবকিছু যুক্ত হয়ে যায়। সবচেয়ে বেশি সময় লাগে সাজাতে, তাই O(E log E)। Prim-এর অ্যালগরিদম এর বদলে Heap দিয়ে একটি Tree বড় করতে থাকে।"],
    },
  ],
};
