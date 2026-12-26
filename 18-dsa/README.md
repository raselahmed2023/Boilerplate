# Data Structures and Algorithms

[English](README.md) | [বাংলা](README.bn.md)

A small library of the classic data structures and algorithms in Python, used by a delivery shop in Dhaka. It finds the quickest way through the city, picks the orders that earn the most in one van, and shows which order is due first. Every part is short, has its running time written above it, and needs only Python's standard library. The areas are real, but the minutes and orders are invented.

**Step 6 of the [learning path](../LEARNING-PATH.md#step-6-python-and-problem-solving).** You should know Python's functions, lists, dicts and classes, for example from [Pure Python](../05-python/README.md).

## How to run

You need [Python](https://www.python.org/downloads/) 3.11 or newer.

```bash
cd 18-dsa
python -m delivery_shop route uttara sadarghat
```

You will see two ways: one with the fewest roads (113 minutes), and the quickest one (98 minutes). On macOS and Linux, you may need to write `python3` instead of `python`.

## Commands

| Command | What it does | What it uses |
|---|---|---|
| `route uttara sadar` | Shows the way with the fewest roads and the quickest one | BFS, Dijkstra, a trie for the names |
| `urgent 3` | Shows the three orders that are due first | A heap |
| `load 12` | Picks the orders that earn the most in a van for 12 kg | Dynamic programming |
| `network` | Shows the shortest roads that connect every area | Kruskal with union-find |
| `speed` | Measures an O(n²) and an O(n) function | Big O |

Write `python -m delivery_shop` before each one. Add `--help` to see every option.

## Run the tests

The tests compare the results with a slow but obvious solution, for example with every possible choice of parcels. They need `pytest`, so install it in a virtual environment. On macOS or Linux:

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m pytest
```

On Windows, in PowerShell:

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m pytest
```

If PowerShell refuses to run the activation script, skip that line and write `.venv\Scripts\python` instead of `python`.

## Read the code in this order

Follow what happens when you type `route uttara sadar`:

1. [`delivery_shop/cli.py`](delivery_shop/cli.py), from the bottom up: `main()` reads what you typed, and `show_route()` does the work.
2. [`delivery_shop/trie.py`](delivery_shop/trie.py): turns "sadar" into Sadarghat.
3. [`delivery_shop/graph.py`](delivery_shop/graph.py): reads the roads and keeps them as a graph.
4. [`delivery_shop/bfs_dfs.py`](delivery_shop/bfs_dfs.py): finds the way with the fewest roads.
5. [`delivery_shop/shortest_paths.py`](delivery_shop/shortest_paths.py): finds the quickest way.

Every other file stands alone. Read it together with its lesson in [`CONCEPTS.md`](CONCEPTS.md).

## Files

| File | What it contains |
|---|---|
| `delivery_shop/cli.py` | The commands and their options |
| `delivery_shop/speed.py` | The same task in O(n²) and in O(n) |
| `delivery_shop/arrays.py`, `strings.py` | A growing array, running totals and tasks with texts |
| `delivery_shop/hash_table.py`, `stacks_queues.py`, `linked_list.py` | The basic structures |
| `delivery_shop/recursion.py`, `binary_search.py`, `sorting.py` | The basic algorithms, with five ways to sort |
| `delivery_shop/two_pointers.py`, `sliding_window.py` | One pass instead of a loop inside a loop |
| `delivery_shop/binary_tree.py`, `search_tree.py`, `heap.py`, `trie.py` | Trees for different jobs |
| `delivery_shop/graph.py`, `bfs_dfs.py`, `shortest_paths.py`, `union_find.py` | The map, and the ways through it |
| `delivery_shop/backtracking.py`, `dynamic_programming.py`, `greedy.py` | Three ways to find the best choice |
| `data/roads.csv`, `data/orders.csv` | Sample roads and orders |
| `tests/` | Tests for every file above |
| `CONCEPTS.md` | Every topic explained, with its running time and memory |

## Which one do I need?

| Your question | Try this first |
|---|---|
| Is this value there? | `set` or `dict` |
| Where is it in sorted data? Which value comes next? | Binary search |
| Which one is the smallest, again and again? | Heap |
| Which part in a row is the longest or the best? | Sliding window |
| Which two values of a sorted list fit together? | Two pointers |
| Which names begin with these letters? | Trie |
| What is the way with the fewest steps? | BFS |
| What is the shortest way, if steps have different lengths? | Dijkstra |
| Are these two connected? | Union-find, BFS or DFS |
| What is the best total, if I take or leave each item? | Dynamic programming |
| Show me every solution | Backtracking |

## Try it

1. Change the minutes from Mirpur to Farmgate in `data/roads.csv` to `10` and run `route uttara sadarghat` again. Now both ways are the same. Change it back to `35` afterwards, because the tests use this file.
2. Run `load 12`. Then choose by hand, always the order with the highest fee that still fits. You get ৳330 instead of ৳440, so greedy isn't enough here.
3. In `merge_sort`, change `<=` to `<` and run the tests. The list is still sorted, but one test fails: the sort is no longer stable.
4. Run `route m uttara`. The program tells you which areas begin with "m".
5. Write your own `heap_sort` with the class `MinHeap`, and add it to the tests in `tests/test_trees_and_heaps.py`.

---

**Next:** [Python + FastAPI](../07-python-fastapi/README.md), or go back to the [learning path](../LEARNING-PATH.md).
