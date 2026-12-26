"""Looks again at the best passages, this time at question and passage together."""

from collections.abc import Callable, Sequence
from typing import Protocol

from help_desk.embeddings import letter_groups
from help_desk.models import Chunk, Hit
from help_desk.text import topic_words


class Reranker(Protocol):
    """Gives each passage a score from 0 to 1. Below `enough`, a passage probably doesn't have the answer."""

    enough: float

    def scores(self, question: str, passages: Sequence[str]) -> Sequence[float]: ...


def likeness(first: str, second: str) -> float:
    """How many letter groups two words share: 1 for the same word, 0 for nothing in common."""
    one, two = set(letter_groups(first)), set(letter_groups(second))
    return 2 * len(one & two) / (len(one) + len(two)) if one and two else 0.0


class WordReranker:
    """Checks how much of the question a passage mentions. Rare words count more."""

    enough = 0.3  # Chosen with "evaluate"

    def __init__(self, rarity: Callable[[str], float]) -> None:
        self.rarity = rarity

    def coverage(self, question: str, passage: str) -> float:
        asked, offered = set(topic_words(question)), set(topic_words(passage))
        found = 0.0
        for word in asked:
            best = max((likeness(word, other) for other in offered), default=0.0)
            found += self.rarity(word) * (best if best >= 0.4 else 0.0)
        return found / sum(self.rarity(word) for word in asked) if asked else 0.0

    def scores(self, question: str, passages: Sequence[str]) -> list[float]:
        return [self.coverage(question, passage) for passage in passages]


class VoyageReranker:
    """A real reranking model that knows meaning. Needs VOYAGE_API_KEY and costs money."""

    enough = 0.5  # Only a starting value: measure it with "evaluate" and your own questions

    def __init__(self, client=None, model: str = "rerank-3") -> None:
        if client is None:
            import voyageai  # Installed only by those who use it

            client = voyageai.Client()
        self.client = client
        self.model = model

    def scores(self, question: str, passages: Sequence[str]) -> list[float]:
        result = self.client.rerank(question, list(passages), model=self.model)
        by_number = {item.index: item.relevance_score for item in result.results}
        return [by_number[number] for number in range(len(passages))]


def rerank(reranker: Reranker, question: str, chunks: Sequence[Chunk], keep: int) -> list[Hit]:
    if not chunks:
        return []
    scores = reranker.scores(question, [chunk.search_text for chunk in chunks])
    hits = [Hit(chunk, float(score)) for chunk, score in zip(chunks, scores, strict=True)]
    return sorted(hits, key=lambda hit: hit.score, reverse=True)[:keep]
