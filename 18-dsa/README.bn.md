# Data Structure ও Algorithm

[English](README.md) | [বাংলা](README.bn.md)

এটি Python-এ লেখা পরিচিত সব Data Structure ও Algorithm-এর একটি ছোট সংগ্রহ, যা ব্যবহার করে ঢাকার একটি ডেলিভারি দোকান। এটি শহরের ভেতর দিয়ে সবচেয়ে দ্রুত পথ খুঁজে দেয়, কোন অর্ডারগুলো নিলে এক ভ্যানে সবচেয়ে বেশি আয় হবে তা বেছে দেয় এবং কোন অর্ডার আগে পৌঁছাতে হবে তা দেখায়। প্রতিটি অংশ ছোট, ওপরে তার সময় লেখা আছে, আর চালাতে Python ছাড়া কিছুই লাগে না। এলাকার নামগুলো আসল, তবে মিনিট ও অর্ডারগুলো বানানো।

**[শেখার পথের](../LEARNING-PATH.bn.md#ধাপ-৬-python-ও-সমস্যা-সমাধান) ষষ্ঠ ধাপ।** Python-এর Function, List, Dict ও Class জানা থাকলে সুবিধা হবে। এগুলো [Pure Python](../05-python/README.bn.md) থেকে শিখে নিতে পারেন।

## যেভাবে চালাবেন

আপনার কম্পিউটারে [Python](https://www.python.org/downloads/) 3.11 বা তার পরের সংস্করণ থাকতে হবে।

```bash
cd 18-dsa
python -m delivery_shop route uttara sadarghat
```

দুটি পথ দেখতে পাবেন: একটিতে রাস্তা সবচেয়ে কম (১১৩ মিনিট), অন্যটি সবচেয়ে দ্রুত (৯৮ মিনিট)। macOS ও Linux-এ `python`-এর বদলে `python3` লিখতে হতে পারে।

## কমান্ডের তালিকা

| কমান্ড | যা করে | যা ব্যবহার করে |
|---|---|---|
| `route uttara sadar` | সবচেয়ে কম রাস্তার পথ ও সবচেয়ে দ্রুত পথ দেখায় | BFS, Dijkstra, আর নামের জন্য Trie |
| `urgent 3` | যে তিনটি অর্ডার সবার আগে পৌঁছাতে হবে তা দেখায় | Heap |
| `load 12` | ১২ কেজির ভ্যানে যে অর্ডারগুলোতে সবচেয়ে বেশি আয় তা বেছে দেয় | Dynamic Programming |
| `network` | সব এলাকা যুক্ত থাকে এমন সবচেয়ে ছোট রাস্তাগুলো দেখায় | Kruskal ও Union-Find |
| `speed` | একটি O(n²) ও একটি O(n) Function-এর সময় মাপে | Big O |

প্রতিটি কমান্ডের আগে `python -m delivery_shop` লিখুন। সব বিকল্প দেখতে `--help` যোগ করুন।

## পরীক্ষা চালানো

পরীক্ষাগুলো প্রতিটি ফলাফল একটি ধীর কিন্তু সহজবোধ্য সমাধানের সঙ্গে মিলিয়ে দেখে, যেমন পার্সেলের সম্ভাব্য সব বাছাইয়ের সঙ্গে। এর জন্য `pytest` লাগে, তাই একটি Virtual Environment-এ সেটি ইনস্টল করে নিন। macOS বা Linux-এ:

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m pytest
```

Windows-এর PowerShell-এ:

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m pytest
```

PowerShell চালু করার Script-টি চালাতে না দিলে ওই লাইনটি বাদ দিন এবং `python`-এর বদলে `.venv\Scripts\python` লিখুন।

## এই ক্রমে কোড পড়ুন

`route uttara sadar` লিখলে কী কী ঘটে, তা অনুসরণ করুন:

1. [`delivery_shop/cli.py`](delivery_shop/cli.py), নিচ থেকে ওপরে: আপনি যা লিখেছেন তা পড়ে `main()`, আর আসল কাজটি করে `show_route()`।
2. [`delivery_shop/trie.py`](delivery_shop/trie.py): "sadar" লেখা থেকে সদরঘাট খুঁজে বের করে।
3. [`delivery_shop/graph.py`](delivery_shop/graph.py): রাস্তাগুলো পড়ে এবং Graph হিসেবে রাখে।
4. [`delivery_shop/bfs_dfs.py`](delivery_shop/bfs_dfs.py): সবচেয়ে কম রাস্তার পথ খুঁজে দেয়।
5. [`delivery_shop/shortest_paths.py`](delivery_shop/shortest_paths.py): সবচেয়ে দ্রুত পথ খুঁজে দেয়।

বাকি প্রতিটি ফাইল আলাদাভাবেই বোঝা যায়। [`CONCEPTS.bn.md`](CONCEPTS.bn.md) থেকে সংশ্লিষ্ট পাঠটির সঙ্গে মিলিয়ে পড়ুন।

## ফাইলের তালিকা

| ফাইল | যা আছে |
|---|---|
| `delivery_shop/cli.py` | কমান্ড ও সেগুলোর বিকল্প |
| `delivery_shop/speed.py` | একই কাজ O(n²) ও O(n) সময়ে |
| `delivery_shop/arrays.py`, `strings.py` | নিজে থেকে বড় হওয়া Array, চলমান যোগফল ও লেখা নিয়ে কিছু কাজ |
| `delivery_shop/hash_table.py`, `stacks_queues.py`, `linked_list.py` | মূল কাঠামোগুলো |
| `delivery_shop/recursion.py`, `binary_search.py`, `sorting.py` | মূল অ্যালগরিদমগুলো, সঙ্গে সাজানোর পাঁচটি উপায় |
| `delivery_shop/two_pointers.py`, `sliding_window.py` | Loop-এর ভেতরে Loop না লিখে একবারেই কাজ শেষ করা |
| `delivery_shop/binary_tree.py`, `search_tree.py`, `heap.py`, `trie.py` | আলাদা আলাদা কাজের Tree |
| `delivery_shop/graph.py`, `bfs_dfs.py`, `shortest_paths.py`, `union_find.py` | মানচিত্র ও তার ভেতরের পথ |
| `delivery_shop/backtracking.py`, `dynamic_programming.py`, `greedy.py` | সেরা বাছাই খুঁজে পাওয়ার তিনটি উপায় |
| `data/roads.csv`, `data/orders.csv` | নমুনা রাস্তা ও অর্ডার |
| `tests/` | ওপরের প্রতিটি ফাইলের পরীক্ষা |
| `CONCEPTS.bn.md` | প্রতিটি বিষয়ের ব্যাখ্যা, সঙ্গে সময় ও মেমোরির হিসাব |

## কখন কোনটি লাগবে?

| আপনার প্রশ্ন | আগে যেটি ভেবে দেখবেন |
|---|---|
| এই মানটি কি আছে? | `set` বা `dict` |
| সাজানো তথ্যে এটি কোথায়? এর পরের মান কোনটি? | Binary Search |
| বারবার জানতে চাই, এখন সবচেয়ে ছোট কোনটি? | Heap |
| পরপর থাকা কোন অংশটি সবচেয়ে লম্বা বা সবচেয়ে ভালো? | Sliding Window |
| সাজানো তালিকার কোন দুটি মান একসঙ্গে মেলে? | Two Pointers |
| কোন নামগুলো এই অক্ষরগুলো দিয়ে শুরু? | Trie |
| সবচেয়ে কম ধাপের পথ কোনটি? | BFS |
| ধাপগুলো সমান না হলে সবচেয়ে ছোট পথ কোনটি? | Dijkstra |
| এই দুটি কি সংযুক্ত? | Union-Find, BFS বা DFS |
| প্রতিটি জিনিস নেওয়া বা রেখে দেওয়া যায়, সেরা যোগফল কত? | Dynamic Programming |
| সব সমাধান দেখতে চাই | Backtracking |

## নিজে পরীক্ষা করুন

1. `data/roads.csv` ফাইলে মিরপুর থেকে ফার্মগেটের মিনিট বদলে `10` লিখুন এবং আবার `route uttara sadarghat` চালান। এবার দুটি পথই এক। শেষে আবার `35` লিখে দিন, কারণ পরীক্ষাগুলো এই ফাইল ব্যবহার করে।
2. `load 12` চালান। এরপর নিজে হাতে বাছাই করুন: প্রতিবার যে অর্ডারের চার্জ সবচেয়ে বেশি এবং ভ্যানে ধরে, সেটি নিন। ৳440-এর বদলে পাবেন ৳330, অর্থাৎ এখানে Greedy যথেষ্ট নয়।
3. `merge_sort`-এ `<=` বদলে `<` লিখে পরীক্ষাগুলো চালান। তালিকা তখনো সাজানো হয়, কিন্তু একটি পরীক্ষা ব্যর্থ হয়, কারণ এটি আর Stable নেই।
4. `route m uttara` চালান। কোন এলাকাগুলো "m" দিয়ে শুরু, প্রোগ্রামটি তা জানিয়ে দেবে।
5. `MinHeap` Class ব্যবহার করে নিজের `heap_sort` লিখুন এবং `tests/test_trees_and_heaps.py` ফাইলে তার পরীক্ষা যোগ করুন।

---

**এরপর পড়ুন:** [Python + FastAPI](../07-python-fastapi/README.bn.md), অথবা [শেখার পথ](../LEARNING-PATH.bn.md) পৃষ্ঠায় ফিরে যান।
