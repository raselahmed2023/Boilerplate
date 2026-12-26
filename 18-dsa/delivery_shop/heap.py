"""Heaps: the most urgent order is always at the top."""

import heapq
from collections.abc import Iterable
from typing import Any


class MinHeap:
    """The smallest item is at index 0. Push and pop are O(log n)."""

    def __init__(self, items: Iterable[Any] = ()) -> None:
        """O(n): starts with the last parent and lets each one sink."""
        self._items = list(items)
        for index in reversed(range(len(self._items) // 2)):
            self._sink(index)

    def __len__(self) -> int:
        return len(self._items)

    def peek(self) -> Any:
        """O(1)."""
        return self._items[0]

    def push(self, item: Any) -> None:
        self._items.append(item)
        index = len(self._items) - 1
        while index > 0:
            parent = (index - 1) // 2
            if self._items[parent] <= self._items[index]:
                break
            self._swap(index, parent)
            index = parent

    def pop(self) -> Any:
        self._swap(0, len(self._items) - 1)
        smallest = self._items.pop()
        self._sink(0)
        return smallest

    def _sink(self, index: int) -> None:
        while (child := 2 * index + 1) < len(self._items):
            right = child + 1
            if right < len(self._items) and self._items[right] < self._items[child]:
                child = right
            if self._items[index] <= self._items[child]:
                break
            self._swap(index, child)
            index = child

    def _swap(self, first: int, second: int) -> None:
        items = self._items
        items[first], items[second] = items[second], items[first]


def largest(values: Iterable[int], count: int) -> list[int]:
    """O(n log k) time, O(k) memory for k = count: keeps only the best ones."""
    best: list[int] = []
    for value in values:
        heapq.heappush(best, value)
        if len(best) > count:
            heapq.heappop(best)
    return sorted(best, reverse=True)
