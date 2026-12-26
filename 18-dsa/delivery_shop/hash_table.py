"""Hash maps: a small dict of our own, and a typical task that a dict solves."""

from typing import Any


class HashTable:
    """Finds a value by its key. O(1) on average, O(n) at worst."""

    def __init__(self) -> None:
        self._buckets: list[list[tuple[Any, Any]]] = [[] for _ in range(4)]
        self._length = 0

    def __len__(self) -> int:
        return self._length

    def _bucket(self, key: Any) -> list[tuple[Any, Any]]:
        return self._buckets[hash(key) % len(self._buckets)]

    def put(self, key: Any, value: Any) -> None:
        bucket = self._bucket(key)
        for index, (known, _) in enumerate(bucket):
            if known == key:
                bucket[index] = (key, value)
                return
        bucket.append((key, value))
        self._length += 1
        if self._length > 0.75 * len(self._buckets):
            self._grow()

    def get(self, key: Any, default: Any = None) -> Any:
        for known, value in self._bucket(key):
            if known == key:
                return value
        return default

    def remove(self, key: Any) -> bool:
        bucket = self._bucket(key)
        for index, (known, _) in enumerate(bucket):
            if known == key:
                del bucket[index]
                self._length -= 1
                return True
        return False

    def _grow(self) -> None:
        """O(n): with more buckets, every pair needs a new place."""
        pairs = [pair for bucket in self._buckets for pair in bucket]
        self._buckets = [[] for _ in range(2 * len(self._buckets))]
        for key, value in pairs:
            self._bucket(key).append((key, value))


def two_products_for(prices: list[int], voucher: int) -> tuple[int, int] | None:
    """O(n) time and memory: the places of two prices that use up the voucher."""
    places: dict[int, int] = {}
    for place, price in enumerate(prices):
        if voucher - price in places:
            return places[voucher - price], place
        places[price] = place
    return None
