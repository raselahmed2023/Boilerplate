import random

compared = 0

def is_less(first, second):
    global compared
    compared += 1
    return first < second

def insertion_sort(values):
    for index in range(1, len(values)):
        value, place = values[index], index
        while place > 0 and is_less(value, values[place - 1]):
            values[place] = values[place - 1]
            place -= 1
        values[place] = value

def merge_sort(values):
    if len(values) <= 1:
        return values
    left, right = merge_sort(values[:len(values) // 2]), merge_sort(values[len(values) // 2:])
    merged, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if is_less(right[j], left[i]):
            merged.append(right[j])
            j += 1
        else:
            merged.append(left[i])
            i += 1
    return merged + left[i:] + right[j:]

print(merge_sort([5, 2, 8, 1]))
print(f"{'n':>5} {'insertion':>10} {'merge':>8} {'insertion, already sorted':>26}")
for n in (100, 200, 400):
    numbers = random.Random(1).sample(range(n), n)
    counts = []
    for sort, data in ((insertion_sort, numbers[:]), (merge_sort, numbers), (insertion_sort, sorted(numbers))):
        compared = 0
        sort(data)
        counts.append(compared)
    print(f"{n:>5} {counts[0]:>10,} {counts[1]:>8,} {counts[2]:>26,}")

# Stable: orders with the same weight keep their order
orders = [("1041", 4), ("1042", 2), ("1043", 4), ("1044", 2)]
print(sorted(orders, key=lambda order: order[1]))
