"""Union-find: which areas are already connected with each other?"""

from collections.abc import Iterable

from delivery_shop.graph import RoadMap


class UnionFind:
    """Both steps are almost O(1) on average."""

    def __init__(self, items: Iterable[str]) -> None:
        self._parent = {item: item for item in items}
        self._size = dict.fromkeys(self._parent, 1)
        self.groups = len(self._parent)

    def find(self, item: str) -> str:
        """Gives the leader of the group and shortens the way to it."""
        leader = item
        while self._parent[leader] != leader:
            leader = self._parent[leader]
        while self._parent[item] != leader:
            self._parent[item], item = leader, self._parent[item]
        return leader

    def union(self, first: str, second: str) -> bool:
        """Joins two groups. False if they were one group already."""
        big, small = self.find(first), self.find(second)
        if big == small:
            return False
        if self._size[big] < self._size[small]:
            big, small = small, big
        self._parent[small] = big
        self._size[big] += self._size[small]
        self.groups -= 1
        return True


def cheapest_network(city: RoadMap) -> list[tuple[int, str, str]]:
    """Kruskal, O(E log E): the shortest roads that still connect every area."""
    groups = UnionFind(city.areas())
    return [road for road in sorted(city.roads()) if groups.union(road[1], road[2])]
