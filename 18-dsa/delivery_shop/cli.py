"""The commands that you type in the terminal."""

import argparse
import csv
import sys
from collections.abc import Callable
from pathlib import Path
from time import perf_counter

from delivery_shop.bfs_dfs import fewest_roads
from delivery_shop.dynamic_programming import best_load
from delivery_shop.graph import read_roads
from delivery_shop.heap import MinHeap
from delivery_shop.shortest_paths import quickest_way
from delivery_shop.speed import first_repeat, first_repeat_slow
from delivery_shop.trie import Trie
from delivery_shop.union_find import cheapest_network

DATA = Path(__file__).parent.parent / "data"


def read_orders() -> list[dict[str, str]]:
    with (DATA / "orders.csv").open(encoding="utf-8", newline="") as file:
        return list(csv.DictReader(file))


def find_area(text: str) -> str:
    """Turns "mir" into "Mirpur", if only one area starts like that."""
    areas = Trie()
    for area in read_roads(DATA / "roads.csv").areas():
        areas.add(area)
    if areas.contains(text):
        return next(area for area in areas.suggestions(text) if area.casefold() == text.casefold())
    found = areas.suggestions(text)
    if len(found) != 1:
        hint = f" These start like that: {', '.join(found)}." if found else ""
        raise SystemExit(f'"{text}" is not one area.{hint}')
    return found[0]


def show_route(args: argparse.Namespace) -> None:
    city = read_roads(DATA / "roads.csv")
    start, goal = find_area(args.start), find_area(args.goal)
    way = fewest_roads(city, start, goal)
    quickest = quickest_way(city, start, goal)
    if way is None or quickest is None:
        raise SystemExit(f"There is no way from {start} to {goal}.")
    total = sum(city.neighbors(area)[after] for area, after in zip(way, way[1:]))
    print(f"Fewest roads: {' > '.join(way)} ({total} minutes)")
    print(f"Quickest:     {' > '.join(quickest[1])} ({quickest[0]} minutes)")


def show_urgent(args: argparse.Namespace) -> None:
    waiting = MinHeap((order["due"], order["number"], order["area"], order["product"]) for order in read_orders())
    for _ in range(min(args.count, len(waiting))):
        due, number, area, product = waiting.pop()
        print(f"{due}  {number}  {area:<12} {product}")


def show_load(args: argparse.Namespace) -> None:
    orders = read_orders()
    fee, places = best_load([(int(order["weight"]), int(order["fee"])) for order in orders], args.capacity)
    for place in places:
        order = orders[place]
        print(f"{order['number']}  {order['weight']:>2} kg  ৳{order['fee']:>3}  {order['product']}")
    print(f"Total: ৳{fee}")


def show_network(args: argparse.Namespace) -> None:
    roads = cheapest_network(read_roads(DATA / "roads.csv"))
    for minutes, start, end in roads:
        print(f"{minutes:>3}  {start} - {end}")
    print(f"{sum(minutes for minutes, _, _ in roads):>3}  in total")


def milliseconds(function: Callable[[list[int]], object], values: list[int]) -> float:
    started = perf_counter()
    function(values)
    return (perf_counter() - started) * 1000


def show_speed(args: argparse.Namespace) -> None:
    print(f"{'numbers':>8}{'O(n²)':>12}{'O(n)':>12}")
    for size in (1000, 2000, 4000):
        numbers = list(range(size))
        slow, fast = (milliseconds(function, numbers) for function in (first_repeat_slow, first_repeat))
        print(f"{size:>8}{slow:>9.2f} ms{fast:>9.2f} ms")


def positive(text: str) -> int:
    number = int(text)
    if number < 1:
        raise ValueError
    return number


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(prog="delivery_shop", description="Plans the deliveries of a small shop.")
    commands = parser.add_subparsers(required=True, metavar="command")

    route = commands.add_parser("route", help="the way from one area to another")
    route.add_argument("start", help="an area or its first letters")
    route.add_argument("goal", help="an area or its first letters")
    route.set_defaults(run=show_route)

    urgent = commands.add_parser("urgent", help="the orders that are due first")
    urgent.add_argument("count", type=positive, nargs="?", default=3)
    urgent.set_defaults(run=show_urgent)

    load = commands.add_parser("load", help="the orders that earn most in one van")
    load.add_argument("capacity", type=positive, help="in kilograms")
    load.set_defaults(run=show_load)

    commands.add_parser("network", help="the shortest roads that connect every area").set_defaults(run=show_network)
    commands.add_parser("speed", help="compares O(n²) with O(n)").set_defaults(run=show_speed)
    return parser


def main(arguments: list[str] | None = None) -> int:
    # Windows may use an older encoding that has no ৳ sign.
    for stream in (sys.stdout, sys.stderr):
        if hasattr(stream, "reconfigure"):
            stream.reconfigure(encoding="utf-8")

    args = build_parser().parse_args(arguments)
    args.run(args)
    return 0
