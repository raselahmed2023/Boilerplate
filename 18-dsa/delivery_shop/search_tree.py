"""Binary search trees: prices that stay in order while products come and go."""

from math import inf

from delivery_shop.binary_tree import Node


class SearchTree:
    """Add, find and remove are O(h). The height h is log n at best, n at worst.

    remove() and between() are recursive. If about 1,000 sorted values were added,
    the tree is a chain, and they can raise a RecursionError.
    """

    def __init__(self) -> None:
        self.root: Node | None = None

    def add(self, value: int) -> None:
        """Keeps each value only once."""
        if self.root is None:
            self.root = Node(value)
            return
        node = self.root
        while value != node.value:
            side = "left" if value < node.value else "right"
            if getattr(node, side) is None:
                setattr(node, side, Node(value))
            node = getattr(node, side)

    def contains(self, value: int) -> bool:
        node = self.root
        while node is not None and node.value != value:
            node = node.left if value < node.value else node.right
        return node is not None

    def between(self, low: int, high: int) -> list[int]:
        """O(h + k) for k results: leaves out the sides that can't fit."""
        found: list[int] = []

        def walk(node: Node | None) -> None:
            if node is None:
                return
            if node.value > low:
                walk(node.left)
            if low <= node.value <= high:
                found.append(node.value)
            if node.value < high:
                walk(node.right)

        walk(self.root)
        return found

    def remove(self, value: int) -> None:
        self.root = _without(self.root, value)


def _without(node: Node | None, value: int) -> Node | None:
    if node is None:
        return None
    if value < node.value:
        node.left = _without(node.left, value)
    elif value > node.value:
        node.right = _without(node.right, value)
    elif node.left is None:
        return node.right
    elif node.right is None:
        return node.left
    else:
        # Two children: take the next larger value, then remove that one
        next_larger = node.right
        while next_larger.left is not None:
            next_larger = next_larger.left
        node.value = next_larger.value
        node.right = _without(node.right, next_larger.value)
    return node


def is_search_tree(node: Node | None, low: float = -inf, high: float = inf) -> bool:
    """O(n): every value must fit between the limits that its parents set."""
    if node is None:
        return True
    return (
        low < node.value < high
        and is_search_tree(node.left, low, node.value)
        and is_search_tree(node.right, node.value, high)
    )
