"""Recursion: boxes inside boxes, and powers in few steps."""

from dataclasses import dataclass, field


@dataclass
class Box:
    weight: int
    inside: list["Box"] = field(default_factory=list)


def total_weight(box: Box) -> int:
    """O(n) time for n boxes. The memory grows with the depth."""
    total = box.weight
    for smaller in box.inside:
        total += total_weight(smaller)
    return total


def total_weight_with_stack(box: Box) -> int:
    """The same without recursion, for boxes of any depth."""
    total = 0
    waiting = [box]
    while waiting:
        current = waiting.pop()
        total += current.weight
        waiting.extend(current.inside)
    return total


def power(base: int, exponent: int) -> int:
    """O(log n) multiplications: each call halves the exponent."""
    if exponent < 0:
        raise ValueError("The exponent must not be negative.")
    if exponent == 0:
        return 1
    half = power(base, exponent // 2)
    return half * half if exponent % 2 == 0 else half * half * base
