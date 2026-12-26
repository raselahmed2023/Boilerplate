"""Greedy algorithms: take the best-looking choice and never look back."""


def most_deliveries(slots: list[tuple[int, int]]) -> list[tuple[int, int]]:
    """O(n log n): the most (start, end) slots that don't overlap."""
    chosen: list[tuple[int, int]] = []
    free_from = None
    for start, end in sorted(slots, key=lambda slot: slot[1]):
        if free_from is None or start >= free_from:
            chosen.append((start, end))
            free_from = end
    return chosen


def give_change(amount: int, notes: list[int]) -> list[int] | None:
    """O(n log n + k) for k notes: always the largest note that fits.

    Right for the notes of Bangladesh, but not for every set of notes.
    """
    change: list[int] = []
    for note in sorted(notes, reverse=True):
        count, amount = divmod(amount, note)
        change += [note] * count
    return change if amount == 0 else None
