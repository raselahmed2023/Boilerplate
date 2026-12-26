import numpy as np

names = np.array(["Dhaka", "Sylhet", "Khulna", "Rangpur"])
totals = np.array([1836, 2934, 1214, 1543])

print("Sorted copy:", np.sort(totals))
print("Unchanged:  ", totals)

# argsort gives positions, and they arrange both arrays
order = np.argsort(totals)[::-1]
print("\nPositions, largest first:", order)
for name, total in zip(names[order], totals[order]):
    print(f"  {name:<8}{total:>6} mm")

# The two largest, without sorting everything
print("Top two in any order:", names[np.argpartition(totals, -2)[-2:]])

# Groups between limits, and then counting
rain = np.array([0, 0.4, 3, 12, 0, 75, 8, 20])
kinds = np.array(["dry", "light", "steady", "heavy"])
groups = np.digitize(rain, [1, 10, 50])
print("\nGroup of each day:", groups)
words, counts = np.unique(kinds[groups], return_counts=True)
for word, count in zip(words, counts):
    print(f"  {word}: {count}")

print("\nDifferent values:", np.unique([3, 1, 3, 2, 1]))
print("In the list?     ", np.isin(names, ["Dhaka", "Khulna"]))
