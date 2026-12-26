# How often must a growing array copy its values?
class DynamicArray:
    def __init__(self):
        self.slots = [None]
        self.length = 0
        self.copies = 0

    def append(self, value):
        if self.length == len(self.slots):
            bigger = [None] * (2 * len(self.slots))
            for index in range(self.length):
                bigger[index] = self.slots[index]
                self.copies += 1
            self.slots = bigger
        self.slots[self.length] = value
        self.length += 1

weights = DynamicArray()
for number in range(1, 18):
    before = weights.copies
    weights.append(number)
    if weights.copies > before:
        print(f"append {number:>2}: copied {weights.copies - before:>2}, now room for {len(weights.slots)}")
print(f"{weights.copies} copies for {weights.length} values\n")

# Running totals answer "how much from day a to day b?" in O(1)
takings = [900, 1200, 700, 1500, 1100]
totals = [0]
for amount in takings:
    totals.append(totals[-1] + amount)
print("Running totals:", totals)
print("Day 2 to day 4:", totals[4] - totals[1])

# The same row twice, and two separate rows
wrong = [[0] * 3] * 2
right = [[0] * 3 for _ in range(2)]
wrong[0][0] = right[0][0] = 5
print(wrong, right)
