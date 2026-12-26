"""Binary search, sorting, two pointers and sliding windows."""

import random

import pytest

from delivery_shop.binary_search import find, first_at_least, smallest_van, trips_needed
from delivery_shop.sliding_window import best_days, longest_load, longest_without_repeat
from delivery_shop.sorting import bubble_sort, insertion_sort, merge_sort, quick_sort, selection_sort
from delivery_shop.two_pointers import drop_repeats, merge_sorted, pair_with_weight


@pytest.fixture
def dice():
    return random.Random(2026)


def some_numbers(dice, longest=12, largest=15):
    return [dice.randint(1, largest) for _ in range(dice.randrange(longest))]


def test_binary_search_matches_a_linear_search(dice):
    for _ in range(300):
        numbers = sorted(some_numbers(dice))
        for wanted in range(17):
            place = find(numbers, wanted)
            assert numbers[place] == wanted if wanted in numbers else place is None
            larger = [index for index, number in enumerate(numbers) if number >= wanted]
            assert first_at_least(numbers, wanted) == (larger[0] if larger else len(numbers))


def test_the_smallest_van_matches_trying_every_size(dice):
    for _ in range(200):
        weights = some_numbers(dice) or [1]
        trips = dice.randint(1, 5)
        sizes = range(max(weights), sum(weights) + 1)
        assert smallest_van(weights, trips) == next(size for size in sizes if trips_needed(weights, size) <= trips)


@pytest.mark.parametrize("weights, trips", [([], 1), ([3, 4], 0)])
def test_a_van_needs_a_parcel_and_a_trip(weights, trips):
    with pytest.raises(ValueError):
        smallest_van(weights, trips)


@pytest.mark.parametrize("sort", [bubble_sort, selection_sort, insertion_sort, quick_sort])
def test_sorting_in_place(dice, sort):
    for _ in range(200):
        numbers = some_numbers(dice)
        expected = sorted(numbers)
        sort(numbers)
        assert numbers == expected


def test_merge_sort_is_stable(dice):
    for _ in range(200):
        orders = [(weight, place) for place, weight in enumerate(some_numbers(dice, largest=4))]
        assert merge_sort(orders, key=lambda order: order[0]) == sorted(orders)


def test_quick_sort_can_sort_many_equal_numbers():
    numbers = [7] * 20_000
    quick_sort(numbers)
    assert numbers == [7] * 20_000


def test_two_pointers_match_the_obvious_solution(dice):
    for _ in range(300):
        first, second = sorted(some_numbers(dice)), sorted(some_numbers(dice))
        assert merge_sorted(first, second) == sorted(first + second)

        total = dice.randint(2, 30)
        pairs = {(first[i], first[j]) for j in range(len(first)) for i in range(j) if first[i] + first[j] == total}
        pair = pair_with_weight(first, total)
        assert pair in pairs if pairs else pair is None

        expected = sorted(set(first))
        assert drop_repeats(first) == len(expected)
        assert first == expected


def test_sliding_windows_match_every_possible_part(dice):
    for _ in range(300):
        numbers = some_numbers(dice) or [3]
        parts = [numbers[i:j] for i in range(len(numbers)) for j in range(i, len(numbers) + 1)]
        days = dice.randint(1, len(numbers))
        assert best_days(numbers, days) == max(sum(part) for part in parts if len(part) == days)
        limit = dice.randint(0, 40)
        assert longest_load(numbers, limit) == max(len(part) for part in parts if sum(part) <= limit)
        text = "".join(chr(96 + number) for number in numbers)
        assert longest_without_repeat(text) == max(len(part) for part in parts if len(set(part)) == len(part))


def test_a_window_must_fit():
    with pytest.raises(ValueError):
        best_days([100, 200], 3)
