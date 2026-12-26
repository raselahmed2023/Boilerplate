"""Speed, arrays, strings, hash maps, stacks, queues, linked lists and recursion."""

import random
from collections import deque

import pytest

from delivery_shop.arrays import DynamicArray, running_totals, total_between
from delivery_shop.hash_table import HashTable, two_products_for
from delivery_shop.linked_list import Route, has_loop
from delivery_shop.recursion import Box, power, total_weight, total_weight_with_stack
from delivery_shop.speed import first_repeat, first_repeat_slow
from delivery_shop.stacks_queues import CircularQueue, brackets_match
from delivery_shop.strings import compress, find_text, is_palindrome, normalize, same_letters


@pytest.fixture
def dice():
    return random.Random(2026)


def test_both_ways_find_the_same_repeat(dice):
    for _ in range(300):
        numbers = [dice.randrange(40) for _ in range(dice.randrange(15))]
        assert first_repeat(numbers) == first_repeat_slow(numbers)


def test_our_array_works_like_a_list(dice):
    array, normal = DynamicArray(), []
    for number in range(300):
        place = dice.randint(0, len(normal))
        array.insert(place, number)
        normal.insert(place, number)
    assert [array[index] for index in range(len(array))] == normal
    with pytest.raises(IndexError):
        array[300]


def test_appending_copies_fewer_than_two_values_each():
    array = DynamicArray()
    for number in range(10_000):
        array.append(number)
        assert array.copies < 2 * len(array)


def test_running_totals_match_sum(dice):
    values = [dice.randint(-50, 50) for _ in range(40)]
    totals = running_totals(values)
    for first in range(40):
        for last in range(first, 40):
            assert total_between(totals, first, last) == sum(values[first:last + 1])


def test_strings_match_the_obvious_solution(dice):
    for _ in range(500):
        text = "".join(dice.choice("ab") for _ in range(dice.randrange(9)))
        other = "".join(dice.choice("ab") for _ in range(dice.randrange(5)))
        assert is_palindrome(text) == (text == text[::-1])
        assert same_letters(text, other) == (sorted(text) == sorted(other))
        assert find_text(text, other) == text.find(other)


def test_names_and_codes():
    assert normalize("  Rice   COOKER ") == "rice cooker"
    assert compress("DDDDRRP") == "D4R2P1"
    assert compress("") == ""


def test_our_hash_table_works_like_a_dict(dice):
    table, normal = HashTable(), {}
    for _ in range(3000):
        key = dice.choice([dice.randrange(100), f"order-{dice.randrange(100)}"])
        if dice.random() < 0.6:
            table.put(key, dice.random())
            normal[key] = table.get(key)
        else:
            assert table.remove(key) == (normal.pop(key, None) is not None)
        assert len(table) == len(normal)
    assert all(table.get(key) == value for key, value in normal.items())
    assert table.get("missing", "none") == "none"


def test_two_products_use_up_the_voucher(dice):
    for _ in range(300):
        prices = [dice.randint(1, 30) for _ in range(dice.randrange(10))]
        voucher = dice.randint(2, 60)
        pairs = [(i, j) for j in range(len(prices)) for i in range(j) if prices[i] + prices[j] == voucher]
        found = two_products_for(prices, voucher)
        assert found in pairs if pairs else found is None


@pytest.mark.parametrize("text, answer", [("", True), ("([]{})", True), ("([)]", False), ("(", False), (")", False), ("f(a[1])", True)])
def test_brackets(text, answer):
    assert brackets_match(text) is answer


def test_the_circular_queue_works_like_a_deque(dice):
    queue, normal = CircularQueue(4), deque()
    for number in range(500):
        if dice.random() < 0.5 and len(normal) < 4:
            queue.enqueue(number)
            normal.append(number)
        elif normal:
            assert queue.dequeue() == normal.popleft()
        assert len(queue) == len(normal)


def test_the_circular_queue_says_when_it_is_full_or_empty():
    queue = CircularQueue(1)
    with pytest.raises(IndexError):
        queue.dequeue()
    queue.enqueue("rug")
    with pytest.raises(OverflowError):
        queue.enqueue("lamp")


def test_changing_a_route():
    route = Route()
    shop = route.add_first("Shop")
    gulshan = route.add_after(shop, "Gulshan")
    route.add_after(gulshan, "Badda")
    route.add_after(shop, "Banani")
    assert list(route) == ["Shop", "Banani", "Gulshan", "Badda"]

    assert route.remove("Gulshan") and not route.remove("Uttara")
    assert route.remove("Shop")
    route.reverse()
    assert list(route) == ["Badda", "Banani"]


def test_a_loop_is_found():
    route = Route()
    for name in ("Badda", "Gulshan", "Banani"):
        route.add_first(name)
    assert not has_loop(route.first) and not has_loop(None)
    route.first.next.next.next = route.first.next
    assert has_loop(route.first)


def test_boxes_inside_boxes():
    order = Box(1, [Box(4), Box(2, [Box(3), Box(5)])])
    assert total_weight(order) == total_weight_with_stack(order) == 15

    deep = Box(1)
    for _ in range(5000):
        deep = Box(1, [deep])
    assert total_weight_with_stack(deep) == 5001
    with pytest.raises(RecursionError):
        total_weight(deep)


def test_powers():
    assert all(power(base, exponent) == base**exponent for base in range(-3, 4) for exponent in range(20))
    with pytest.raises(ValueError):
        power(2, -1)
