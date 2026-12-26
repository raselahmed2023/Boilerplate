# Count the steps of two functions that look for a repeated order number

def slow(numbers):
    steps = 0
    for index, number in enumerate(numbers):
        for earlier in range(index):
            steps += 1
            if numbers[earlier] == number:
                return steps
    return steps

def fast(numbers):
    steps = 0
    seen = set()
    for number in numbers:
        steps += 1
        if number in seen:
            return steps
        seen.add(number)
    return steps

# The worst case: no number comes twice
print(f"{'n':>5} {'O(n²)':>10} {'O(n)':>6}")
for n in (100, 200, 400, 800):
    orders = list(range(n))
    print(f"{n:>5} {slow(orders):>10,} {fast(orders):>6,}")

print("Twice as many orders: four times the steps on the left, twice on the right.")

# The best case: the first two numbers are the same
lucky = [7, 7, *range(800)]
print("Best case:", slow(lucky), "step and", fast(lucky), "steps")
