"""Strings: small tasks with names, addresses and scanner codes."""

from collections import Counter


def normalize(text: str) -> str:
    """O(n): small letters and one space between the words."""
    return " ".join(text.casefold().split())


def is_palindrome(text: str) -> bool:
    """O(n) time, O(1) memory: compares from both ends."""
    left, right = 0, len(text) - 1
    while left < right:
        if text[left] != text[right]:
            return False
        left += 1
        right -= 1
    return True


def same_letters(first: str, second: str) -> bool:
    """O(n): counts each letter. Such words are called anagrams."""
    return Counter(first) == Counter(second)


def compress(code: str) -> str:
    """O(n): writes "AAAB" as "A3B1"."""
    parts: list[str] = []
    start = 0
    for index in range(1, len(code) + 1):
        if index == len(code) or code[index] != code[start]:
            parts.append(f"{code[start]}{index - start}")
            start = index
    return "".join(parts)


def find_text(text: str, wanted: str) -> int:
    """O(n·m) at worst: tries every place where the wanted text could start."""
    for start in range(len(text) - len(wanted) + 1):
        if text[start:start + len(wanted)] == wanted:
            return start
    return -1
