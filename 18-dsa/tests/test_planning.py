"""Backtracking, dynamic programming and greedy algorithms."""

import random
from itertools import combinations, permutations

import pytest

from delivery_shop.backtracking import exact_loads, place_queens
from delivery_shop.dynamic_programming import best_load, fewest_notes, longest_common
from delivery_shop.greedy import give_change, most_deliveries

TAKA_NOTES = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000]


@pytest.fixture
def dice():
    return random.Random(2026)


def every_choice(items):
    return [choice for count in range(len(items) + 1) for choice in combinations(items, count)]


def test_exact_loads_match_every_choice(dice):
    for _ in range(100):
        weights = [dice.randint(1, 9) for _ in range(dice.randrange(1, 9))]
        capacity = dice.randint(1, 25)
        expected = [list(choice) for choice in every_choice(weights) if sum(choice) == capacity]
        assert sorted(exact_loads(weights, capacity)) == sorted(expected)


def test_queens_do_not_attack_each_other():
    for size in range(1, 9):
        safe = [
            list(columns)
            for columns in permutations(range(size))
            if len({c + r for r, c in enumerate(columns)}) == len({c - r for r, c in enumerate(columns)}) == size
        ]
        columns = place_queens(size)
        assert columns in safe if safe else columns is None


def test_the_best_load_matches_every_choice(dice):
    for _ in range(100):
        parcels = [(dice.randint(1, 9), dice.randint(1, 200)) for _ in range(dice.randrange(9))]
        capacity = dice.randint(0, 25)
        fee, places = best_load(parcels, capacity)
        fits = [choice for choice in every_choice(parcels) if sum(weight for weight, _ in choice) <= capacity]
        assert fee == max(sum(fee for _, fee in choice) for choice in fits)
        assert fee == sum(parcels[place][1] for place in places)
        assert sum(parcels[place][0] for place in places) <= capacity


def test_the_longest_common_letters_match_every_choice(dice):
    for _ in range(100):
        first, second = ("".join(dice.choice("abc") for _ in range(dice.randrange(8))) for _ in range(2))
        common = set(every_choice(first)) & set(every_choice(second))
        assert longest_common(first, second) == max(map(len, common))


def test_greedy_change_is_the_best_for_taka():
    for amount in range(1, 1500):
        assert len(give_change(amount, TAKA_NOTES)) == fewest_notes(amount, TAKA_NOTES)


def test_greedy_change_is_not_always_the_best():
    assert give_change(60, [10, 30, 40]) == [40, 10, 10]
    assert fewest_notes(60, [10, 30, 40]) == 2
    assert give_change(60, [30, 40]) is None
    assert fewest_notes(5, [2, 4]) is None
    assert fewest_notes(0, [2]) == 0


def test_the_most_deliveries_match_every_choice(dice):
    for _ in range(100):
        slots = []
        for _ in range(dice.randrange(8)):
            start = dice.randrange(20)
            slots.append((start, start + dice.randint(1, 8)))
        possible = [
            choice
            for choice in every_choice(sorted(slots))
            if all(before[1] <= after[0] for before, after in zip(choice, choice[1:]))
        ]
        chosen = most_deliveries(slots)
        assert tuple(chosen) in possible
        assert len(chosen) == max(map(len, possible))
