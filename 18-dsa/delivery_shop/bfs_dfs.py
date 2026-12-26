"""Breadth-first and depth-first search: two ways to walk through a graph."""

from collections import deque

from delivery_shop.graph import RoadMap


def fewest_roads(city: RoadMap, start: str, goal: str) -> list[str] | None:
    """Breadth-first search, O(V + E): the way with the fewest roads."""
    came_from: dict[str, str | None] = {start: None}
    waiting = deque([start])
    while waiting:
        area = waiting.popleft()
        if area == goal:
            return way_back(came_from, goal)
        for neighbor in city.neighbors(area):
            if neighbor not in came_from:
                came_from[neighbor] = area
                waiting.append(neighbor)
    return None


def way_back(came_from: dict[str, str | None], goal: str) -> list[str]:
    way = [goal]
    while (before := came_from[way[-1]]) is not None:
        way.append(before)
    return way[::-1]


def reachable(city: RoadMap, start: str) -> set[str]:
    """O(V + E): every area that can be reached, like depth-first search with a stack.

    It marks an area when it enters the stack, which keeps the memory at O(V).
    The set is the same, but the areas may be visited in a different order.
    """
    seen = {start}
    waiting = [start]
    while waiting:
        area = waiting.pop()
        for neighbor in city.neighbors(area):
            if neighbor not in seen:
                seen.add(neighbor)
                waiting.append(neighbor)
    return seen


def work_order(needs: dict[str, list[str]]) -> list[str]:
    """Topological sort with depth-first search, O(V + E): what each task needs comes first."""
    order: list[str] = []
    state: dict[str, str] = {}

    def visit(task: str) -> None:
        if state.get(task) == "done":
            return
        if state.get(task) == "open":
            raise ValueError(f"{task} needs itself.")
        state[task] = "open"
        for earlier in needs.get(task, []):
            visit(earlier)
        state[task] = "done"
        order.append(task)

    for task in needs:
        visit(task)
    return order
