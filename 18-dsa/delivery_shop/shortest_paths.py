"""Shortest paths: the quickest way through the city."""

import heapq
from math import inf

from delivery_shop.bfs_dfs import way_back
from delivery_shop.graph import RoadMap


def quickest_way(city: RoadMap, start: str, goal: str) -> tuple[int, list[str]] | None:
    """Dijkstra, O((V + E) log V). No road may have negative minutes."""
    best = {start: 0}
    came_from: dict[str, str | None] = {start: None}
    waiting = [(0, start)]
    while waiting:
        minutes, area = heapq.heappop(waiting)
        if area == goal:
            return minutes, way_back(came_from, goal)
        if minutes > best[area]:
            continue  # An old entry: a quicker way was found later
        for neighbor, road in city.neighbors(area).items():
            if minutes + road < best.get(neighbor, inf):
                best[neighbor] = minutes + road
                came_from[neighbor] = area
                heapq.heappush(waiting, (minutes + road, neighbor))
    return None


def cheapest_costs(places: list[str], trips: list[tuple[str, str, int]], start: str) -> dict[str, float]:
    """Bellman-Ford, O(V · E). Trips are (from, to, cost), and a cost may be negative."""
    cost = {place: inf for place in places}
    cost[start] = 0
    for _ in range(len(places) - 1):
        for origin, target, price in trips:
            cost[target] = min(cost[target], cost[origin] + price)
    if any(cost[origin] + price < cost[target] for origin, target, price in trips):
        raise ValueError("A round trip has a negative cost.")
    return cost
