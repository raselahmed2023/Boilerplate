"""Stacks and queues: checking brackets, and parcels that wait in a circle."""

from typing import Any


def brackets_match(text: str) -> bool:
    """O(n) time and memory: every closing bracket must fit the last open one."""
    closes = {")": "(", "]": "[", "}": "{"}
    still_open: list[str] = []
    for sign in text:
        if sign in closes.values():
            still_open.append(sign)
        elif sign in closes:
            if not still_open or still_open.pop() != closes[sign]:
                return False
    return not still_open


class CircularQueue:
    """First in, first out, with a fixed number of places. Every step is O(1)."""

    def __init__(self, capacity: int) -> None:
        self._places: list[Any] = [None] * capacity
        self._front = 0
        self._length = 0

    def __len__(self) -> int:
        return self._length

    def enqueue(self, parcel: Any) -> None:
        if self._length == len(self._places):
            raise OverflowError("The queue is full.")
        back = (self._front + self._length) % len(self._places)
        self._places[back] = parcel
        self._length += 1

    def dequeue(self) -> Any:
        if self._length == 0:
            raise IndexError("The queue is empty.")
        parcel = self._places[self._front]
        self._places[self._front] = None
        self._front = (self._front + 1) % len(self._places)
        self._length -= 1
        return parcel
