"""Binary trees, search trees, heaps and tries."""

import random

import pytest

from delivery_shop.binary_tree import Node, height, inorder, levels, postorder, preorder
from delivery_shop.heap import MinHeap, largest
from delivery_shop.search_tree import SearchTree, is_search_tree
from delivery_shop.trie import Trie


@pytest.fixture
def dice():
    return random.Random(2026)


def visited(walk, node):
    found = []
    walk(node, found.append)
    return found


def test_the_four_orders():
    center = Node("Center", Node("North", Node("Uttara"), Node("Mirpur")), Node("South", None, Node("Sadarghat")))
    assert visited(preorder, center) == ["Center", "North", "Uttara", "Mirpur", "South", "Sadarghat"]
    assert visited(inorder, center) == ["Uttara", "North", "Mirpur", "Center", "South", "Sadarghat"]
    assert visited(postorder, center) == ["Uttara", "Mirpur", "North", "Sadarghat", "South", "Center"]
    assert levels(center) == [["Center"], ["North", "South"], ["Uttara", "Mirpur", "Sadarghat"]]
    assert height(center) == 3
    assert levels(None) == [] and height(None) == 0


def test_the_search_tree_works_like_a_sorted_set(dice):
    tree, normal = SearchTree(), set()
    for _ in range(1500):
        value = dice.randrange(60)
        if dice.random() < 0.55:
            tree.add(value)
            normal.add(value)
        else:
            tree.remove(value)
            normal.discard(value)
        assert is_search_tree(tree.root)
        assert visited(inorder, tree.root) == sorted(normal)
        low, high = sorted((dice.randrange(60), dice.randrange(60)))
        assert tree.between(low, high) == [value for value in sorted(normal) if low <= value <= high]
        assert tree.contains(value) == (value in normal)


def test_a_wrong_tree_is_noticed():
    # 450 is larger than its parent 200, but it stands on the left side of 400
    assert not is_search_tree(Node(400, Node(200, None, Node(450)), Node(700)))


def test_the_heap_gives_the_smallest_first(dice):
    for _ in range(200):
        numbers = [dice.randrange(50) for _ in range(dice.randrange(20))]
        heap = MinHeap(numbers)
        for number in (30, 5):
            heap.push(number)
        expected = sorted([*numbers, 30, 5])
        assert heap.peek() == expected[0]
        assert [heap.pop() for _ in range(len(heap))] == expected
        assert largest(numbers, 3) == sorted(numbers, reverse=True)[:3]


def test_suggestions_match_startswith(dice):
    names = {"".join(dice.choice("abc") for _ in range(dice.randint(1, 5))) for _ in range(80)}
    trie = Trie()
    for name in names:
        trie.add(name)
    for start in ("", "a", "ab", "cab", "ccccc", "x"):
        assert trie.suggestions(start) == sorted(name for name in names if name.startswith(start))
        assert trie.contains(start) == (start in names)


def test_suggestions_ignore_capital_letters():
    trie = Trie()
    trie.add("Mirpur")
    trie.add("মিরপুর")
    assert trie.suggestions("MIR") == ["Mirpur"]
    assert trie.suggestions("মি") == ["মিরপুর"]
