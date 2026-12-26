"""Arrays: a list that grows by itself, and running totals."""

from typing import Any


class DynamicArray:
    """Works like Python's list, but shows how often values must be copied."""

    def __init__(self) -> None:
        self._slots: list[Any] = [None, None]  # A block with room for two values
        self._length = 0
        self.copies = 0

    def __len__(self) -> int:
        return self._length

    def __getitem__(self, index: int) -> Any:
        """O(1): the index says at once where the value is."""
        if not 0 <= index < self._length:
            raise IndexError(index)
        return self._slots[index]

    def append(self, value: Any) -> None:
        """O(1) on average, O(n) when the block is full."""
        if self._length == len(self._slots):
            self._grow()
        self._slots[self._length] = value
        self._length += 1

    def _grow(self) -> None:
        bigger = [None] * (2 * len(self._slots))
        for index in range(self._length):
            bigger[index] = self._slots[index]
            self.copies += 1
        self._slots = bigger

    def insert(self, index: int, value: Any) -> None:
        """O(n): every value after the index moves one place."""
        if not 0 <= index <= self._length:
            raise IndexError(index)
        self.append(value)  # Makes sure that there is room for one more
        for place in range(self._length - 1, index, -1):
            self._slots[place] = self._slots[place - 1]
        self._slots[index] = value


def running_totals(values: list[int]) -> list[int]:
    """O(n): totals[i] is the sum of the first i values."""
    totals = [0]
    for value in values:
        totals.append(totals[-1] + value)
    return totals


def total_between(totals: list[int], first: int, last: int) -> int:
    """O(1): the sum of the values from index first to index last."""
    return totals[last + 1] - totals[first]
