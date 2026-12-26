from bisect import bisect_left

def find(numbers, wanted):
    low, high, steps = 0, len(numbers) - 1, 0
    while low <= high:
        middle = (low + high) // 2
        steps += 1
        if numbers[middle] == wanted:
            return middle, steps
        if numbers[middle] < wanted:
            low = middle + 1
        else:
            high = middle - 1
    return None, steps

orders = [1041, 1042, 1043, 1045, 1046, 1047, 1048]
print("Order 1045: place, steps =", find(orders, 1045))
print("Order 1044: place, steps =", find(orders, 1044))
print("Where would 1044 go?", bisect_left(orders, 1044))

for size in (1_000, 1_000_000, 1_000_000_000):
    print(f"{size:>13,} numbers: {find(range(size), size - 1)[1]} steps")

# Search the answer: the smallest van that needs at most three trips
weights = [5, 8, 3, 6, 7, 4]

def trips_needed(capacity):
    trips, load = 1, 0
    for weight in weights:
        if load + weight > capacity:
            trips, load = trips + 1, 0
        load += weight
    return trips

low, high = max(weights), sum(weights)
while low < high:
    middle = (low + high) // 2
    print(f"A van for {middle} kg needs {trips_needed(middle)} trips")
    if trips_needed(middle) <= 3:
        high = middle
    else:
        low = middle + 1
print("Smallest van:", low, "kg")
