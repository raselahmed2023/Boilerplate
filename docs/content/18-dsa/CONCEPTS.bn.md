# Data Structure ও Algorithm-এর ধারণাসমূহ

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

তথ্য গুছিয়ে রাখার উপায়কে বলে Data Structure, আর একটি সমস্যা সমাধানের ধাপগুলোকে বলে Algorithm। কোনটি বেছে নিলেন, তার ওপর নির্ভর করে উত্তর আসতে এক মুহূর্ত লাগবে না এক দিন। এখানকার উদাহরণগুলো ঢাকার একটি ছোট ডেলিভারি দোকানের অর্ডার, পার্সেল ও রাস্তা থেকে নেওয়া।

<!-- contents -->
**প্রাথমিক স্তর:** [Big O ও কোডের সময়](#big-o-ও-কোডের-সময়) · [Array ও List](#array-ও-list) · [String](#string) · [Hash Map](#hash-map) · [Stack ও Queue](#stack-ও-queue) · [Linked List](#linked-list) · [Recursion](#recursion) · [Binary Search](#binary-search)

**মধ্যম স্তর:** [Sorting](#sorting) · [Two Pointers](#two-pointers) · [Sliding Window](#sliding-window) · [Binary Tree](#binary-tree) · [Binary Search Tree](#binary-search-tree) · [Heap](#heap) · [Graph](#graph) · [BFS ও DFS](#bfs-ও-dfs)

**উচ্চতর স্তর:** [Backtracking](#backtracking) · [Dynamic Programming](#dynamic-programming) · [Greedy Algorithm](#greedy-algorithm) · [Shortest Path](#shortest-path) · [Trie](#trie) · [Union-Find](#union-find)
<!-- /contents -->

## Big O ও কোডের সময়
<!-- id: big-o; level: beginner -->

তথ্য বাড়লে একটি প্রোগ্রামের কাজ কতটা বাড়ে, তা বলে দেয় **Big O**। এখানে `n` মানে তথ্যের পরিমাণ, যেমন অর্ডারের সংখ্যা। আমরা সেকেন্ড না গুনে ধাপ গুনি, কারণ সেকেন্ড নির্ভর করে কম্পিউটারের ওপর।

| Big O | ১,০০০ মানের জন্য ধাপ | উদাহরণ |
|---|---|---|
| O(1), নির্দিষ্ট | ১ | `items[5]` পড়া |
| O(log n), লগারিদমিক | প্রায় ১০ | Binary Search |
| O(n), সমানুপাতিক | ১,০০০ | একটি Loop |
| O(n log n) | প্রায় ১০,০০০ | `sorted(items)` |
| O(n²), বর্গ | ১০,০০,০০০ | Loop-এর ভেতরে Loop |
| O(2ⁿ), সূচকীয় | ৩০২ অঙ্কের একটি সংখ্যা | সব রকম বাছাই চেষ্টা করা |

n-কে কতবার অর্ধেক করলে 1 বাকি থাকে, সেটিই `log n`: ১,০০০, ৫০০, ২৫০, এভাবে প্রায় ১০ বার।

নির্দিষ্ট গুণক বাদ দিন: O(3n) মানে O(n)। আর যে অংশ সবচেয়ে দ্রুত বাড়ে, শুধু সেটি রাখুন: O(n² + n) মানে O(n²)।

প্রোগ্রামের কত বাড়তি **মেমোরি** লাগে, সেটিও একইভাবে লেখা হয়। আলাদা করে না বললে ধরে নেওয়া হয় **সবচেয়ে খারাপ অবস্থার** কথা বলা হচ্ছে। পরীক্ষায় O হলো বৃদ্ধির ওপরের সীমা, Ω নিচের সীমা, আর দুটি এক হলে লেখা হয় Θ।

<!-- example -->
### বাস্তব উদাহরণ: দুবার লেখা হওয়া অর্ডার নম্বর

```python delivery_shop/speed.py
def first_repeat_slow(numbers: list[int]) -> int | None:
    """O(n²) time, O(1) memory: compares each number with all earlier ones."""
    for index, number in enumerate(numbers):
        for earlier in range(index):
            if numbers[earlier] == number:
                return number
    return None


def first_repeat(numbers: list[int]) -> int | None:
    """O(n) time, O(n) memory: remembers the numbers that it has seen."""
    seen: set[int] = set()
    for number in numbers:
        if number in seen:
            return number
        seen.add(number)
    return None
```

প্রথম Function প্রতিটি জোড়া মিলিয়ে দেখে, সংখ্যায় প্রায় n²/2টি। ৪,০০০ নম্বরে তা ৮০ লাখ। দ্বিতীয়টি প্রতিটি নম্বর একবারই দেখে, তবে Set রাখার মেমোরি লাগে। `python -m delivery_shop speed` চালিয়ে দেখুন: নম্বর দ্বিগুণ হলে প্রথমটির সময় হয় প্রায় চার গুণ।

<!-- mistake -->
### সাধারণ ভুল: চোখের আড়ালে থাকা Loop খেয়াল না করা

`if number in numbers` দেখতে এক ধাপের কাজ। কিন্তু List হলে Python পুরোটা খুঁজে দেখে, তাই Loop-এর ভেতরে থাকলে সময় হয় O(n²)। Slice, `max()` ও `list.count()`-এর ভেতরেও এমন Loop আছে। একই প্রশ্নের উত্তর `set` দেয় গড়ে O(1) সময়ে।

## Array ও List
<!-- id: arrays-and-lists; level: beginner -->

**Array** তার মানগুলো মেমোরিতে পাশাপাশি রাখে, আর প্রতিটি ঘরের একটি নম্বর থাকে, যাকে বলে **Index**। Python-এর `list` এমন একটি Array, যা প্রয়োজনমতো বড় হতে পারে। একে বলে **Dynamic Array**। এতে জমা থাকে **Reference**, অর্থাৎ কোন মান মেমোরির কোথায় আছে তার ঠিকানা।

```text A block with room for eight weights
index   0    1    2    3    4    5    6    7
value  25   30   35   10    -    -    -    -
```

`items[3]` কোথায় আছে তা হিসাব করেই বের করা যায়, তাই এক ধাপেই সেখানে পৌঁছানো যায়। কিন্তু শুরুতে কিছু যোগ করা ধীর, কারণ পেছনের সবাইকে সরতে হয়।

| কাজ | সময় |
|---|---|
| `items[i]` পড়া বা বদলানো | O(1) |
| `append(x)`, `pop()` | O(1), Amortized |
| `insert(0, x)`, `pop(0)` | O(n) |
| `x in items` | O(n) |
| `items[a:b]` | O(b − a) সময় ও মেমোরি |

জায়গা ভরে গেলে Python আরও বড় জায়গা নেয় এবং সব মান সেখানে কপি করে। এতে O(n) সময় লাগে, তবে এমনটি এত কম ঘটে যে অনেকবার মিলিয়ে গড়ে একটি `append` হয় O(1)। এই গড় হিসাবকে বলে **Amortized** সময়।

<!-- example -->
### বাস্তব উদাহরণ: নিজে থেকে বড় হওয়া একটি তালিকা

```python delivery_shop/arrays.py
def append(self, value: Any) -> None:
    """O(1) on average, O(n) when the block is full."""
    if self._length == len(self._slots):
        self._grow()
    self._slots[self._length] = value
    self._length += 1

def _grow(self) -> None:
    bigger = [None] * (2 * len(self._slots))
    for index in range(self._length):
        bigger[index] = self._slots[index]
        self.copies += 1
    self._slots = bigger
```

প্রতিটি নতুন জায়গা আগেরটির দ্বিগুণ। ১০,০০০ পার্সেল যোগ করতে মোট ১৬,৩৮২টি মান কপি হয়, অর্থাৎ প্রতি `append`-এ দুটিরও কম। Python-এর নিজের List আরও ছোট ধাপে বড় হয়, আট ভাগের এক ভাগের মতো করে, তবে মূল কৌশল একই।

<!-- mistake -->
### সাধারণ ভুল: List-এর List-কে গুণ করা

`shelf = [[0] * 3] * 2` দেখে মনে হয় দুই সারির একটি টেবিল, কিন্তু এতে একই সারি দুবার আছে। `shelf[0][0] = 5` লিখলে দুটি সারিই 5 দিয়ে শুরু হয়। এর বদলে `[[0] * 3 for _ in range(2)]` লিখুন, তাহলে প্রতি সারির জন্য নতুন List তৈরি হবে।

## String
<!-- id: strings; level: beginner -->

**String** হলো পরপর সাজানো কিছু অক্ষর, যা আর বদলানো যায় না। একে বলে **Immutable**। যেকোনো পরিবর্তনে নতুন একটি String তৈরি হয়। তাই Loop-এ `text += "x"` লিখলে প্রতিবার আগের সব অক্ষর কপি হতে পারে, আর সময় হতে পারে O(n²)। অংশগুলো একটি List-এ জমিয়ে শেষে একবারে জুড়ে দিন, তাতে লাগে O(n)।

ইন্টারভিউয়ের অনেক প্রশ্ন এই কয়েক ধরনের:

| প্রশ্ন | কৌশল | সময় |
|---|---|---|
| শব্দটি কি **Palindrome**, মানে দুদিক থেকেই এক? | দুই প্রান্ত থেকে মেলানো | O(n) |
| দুটি শব্দ কি **Anagram**, মানে একই অক্ষরে তৈরি? | অক্ষর গোনা | O(n) |
| একটি লেখায় m অক্ষরের শব্দটি কোথায়? | প্রতিটি জায়গা থেকে মিলিয়ে দেখা | সবচেয়ে খারাপ অবস্থায় O(n·m) |

শেষ কাজটিতে KMP (Knuth, Morris, Pratt) লেখার পেছনে আর ফেরে না, তাই লাগে মাত্র O(n + m)।

`ord("a")` দেয় অক্ষরের সংখ্যা, অর্থাৎ 97, আর `chr(97)` আবার অক্ষরটি ফেরত দেয়। বাংলায় কার-চিহ্নও আলাদা একটি অক্ষর হিসেবে গোনা হয়, তাই `len("মি")` হলো 2।

<!-- example -->
### বাস্তব উদাহরণ: স্ক্যানারের কোড ছোট করা

```python delivery_shop/strings.py
def compress(code: str) -> str:
    """O(n): writes "AAAB" as "A3B1"."""
    parts: list[str] = []
    start = 0
    for index in range(1, len(code) + 1):
        if index == len(code) or code[index] != code[start]:
            parts.append(f"{code[start]}{index - start}")
            start = index
    return "".join(parts)
```

স্ক্যানার পৌঁছে দেওয়া পার্সেলের জন্য লেখে D, ফেরত এলে R, আর টাকা বাকি থাকলে P। `compress("DDDDRRP")` দেয় `"D4R2P1"`। Loop-টি শেষ অক্ষরের পরে আরও এক ধাপ যায়, যাতে শেষ দলটিও লেখা হয়।

<!-- mistake -->
### সাধারণ ভুল: ফাঁকা জায়গা ও বড় হাতের অক্ষর ভুলে যাওয়া

`"Mirpur " == "mirpur"` হলো `False`। তাই ক্রেতা একটি বাড়তি ফাঁকা জায়গা দিলেই আপনার Anagram বা Palindrome যাচাই ভুল হতে পারে। আগে দুটি লেখাই পরিষ্কার করে নিন, যেমন `" ".join(text.casefold().split())` দিয়ে। একই ফাইলের `normalize` এটিই করে। ইন্টারভিউয়ে শুরু করার আগেই জেনে নিন, বড় হাতের অক্ষর ও ফাঁকা জায়গা ধরা হবে কি না।

## Hash Map
<!-- id: hash-maps; level: beginner -->

**Hash Map** একটি Key দিয়ে তার মান খুঁজে দেয়, যেমন নম্বর দিয়ে অর্ডার। Python-এর `dict` একটি Hash Map, আর `set` হলো মান ছাড়া শুধু Key-র Hash Map। **Hash Function** Key-টিকে একটি সংখ্যায় বদলে দেয়, আর সেই সংখ্যা জানায় জোড়াটি কোন **Bucket**-এ থাকবে।

```text Three orders in four buckets
hash(1041) % 4 = 1        bucket 0:
hash(1042) % 4 = 2        bucket 1:  1041, 1045
hash(1045) % 4 = 1        bucket 2:  1042
                          bucket 3:
```

১০৪৫ নম্বর অর্ডার খুঁজতে Hash Map শুধু ১ নম্বর Bucket দেখে। দুটি Key একই Bucket-এ পড়লে তাকে বলে **Collision**। এখানে প্রতিটি Bucket একটি ছোট তালিকা, এই পদ্ধতির নাম **Chaining**। Python-এর `dict` এর বদলে অন্য একটি ফাঁকা জায়গা খোঁজে, যাকে বলে **Open Addressing**।

টেবিল বেশি ভরে গেলে সেটি বড় হয় এবং প্রতিটি জোড়া নতুন জায়গা পায়। তাই যোগ করা, খোঁজা ও মোছা গড়ে O(1)। সব Key একই Bucket-এ পড়লে সবচেয়ে খারাপ অবস্থায় তা O(n)। মেমোরি লাগে O(n)।

Key-কে **Hashable** হতে হয়: লেখা, সংখ্যা ও এগুলোর Tuple চলে, List চলে না।

<!-- example -->
### বাস্তব উদাহরণ: এক ভাউচারে দুটি পণ্য

```python delivery_shop/hash_table.py
def two_products_for(prices: list[int], voucher: int) -> tuple[int, int] | None:
    """O(n) time and memory: the places of two prices that use up the voucher."""
    places: dict[int, int] = {}
    for place, price in enumerate(prices):
        if voucher - price in places:
            return places[voucher - price], place
        places[price] = place
    return None
```

একজন ক্রেতা ৳500-এর ভাউচার ঠিক দুটি পণ্যে শেষ করতে চান। ৳180 দামের পণ্য পেলে Function-টিকে শুধু দেখতে হয়, আগে ৳320 দামের কিছু এসেছিল কি না। সব জোড়া মেলাতে গেলে লাগত O(n²)। `hash_table.py` ফাইলে Chaining দিয়ে বানানো আমাদের নিজের একটি ছোট Hash Map-ও আছে।

<!-- mistake -->
### সাধারণ ভুল: Key-র বদলে মান খোঁজা

শুধু Key থেকে মানে যাওয়ার পথটিই দ্রুত। `"Floor rug" in products.values()` লিখলে সব মান দেখতে হয়, তাই সময় O(n)। উল্টো দিকেও বারবার খুঁজতে হলে আরেকটি Dict রাখুন, যেখানে নামগুলোই Key।

## Stack ও Queue
<!-- id: stacks-and-queues; level: beginner -->

অপেক্ষায় থাকা জিনিস রাখে দুটিই, তবে বের করার ক্রম আলাদা। **Stack** হলো থালার স্তূপের মতো: যেটি শেষে রাখা হয়, সেটি আগে ওঠে (**LIFO**)। **Queue** হলো কাউন্টারের লাইনের মতো: যে আগে আসে, সে আগে যায় (**FIFO**)।

```text In and out
Stack:  push(1), push(2), push(3)          Queue:  enqueue(1), enqueue(2), enqueue(3)

        | 3 |  <- pop() takes 3            dequeue() takes 1  <-  1  2  3
        | 2 |
        | 1 |
```

| | যোগ করা | বের করা | Python-এ |
|---|---|---|---|
| Stack | push: `append(x)` | pop: `pop()` | `list` |
| Queue | enqueue: `append(x)` | dequeue: `popleft()` | `collections.deque` |

প্রতিটি কাজে লাগে O(1), আর মেমোরি O(n)। Undo বোতামে Stack লাগে। এক Function আরেকটিকে ডাকলে Python নিজেও একটি Stack ব্যবহার করে। কুরিয়ারের অপেক্ষায় থাকা অর্ডারের জন্য লাগে Queue।

**Circular Queue**-তে ঘরের সংখ্যা নির্দিষ্ট। শেষ ঘরের পরে এটি `(back + 1) % capacity` হিসাবে আবার প্রথম ঘরে ফিরে যায়, তাই কিছুই সরাতে হয় না। `stacks_queues.py` ফাইলে এমন একটি আছে।

<!-- example -->
### বাস্তব উদাহরণ: দামের সূত্রে বন্ধনী মেলানো

```python delivery_shop/stacks_queues.py
def brackets_match(text: str) -> bool:
    """O(n) time and memory: every closing bracket must fit the last open one."""
    closes = {")": "(", "]": "[", "}": "{"}
    still_open: list[str] = []
    for sign in text:
        if sign in closes.values():
            still_open.append(sign)
        elif sign in closes:
            if not still_open or still_open.pop() != closes[sign]:
                return False
    return not still_open
```

`(weight + 2) * [fee]` লেখায় প্রতিটি শেষ বন্ধনী সবার শেষে খোলা বন্ধনীটির সঙ্গে মেলে। কিন্তু `([)]`-এ `)` এসে দেখে Stack-এর ওপরে আছে `[`, তাই উত্তর `False`। যে বন্ধনী কখনো বন্ধই হয়নি, সেটি ধরা পড়ে শেষ লাইনে।

<!-- mistake -->
### সাধারণ ভুল: List-কে Queue হিসেবে ব্যবহার করা

`orders.pop(0)` কাজ করে ঠিকই, কিন্তু বাকি সব অর্ডার এক ঘর করে এগোয়, তাই প্রতিবার লাগে O(n)। ১,০০,০০০ অর্ডার অপেক্ষায় থাকলে তা ধীর হয়ে যায়। এর বদলে `deque` ও `popleft()` ব্যবহার করুন, সেটি O(1)।

## Linked List
<!-- id: linked-lists; level: beginner -->

**Linked List** তৈরি হয় অনেকগুলো **Node** দিয়ে। প্রতিটি Node-এ থাকে একটি মান আর পরের Node-এর দিকে একটি **Pointer**। শেষ Node-এর Pointer হলো `None`। Node-গুলো মেমোরির যেকোনো জায়গায় থাকতে পারে।

```text A route with three stops
first --> [Shop | next] --> [Banani | next] --> [Gulshan | next] --> None
```

তৃতীয় জায়গায় যেতে হলে আগে প্রথম দুটি পার হতে হয়। তবে নতুন জায়গা যোগ করতে শুধু Pointer বদলায়, কাউকে সরাতে হয় না।

| কাজ | Linked List | Array |
|---|---|---|
| i নম্বর মান পড়া | O(n) | O(1) |
| শুরুতে যোগ করা বা সরানো | O(1) | O(n) |
| হাতে থাকা Node-এর পরে যোগ করা | O(1) | O(n) |
| একটি মান খোঁজা | O(n) | O(n) |

**Doubly Linked List**-এ আগের Node-এর দিকেও একটি Pointer থাকে। হাতে থাকা Node এটি O(1) সময়ে মুছতে পারে, তবে মেমোরি বেশি লাগে।

Python-এ দৈনন্দিন কাজে `list` বা `deque`-ই ভালো। Linked List লাগে পরীক্ষা ও ইন্টারভিউয়ে, আর অন্য কাঠামোর অংশ হিসেবে।

<!-- example -->
### বাস্তব উদাহরণ: একই পথে উল্টো দিকে ফেরা

```python delivery_shop/linked_list.py
def reverse(self) -> None:
    """O(n) time, O(1) memory: turns every pointer around."""
    before = None
    stop = self.first
    while stop is not None:
        following = stop.next
        stop.next = before
        before, stop = stop, following
    self.first = before
```

Loop-টি প্রতিটি জায়গায় একবার যায় এবং তার Pointer ঘুরিয়ে দেয়। সময় O(n), আর নতুন কোনো তালিকা লাগে না বলে মেমোরি O(1)। একই ফাইলে আছে `has_loop`: পথ চক্রে ঘুরলে দ্রুত Pointer-টি একসময় ধীরটির সঙ্গে মিলে যায়।

<!-- mistake -->
### সাধারণ ভুল: তালিকার বাকি অংশ হারিয়ে ফেলা

শুরুতেই `stop.next = before` লিখলে পরের জায়গার দিকে আর কোনো Pointer থাকে না, আর বাকি পথ হারিয়ে যায়। Pointer বদলানোর আগে সেটি একটি Variable-এ রেখে দিন। ইন্টারভিউয়ে দু-তিনটি Node এঁকে প্রতিটি লাইন ধরে ধরে মিলিয়ে নিন।

## Recursion
<!-- id: recursion; level: beginner -->

যে Function আরও ছোট সমস্যা নিয়ে নিজেকেই ডাকে, তাকে বলে **Recursive** Function। এর দুটি অংশ লাগে: একটি **Base Case**, যার উত্তর সঙ্গে সঙ্গে দেওয়া যায়, আর এমন একটি ধাপ, যা প্রতিটি ডাককে Base Case-এর কাছে নিয়ে যায়।

```text power(2, 5)
power(2, 5) = 4 * 4 * 2 = 32
  power(2, 2) = 2 * 2 = 4
    power(2, 1) = 1 * 1 * 2 = 2
      power(2, 0) = 1            the base case
```

ভেতরের ডাক শেষ না হওয়া পর্যন্ত বাইরের ডাকগুলো **Call Stack**-এ অপেক্ষা করে। মোট সময় হলো ডাকের সংখ্যা গুণ প্রতিটির কাজ। আর একসঙ্গে সবচেয়ে বেশি যত ডাক খোলা থাকে, মেমোরি লাগে তত।

পরীক্ষায় এটি সূত্র আকারে লেখা হয়:

| সূত্র | উদাহরণ | সময় |
|---|---|---|
| T(n) = T(n − 1) + O(1) | Factorial | O(n) |
| T(n) = T(n/2) + O(1) | ওপরের `power` | O(log n) |
| T(n) = 2T(n/2) + O(n) | Merge Sort | O(n log n) |

যে তথ্যের ভেতরে একই ধরনের তথ্য থাকে, সেখানে Recursion মানায়: ফোল্ডার, পণ্যের শ্রেণি বা বাক্সের ভেতরে বাক্স। Python-এ একসঙ্গে প্রায় ১,০০০টি ডাক খোলা থাকতে পারে, এরপর `RecursionError` হয়। আরও গভীর তথ্যের জন্য Loop ও নিজের একটি Stack ব্যবহার করুন।

<!-- example -->
### বাস্তব উদাহরণ: বাক্সভরা বাক্সের ওজন

```python delivery_shop/recursion.py
@dataclass
class Box:
    weight: int
    inside: list["Box"] = field(default_factory=list)


def total_weight(box: Box) -> int:
    """O(n) time for n boxes. The memory grows with the depth."""
    total = box.weight
    for smaller in box.inside:
        total += total_weight(smaller)
    return total
```

Function-টি নিজের ওপরই ভরসা করে: নিজের ওজন যোগ করে, আর ভেতরের প্রতিটি বাক্সকে তার নিজের হিসাব করতে দেয়। যে বাক্সে আর বাক্স নেই, সেটিই Base Case, কারণ তখন Loop-এর কিছু করার থাকে না। একই ফাইলের `total_weight_with_stack` কাজটি Recursion ছাড়াই করে।

<!-- mistake -->
### সাধারণ ভুল: এমন Base Case, যেখানে পৌঁছানোই যায় না

`power(2, -1)` কখনো 0-তে পৌঁছাত না, কারণ `-1 // 2` আবার সেই `-1`। শেষে `RecursionError` হতো। তাই `recursion.py` ফাইলের Function-টি ঋণাত্মক ঘাত নেয় না। Recursive Function চালানোর আগে দেখে নিন, সম্ভাব্য প্রতিটি ডাক Base Case-এর দিকে এগোয় কি না।

## Binary Search
<!-- id: binary-search; level: beginner -->

**Binary Search** সাজানো তথ্যের মধ্যে একটি মান খোঁজে। এটি মাঝের মানটি দেখে, আর তাতেই বোঝা যায় বাকি অংশের কোন অর্ধেকে উত্তর থাকতে পারে না।

```text Looking for order 1045
1041  1042  1043  1044  1045  1046  1047  1048
low               mid                     high    1044 is too small: go right
                        low   mid         high    1046 is too large: go left
                        mid                       found after 3 steps
```

প্রতি ধাপে তথ্য অর্ধেক হয়, তাই সময় O(log n): দশ লাখ মানের জন্য ২০ ধাপই যথেষ্ট। মেমোরি O(1)।

তথ্য অবশ্যই সাজানো থাকতে হবে। সাজাতে লাগে O(n log n)। তাই এলোমেলো তথ্যে একবারই খুঁজতে হলে সাধারণ একটি Loop বেশি দ্রুত।

Python-এর `bisect` Module-এ এটি তৈরি আছে। `bisect_left(numbers, 1045)` এমন প্রথম জায়গাটি দেয়, যার মান অন্তত 1045। মানটি তালিকায় না থাকলেও এটি কাজ করে।

যে সবচেয়ে ছোট উত্তরে কাজ হয়, সেটিও একইভাবে পাওয়া যায়। ২০ কেজির ভ্যানে কাজ হলে ২১ কেজিরটিতেও হবে, তাই সম্ভাব্য মাপগুলোও অর্ধেক করা যায়। একই ফাইলের `smallest_van` এটিই করে।

<!-- example -->
### বাস্তব উদাহরণ: নম্বর দিয়ে অর্ডার খোঁজা

```python delivery_shop/binary_search.py
def find(numbers: list[int], wanted: int) -> int | None:
    """O(log n) time, O(1) memory. The numbers must be sorted."""
    low, high = 0, len(numbers) - 1
    while low <= high:
        middle = (low + high) // 2
        if numbers[middle] == wanted:
            return middle
        if numbers[middle] < wanted:
            low = middle + 1
        else:
            high = middle - 1
    return None
```

নতুন অর্ডারের নম্বর সব সময় বড় হয়, তাই তালিকাটি আগে থেকেই সাজানো। উত্তর থাকলে তা সব সময় `low` ও `high`-এর মাঝে থাকে। দুটি একে অন্যকে পার হয়ে গেলে বোঝা যায় নম্বরটি নেই, আর Function `None` ফেরত দেয়।

<!-- mistake -->
### সাধারণ ভুল: কখনো শেষ না হওয়া Loop

`low = middle + 1`-এর বদলে `low = middle` লিখলে দুটি মান বাকি থাকতে খোঁজা আর শেষ হয় না, কারণ তখন মাঝেরটি `low` নিজেই। মাঝের মানটি তো দেখা হয়ে গেছে, তাই সেটি বাদ দিন। শূন্য, এক ও দুটি মান দিয়ে Function-টি পরীক্ষা করুন।

## Sorting
<!-- id: sorting; level: intermediate -->

Python-এ সাজাতে `sorted(items)` বা `items.sort()` লিখলেই চলে। দুটিই **Timsort** ব্যবহার করে, যা Merge Sort ও Insertion Sort-এর মিশ্রণ। সবচেয়ে খারাপ অবস্থায় লাগে O(n log n), আর তথ্য আগে থেকে সাজানো থাকলে O(n)। পরীক্ষায় অবশ্য জানতে চাওয়া হয় পরিচিত অ্যালগরিদমগুলো কীভাবে কাজ করে:

| অ্যালগরিদম | গড়ে | সবচেয়ে খারাপ | বাড়তি মেমোরি | Stable |
|---|---|---|---|---|
| Bubble Sort | O(n²) | O(n²) | O(1) | হ্যাঁ |
| Selection Sort | O(n²) | O(n²) | O(1) | না |
| Insertion Sort | O(n²) | O(n²) | O(1) | হ্যাঁ |
| Merge Sort | O(n log n) | O(n log n) | O(n) | হ্যাঁ |
| Quick Sort | O(n log n) | O(n²) | গড়ে O(log n) | না |
| Heap Sort | O(n log n) | O(n log n) | O(1) | না |

**Stable** মানে সমান মানগুলো আগের ক্রমেই থাকে। Merge Sort তালিকাটি ভাগ করতে থাকে, যতক্ষণ না প্রতিটি ভাগে একটি মান থাকে। এরপর সাজানো ভাগগুলো জোড়া দেয়:

```text Merge sort
        5 2 8 1
      5 2     8 1          divide
     5   2   8   1
      2 5     1 8          merge
        1 2 5 8
```

Quick Sort একটি **Pivot** বেছে নেয়, তারপর ছোট মান তার বাঁয়ে আর বড় মান ডানে রাখে। এলোমেলোভাবে Pivot নিলে সবচেয়ে খারাপ অবস্থাটি প্রায় ঘটেই না। শুধু তুলনা করে সাজায় এমন কোনো অ্যালগরিদম সবচেয়ে খারাপ অবস্থায় O(n log n)-এর চেয়ে ভালো হতে পারে না।

<!-- example -->
### বাস্তব উদাহরণ: সময়ের ক্রম ঠিক রেখে ওজন অনুযায়ী অর্ডার

```python delivery_shop/sorting.py
def merge_sort(items: list[Any], key: Callable[[Any], Any] = lambda item: item) -> list[Any]:
    """Always O(n log n) time, O(n) memory. Stable."""
    if len(items) <= 1:
        return items[:]
    middle = len(items) // 2
    left = merge_sort(items[:middle], key)
    right = merge_sort(items[middle:], key)

    merged = []
    i = j = 0
    while i < len(left) and j < len(right):
        if key(left[i]) <= key(right[j]):
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
    return merged + left[i:] + right[j:]
```

`merge_sort(orders, key=lambda order: order.weight)` ওজন অনুযায়ী সাজায়। একই ওজনের অর্ডারগুলো যে ক্রমে এসেছিল সে ক্রমেই থাকে, কারণ `<=` থাকায় সমান হলে বাঁ ভাগেরটি আগে নেওয়া হয়। `<` লিখলে এটি আর Stable থাকত না।

<!-- mistake -->
### সাধারণ ভুল: `sort()`-এর ফলাফল জমা রাখা

`orders = orders.sort()` লিখলে `orders`-এ থাকে `None`, কারণ `sort()` ওই তালিকাটিকেই বদলায় এবং কিছু ফেরত দেয় না। শুধু `orders.sort()` লিখুন। নতুন তালিকা চাইলে লিখুন `orders = sorted(orders)`।

## Two Pointers
<!-- id: two-pointers; level: intermediate -->

অনেক কাজ দেখে মনে হয় Loop-এর ভেতরে Loop লাগবে। **Two Pointers** মানে দুটি Index, যেগুলো তালিকার ওপর দিয়ে চলে। এতে অনেক সময় একবার দেখলেই কাজ হয়ে যায়: O(n²)-এর বদলে O(n), আর মেমোরি O(1)।

```text Two parcels that weigh 12 kg together
  2    3    4    8   11
left                right     2 + 11 = 13    too heavy: move right
left           right          2 + 8  = 10    too light: move left
     left      right          3 + 8  = 11    too light: move left
          left right          4 + 8  = 12    found
```

কোনো জোড়া বাদ পড়ে না কেন? ২ ও ১১ কেজি একসঙ্গে বেশি ভারী হলে ১১ কেজির পার্সেলটি অন্য যেকোনোটির সঙ্গেও বেশি ভারী হবে, কারণ ২ কেজিরটিই সবচেয়ে হালকা। তাই ১১ বাদ দেওয়া যায়। ওজনগুলো সাজানো বলেই এই যুক্তি খাটে।

এর দুটি ধরন আছে:

- **একে অন্যের দিকে**, দুই প্রান্ত থেকে: নির্দিষ্ট যোগফলের জোড়া খোঁজা বা Palindrome মেলানো।
- **একই দিকে**: একটি পড়ে, অন্যটি লেখে, যেমন একই মান দুবার থাকলে বাদ দিতে। অথবা দুটি আলাদা তালিকায় চলে সেগুলো জোড়া দেয়।

নির্দিষ্ট যোগফলের তিনটি মান চাইলে প্রথমটি ধরে রেখে বাকি দুটির জন্য Two Pointers চালান। তাতে O(n³)-এর বদলে লাগে O(n²)।

<!-- example -->
### বাস্তব উদাহরণ: সাইকেলের ব্যাগ ভরবে এমন দুটি পার্সেল

```python delivery_shop/two_pointers.py
def pair_with_weight(weights: list[int], total: int) -> tuple[int, int] | None:
    """O(n) time, O(1) memory. The weights must be sorted."""
    left, right = 0, len(weights) - 1
    while left < right:
        weight = weights[left] + weights[right]
        if weight == total:
            return weights[left], weights[right]
        if weight < total:
            left += 1
        else:
            right -= 1
    return None
```

যোগফল কম হলে তা বাড়ে কেবল বাঁ দিকের Pointer এগোলে, আর বেশি হলে কমে কেবল ডান দিকেরটি পেছালে। দ্বিতীয় ধরনটি দেখতে একই ফাইলের `drop_repeats` পড়ুন।

<!-- mistake -->
### সাধারণ ভুল: এলোমেলো তথ্যে ব্যবহার করা

তথ্য সাজানো না থাকলে Pointer দুটি ঠিক জোড়াও বাদ দিয়ে দেয়, আর কোনো ত্রুটি ছাড়াই ভুল উত্তর আসে। আগে সাজিয়ে নিন, তাতে O(n log n) লাগে। মানগুলোর আগের Index দরকার হলে Dict ব্যবহার করুন, যেমন দেখানো হয়েছে [Hash Map](#hash-map) পাঠে।

## Sliding Window
<!-- id: sliding-window; level: intermediate -->

**Window** হলো তালিকার এমন একটি অংশ, যার মাঝে ফাঁক নেই, যেমন টানা তিন দিন। প্রতিটি Window শুরু থেকে যোগ না করে এক ধাপ করে সরান: নতুন মানটি যোগ করুন, পুরোনোটি বাদ দিন।

```text The best three days in a row
 40   10   50   20   90
[40   10   50]              100
     [10   50   20]          80 = 100 - 40 + 20
          [50   20   90]    160 =  80 - 10 + 90
```

k টি মানের Window হলে এতে O(n·k)-এর বদলে লাগে O(n)।

Window-র আকার বদলাতেও পারে। ডান প্রান্ত ধাপে ধাপে এগোয়। Window কোনো নিয়ম ভাঙলে, যেমন ওজনের সীমা, নিয়ম আবার ঠিক না হওয়া পর্যন্ত বাঁ প্রান্তও এগোয়। এখানে `for`-এর ভেতরে `while` আছে, তবু সময় O(n), কারণ প্রতিটি মান একবার ঢোকে আর সর্বোচ্চ একবার বের হয়।

যোগফলের জন্য মেমোরি লাগে O(1)। ভেতরে কোন কোন অক্ষর আছে তা মনে রাখতে হলে মেমোরি বাড়ে আলাদা অক্ষরের সংখ্যা অনুযায়ী।

প্রশ্নে "টানা", "Substring", "সবচেয়ে লম্বা" বা "সর্বোচ্চ" কথাগুলো থাকলে এই পদ্ধতির কথা ভাবুন।

<!-- example -->
### বাস্তব উদাহরণ: পরপর সবচেয়ে বেশি পার্সেল

```python delivery_shop/sliding_window.py
def longest_load(weights: list[int], limit: int) -> int:
    """O(n) time, O(1) memory: the most parcels in a row within the limit.

    The weights and the limit must not be negative.
    """
    left = total = best = 0
    for right, weight in enumerate(weights):
        total += weight
        while total > limit:
            total -= weights[left]
            left += 1
        best = max(best, right - left + 1)
    return best
```

কুরিয়ার তাকের ক্রম অনুযায়ী পার্সেল তোলেন। `longest_load([4, 2, 3, 1, 6, 1], 8)` দেয় 3। ৩ কেজিরটি ঢুকলে মোট হয় ৯ কেজি, তাই ৪ কেজিরটি Window থেকে বেরিয়ে যায়। পরের পার্সেলটি নিয়ে ভেতরে থাকে তিনটি, ওজন ৬ কেজি।

<!-- mistake -->
### সাধারণ ভুল: `while`-এর বদলে `if` লেখা

একটি ভারী পার্সেলের জন্য কয়েকটি হালকা পার্সেল বের করতে হতে পারে। ওজন 1, 1, 1 ও 5 আর সীমা 5 হলে 5 ঢোকানোর আগে তিনটিকেই বের হতে হয়। `if` লিখলে বের হয় মাত্র একটি, আর Window বেশি ভারীই থেকে যায়। কোনো মান ঋণাত্মক কি না, তা-ও দেখে নিন: তখন Window বড় হলেও যোগফল কমতে পারে, তাই এই পদ্ধতি চলে না।

## Binary Tree
<!-- id: binary-trees; level: intermediate -->

**Tree** শুরু হয় একটি Node থেকে, যার নাম **Root**। প্রতিটি Node-এর **Child** থাকতে পারে, আর যার Child নেই তাকে বলে **Leaf**। **Binary Tree**-তে একটি Node-এর Child থাকে সর্বোচ্চ দুটি: বাঁ ও ডান।

```text The sorting center
            Center
           /      \
       North      South
       /   \          \
  Uttara  Mirpur    Sadarghat
```

Node-গুলো চারটি ক্রমে দেখা যায়:

| নাম | নিয়ম | ফলাফল |
|---|---|---|
| Preorder | Node, বাঁ, ডান | `Center, North, Uttara, Mirpur, South, Sadarghat` |
| Inorder | বাঁ, Node, ডান | `Uttara, North, Mirpur, Center, South, Sadarghat` |
| Postorder | বাঁ, ডান, Node | `Uttara, Mirpur, North, Sadarghat, South, Center` |
| Level Order | এক এক স্তর করে | `Center, North, South, Uttara, Mirpur, Sadarghat` |

প্রতিটিতে সময় লাগে O(n)। প্রথম তিনটি Recursive, তাই h উচ্চতার Tree-তে মেমোরি লাগে O(h)। Level Order-এ একটি Queue লাগে, আর তার মেমোরি নির্ভর করে সবচেয়ে চওড়া স্তরের ওপর।

এখানে **উচ্চতা** গোনা হয়েছে স্তর হিসেবে, তাই এই Tree-র উচ্চতা ৩। কোনো কোনো বই মাঝের দাগগুলো গোনে, তখন হয় ২। h স্তরের Tree-তে সর্বোচ্চ 2ʰ − 1টি Node থাকতে পারে।

<!-- example -->
### বাস্তব উদাহরণ: পার্সেল বাছাই কেন্দ্রের বেল্ট

```python delivery_shop/binary_tree.py
def levels(root: Node | None) -> list[list[Any]]:
    """O(n) time: one list for each level, from the root down."""
    result = []
    waiting = deque([root] if root else [])
    while waiting:
        level = []
        for _ in range(len(waiting)):
            node = waiting.popleft()
            level.append(node.value)
            waiting.extend(child for child in (node.left, node.right) if child)
        result.append(level)
    return result


def height(node: Node | None) -> int:
    """O(n) time: the number of levels, so an empty tree has 0."""
    if node is None:
        return 0
    return 1 + max(height(node.left), height(node.right))
```

প্রতি পাকের শুরুতে Queue-তে থাকে ঠিক একটি স্তর। `len(waiting)` হিসাব হয় একবারই, পরের স্তরের Node ঢোকার আগে। আর `height` হলো Tree-র কাজের আদর্শ উদাহরণ: দুই পাশের উত্তর নিন, তারপর মিলিয়ে নিজের উত্তর দিন।

<!-- mistake -->
### সাধারণ ভুল: খালি Tree-র কথা ভুলে যাওয়া

`node` যদি `None` হয়, তাহলে `node.left` লিখলে `AttributeError` হয়। এটি শুধু খালি Tree-তে নয়, প্রতিটি Leaf-এর নিচেও ঘটে। প্রতিটি Recursive Function শুরু করুন `if node is None` দিয়ে, তাহলে বাকি কোডে আর যাচাই করতে হবে না।

## Binary Search Tree
<!-- id: binary-search-trees; level: intermediate -->

**Binary Search Tree** এমন একটি Binary Tree, যার একটিই নিয়ম: Node-এর বাঁ দিকের সব মান তার চেয়ে ছোট, আর ডান দিকের সব মান বড়।

```text Prices in a search tree
          400
         /   \
      200     700
      / \     /
   150  300  550
```

300 খুঁজতে 400-এর বাঁয়ে যান, তারপর 200-এর ডানে। প্রতি ধাপে এক স্তর নামা হয়, তাই h উচ্চতার জন্য খোঁজা, যোগ করা ও মোছা সবই O(h)। Inorder-এ মান পাওয়া যায় ছোট থেকে বড়।

Tree-র **ভারসাম্য** থাকলে h হয় প্রায় log n। কিন্তু সাজানো মান একে একে যোগ করলে প্রতিটি Node-এর শুধু ডান Child থাকে, আর h হয়ে যায় n। AVL Tree ও Red-Black Tree প্রতিটি পরিবর্তনের পর **Rotation** দিয়ে এটি ঠিক করে, তাই সময় থাকে O(log n)।

মোছার সময় তিন রকম অবস্থা হতে পারে:

1. Leaf হলে: সেটি সরিয়ে দিন।
2. একটি Child থাকলে: Child-টি ওপরে উঠে আসে।
3. দুটি Child থাকলে: ঠিক পরের বড় মানটি এখানে বসান, আর নিচ থেকে সেটি মুছুন।

একটি Key খুঁজতে `dict` বেশি দ্রুত, তবে Tree মানগুলোর ক্রমও জানে।

<!-- example -->
### বাস্তব উদাহরণ: দুই সীমার মধ্যের সব দাম

```python delivery_shop/search_tree.py
def between(self, low: int, high: int) -> list[int]:
    """O(h + k) for k results: leaves out the sides that can't fit."""
    found: list[int] = []

    def walk(node: Node | None) -> None:
        if node is None:
            return
        if node.value > low:
            walk(node.left)
        if low <= node.value <= high:
            found.append(node.value)
        if node.value < high:
            walk(node.right)

    walk(self.root)
    return found
```

`between(200, 400)` কখনোই 700, 550 বা 150 দেখে না, কারণ নিয়ম অনুযায়ী ওই অংশগুলোতে মানানসই কিছু থাকতে পারে না। তাই k টি ফলাফলের জন্য সময় লাগে O(h + k)। Python-এ এমন Tree তৈরি অবস্থায় নেই। সাধারণত এর বদলে সাজানো List ও `bisect` ব্যবহার করা হয়।

<!-- mistake -->
### সাধারণ ভুল: শুধু Parent-এর সঙ্গে মেলানো

বাঁ Child ছোট আর ডান Child বড়, শুধু এটুকু দেখা যথেষ্ট নয়। 200-এর ডানে 450 থাকলে দেখতে ঠিক লাগে, কিন্তু সেটি আছে 400-এর বাঁ দিকে। `is_search_tree`-এর মতো নিচের ও ওপরের সীমা সঙ্গে নিয়ে নামুন, অথবা দেখুন Inorder-এ মান বাড়ছে কি না।

## Heap
<!-- id: heaps; level: intermediate -->

**Heap** থেকে যেকোনো সময় সবচেয়ে ছোট মানটি পাওয়া যায়। এটি এমন একটি Binary Tree, যেখানে কোনো Parent তার Child-এর চেয়ে বড় নয়, আর প্রতিটি স্তর বাঁ দিক থেকে ভরা। তাই Pointer লাগে না, একটি List-এই রাখা যায়।

```text A heap, and the list in which it is stored
         10:30
         /   \
     12:15   11:00
      /
  15:30

index    0      1      2      3
value  10:30  12:15  11:00  15:30
```

i নম্বর Index-এর Child থাকে 2i + 1 ও 2i + 2-এ, আর Parent থাকে (i − 1) // 2-এ। সবচেয়ে ছোট মান সব সময় 0 নম্বর Index-এ। List-এর বাকিটা কিন্তু সাজানো নয়।

| কাজ | `heapq` দিয়ে | সময় |
|---|---|---|
| সবচেয়ে ছোটটি দেখা | `heap[0]` | O(1) |
| যোগ করা | `heappush(heap, x)` | O(log n) |
| সবচেয়ে ছোটটি বের করা | `heappop(heap)` | O(log n) |
| List থেকে Heap বানানো | `heapify(items)` | O(n) |

এটি একটি **Min Heap**। সবচেয়ে বড়টি আগে চাইলে প্রতিটি সংখ্যা মাইনাস চিহ্ন দিয়ে রাখুন, অথবা Python 3.14 থেকে `heappush_max` ও এ ধরনের অন্য Function ব্যবহার করুন। যে Queue-তে সবচেয়ে জরুরি জিনিস আগে বের হয়, তাকে বলে **Priority Queue**। এটি সাধারণত Heap দিয়েই বানানো হয়।

<!-- example -->
### বাস্তব উদাহরণ: একটি জরুরি অর্ডার এল

```python delivery_shop/heap.py
def push(self, item: Any) -> None:
    self._items.append(item)
    index = len(self._items) - 1
    while index > 0:
        parent = (index - 1) // 2
        if self._items[parent] <= self._items[index]:
            break
        self._swap(index, parent)
        index = parent
```

নতুন অর্ডারটি List-এর শেষে বসে, আর Parent-এর চেয়ে আগে পৌঁছানোর কথা থাকলে ওপরে উঠতে থাকে। দশ লাখ অর্ডারের Heap-এ স্তর ২০টি, তাই সবচেয়ে বেশি ১৯ বার জায়গা বদলায়। `pop` চলে উল্টো দিকে: শেষ মানটি ওপরে ওঠে, তারপর নিচে নামে।

<!-- mistake -->
### সাধারণ ভুল: এমন মান রাখা, যেগুলোর তুলনা হয় না

`(due, order)` রাখলেন, আর `order` একটি Dict। একই সময়ে দুটি অর্ডার না পড়া পর্যন্ত সব ঠিক চলবে। এরপর Python দুটি Dict-এর তুলনা করতে গিয়ে `TypeError` দেবে। মাঝে এমন কিছু রাখুন, যা কখনো এক হয় না: `(due, number, order)`।

## Graph
<!-- id: graphs; level: intermediate -->

**Graph** তৈরি হয় কিছু **Vertex** আর সেগুলোর মাঝের **Edge** দিয়ে, যেমন এলাকা ও রাস্তা। একমুখী রাস্তার মতো Edge-এর দিক থাকতে পারে (**Directed**), আবার রাস্তার মিনিটের মতো একটি সংখ্যাও থাকতে পারে (**Weighted**)।

```text Three areas, stored in two ways
Uttara --25-- Banani --10-- Gulshan

list:    Uttara:  Banani 25
         Banani:  Uttara 25, Gulshan 10
         Gulshan: Banani 10

matrix:           Uttara  Banani  Gulshan
         Uttara        0      25        0
         Banani       25       0       10
         Gulshan       0      10        0
```

| | Adjacency List | Adjacency Matrix |
|---|---|---|
| মেমোরি | O(V + E) | O(V²) |
| A থেকে B-তে রাস্তা আছে কি? | Dict থাকলে O(1) | O(1) |
| A-র সব প্রতিবেশী | O(প্রতিবেশীর সংখ্যা) | O(V) |

এখানে `V` হলো Vertex-এর সংখ্যা আর `E` হলো Edge-এর সংখ্যা। বাস্তবের বেশির ভাগ Graph **Sparse**, অর্থাৎ Vertex-এর তুলনায় Edge কম। সেগুলোর জন্য List ভালো। ছোট Graph-এ প্রায় সবকিছু যুক্ত থাকলে Matrix মানায়।

একটি Vertex-এর Edge-এর সংখ্যাকে বলে তার **Degree**। দিক না থাকলে সব Degree-র যোগফল হয় 2E, কারণ প্রতিটি Edge দুই প্রান্তেই গোনা হয়। Tree-ও একটি Graph: এটি সংযুক্ত, এতে চক্র নেই, আর Edge থাকে ঠিক V − 1টি।

<!-- example -->
### বাস্তব উদাহরণ: ডেলিভারি এলাকার মানচিত্র

```python delivery_shop/graph.py
def __init__(self) -> None:
    self._roads: dict[str, dict[str, int]] = {}

def add_road(self, start: str, end: str, minutes: int) -> None:
    """Adds a road that works in both directions."""
    self._roads.setdefault(start, {})[end] = minutes
    self._roads.setdefault(end, {})[start] = minutes

def areas(self) -> list[str]:
    return list(self._roads)

def neighbors(self, area: str) -> dict[str, int]:
    return self._roads[area]
```

Dict-এর ভেতরে Dict রাখা মানে এমন একটি Adjacency List, যেখানে যেকোনো প্রতিবেশী O(1)-এ পাওয়া যায়। কোনো এলাকা প্রথমবার এলে `setdefault` তার জন্য খালি Dict বানিয়ে নেয়। একই ফাইলের `as_matrix` তৈরি করে Matrix, যেখানে 0 মানে রাস্তা নেই।

<!-- mistake -->
### সাধারণ ভুল: রাস্তাটি একবারই লেখা

দুই দিকে চলা যায় এমন রাস্তা দুটি এলাকারই। `add_road`-এর শুধু প্রথম লাইনটি থাকলে উত্তরা থেকে বনানী যাওয়া যেত, কিন্তু ফেরা যেত না, আর কোনো ত্রুটিও দেখা যেত না। একমুখী রাস্তা হলে অবশ্য একটি লাইনই ঠিক।

## BFS ও DFS
<!-- id: bfs-and-dfs; level: intermediate -->

যত Vertex-এ পৌঁছানো যায়, দুটিই সবগুলো দেখে, তবে আলাদা ক্রমে। **Breadth-First Search (BFS)** আগে সব প্রতিবেশী দেখে, তারপর তাদের প্রতিবেশী, পানিতে ঢেউ ছড়ানোর মতো। **Depth-First Search (DFS)** একটি পথের শেষ পর্যন্ত যায়, তারপর ফিরে আসে।

```text Two walks that start in Uttara
Uttara ---- Banani ---- Gulshan
   |
Mirpur ---- Farmgate

BFS:  Uttara, Banani, Mirpur, Gulshan, Farmgate
DFS:  Uttara, Banani, Gulshan, Mirpur, Farmgate
```

| | BFS | DFS |
|---|---|---|
| যা লাগে | Queue | Stack বা Recursion |
| যে কাজে ভালো | সবচেয়ে কম Edge-এর পথ | চক্র, সংযুক্ত অংশ ও কাজের ক্রম বের করা |

প্রতিটি Vertex ও Edge একবার বা দুবার দেখা হয়, তাই দুটিরই সময় O(V + E), আর মেমোরি O(V)। Matrix থাকলে সময় হয় O(V²)।

DFS থেকে **Topological Order**-ও পাওয়া যায়, যেখানে প্রতিটি কাজের আগে থাকে তার যা যা দরকার। চক্র নেই এমন Directed Graph-এই কেবল এটি সম্ভব, যার নাম **DAG**। একই ফাইলের `work_order` প্যাক করা, গাড়িতে তোলা ও পৌঁছে দেওয়ার ক্রম এভাবেই ঠিক করে।

<!-- example -->
### বাস্তব উদাহরণ: সবচেয়ে কম রাস্তা ধরে যাওয়া

```python delivery_shop/bfs_dfs.py
def fewest_roads(city: RoadMap, start: str, goal: str) -> list[str] | None:
    """Breadth-first search, O(V + E): the way with the fewest roads."""
    came_from: dict[str, str | None] = {start: None}
    waiting = deque([start])
    while waiting:
        area = waiting.popleft()
        if area == goal:
            return way_back(came_from, goal)
        for neighbor in city.neighbors(area):
            if neighbor not in came_from:
                came_from[neighbor] = area
                waiting.append(neighbor)
    return None
```

BFS দূরের এলাকার আগে কাছেরগুলোতে পৌঁছায়, তাই গন্তব্যের প্রথম যে পথটি পাওয়া যায়, তাতেই রাস্তা সবচেয়ে কম। কোন এলাকায় কোথা থেকে আসা হয়েছে, তা লেখা থাকে `came_from`-এ। `way_back` সেই লেখা ধরে গন্তব্য থেকে শুরুতে ফেরে, তারপর তালিকাটি উল্টে দেয়।

<!-- mistake -->
### সাধারণ ভুল: দেরিতে চিহ্ন দেওয়া

এলাকাটি Queue-তে ঢোকার সময়ই চিহ্ন দিন, বের হওয়ার সময় নয়। নইলে কয়েকটি প্রতিবেশী একই এলাকা বারবার যোগ করে, আর Queue অকারণে বড় হয়। একেবারেই চিহ্ন না দিলে উত্তরা আর বনানীর মধ্যে আসা-যাওয়া কখনো শেষ হবে না।

## Backtracking
<!-- id: backtracking; level: advanced -->

**Backtracking** ধাপে ধাপে উত্তর তৈরি করে। কোনো বাছাইয়ে কাজ না হলে শেষ ধাপটি ফিরিয়ে নিয়ে পরেরটি চেষ্টা করে। নিয়ম সব সময় একই: বাছাই করুন, এগিয়ে যান, ফিরিয়ে নিন।

```text Fill 7 kg from parcels of 2, 3, 4 and 5 kg
2
  2, 3        5 kg, and nothing else fits: go back
  2, 4        6 kg, and nothing else fits: go back
  2, 5        7 kg, found
3
  3, 4        7 kg, found
4             nothing else fits: go back
5             nothing else fits: go back
```

এটি আসলে সম্ভাব্য সব বাছাইয়ের ওপর একটি Depth-First Search। কাজ হবে না এমন বাছাইয়ে আগেভাগে থেমে যাওয়াকে বলে **Pruning**। এতেই সবচেয়ে বেশি পরিশ্রম বাঁচে।

তবু সবচেয়ে খারাপ অবস্থায় এটি ধীর। ওপরের ছবিতে পার্সেল বাছাই করা হয়েছে, আর তা হতে পারে 2ⁿ রকম। n টি জায়গায় কোন ক্রমে যাবেন, তা হতে পারে n! রকম।

| কাজ | সবচেয়ে খারাপ অবস্থায় |
|---|---|
| সব Subset | O(n·2ⁿ) |
| সব ক্রম (Permutation) | O(n·n!) |
| দাবার বোর্ডে n টি Queen | প্রায় n! |

উত্তরগুলো বাদ দিলে মেমোরি লাগে O(n), অর্থাৎ Recursion-এর গভীরতা।

সব সমাধান দরকার হলে, অথবা Sudoku-র মতো কঠিন নিয়মের ধাঁধায় এটি ব্যবহার করুন। শুধু সেরা মানটি চাইলে Dynamic Programming অনেক সময় বহুগুণ দ্রুত।

<!-- example -->
### বাস্তব উদাহরণ: ভ্যান ঠিক ঠিক ভরে এমন বাছাই

```python delivery_shop/backtracking.py
loads: list[list[int]] = []
chosen: list[int] = []

def try_from(start: int, left: int) -> None:
    if left == 0:
        loads.append(chosen[:])
        return
    for index in range(start, len(weights)):
        if weights[index] <= left:
            chosen.append(weights[index])
            try_from(index + 1, left - weights[index])
            chosen.pop()

try_from(0, capacity)
return loads
```

`chosen.pop()` লাইনটিই হলো ফিরিয়ে নেওয়ার ধাপ: এরপর তালিকাটি বাছাইয়ের আগে যেমন ছিল তেমন হয়ে যায়। `index + 1` থাকায় একই পার্সেল দুবার নেওয়া হয় না। একই ফাইলের `place_queens` দাবার ধাঁধাটি এভাবেই সমাধান করে।

<!-- mistake -->
### সাধারণ ভুল: কপির বদলে তালিকাটিই জমা রাখা

`loads.append(chosen)` লিখলে প্রতিটি উত্তর হয় একই তালিকা, আর ফিরিয়ে নেওয়ার ধাপগুলো সেটি খালি করে দেয়। শেষে পাওয়া যায় কয়েকটি খালি তালিকা। `chosen[:]` ওই মুহূর্তের একটি কপি বানায়। বোর্ডে দাগ দেওয়ার মতো অন্য কিছু বদলে থাকলে সেটিও ফিরিয়ে নিন।

## Dynamic Programming
<!-- id: dynamic-programming; level: advanced -->

**Dynamic Programming (DP)** প্রতিটি ছোট প্রশ্নের সমাধান একবারই করে এবং উত্তরটি রেখে দেয়। দুটি বিষয় মিললে এটি মানায়: একই ছোট প্রশ্ন বারবার আসে, আর সেরা উত্তরটি ছোট প্রশ্নগুলোর সেরা উত্তর দিয়েই তৈরি।

```text The fewest notes, if there were notes of 1, 3 and 4 taka
amount   0   1   2   3   4   5   6
notes    0   1   2   1   1   2   2

best[6] = 1 + min(best[5], best[3], best[2]) = 1 + 1 = 2
```

এটি লেখার দুটি উপায় আছে:

- **Memoization** চলে ওপর থেকে নিচে: একটি Recursive Function, সঙ্গে Cache।
- **Tabulation** চলে নিচ থেকে ওপরে: একটি Loop, যা টেবিল ভরে।

চার ধাপে পরিকল্পনা করুন: একটি ঘরের মানে কী, আগের ঘরগুলো থেকে তা কীভাবে আসে, শুরুতে কোন ঘরগুলো জানা, আর কোন ক্রমে ঘরগুলো ভরবেন।

মোট সময় হলো ঘরের সংখ্যা গুণ প্রতিটি ঘরের কাজ।

| কাজ | সময় |
|---|---|
| n নম্বর Fibonacci সংখ্যা | প্রায় O(1.6ⁿ)-এর বদলে O(n) |
| সবচেয়ে কম নোটে টাকা দেওয়া | O(টাকার পরিমাণ · নোটের ধরন) |
| 0/1 Knapsack | O(n · ধারণক্ষমতা) |
| Longest Common Subsequence | O(n·m) |

<!-- example -->
### বাস্তব উদাহরণ: যে ভ্যানে আয় সবচেয়ে বেশি

```python delivery_shop/dynamic_programming.py
table = [[0] * (capacity + 1) for _ in range(len(parcels) + 1)]
for count, (weight, fee) in enumerate(parcels, start=1):
    for space in range(capacity + 1):
        leave = table[count - 1][space]
        take = table[count - 1][space - weight] + fee if weight <= space else 0
        table[count][space] = max(leave, take)
```

এর নাম **0/1 Knapsack**: প্রতিটি পার্সেল হয় একবার নেওয়া হবে, নয় একেবারেই না। `table[count][space]` হলো প্রথম `count`টি পার্সেল আর `space` কেজি জায়গা থাকলে সবচেয়ে বেশি আয়। প্রতিটি ঘর আগের দুটি ঘরের তুলনা করে: পার্সেলটি রেখে যাওয়া, অথবা নেওয়া। `python -m delivery_shop load 12` দেখায় ৳440।

<!-- mistake -->
### সাধারণ ভুল: একই পার্সেল দুবার নেওয়া

মেমোরি বাঁচাতে পুরো টেবিলের বদলে একটি সারি রাখলেও চলে। তবে তখন জায়গার হিসাব চালাতে হবে বড় থেকে ছোটর দিকে। ছোট থেকে বড়র দিকে গেলে `row[space - weight]`-এ এই পার্সেলটি আগেই ধরা থাকতে পারে, আর সেটি আবার গোনা হয়। প্রতিটি পার্সেল যত খুশি নেওয়া গেলেই কেবল তা ঠিক হতো।

## Greedy Algorithm
<!-- id: greedy; level: advanced -->

**Greedy** অ্যালগরিদম এই মুহূর্তে যে বাছাই সবচেয়ে ভালো দেখায় সেটিই নেয়, পরে আর বদলায় না। কোড ছোট, চলেও দ্রুত। বেশির ভাগ সময় সাজাতেই সবচেয়ে বেশি লাগে, তাই মোট O(n log n)। তবে উত্তর সব সময় ঠিক হয় না।

```text Always take the one that ends first
hour   9    10    11    12    13    14
A      |-----------|                       taken
B            |-----------|                 overlaps with A
C                  |-----|                 taken
D                  |-----------|           overlaps with C
E                        |-----------|     taken
```

সেরা কোনো উত্তর যদি সব সময় Greedy বাছাইটি দিয়ে শুরু করা যায়, তবেই এটি কাজ করে। পরীক্ষায় এটি প্রমাণ করতে হয় **Exchange Argument** দিয়ে: যেকোনো সেরা উত্তর নিন, তার প্রথম বাছাইয়ের জায়গায় Greedy বাছাইটি বসান, আর দেখান যে ফল খারাপ হয় না।

| Greedy ঠিক | Greedy ভুল হতে পারে |
|---|---|
| সময়ের সংঘর্ষ ছাড়া সবচেয়ে বেশি কাজ: যেটি আগে শেষ হয় সেটি আগে | 0/1 Knapsack |
| ভাগ করা যায় এমন পণ্যে ব্যাগ ভরা: কেজিপ্রতি দামিটি আগে | অচেনা ধরনের নোটে সবচেয়ে কম নোট |
| Huffman Code, Kruskal, Dijkstra | ঋণাত্মক সংখ্যা থাকলে সবচেয়ে ছোট পথ |

প্রমাণ করতে না পারলে এমন ছোট একটি উদাহরণ খুঁজুন, যেখানে এটি ভুল করে। অথবা সবকিছু চেষ্টা করে দেখে এমন একটি ধীর সমাধানের সঙ্গে মিলিয়ে নিন। এই প্রকল্পের পরীক্ষাগুলো ঠিক তা-ই করে।

<!-- example -->
### বাস্তব উদাহরণ: এক দিনে সবচেয়ে বেশি ডেলিভারি

```python delivery_shop/greedy.py
def most_deliveries(slots: list[tuple[int, int]]) -> list[tuple[int, int]]:
    """O(n log n): the most (start, end) slots that don't overlap."""
    chosen: list[tuple[int, int]] = []
    free_from = None
    for start, end in sorted(slots, key=lambda slot: slot[1]):
        if free_from is None or start >= free_from:
            chosen.append((start, end))
            free_from = end
    return chosen
```

যে ডেলিভারি সবার আগে শেষ হয়, সেটি বাকিদের জন্য সবচেয়ে বেশি সময় রাখে। শুরুর সময় ধরে সাজালে হয় না: ৯টা থেকে ১৮টা পর্যন্ত একটি ডেলিভারি পুরো দিন আটকে দিত। সবচেয়ে ছোটটি আগে নিলেও হয় না, কারণ সেটির সঙ্গে অন্য দুটির সময়ের সংঘর্ষ হতে পারে।

<!-- mistake -->
### সাধারণ ভুল: প্রমাণ ছাড়া ভরসা করা

৳60 দিতে আগে সবচেয়ে বড় নোট নেওয়ার নিয়ম বাংলাদেশের নোটে ঠিক কাজ করে। কিন্তু নোট যদি হতো ৳10, ৳30 ও ৳40, তাহলে পেতেন 40 + 10 + 10, অথচ 30 + 30 আরও ভালো। কোড দেখতে ঠিক লাগে, বেশির ভাগ পরিমাণে উত্তরও ঠিক আসে, তাই এমন ভুল ধরা কঠিন। [Dynamic Programming](#dynamic-programming) পাঠের `fewest_notes` সব সময় ঠিক উত্তর দেয়।

## Shortest Path
<!-- id: shortest-paths; level: advanced -->

BFS সবচেয়ে কম রাস্তার পথ খুঁজে দেয়। কিন্তু সব রাস্তা সমান লম্বা না হলে সেটিই সবচেয়ে দ্রুত পথ না-ও হতে পারে।

```text From Uttara to Farmgate
Uttara --30-- Mirpur --35-- Farmgate                     65 minutes, 2 roads
Uttara --25-- Banani --10-- Mohakhali --15-- Farmgate    50 minutes, 3 roads
```

**Dijkstra-র অ্যালগরিদম** সব সময় এমন এলাকা থেকে এগোয়, যেখানে এ পর্যন্ত সবচেয়ে কম সময়ে পৌঁছানো গেছে। সেটি জানায় একটি Heap। নতুন পথে কোনো প্রতিবেশীর কাছে আরও কম সময়ে যাওয়া গেলে সেই সময়টি লিখে রাখে। একে বলে **Relaxation**।

| অ্যালগরিদম | যখন ব্যবহার করবেন | সময় |
|---|---|---|
| BFS | সব Edge-এর মূল্য সমান | O(V + E) |
| Heap-সহ Dijkstra | কোনো Weight ঋণাত্মক নয় | O((V + E) log V) |
| Bellman-Ford | Weight ঋণাত্মক হতে পারে | O(V · E) |
| Floyd-Warshall | প্রতিটি জোড়ার উত্তর চাই | O(V³) |

Bellman-Ford সব Edge দেখে V − 1 বার। এরপরও মোট কমতে থাকলে বুঝতে হবে **ঋণাত্মক চক্র** আছে, অর্থাৎ ঘুরে এলেই প্রতিবার খরচ কমে, আর সবচেয়ে ছোট পথ বলে কিছু নেই। Graph বাদ দিলে প্রথম তিনটির মেমোরি O(V), তবে এই সাধারণ Heap-এ O(E) পর্যন্ত লাগতে পারে। Floyd-Warshall-এর লাগে O(V²)।

<!-- example -->
### বাস্তব উদাহরণ: ঢাকার ভেতর দিয়ে সবচেয়ে দ্রুত পথ

```python delivery_shop/shortest_paths.py
waiting = [(0, start)]
while waiting:
    minutes, area = heapq.heappop(waiting)
    if area == goal:
        return minutes, way_back(came_from, goal)
    if minutes > best[area]:
        continue  # An old entry: a quicker way was found later
    for neighbor, road in city.neighbors(area).items():
        if minutes + road < best.get(neighbor, inf):
            best[neighbor] = minutes + road
            came_from[neighbor] = area
            heapq.heappush(waiting, (minutes + road, neighbor))
```

Heap-এ একই এলাকা কয়েকবার থাকতে পারে। `continue` লাইনটি পুরোনো তথ্যগুলো বাদ দিয়ে যায়, তাই Heap-এর মাঝখান থেকে কিছু মুছতে হয় না। গন্তব্য যখন Heap থেকে বের হয়, তখন আর ছোট কোনো পথ আসতে পারে না, তাই Function সেখানেই থামতে পারে।

<!-- mistake -->
### সাধারণ ভুল: ঋণাত্মক সংখ্যায় Dijkstra ব্যবহার করা

ধরুন, বনানী সরাসরি যেতে খরচ ৳40। অথবা গুলশান যেতে ৳60, আর সেখান থেকে বনানী যেতে মাইনাস ৳30, কারণ পথে একটি পার্সেল তোলা হয়। Dijkstra 40-এ বনানীকে Heap থেকে বের করে কাজ শেষ ধরে নেয়, অথচ ঠিক উত্তর 30। এমন হলে Bellman-Ford ব্যবহার করুন, যেমন `cheapest_costs`।

## Trie
<!-- id: tries; level: advanced -->

**Trie** (উচ্চারণ "ট্রাই") বা Prefix Tree শব্দ রাখে অক্ষর ধরে ধরে। একই শুরুর শব্দগুলো Root থেকে একই পথে চলে। তারকা চিহ্নটি বলে দেয়, কোন Node-এ একটি পুরো শব্দ শেষ হয়েছে।

```text Badda, Banani and Banasree
b - a - d - d - a *
     \
      n - a - n - i *
           \
            s - r - e - e *
```

| কাজ | m অক্ষরের জন্য সময় |
|---|---|
| একটি শব্দ যোগ করা | O(m) |
| শব্দটি আছে কি? | O(m) |
| প্রথম কয়েকটি অক্ষরের Node-এ যাওয়া | O(m) |
| ওই Node-এর নিচের সব শব্দ | সঙ্গে ওই অংশের আকার |

মোট কতটি শব্দ আছে, তার ওপর এসবের কিছুই নির্ভর করে না। পুরো শব্দ খুঁজতে `set`-এও O(m) লাগে, কারণ সব অক্ষর থেকে Hash বানাতে হয়। কিন্তু "কোন এলাকাগুলো ba দিয়ে শুরু?" প্রশ্নের উত্তর সবগুলো না দেখে দিতে পারে শুধু Trie।

এর দাম হলো মেমোরি: সবচেয়ে খারাপ অবস্থায় প্রতিটি শব্দের প্রতিটি অক্ষরের জন্য একটি Node, আর Python-এ Dict-সহ একটি Node বেশ বড়। তালিকা খুব কম বদলালে সাজানো List ও `bisect` কম জায়গায় একই শুরুর সব শব্দ খুঁজে দেয়।

<!-- example -->
### বাস্তব উদাহরণ: লেখার সময় এলাকার নামের পরামর্শ

```python delivery_shop/trie.py
def add(self, name: str) -> None:
    """O(m) for m letters, however many names there are."""
    node = self._root
    for letter in name.casefold():
        node = node.children.setdefault(letter, TrieNode())
    node.name = name

def _find(self, start: str) -> TrieNode | None:
    node = self._root
    for letter in start.casefold():
        if letter not in node.children:
            return None
        node = node.children[letter]
    return node
```

`setdefault` আগে থেকে থাকা অক্ষর ধরে এগোয়, না থাকলে নতুনটি যোগ করে। `_find` লেখা অক্ষরগুলো ধরে নেমে এমন Node দেয়, যার নিচে সব পরামর্শ আছে। `python -m delivery_shop route uttara sadar` চালালে এভাবেই "sadar" থেকে সদরঘাট পাওয়া যায়।

<!-- mistake -->
### সাধারণ ভুল: শব্দের শেষে চিহ্ন না দেওয়া

"Mirpur" আছে বলে m, i, r পথটিও আছে, কিন্তু "Mir" কোনো এলাকা নয়। চিহ্ন না থাকলে `contains("Mir")` হতো `True`। উল্টো অবস্থাটিও দেখতে হবে: "Mirpur DOHS" আরও নিচে চলে গেলেও "Mirpur" খুঁজে পাওয়া চাই।

## Union-Find
<!-- id: union-find; level: advanced -->

**Union-Find** বা Disjoint Set একটি প্রশ্নেরই উত্তর দেয়: দুটি জিনিস কি একই দলে? প্রতিটি জিনিস একটি Parent-কে নির্দেশ করে, আর সবার ওপরে যে থাকে সে-ই দলের **Leader**।

```text After union(Uttara, Banani), union(Banani, Gulshan) and union(Badda, Rampura)
     Uttara             Badda
     /    \               |
Banani    Gulshan      Rampura
```

`find` ওপরে উঠে Leader পর্যন্ত যায়। `union` এক Leader-কে অন্য Leader-এর নিচে রাখে। দুটি জিনিসের Leader এক হলেই তারা সংযুক্ত।

পথ ছোট রাখার কৌশল দুটি:

- **Union by Size**: ছোট দলটি বড় দলের নিচে যায়।
- **Path Compression**: `find` পথের সবার Parent হিসেবে সরাসরি Leader-কে বসিয়ে দেয়।

দুটি একসঙ্গে থাকলে একেকটি কাজে লাগে O(α(n)), Amortized হিসাবে। বাস্তবে যত তথ্যই থাকুক, α(n) থাকে ৫-এর নিচে, তাই একে প্রায় O(1) বলা যায়। কৌশল দুটি না থাকলে একটি কাজে O(n) লাগতে পারে। মেমোরি O(n)।

দিকহীন Graph-এ চক্রও এভাবে ধরা যায়: নতুন Edge-এর দুই প্রান্তের Leader আগে থেকেই এক হলে সেটি একটি চক্র বানায়। তবে দল শুধু জোড়া দেওয়া যায়, আবার ভাগ করা যায় না।

<!-- example -->
### বাস্তব উদাহরণ: সবচেয়ে ছোট রাস্তার জাল

```python delivery_shop/union_find.py
    def union(self, first: str, second: str) -> bool:
        """Joins two groups. False if they were one group already."""
        big, small = self.find(first), self.find(second)
        if big == small:
            return False
        if self._size[big] < self._size[small]:
            big, small = small, big
        self._parent[small] = big
        self._size[big] += self._size[small]
        self.groups -= 1
        return True


def cheapest_network(city: RoadMap) -> list[tuple[int, str, str]]:
    """Kruskal, O(E log E): the shortest roads that still connect every area."""
    groups = UnionFind(city.areas())
    return [road for road in sorted(city.roads()) if groups.union(road[1], road[2])]
```

ভারী বৃষ্টির পর শহর আগে কিছু রাস্তা পরিষ্কার করবে, যেন সব এলাকায় পৌঁছানো যায়, অথচ রাস্তাগুলোর মোট মিনিট সবচেয়ে কম হয়। এর নাম **Minimum Spanning Tree**, আর পদ্ধতিটি হলো **Kruskal-এর অ্যালগরিদম**: ছোট থেকে বড় রাস্তাগুলো একে একে দেখুন, আর যেটি দুটি আলাদা দল জোড়া দেয় সেটি নিন। সাজানোর কারণে সময় লাগে O(E log E)।

<!-- mistake -->
### সাধারণ ভুল: Parent মিলিয়ে দেখা

একই দলের দুজনের Parent আলাদা হতে পারে, কারণ একজন আরও নিচে থাকতে পারে। সব সময় `find(a) == find(b)` মিলিয়ে দেখুন। একইভাবে `union`-ও জোড়া দেবে দুই Leader-কে। সাধারণ কোনো সদস্যের Parent বদলে দিলে সে আর তার নিচের সবাই আগের দল ছেড়ে চলে যায়।
