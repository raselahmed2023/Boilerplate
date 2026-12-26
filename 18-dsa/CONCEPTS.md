# Data Structures and Algorithms: Concepts

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

A data structure is a way to keep data, and an algorithm is a series of steps that solves a problem. The right choice decides whether an answer takes a moment or a day. The examples come from a small delivery shop in Dhaka, with its orders, parcels and routes.

<!-- contents -->
**Beginner:** [Big O and Running Time](#big-o-and-running-time) · [Arrays and Lists](#arrays-and-lists) · [Strings](#strings) · [Hash Maps](#hash-maps) · [Stacks and Queues](#stacks-and-queues) · [Linked Lists](#linked-lists) · [Recursion](#recursion) · [Binary Search](#binary-search)

**Intermediate:** [Sorting](#sorting) · [Two Pointers](#two-pointers) · [Sliding Window](#sliding-window) · [Binary Trees](#binary-trees) · [Binary Search Trees](#binary-search-trees) · [Heaps](#heaps) · [Graphs](#graphs) · [BFS and DFS](#bfs-and-dfs)

**Advanced:** [Backtracking](#backtracking) · [Dynamic Programming](#dynamic-programming) · [Greedy Algorithms](#greedy-algorithms) · [Shortest Paths](#shortest-paths) · [Tries](#tries) · [Union-Find](#union-find)
<!-- /contents -->

## Big O and Running Time
<!-- id: big-o; level: beginner -->

**Big O** says how the work of a program grows when its data grows. The letter `n` stands for the amount of data, for example the number of orders. We count steps and not seconds, because seconds depend on the computer.

| Big O | Steps for 1,000 items | Example |
|---|---|---|
| O(1), constant | 1 | Read `items[5]` |
| O(log n), logarithmic | about 10 | Binary search |
| O(n), linear | 1,000 | One loop |
| O(n log n) | about 10,000 | `sorted(items)` |
| O(n²), quadratic | 1,000,000 | A loop inside a loop |
| O(2ⁿ), exponential | a number with 302 digits | Try every combination |

`log n` says how often you can halve n until 1 is left: 1,000, 500, 250 and so on, about 10 times.

Leave out fixed factors: O(3n) is O(n). Keep only the part that grows fastest: O(n² + n) is O(n²).

The same notation describes the extra **memory** that a program needs. If nobody says otherwise, people mean the **worst case**. In exams, O is an upper limit for the growth, Ω is a lower limit, and Θ means that both are the same.

<!-- example -->
### Real-world example: an order number that was entered twice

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

The first function compares every pair, about n²/2 of them: 8 million for 4,000 numbers. The second one looks at each number once, but needs memory for the set. Run `python -m delivery_shop speed`. With twice as many numbers, the first one takes about four times as long.

<!-- mistake -->
### Common mistake: missing a loop that you can't see

`if number in numbers` looks like one step. For a list, Python goes through the whole list, so inside a loop you get O(n²). Slices, `max()` and `list.count()` hide a loop as well. A `set` answers the same question in O(1) on average.

## Arrays and Lists
<!-- id: arrays-and-lists; level: beginner -->

An **array** keeps its values side by side in memory, and each place has a number, the **index**. A Python `list` is an array that can grow, a **dynamic array**. It stores **references**, which say where in memory each value is.

```text A block with room for eight weights
index   0    1    2    3    4    5    6    7
value  25   30   35   10    -    -    -    -
```

The computer can work out where `items[3]` is, so it gets there in one step. Adding something at the front is slow, because everything behind it must move.

| Step | Time |
|---|---|
| Read or change `items[i]` | O(1) |
| `append(x)`, `pop()` | O(1), amortized |
| `insert(0, x)`, `pop(0)` | O(n) |
| `x in items` | O(n) |
| `items[a:b]` | O(b − a) time and memory |

When the block is full, Python takes a larger one and copies everything into it. That costs O(n), but it happens so rarely that an `append` is O(1) on average over many calls. This average is called **amortized** time.

<!-- example -->
### Real-world example: a list that grows by itself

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

Each new block is twice as large. For 10,000 parcels, the class copies 16,382 values, less than two for each `append`. Python's own list grows in smaller steps, by about one eighth, but the idea is the same.

<!-- mistake -->
### Common mistake: multiplying a list of lists

`shelf = [[0] * 3] * 2` looks like a table with two rows, but it holds the same row twice. After `shelf[0][0] = 5`, both rows start with 5. Write `[[0] * 3 for _ in range(2)]`, which creates a new list for each row.

## Strings
<!-- id: strings; level: beginner -->

A **string** is a row of characters that can't be changed. It is **immutable**. Every change creates a new string, so `text += "x"` in a loop may copy all earlier letters each time, which is up to O(n²). Collect the parts in a list and join them at the end. That is O(n).

Many tasks in interviews belong to one of these types:

| Task | Idea | Time |
|---|---|---|
| Is it a **palindrome**, the same from both ends? | Compare from both ends | O(n) |
| Are two words **anagrams**, with the same letters? | Count the letters | O(n) |
| Where is a word of m letters in a text? | Try every start | O(n·m) at worst |

For the last one, the KMP algorithm (Knuth, Morris, Pratt) never goes back in the text and needs only O(n + m).

`ord("a")` gives the number of a character, 97, and `chr(97)` turns it back. In Bangla, a vowel sign is a character of its own, so `len("মি")` is 2.

<!-- example -->
### Real-world example: a shorter scanner code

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

The scanner writes D for each delivered parcel, R for a returned one and P for one that must be paid. `compress("DDDDRRP")` gives `"D4R2P1"`. The loop goes one step past the end, so that the last group is written too.

<!-- mistake -->
### Common mistake: forgetting spaces and capital letters

`"Mirpur " == "mirpur"` is `False`, so your anagram or palindrome check may fail for a customer who typed a space. Clean both texts first, for example with `" ".join(text.casefold().split())`, as `normalize` in the same file does. In an interview, ask whether capital letters and spaces count before you start.

## Hash Maps
<!-- id: hash-maps; level: beginner -->

A **hash map** finds a value by its key, such as an order by its number. Python's `dict` is one, and a `set` is a hash map without values. A **hash function** turns the key into a number, and this number says in which **bucket** the pair belongs.

```text Three orders in four buckets
hash(1041) % 4 = 1        bucket 0:
hash(1042) % 4 = 2        bucket 1:  1041, 1045
hash(1045) % 4 = 1        bucket 2:  1042
                          bucket 3:
```

To find order 1045, the hash map looks only into bucket 1. Two keys in the same bucket are a **collision**. Here each bucket is a short list, which is called **chaining**. Python's `dict` looks for another free place instead, which is called **open addressing**.

When the table gets too full, it grows and every pair gets a new place. Adding, finding and removing are therefore O(1) on average. At worst they are O(n), when all keys land in one bucket. The memory is O(n).

Keys must be **hashable**: texts, numbers and tuples of them work, lists don't.

<!-- example -->
### Real-world example: two products for one voucher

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

A customer wants to use up a voucher of ৳500 with two products. For a price of ৳180, the function only has to ask whether ৳320 was there before. Comparing all pairs would be O(n²). `hash_table.py` also contains a small hash map of our own, with chaining.

<!-- mistake -->
### Common mistake: searching for a value instead of a key

Only the way from the key to the value is quick. `"Floor rug" in products.values()` goes through all values, so it is O(n). If you often need the other direction, keep a second dict in which the names are the keys.

## Stacks and Queues
<!-- id: stacks-and-queues; level: beginner -->

Both structures keep things that wait, but they hand them out in a different order. A **stack** works like a pile of plates: last in, first out (**LIFO**). A **queue** works like people at a counter: first in, first out (**FIFO**).

```text In and out
Stack:  push(1), push(2), push(3)          Queue:  enqueue(1), enqueue(2), enqueue(3)

        | 3 |  <- pop() takes 3            dequeue() takes 1  <-  1  2  3
        | 2 |
        | 1 |
```

| | Add | Take out | In Python |
|---|---|---|---|
| Stack | push: `append(x)` | pop: `pop()` | `list` |
| Queue | enqueue: `append(x)` | dequeue: `popleft()` | `collections.deque` |

Every step is O(1), and the memory is O(n). An "undo" button needs a stack, and so does Python itself for functions that call each other. Orders that wait for a courier need a queue.

A **circular queue** has a fixed number of places. After the last place it goes on at the first one, with `(back + 1) % capacity`, so nothing has to move. `stacks_queues.py` contains one.

<!-- example -->
### Real-world example: checking the brackets of a price rule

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

For `(weight + 2) * [fee]`, each closing bracket fits the last open one. In `([)]`, the `)` finds a `[` on top of the stack, so the answer is `False`. The last line catches brackets that were never closed.

<!-- mistake -->
### Common mistake: using a list as a queue

`orders.pop(0)` works, but every other order moves one place forward, so each call is O(n). With 100,000 waiting orders this becomes slow. Use `deque` and `popleft()`, which is O(1).

## Linked Lists
<!-- id: linked-lists; level: beginner -->

A **linked list** consists of **nodes**. Each node holds a value and a **pointer** to the next node, and the last one points to `None`. The nodes can be anywhere in memory.

```text A route with three stops
first --> [Shop | next] --> [Banani | next] --> [Gulshan | next] --> None
```

To reach the third stop, you must walk through the first two. In return, adding a stop only changes pointers, and nothing has to move.

| Step | Linked list | Array |
|---|---|---|
| Read item number i | O(n) | O(1) |
| Add or remove at the front | O(1) | O(n) |
| Add after a node that you already have | O(1) | O(n) |
| Find a value | O(n) | O(n) |

A **doubly linked list** also points back to the node before. It can remove a node that you have in O(1), but it needs more memory.

In everyday Python code, a `list` or a `deque` is the better choice. Linked lists matter in exams and interviews, and as a part of other structures.

<!-- example -->
### Real-world example: driving the route back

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

The loop visits each stop once and turns its pointer around: O(n) time, and O(1) memory, because no second list is built. The same file has `has_loop`, in which a fast pointer meets a slow one if the route goes in circles.

<!-- mistake -->
### Common mistake: losing the rest of the list

If you write `stop.next = before` first, nothing points to the following stop any more, and the rest of the route is gone. Save it in a variable before you change the pointer. In interviews, draw two or three nodes and follow each line.

## Recursion
<!-- id: recursion; level: beginner -->

A **recursive** function calls itself with a smaller problem. It needs two parts: a **base case** that it answers at once, and a step that brings every call closer to that base case.

```text power(2, 5)
power(2, 5) = 4 * 4 * 2 = 32
  power(2, 2) = 2 * 2 = 4
    power(2, 1) = 1 * 1 * 2 = 2
      power(2, 0) = 1            the base case
```

Every open call waits on the **call stack** until the inner call is finished. The time is the number of calls times the work in each one. The memory is the largest number of calls that are open at once.

Exams write this as a formula:

| Formula | Example | Time |
|---|---|---|
| T(n) = T(n − 1) + O(1) | Factorial | O(n) |
| T(n) = T(n/2) + O(1) | The power above | O(log n) |
| T(n) = 2T(n/2) + O(n) | Merge sort | O(n log n) |

Recursion fits data that contains more of the same kind: folders, categories, or boxes inside boxes. Python allows only about 1,000 open calls and then raises a `RecursionError`. For deeper data, use a loop with your own stack.

<!-- example -->
### Real-world example: the weight of a box full of boxes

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

The function trusts itself: it adds its own weight and lets each smaller box work out the rest. A box without boxes is the base case, because the loop has nothing to do. `total_weight_with_stack` in the same file does this without recursion.

<!-- mistake -->
### Common mistake: a base case that is never reached

`power(2, -1)` would never reach 0, because `-1 // 2` is `-1` again, and it would end in a `RecursionError`. That's why the function in `recursion.py` refuses negative exponents. Before you run a recursive function, check that every possible call comes closer to the base case.

## Binary Search
<!-- id: binary-search; level: beginner -->

**Binary search** finds a value in sorted data. It looks at the middle, and then half of the rest can't contain the answer any more.

```text Looking for order 1045
1041  1042  1043  1044  1045  1046  1047  1048
low               mid                     high    1044 is too small: go right
                        low   mid         high    1046 is too large: go left
                        mid                       found after 3 steps
```

Each step halves the data, so the time is O(log n): for a million values, 20 steps are enough. The memory is O(1).

The data must be sorted. Sorting costs O(n log n), so for a single search in unsorted data, one simple loop is quicker.

Python has it in the module `bisect`. `bisect_left(numbers, 1045)` gives the first place whose value is at least 1045, which also works if the value itself is missing.

The same idea finds the smallest answer that works. If a van for 20 kg is large enough, one for 21 kg is too, so you can halve the possible sizes. `smallest_van` in the same file does this.

<!-- example -->
### Real-world example: finding an order by its number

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

New orders get higher numbers, so the list is sorted already. The answer always lies between `low` and `high`. If the two pass each other, the number isn't in the list, and the function returns `None`.

<!-- mistake -->
### Common mistake: an endless loop

With `low = middle` instead of `low = middle + 1`, the search never ends when two values are left, because the middle is then `low` itself. You have already looked at the middle, so leave it out. Test your function with zero, one and two values.

## Sorting
<!-- id: sorting; level: intermediate -->

In Python, you call `sorted(items)` or `items.sort()`. Both use **Timsort**, a mix of merge sort and insertion sort: O(n log n) at worst, and O(n) if the data is already in order. Exams ask how the classic algorithms work:

| Algorithm | Average | Worst | Extra memory | Stable |
|---|---|---|---|---|
| Bubble sort | O(n²) | O(n²) | O(1) | yes |
| Selection sort | O(n²) | O(n²) | O(1) | no |
| Insertion sort | O(n²) | O(n²) | O(1) | yes |
| Merge sort | O(n log n) | O(n log n) | O(n) | yes |
| Quick sort | O(n log n) | O(n²) | O(log n) on average | no |
| Heap sort | O(n log n) | O(n log n) | O(1) | no |

**Stable** means that equal items keep their order. Merge sort divides the list until each part has one item, and then merges the sorted parts:

```text Merge sort
        5 2 8 1
      5 2     8 1          divide
     5   2   8   1
      2 5     1 8          merge
        1 2 5 8
```

Quick sort chooses a **pivot** and puts smaller values to its left and larger ones to its right. A random pivot makes the worst case very unlikely. No algorithm that only compares items can beat O(n log n) at worst.

<!-- example -->
### Real-world example: orders by weight, without mixing up the times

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

`merge_sort(orders, key=lambda order: order.weight)` sorts by weight. Orders with the same weight stay in the order in which they came in, because `<=` prefers the left part. With `<`, the sort would no longer be stable.

<!-- mistake -->
### Common mistake: saving the result of `sort()`

`orders = orders.sort()` puts `None` into `orders`, because `sort()` changes the list itself and returns nothing. Write `orders.sort()` alone, or `orders = sorted(orders)` if you need a new list.

## Two Pointers
<!-- id: two-pointers; level: intermediate -->

Many tasks seem to need a loop inside a loop. With **two pointers**, two indexes that move through the list, one pass is often enough: O(n) instead of O(n²), with O(1) memory.

```text Two parcels that weigh 12 kg together
  2    3    4    8   11
left                right     2 + 11 = 13    too heavy: move right
left           right          2 + 8  = 10    too light: move left
     left      right          3 + 8  = 11    too light: move left
          left right          4 + 8  = 12    found
```

Why is no pair missed? If 2 and 11 are too heavy together, then 11 is too heavy with every other parcel, because 2 is the lightest one. So 11 can go. This works only because the weights are sorted.

There are two forms:

- **Towards each other**, from both ends: a pair with a certain total, or a palindrome.
- **In the same direction**: one pointer reads and the other one writes, for example to remove repeats, or each one walks through its own list to merge them.

For three values with a certain total, fix the first one and use two pointers for the rest. That is O(n²) instead of O(n³).

<!-- example -->
### Real-world example: two parcels that fill the bicycle bag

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

A total that is too small can only grow if the left pointer moves on, and a total that is too large can only shrink if the right one moves back. `drop_repeats` in the same file shows the second form.

<!-- mistake -->
### Common mistake: using it on unsorted data

Without sorting, the pointers throw away good pairs, and you get a wrong answer without any error. Sort first, which costs O(n log n). If you need the original places of the values, use a dict, as in [Hash Maps](#hash-maps).

## Sliding Window
<!-- id: sliding-window; level: intermediate -->

A **window** is a part of a list without gaps, for example three days in a row. Instead of adding up each window from the start, you move it one step: add the new value and take away the old one.

```text The best three days in a row
 40   10   50   20   90
[40   10   50]              100
     [10   50   20]          80 = 100 - 40 + 20
          [50   20   90]    160 =  80 - 10 + 90
```

For a window of k values, this is O(n) instead of O(n·k).

The size can also change. The right edge moves on step by step. When the window breaks a rule, for example a weight limit, the left edge follows until the rule is kept again. There is a `while` inside a `for`, but it is still O(n), because each value enters once and leaves at most once.

The memory is O(1) for a sum. If you must remember which letters are inside, it grows with the number of different letters.

You recognize such tasks by words like "in a row", "substring", "longest" or "at most".

<!-- example -->
### Real-world example: the most parcels in a row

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

The courier takes the parcels in the order of the shelf. `longest_load([4, 2, 3, 1, 6, 1], 8)` gives 3. When the 3 comes in, the total is 9 kg, so the 4 leaves the window. With the next parcel, three are inside, and they weigh 6 kg.

<!-- mistake -->
### Common mistake: `if` instead of `while`

One heavy parcel may push out several light ones. With weights of 1, 1, 1 and 5 and a limit of 5, three parcels must go before the 5 fits. An `if` removes only one of them, and the window stays too heavy. Also check that no value is negative: then the total can shrink while the window grows, and this method fails.

## Binary Trees
<!-- id: binary-trees; level: intermediate -->

A **tree** starts at one node, the **root**. Each node can have **children**, and a node without children is a **leaf**. In a **binary tree**, a node has at most two children, called left and right.

```text The sorting center
            Center
           /      \
       North      South
       /   \          \
  Uttara  Mirpur    Sadarghat
```

You can visit the nodes in four orders:

| Walk | Rule | Result |
|---|---|---|
| Preorder | node, left, right | Center, North, Uttara, Mirpur, South, Sadarghat |
| Inorder | left, node, right | Uttara, North, Mirpur, Center, South, Sadarghat |
| Postorder | left, right, node | Uttara, Mirpur, North, Sadarghat, South, Center |
| Level order | level by level | Center, North, South, Uttara, Mirpur, Sadarghat |

Each walk takes O(n) time. The first three are recursive and need O(h) memory for a tree of height h. Level order needs a queue, and its memory grows with the widest level.

We count the **height** in levels, so this tree has 3. Some books count the lines between them and say 2. A tree with h levels has at most 2ʰ − 1 nodes.

<!-- example -->
### Real-world example: the belts of a sorting center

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

At the start of each round, the queue holds exactly one level. `len(waiting)` is worked out once, before the next level comes in. `height` is typical for trees: ask both sides, then combine the two answers.

<!-- mistake -->
### Common mistake: forgetting the empty tree

`node.left` fails with an `AttributeError` if `node` is `None`. That happens at every leaf, not only for an empty tree. Begin each recursive function with `if node is None`, and the rest of the code needs no more checks.

## Binary Search Trees
<!-- id: binary-search-trees; level: intermediate -->

A **binary search tree** is a binary tree with one rule: everything on the left side of a node is smaller, and everything on the right side is larger.

```text Prices in a search tree
          400
         /   \
      200     700
      / \     /
   150  300  550
```

To find 300, go left at 400 and right at 200. Each step goes down one level, so finding, adding and removing are O(h) for a height of h. Inorder gives the values from small to large.

If the tree is **balanced**, h is about log n. If you add sorted values one after the other, every node has only a right child, and h becomes n. AVL trees and red-black trees repair this with **rotations** after each change and stay at O(log n).

Removing has three cases:

1. A leaf: take it away.
2. One child: the child moves up.
3. Two children: put the next larger value here, and remove that one below.

A `dict` finds one key faster, but a tree also knows the order.

<!-- example -->
### Real-world example: all prices between two limits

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

`between(200, 400)` never looks at 700, 550 or 150, because the rule says that nothing in those parts can fit. That gives O(h + k) for k results. Python has no such tree built in. A sorted list with `bisect` is the usual replacement.

<!-- mistake -->
### Common mistake: comparing only with the parent

Is every left child smaller and every right child larger? That is not enough. A 450 to the right of 200 looks fine, but it stands on the left side of 400. Pass down a lower and an upper limit, as `is_search_tree` does, or check that inorder gives rising values.

## Heaps
<!-- id: heaps; level: intermediate -->

A **heap** gives you the smallest item at any time. It is a binary tree in which no parent is larger than its children, and every level is filled from the left. So it needs no pointers and fits into a list.

```text A heap, and the list in which it is stored
         10:30
         /   \
     12:15   11:00
      /
  15:30

index    0      1      2      3
value  10:30  12:15  11:00  15:30
```

The children of index i are at 2i + 1 and 2i + 2, and its parent is at (i − 1) // 2. The smallest item is always at index 0. The rest of the list is not sorted.

| Step | With `heapq` | Time |
|---|---|---|
| Look at the smallest | `heap[0]` | O(1) |
| Add | `heappush(heap, x)` | O(log n) |
| Take out the smallest | `heappop(heap)` | O(log n) |
| Turn a list into a heap | `heapify(items)` | O(n) |

This is a **min heap**. For the largest first, push each number with a minus sign, or use `heappush_max` and its relatives from Python 3.14 on. A **priority queue**, in which the most important item comes out first, is usually a heap.

<!-- example -->
### Real-world example: an urgent order comes in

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

The new order starts at the end of the list and rises while it is due earlier than its parent. A heap with a million orders has 20 levels, so 19 swaps are the most. `pop` works the other way round: the last item goes to the top and sinks.

<!-- mistake -->
### Common mistake: items that can't be compared

If you push `(due, order)` and `order` is a dict, everything works until two orders are due at the same time. Then Python compares the dicts and raises a `TypeError`. Put something unique in between: `(due, number, order)`.

## Graphs
<!-- id: graphs; level: intermediate -->

A **graph** consists of **vertices** and the **edges** between them, for example areas and roads. Edges can have a direction, like a one-way street (**directed**), and a number, like the minutes of a road (**weighted**).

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

| | Adjacency list | Adjacency matrix |
|---|---|---|
| Memory | O(V + E) | O(V²) |
| Is there a road from A to B? | O(1) with a dict | O(1) |
| All neighbors of A | O(number of neighbors) | O(V) |

`V` is the number of vertices and `E` the number of edges. Most real graphs are **sparse**: they have few edges for each vertex. The list is better for them. A matrix suits small graphs in which nearly everything is connected.

The **degree** of a vertex is the number of its edges. Without directions, all degrees together make 2E, because each edge counts at both ends. A tree is a graph too: it is connected, has no cycle, and has exactly V − 1 edges.

<!-- example -->
### Real-world example: a map of the delivery areas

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

A dict of dicts is an adjacency list in which each neighbor is found in O(1). `setdefault` creates the empty dict when an area appears for the first time. `as_matrix` in the same file builds the matrix, in which 0 means "no road".

<!-- mistake -->
### Common mistake: storing a road only once

If a road works in both directions, it belongs to both areas. With only the first line of `add_road`, you could drive from Uttara to Banani but never back, and no error would tell you. For one-way streets, one line is right.

## BFS and DFS
<!-- id: bfs-and-dfs; level: intermediate -->

Both visit every vertex that can be reached, in a different order. **Breadth-first search (BFS)** visits all neighbors first, then their neighbors, like rings in water. **Depth-first search (DFS)** follows one way to its end and then goes back.

```text Two walks that start in Uttara
Uttara ---- Banani ---- Gulshan
   |
Mirpur ---- Farmgate

BFS:  Uttara, Banani, Mirpur, Gulshan, Farmgate
DFS:  Uttara, Banani, Gulshan, Mirpur, Farmgate
```

| | BFS | DFS |
|---|---|---|
| Uses | a queue | a stack, or recursion |
| Good for | the way with the fewest edges | cycles, connected parts, the order of tasks |

Both take O(V + E) time, because they look at each vertex and each edge once or twice, and O(V) memory. With a matrix it is O(V²).

DFS also gives a **topological order**: every task comes after the tasks that it needs. That works only in a directed graph without a cycle, called a **DAG**. `work_order` in the same file does this for packing, loading and delivering.

<!-- example -->
### Real-world example: the way with the fewest roads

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

BFS reaches near areas before far ones, so the first way to the goal has the fewest roads. `came_from` remembers where each area was reached from. `way_back` follows these notes from the goal to the start and turns the list around.

<!-- mistake -->
### Common mistake: marking an area too late

Mark an area when it enters the queue, not when it leaves it. Otherwise several neighbors add the same area, and the queue grows without need. If you don't mark areas at all, the walk goes back and forth between Uttara and Banani forever.

## Backtracking
<!-- id: backtracking; level: advanced -->

**Backtracking** builds an answer step by step. When a choice leads nowhere, it takes back the last step and tries the next one. The pattern is always the same: choose, go on, undo.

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

It is a depth-first search through all possible choices. Stopping early at a choice that can't work is called **pruning**, and it saves most of the work.

At worst it is still slow. The drawing shows a choice of parcels, so there are up to 2ⁿ of them. For all orders of n stops there are n!.

| Task | At worst |
|---|---|
| All subsets | O(n·2ⁿ) |
| All orders (permutations) | O(n·n!) |
| n queens on a chessboard | about n! |

The memory is O(n), the depth of the recursion, without the answers themselves.

Use it if you need every solution, or if a puzzle has strict rules, such as Sudoku. If only the best value counts, dynamic programming is often much faster.

<!-- example -->
### Real-world example: loads that fill the van exactly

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

The line `chosen.pop()` is the undo step: after it, the list looks as it did before the choice. `index + 1` makes sure that no parcel is used twice. `place_queens` in the same file solves the chess puzzle in the same way.

<!-- mistake -->
### Common mistake: saving the list instead of a copy

With `loads.append(chosen)`, every answer is the same list, and the undo steps empty it. In the end you have several empty lists. `chosen[:]` makes a copy of the moment. Also undo everything that you changed, for example a mark on a board.

## Dynamic Programming
<!-- id: dynamic-programming; level: advanced -->

**Dynamic programming (DP)** solves each smaller question once and keeps the answer. It fits when two things are true: the same smaller questions come up again and again, and the best answer is made of best answers to smaller questions.

```text The fewest notes, if there were notes of 1, 3 and 4 taka
amount   0   1   2   3   4   5   6
notes    0   1   2   1   1   2   2

best[6] = 1 + min(best[5], best[3], best[2]) = 1 + 1 = 2
```

There are two ways to write it:

- **Memoization** works from the top down: a recursive function with a cache.
- **Tabulation** works from the bottom up: a loop that fills a table.

Plan it in four steps: say what one cell means, how it follows from earlier cells, which cells you know at the start, and in which order you fill them.

The time is the number of cells times the work for each cell.

| Task | Time |
|---|---|
| Fibonacci number n | O(n) instead of about O(1.6ⁿ) |
| Fewest notes for an amount | O(amount · kinds of notes) |
| 0/1 knapsack | O(n · capacity) |
| Longest common subsequence | O(n·m) |

<!-- example -->
### Real-world example: the van that earns the most

```python delivery_shop/dynamic_programming.py
table = [[0] * (capacity + 1) for _ in range(len(parcels) + 1)]
for count, (weight, fee) in enumerate(parcels, start=1):
    for space in range(capacity + 1):
        leave = table[count - 1][space]
        take = table[count - 1][space - weight] + fee if weight <= space else 0
        table[count][space] = max(leave, take)
```

This is the **0/1 knapsack**: each parcel is taken once or not at all. `table[count][space]` is the highest fee with the first `count` parcels and `space` kilograms. Each cell compares two older cells: leave the parcel, or take it. `python -m delivery_shop load 12` finds ৳440.

<!-- mistake -->
### Common mistake: taking the same parcel twice

To save memory, you can keep one row instead of the whole table. Then go through the space from large to small. From small to large, `row[space - weight]` may already contain this parcel, and it is counted again. That would be right only if you had any number of each parcel.

## Greedy Algorithms
<!-- id: greedy; level: advanced -->

A **greedy** algorithm takes the choice that looks best now and never takes it back. It is short and fast. Often the sorting is the slowest part, so it needs O(n log n) time. But it isn't always right.

```text Always take the one that ends first
hour   9    10    11    12    13    14
A      |-----------|                       taken
B            |-----------|                 overlaps with A
C                  |-----|                 taken
D                  |-----------|           overlaps with C
E                        |-----------|     taken
```

It works if a best answer can always begin with the greedy choice. Exams ask you to prove this with an **exchange argument**: take any best answer, replace its first choice with the greedy one, and show that nothing gets worse.

| Greedy is right | Greedy can fail |
|---|---|
| Most time slots without overlap: the earliest end first | 0/1 knapsack |
| Knapsack with goods you can divide: the highest fee per kilogram first | Fewest notes, for unusual notes |
| Huffman codes, Kruskal, Dijkstra | Shortest paths with negative numbers |

If you can't prove it, look for a small example in which it fails, or compare it with a slow solution that tries everything. This project's tests do that.

<!-- example -->
### Real-world example: the most deliveries in one day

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

The slot that ends first leaves the most time for the others. Sorting by the start doesn't work: a delivery from 9 to 18 would block the whole day. Neither does taking the shortest first, because a short slot can overlap with two others.

<!-- mistake -->
### Common mistake: trusting it without a proof

To give ৳60 with the largest note first is right with the notes of Bangladesh. With notes of ৳10, ৳30 and ৳40, you would get 40 + 10 + 10, but 30 + 30 is better. The code looks fine and is right for most amounts, so such a bug is hard to see. `fewest_notes` from [Dynamic Programming](#dynamic-programming) is always right.

## Shortest Paths
<!-- id: shortest-paths; level: advanced -->

BFS finds the way with the fewest roads. When roads have different lengths, that isn't always the quickest one.

```text From Uttara to Farmgate
Uttara --30-- Mirpur --35-- Farmgate                     65 minutes, 2 roads
Uttara --25-- Banani --10-- Mohakhali --15-- Farmgate    50 minutes, 3 roads
```

**Dijkstra's algorithm** always goes on from the area with the smallest total so far, which a heap provides. If a new way to a neighbor is shorter, it writes down the better total. This is called **relaxation**.

| Algorithm | Use it when | Time |
|---|---|---|
| BFS | all edges count the same | O(V + E) |
| Dijkstra with a heap | no weight is negative | O((V + E) log V) |
| Bellman-Ford | weights may be negative | O(V · E) |
| Floyd-Warshall | you need every pair | O(V³) |

Bellman-Ford looks at all edges V − 1 times. If a total still shrinks after that, there is a **negative cycle**, a round trip that gets cheaper each time, and no shortest path exists. The first three need O(V) memory next to the graph, and up to O(E) for this simple kind of heap. Floyd-Warshall needs O(V²).

<!-- example -->
### Real-world example: the quickest way through Dhaka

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

The heap may contain an area several times. The `continue` line skips old entries, so nothing has to be removed from the middle of the heap. When the goal comes out of the heap, no shorter way can follow, and the function can stop.

<!-- mistake -->
### Common mistake: using Dijkstra with negative numbers

Suppose Banani costs ৳40 directly, or ৳60 to Gulshan and from there minus ৳30, because a parcel is picked up on the way. Dijkstra takes Banani out of the heap at 40 and calls it finished, but 30 would be right. Use Bellman-Ford, such as `cheapest_costs`.

## Tries
<!-- id: tries; level: advanced -->

A **trie** (say "try"), or prefix tree, keeps words letter by letter. Words that begin alike share the same way from the root. The star marks a node at which a complete word ends.

```text Badda, Banani and Banasree
b - a - d - d - a *
     \
      n - a - n - i *
           \
            s - r - e - e *
```

| Step | Time for m letters |
|---|---|
| Add a word | O(m) |
| Is this word there? | O(m) |
| Go to the node of the first letters | O(m) |
| All words below that node | plus the size of that part |

None of this depends on how many words there are. A `set` also finds a complete word in O(m), because it must hash the letters. But only the trie answers "which areas begin with ba?" without looking at all of them.

The price is memory: at worst one node for every letter of every word, and a node with a dict is large in Python. If the list rarely changes, a sorted list with `bisect` is smaller and also finds all words with the same beginning.

<!-- example -->
### Real-world example: suggestions while the customer types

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

`setdefault` follows an existing letter or adds a new one. `_find` walks along the typed letters and gives the node below which all suggestions are. `python -m delivery_shop route uttara sadar` uses this to understand "sadar" as Sadarghat.

<!-- mistake -->
### Common mistake: not marking the end of a word

The way m, i, r exists because of "Mirpur", but "Mir" is not an area. Without the mark, `contains("Mir")` would be `True`. The other case matters too: "Mirpur" must be found even if "Mirpur DOHS" goes on after it.

## Union-Find
<!-- id: union-find; level: advanced -->

**Union-find**, or disjoint set, answers one question: do two things belong to the same group? Every item points to a parent, and the item at the top is the **leader** of its group.

```text After union(Uttara, Banani), union(Banani, Gulshan) and union(Badda, Rampura)
     Uttara             Badda
     /    \               |
Banani    Gulshan      Rampura
```

`find` walks up to the leader. `union` lets one leader point to the other. Two items are connected if they have the same leader.

Two tricks keep the ways short:

- **Union by size**: the smaller group goes below the larger one.
- **Path compression**: `find` lets every item on its way point directly to the leader.

With both, a step costs O(α(n)), amortized. α(n) stays below 5 for any amount of data that you will ever have, so it is almost O(1). Without them, a step can be O(n). The memory is O(n).

It also finds a cycle in a graph without directions: if both ends of a new edge have the same leader already, the edge closes a cycle. Groups can only be joined, not split again.

<!-- example -->
### Real-world example: the shortest network of roads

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

After heavy rain, the city clears some roads first, with the smallest total, so that every area can be reached. This is a **minimum spanning tree**, and the method is **Kruskal's algorithm**: go through the roads from short to long and take each one that joins two groups. Sorting makes it O(E log E).

<!-- mistake -->
### Common mistake: comparing the parents

Two items of one group can have different parents, because one of them may be further down. Always compare `find(a) == find(b)`. In the same way, `union` must connect the two leaders. If it changes the parent of a normal item, that item and everything below it leave the old group.
