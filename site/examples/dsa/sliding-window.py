# Fixed size: the best three days in a row
takings = [40, 10, 50, 20, 90, 30]
total = best = sum(takings[:3])
print(takings[:3], total)
for index in range(3, len(takings)):
    total += takings[index] - takings[index - 3]
    best = max(best, total)
    print(takings[index - 2:index + 1], total)
print("Best:", best, "\n")

# Changing size: the most parcels in a row that weigh 8 kg at most
def longest_load(weights, limit):
    left = total = best = 0
    for right, weight in enumerate(weights):
        total += weight
        while total > limit:
            total -= weights[left]
            left += 1
        best = max(best, right - left + 1)
        print(f"  {weights[left:right + 1]} = {total} kg")
    return best

print("Most parcels:", longest_load([4, 2, 3, 1, 6, 1], 8), "\n")

# The classic question: the longest part of a word without a repeated letter
def longest_without_repeat(text):
    last_seen = {}
    left = best = 0
    for right, letter in enumerate(text):
        if last_seen.get(letter, -1) >= left:
            left = last_seen[letter] + 1
        last_seen[letter] = right
        best = max(best, right - left + 1)
    return best

for word in ("banani", "gulshan", "uttara"):
    print(word, longest_without_repeat(word))
