"""Linked lists: the stops of a delivery, each one pointing to the next."""

from collections.abc import Iterator
from dataclasses import dataclass


@dataclass(eq=False)
class Stop:
    name: str
    next: "Stop | None" = None


class Route:
    def __init__(self) -> None:
        self.first: Stop | None = None

    def __iter__(self) -> Iterator[str]:
        stop = self.first
        while stop is not None:
            yield stop.name
            stop = stop.next

    def add_first(self, name: str) -> Stop:
        """O(1): nothing else has to move."""
        self.first = Stop(name, self.first)
        return self.first

    def add_after(self, stop: Stop, name: str) -> Stop:
        """O(1), if you already have the stop before."""
        stop.next = Stop(name, stop.next)
        return stop.next

    def remove(self, name: str) -> bool:
        """O(n): walks to the stop, then leads the pointer around it."""
        before = None
        stop = self.first
        while stop is not None and stop.name != name:
            before, stop = stop, stop.next
        if stop is None:
            return False
        if before is None:
            self.first = stop.next
        else:
            before.next = stop.next
        return True

    def reverse(self) -> None:
        """O(n) time, O(1) memory: turns every pointer around."""
        before = None
        stop = self.first
        while stop is not None:
            following = stop.next
            stop.next = before
            before, stop = stop, following
        self.first = before


def has_loop(first: Stop | None) -> bool:
    """O(n) time, O(1) memory: in a loop, the fast one meets the slow one."""
    slow = fast = first
    while fast is not None and fast.next is not None:
        slow, fast = slow.next, fast.next.next
        if slow is fast:
            return True
    return False
