"""Finds passages by exact words, with the BM25 formula that search engines use."""

import math
from collections import Counter
from collections.abc import Sequence

import numpy as np

from help_desk.text import topic_words


class KeywordSearch:
    def __init__(self, texts: Sequence[str]) -> None:
        self.counts = [Counter(topic_words(text)) for text in texts]
        self.lengths = np.array([counts.total() for counts in self.counts], dtype=float)
        self.found_in = Counter(word for counts in self.counts for word in counts)

    def rarity(self, word: str) -> float:
        """A word that few passages contain says more than one that is everywhere."""
        found_in = self.found_in[word]
        return math.log(1 + (len(self.counts) - found_in + 0.5) / (found_in + 0.5))

    def scores(self, question: str, k1: float = 1.5, b: float = 0.75) -> np.ndarray:
        """One score for each passage. Rare words count more, and each repetition adds less."""
        total = np.zeros(len(self.counts))
        long = 1 - b + b * self.lengths / max(self.lengths.mean(), 1) if len(self.counts) else total
        for word in set(topic_words(question)):
            count = np.array([counts[word] for counts in self.counts], dtype=float)
            total += self.rarity(word) * count * (k1 + 1) / (count + k1 * long)
        return total
