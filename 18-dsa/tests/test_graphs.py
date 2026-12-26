"""Graphs, walks through them, shortest paths and networks."""

import random
from itertools import combinations, permutations

import pytest

from delivery_shop.bfs_dfs import fewest_roads, reachable, work_order
from delivery_shop.graph import RoadMap
from delivery_shop.shortest_paths import cheapest_costs, quickest_way
from delivery_shop.union_find import UnionFind, cheapest_network


def random_city(dice):
    city = RoadMap()
    for start, end in combinations("ABCDEF", 2):
        if dice.random() < 0.4:
            city.add_road(start, end, dice.randint(1, 20))
    return city


def every_way(city, start, goal):
    """The slow but obvious solution: tries the areas in every order."""
    others = [area for area in city.areas() if area not in (start, goal)]
    for count in range(len(others) + 1):
        for middle in permutations(others, count):
            way = [start, *middle, goal]
            if all(after in city.neighbors(area) for area, after in zip(way, way[1:])):
                yield way


def minutes(city, way):
    return sum(city.neighbors(area)[after] for area, after in zip(way, way[1:]))


@pytest.fixture
def cities():
    dice = random.Random(2026)
    found = [random_city(dice) for _ in range(60)]
    return [city for city in found if {"A", "B"} <= set(city.areas())]


def test_ways_match_trying_everything(cities):
    assert len(cities) > 30
    for city in cities:
        ways = list(every_way(city, "A", "B"))
        fewest, quickest = fewest_roads(city, "A", "B"), quickest_way(city, "A", "B")
        assert ("B" in reachable(city, "A")) == bool(ways)
        if ways:
            assert fewest in ways and len(fewest) == min(map(len, ways))
            assert quickest[1] in ways
            assert quickest[0] == minutes(city, quickest[1]) == min(minutes(city, way) for way in ways)
        else:
            assert fewest is None and quickest is None


def test_the_way_to_the_same_area_is_empty(cities):
    assert fewest_roads(cities[0], "A", "A") == ["A"]
    assert quickest_way(cities[0], "A", "A") == (0, ["A"])


def test_bellman_ford_matches_dijkstra(cities):
    for city in cities:
        trips = [trip for cost, start, end in city.roads() for trip in ((start, end, cost), (end, start, cost))]
        costs = cheapest_costs(city.areas(), trips, "A")
        for goal in reachable(city, "A"):
            assert costs[goal] == quickest_way(city, "A", goal)[0]


def test_bellman_ford_allows_negative_costs():
    trips = [("Shop", "Banani", 40), ("Shop", "Gulshan", 60), ("Gulshan", "Banani", -30)]
    assert cheapest_costs(["Shop", "Banani", "Gulshan"], trips, "Shop") == {"Shop": 0, "Banani": 30, "Gulshan": 60}
    with pytest.raises(ValueError):
        cheapest_costs(["Shop", "Banani", "Gulshan"], [*trips, ("Banani", "Gulshan", 20)], "Shop")


def test_the_network_is_the_cheapest(cities):
    for city in cities:
        areas = city.areas()
        if len(reachable(city, "A")) < len(areas):
            continue
        network = cheapest_network(city)
        totals = []
        for roads in combinations(city.roads(), len(areas) - 1):
            groups = UnionFind(areas)
            for _, start, end in roads:
                groups.union(start, end)
            if groups.groups == 1:
                totals.append(sum(cost for cost, _, _ in roads))
        assert len(network) == len(areas) - 1
        assert sum(cost for cost, _, _ in network) == min(totals)


def test_union_find_knows_the_groups():
    groups = UnionFind(["Uttara", "Banani", "Gulshan", "Badda"])
    assert groups.union("Uttara", "Banani") and groups.union("Banani", "Gulshan")
    assert not groups.union("Uttara", "Gulshan")
    assert groups.find("Uttara") == groups.find("Gulshan") != groups.find("Badda")
    assert groups.groups == 2


def test_the_matrix_holds_the_same_roads(cities):
    city = cities[0]
    areas, matrix = city.areas(), city.as_matrix()
    for i, start in enumerate(areas):
        for j, end in enumerate(areas):
            assert matrix[i][j] == matrix[j][i] == city.neighbors(start).get(end, 0)


def test_work_in_the_right_order():
    needs = {"deliver": ["load"], "load": ["pack", "plan route"], "pack": ["take order"], "plan route": ["take order"]}
    order = work_order(needs)
    assert sorted(order) == sorted({"deliver", "load", "pack", "plan route", "take order"})
    assert all(order.index(earlier) < order.index(task) for task, earliers in needs.items() for earlier in earliers)
    with pytest.raises(ValueError):
        work_order({"pack": ["pay"], "pay": ["pack"]})
