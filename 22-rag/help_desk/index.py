"""Keeps the passages with their vectors, on disk and in memory."""

import json
import os
from collections.abc import Callable, Sequence
from dataclasses import asdict, dataclass
from pathlib import Path

import numpy as np

from help_desk.embeddings import Embedder
from help_desk.errors import IndexMismatchError
from help_desk.keywords import KeywordSearch
from help_desk.models import Chunk


@dataclass(frozen=True, slots=True)
class Changes:
    added: int
    reused: int
    removed: int


class VectorIndex:
    def __init__(self, model: str, chunks: Sequence[Chunk] = (), vectors: np.ndarray | None = None) -> None:
        self.model = model
        self.chunks = list(chunks)
        self.vectors = np.zeros((0, 0), dtype=np.float32) if vectors is None else vectors
        self.keywords = KeywordSearch([chunk.search_text for chunk in self.chunks])

    def update(self, chunks: Sequence[Chunk], embedder: Embedder) -> tuple["VectorIndex", Changes]:
        """Makes a new index for these passages. Only texts that are new get a new vector."""
        known = {chunk.fingerprint: vector for chunk, vector in zip(self.chunks, self.vectors, strict=True)}
        if embedder.name != self.model:
            known = {}  # Vectors of two models can't be compared

        missing = {chunk.fingerprint: chunk.search_text for chunk in chunks if chunk.fingerprint not in known}
        if missing:
            known |= zip(missing, embedder.embed_documents(list(missing.values())), strict=True)

        kept = {chunk.fingerprint for chunk in chunks}
        removed = sum(chunk.fingerprint not in kept for chunk in self.chunks)
        vectors = np.array([known[chunk.fingerprint] for chunk in chunks], dtype=np.float32) if chunks else None
        return VectorIndex(embedder.name, chunks, vectors), Changes(len(missing), len(kept) - len(missing), removed)

    def rank(self, scores: np.ndarray, count: int, allowed: Callable[[Chunk], bool]) -> list[int]:
        """The numbers of the best allowed passages, best first. A passage with score 0 has nothing in common."""
        order = np.argsort(-scores, kind="stable")
        return [int(n) for n in order if scores[n] > 0 and allowed(self.chunks[n])][:count]

    def nearest(self, question: np.ndarray, count: int, allowed: Callable[[Chunk], bool]) -> list[int]:
        """All vectors have length 1, so this one multiplication gives the cosine similarity to each passage."""
        if not self.chunks:
            return []
        return self.rank(self.vectors @ question, count, allowed)

    def save(self, folder: Path) -> None:
        """Writes one new file and then swaps it in, so that nobody ever reads half an index."""
        folder.mkdir(parents=True, exist_ok=True)
        facts = {"model": self.model, "chunks": [asdict(chunk) for chunk in self.chunks]}
        temporary = folder / "index.tmp.npz"
        np.savez_compressed(temporary, vectors=self.vectors, facts=np.array(json.dumps(facts, ensure_ascii=False)))
        os.replace(temporary, folder / "index.npz")

    @classmethod
    def load(cls, folder: Path, embedder: Embedder) -> "VectorIndex":
        path = folder / "index.npz"
        if not path.exists():
            raise IndexMismatchError('There is no index yet. Run "python -m help_desk index" first.')
        with np.load(path, allow_pickle=False) as file:
            facts = json.loads(str(file["facts"]))
            vectors = file["vectors"]
        if facts["model"] != embedder.name:
            raise IndexMismatchError(f'The index was made with "{facts["model"]}", not with "{embedder.name}". Run "index" again.')
        return cls(facts["model"], [Chunk(**chunk) for chunk in facts["chunks"]], vectors)
