"""Sliding window: a part of a list that moves on without starting again."""


def best_days(takings: list[int], days: int) -> int:
    """O(n) time, O(1) memory: the most money earned on some days in a row."""
    if not 1 <= days <= len(takings):
        raise ValueError(f"Choose from 1 to {len(takings)} days.")
    total = best = sum(takings[:days])
    for index in range(days, len(takings)):
        total += takings[index] - takings[index - days]
        best = max(best, total)
    return best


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


def longest_without_repeat(text: str) -> int:
    """O(n): the length of the longest part in which no letter comes twice."""
    last_seen: dict[str, int] = {}
    left = best = 0
    for right, letter in enumerate(text):
        if last_seen.get(letter, -1) >= left:
            left = last_seen[letter] + 1
        last_seen[letter] = right
        best = max(best, right - left + 1)
    return best
