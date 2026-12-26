"""Dynamic programming: solve each smaller question once and keep the answer."""


def fewest_notes(amount: int, notes: list[int]) -> int | None:
    """O(amount · n) time, O(amount) memory, for n kinds of notes."""
    best: list[int | None] = [0] + [None] * amount
    for part in range(1, amount + 1):
        options = [best[part - note] for note in notes if note <= part]
        known = [count for count in options if count is not None]
        if known:
            best[part] = min(known) + 1
    return best[amount]


def best_load(parcels: list[tuple[int, int]], capacity: int) -> tuple[int, list[int]]:
    """The 0/1 knapsack, O(n · capacity) time and memory.

    Takes (weight, fee) pairs. Returns the highest fee and the chosen places.
    """
    table = [[0] * (capacity + 1) for _ in range(len(parcels) + 1)]
    for count, (weight, fee) in enumerate(parcels, start=1):
        for space in range(capacity + 1):
            leave = table[count - 1][space]
            take = table[count - 1][space - weight] + fee if weight <= space else 0
            table[count][space] = max(leave, take)

    chosen = []
    space = capacity
    for count in range(len(parcels), 0, -1):
        if table[count][space] != table[count - 1][space]:
            chosen.append(count - 1)
            space -= parcels[count - 1][0]
    return table[-1][capacity], chosen[::-1]


def longest_common(first: str, second: str) -> int:
    """O(n·m) time, O(m) memory: the letters that both have in the same order."""
    before = [0] * (len(second) + 1)
    for letter in first:
        row = [0]
        for place, other in enumerate(second):
            row.append(before[place] + 1 if letter == other else max(before[place + 1], row[-1]))
        before = row
    return before[-1]
