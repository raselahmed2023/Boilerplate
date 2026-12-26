"""Graphs: the areas of the city and the roads between them."""

import csv
from pathlib import Path


class RoadMap:
    """An adjacency list: for each area, its neighbors and the minutes to them."""

    def __init__(self) -> None:
        self._roads: dict[str, dict[str, int]] = {}

    def add_road(self, start: str, end: str, minutes: int) -> None:
        """Adds a road that works in both directions."""
        self._roads.setdefault(start, {})[end] = minutes
        self._roads.setdefault(end, {})[start] = minutes

    def areas(self) -> list[str]:
        return list(self._roads)

    def neighbors(self, area: str) -> dict[str, int]:
        return self._roads[area]

    def roads(self) -> list[tuple[int, str, str]]:
        """Every road once, as (minutes, start, end)."""
        return [
            (minutes, start, end)
            for start, ends in self._roads.items()
            for end, minutes in ends.items()
            if start < end
        ]

    def as_matrix(self) -> list[list[int]]:
        """O(V²) memory: 0 stands for "no road"."""
        areas = self.areas()
        return [[self._roads[start].get(end, 0) for end in areas] for start in areas]


def read_roads(path: Path) -> RoadMap:
    city = RoadMap()
    with path.open(encoding="utf-8", newline="") as file:
        for row in csv.DictReader(file):
            city.add_road(row["from"], row["to"], int(row["minutes"]))
    return city
