"""Turns text into vectors, so that similar texts get similar numbers."""

import math
from collections import Counter
from collections.abc import Iterator, Sequence
from typing import Protocol
from zlib import crc32

import numpy as np

from help_desk.text import topic_words


class Embedder(Protocol):
    """Everything the program needs from an embedding model."""

    name: str

    def embed_documents(self, texts: Sequence[str]) -> np.ndarray: ...

    def embed_question(self, text: str) -> np.ndarray: ...


def letter_groups(text: str) -> Iterator[str]:
    """Yields each word, and its groups of 3 and 4 letters: <refund>, <re, ref, efu, ..."""
    for word in topic_words(text):
        marked = f"<{word}>"
        yield marked
        for size in (3, 4):
            yield from (marked[start : start + size] for start in range(len(marked) - size + 1))


class LetterEmbedder:
    """Compares spelling, not meaning: "refund" is close to "refunds", but not to "money back".

    It needs no download, no key and no internet, which is why this project starts with it.
    """

    name = "letters-2048"
    size = 2048

    def embed_question(self, text: str) -> np.ndarray:
        vector = np.zeros(self.size, dtype=np.float32)
        for group, count in Counter(letter_groups(text)).items():
            vector[crc32(group.encode()) % self.size] += math.sqrt(count)
        length = np.linalg.norm(vector)
        return vector / length if length else vector

    def embed_documents(self, texts: Sequence[str]) -> np.ndarray:
        return np.array([self.embed_question(text) for text in texts], dtype=np.float32).reshape(-1, self.size)


class VoyageEmbedder:
    """A real embedding model that knows meaning in many languages. Needs VOYAGE_API_KEY and costs money."""

    def __init__(self, client=None, model: str = "voyage-4") -> None:
        if client is None:
            import voyageai  # Installed only by those who use it

            client = voyageai.Client()
        self.client = client
        self.model = model
        self.name = model

    def _embed(self, texts: Sequence[str], input_type: str) -> np.ndarray:
        result = self.client.embed(list(texts), model=self.model, input_type=input_type)
        return np.array(result.embeddings, dtype=np.float32)

    def embed_documents(self, texts: Sequence[str]) -> np.ndarray:
        return np.concatenate([self._embed(texts[start : start + 100], "document") for start in range(0, len(texts), 100)])

    def embed_question(self, text: str) -> np.ndarray:
        return self._embed([text], "query")[0]
