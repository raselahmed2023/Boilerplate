"""Binary trees: the sorting center, where every belt splits into two."""

from collections import deque
from collections.abc import Callable
from dataclasses import dataclass
from typing import Any


@dataclass
class Node:
    value: Any
    left: "Node | None" = None
    right: "Node | None" = None


def preorder(node: Node | None, visit: Callable[[Any], object]) -> None:
    """O(n) time: the node, then the left side, then the right side."""
    if node is not None:
        visit(node.value)
        preorder(node.left, visit)
        preorder(node.right, visit)


def inorder(node: Node | None, visit: Callable[[Any], object]) -> None:
    """O(n) time: the left side, then the node, then the right side."""
    if node is not None:
        inorder(node.left, visit)
        visit(node.value)
        inorder(node.right, visit)


def postorder(node: Node | None, visit: Callable[[Any], object]) -> None:
    """O(n) time: the left side, then the right side, then the node."""
    if node is not None:
        postorder(node.left, visit)
        postorder(node.right, visit)
        visit(node.value)


def levels(root: Node | None) -> list[list[Any]]:
    """O(n) time: one list for each level, from the root down."""
    result = []
    waiting = deque([root] if root else [])
    while waiting:
        level = []
        for _ in range(len(waiting)):
            node = waiting.popleft()
            level.append(node.value)
            waiting.extend(child for child in (node.left, node.right) if child)
        result.append(level)
    return result


def height(node: Node | None) -> int:
    """O(n) time: the number of levels, so an empty tree has 0."""
    if node is None:
        return 0
    return 1 + max(height(node.left), height(node.right))
