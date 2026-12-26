"""Finds the passages that may answer a question."""

from collections.abc import Sequence
from dataclasses import dataclass

from help_desk.embeddings import Embedder
from help_desk.index import VectorIndex
from help_desk.models import Chunk, Hit
from help_desk.reranking import Reranker, rerank

CANDIDATES = 10
MODES = ("keywords", "vectors", "hybrid", "reranked")


@dataclass(frozen=True, slots=True)
class Filters:
    """Which passages may be found at all. Staff may read everything, customers only their own documents."""

    language: str | None = None
    topic: str | None = None
    staff: bool = False

    def allow(self, chunk: Chunk) -> bool:
        return (
            (self.staff or chunk.audience == "customers")
            and self.language in (None, chunk.language)
            and self.topic in (None, chunk.topic)
        )


def fuse(rankings: Sequence[Sequence[int]], k: int = 60) -> dict[int, float]:
    """Reciprocal rank fusion: a high place in any list gives points, and points from several lists add up."""
    points: dict[int, float] = {}
    for ranking in rankings:
        for place, number in enumerate(ranking, start=1):
            points[number] = points.get(number, 0.0) + 1 / (k + place)
    return dict(sorted(points.items(), key=lambda item: item[1], reverse=True))


def search(
    index: VectorIndex, embedder: Embedder, reranker: Reranker, question: str, filters: Filters, mode: str = "reranked", keep: int = 3
) -> list[Hit]:
    """Collects candidates in one or two ways, and keeps the best few."""
    rankings = []
    if mode != "keywords":
        rankings.append(index.nearest(embedder.embed_question(question), CANDIDATES, filters.allow))
    if mode != "vectors":
        rankings.append(index.rank(index.keywords.scores(question), CANDIDATES, filters.allow))

    points = fuse(rankings)
    if mode == "reranked":
        return rerank(reranker, question, [index.chunks[number] for number in points], keep)
    return [Hit(index.chunks[number], score) for number, score in points.items()][:keep]
