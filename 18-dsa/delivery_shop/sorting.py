"""Sorting: the five ways that every course asks about.

merge_sort returns a new list. The others change the list that they get.
"""

import random
from collections.abc import Callable
from typing import Any


def bubble_sort(values: list[int]) -> None:
    """O(n²), O(n) if already sorted. Stable."""
    for end in range(len(values) - 1, 0, -1):
        swapped = False
        for index in range(end):
            if values[index] > values[index + 1]:
                values[index], values[index + 1] = values[index + 1], values[index]
                swapped = True
        if not swapped:
            return


def selection_sort(values: list[int]) -> None:
    """Always O(n²), but at most n - 1 swaps. Not stable."""
    for start in range(len(values) - 1):
        smallest = min(range(start, len(values)), key=values.__getitem__)
        values[start], values[smallest] = values[smallest], values[start]


def insertion_sort(values: list[int]) -> None:
    """O(n²), O(n) if already sorted. Stable."""
    for index in range(1, len(values)):
        value = values[index]
        place = index
        while place > 0 and values[place - 1] > value:
            values[place] = values[place - 1]
            place -= 1
        values[place] = value


def merge_sort(items: list[Any], key: Callable[[Any], Any] = lambda item: item) -> list[Any]:
    """Always O(n log n) time, O(n) memory. Stable."""
    if len(items) <= 1:
        return items[:]
    middle = len(items) // 2
    left = merge_sort(items[:middle], key)
    right = merge_sort(items[middle:], key)

    merged = []
    i = j = 0
    while i < len(left) and j < len(right):
        if key(left[i]) <= key(right[j]):
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
    return merged + left[i:] + right[j:]


def quick_sort(values: list[int], low: int = 0, high: int | None = None) -> None:
    """O(n log n) on average, O(n²) at worst. Not stable."""
    if high is None:
        high = len(values) - 1
    if low >= high:
        return
    pivot = values[random.randint(low, high)]
    left, index, right = low, low, high
    while index <= right:
        if values[index] < pivot:
            values[left], values[index] = values[index], values[left]
            left += 1
            index += 1
        elif values[index] > pivot:
            values[right], values[index] = values[index], values[right]
            right -= 1
        else:
            index += 1
    quick_sort(values, low, left - 1)
    quick_sort(values, right + 1, high)
