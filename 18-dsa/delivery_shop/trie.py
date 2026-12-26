"""Tries: suggestions while somebody types the name of an area."""


class TrieNode:
    def __init__(self) -> None:
        self.children: dict[str, TrieNode] = {}
        self.name: str | None = None  # Set where a complete name ends


class Trie:
    def __init__(self) -> None:
        self._root = TrieNode()

    def add(self, name: str) -> None:
        """O(m) for m letters, however many names there are."""
        node = self._root
        for letter in name.casefold():
            node = node.children.setdefault(letter, TrieNode())
        node.name = name

    def _find(self, start: str) -> TrieNode | None:
        node = self._root
        for letter in start.casefold():
            if letter not in node.children:
                return None
            node = node.children[letter]
        return node

    def contains(self, name: str) -> bool:
        node = self._find(name)
        return node is not None and node.name is not None

    def suggestions(self, start: str) -> list[str]:
        """O(m) to the first letters, then all names below them, from A to Z."""
        found: list[str] = []

        def collect(node: TrieNode) -> None:
            if node.name is not None:
                found.append(node.name)
            for letter in sorted(node.children):
                collect(node.children[letter])

        if (node := self._find(start)) is not None:
            collect(node)
        return found
