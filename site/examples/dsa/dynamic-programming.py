from functools import cache

calls = 0

def slow_fibonacci(n):
    global calls
    calls += 1
    return n if n < 2 else slow_fibonacci(n - 1) + slow_fibonacci(n - 2)

@cache  # Memoization: from the top down
def fibonacci(n):
    return n if n < 2 else fibonacci(n - 1) + fibonacci(n - 2)

print(slow_fibonacci(20), "with", calls, "calls")
print(fibonacci(20), "with", fibonacci.cache_info().misses, "calls\n")

# Tabulation, from the bottom up: which parcels earn most in a van for 6 kg?
parcels = [(4, 120), (2, 80), (3, 100), (1, 60)]  # (weight, fee)
capacity = 6
table = [[0] * (capacity + 1)]
for weight, fee in parcels:
    above = table[-1]
    row = [max(above[space], above[space - weight] + fee if weight <= space else 0)
           for space in range(capacity + 1)]
    table.append(row)

print("space   ", *(f"{space:>4}" for space in range(capacity + 1)))
for count, row in enumerate(table):
    print(f"{count} parcels", *(f"{fee:>4}" for fee in row))

# Walk back through the table to find the parcels
space, chosen = capacity, []
for count in range(len(parcels), 0, -1):
    if table[count][space] != table[count - 1][space]:
        chosen.append(parcels[count - 1])
        space -= parcels[count - 1][0]
print("Best fee: ৳", table[-1][-1], " with ", chosen, sep="")
