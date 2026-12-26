"""Shared helpers. No test uses the internet, a key or a paid service."""

from pathlib import Path
from types import SimpleNamespace

import pytest

from help_desk.answers import QuotingWriter
from help_desk.chunking import split_document
from help_desk.desk import HelpDesk
from help_desk.documents import read_folder
from help_desk.embeddings import LetterEmbedder
from help_desk.index import VectorIndex
from help_desk.models import Chunk
from help_desk.reranking import WordReranker

PROJECT = Path(__file__).parent.parent


def make_chunk(text="Delivery costs ৳70.", heading="Charges", **changes):
    facts = {"source": "test.en.md", "title": "Test", "language": "en", "topic": "delivery", "audience": "customers", "updated": "2026-12-01"}
    return Chunk(**{**facts, "heading": heading, "text": text, **changes})


class FakeClaude:
    """Stands in for the Claude client: it remembers each request and gives the prepared answers."""

    def __init__(self, *responses):
        self.responses = list(responses)
        self.requests = []
        self.beta = SimpleNamespace(messages=SimpleNamespace(create=self.create))

    def create(self, **request):
        self.requests.append(request)
        return self.responses.pop(0)


def claude_says(*blocks, stop_reason="end_turn", model="claude-opus-5-6"):
    """Each block is a text, or a text with the number of the passage that it cites."""
    content = [SimpleNamespace(type="thinking", thinking="")]
    for block in blocks:
        text, cited = block if isinstance(block, tuple) else (block, None)
        citations = [SimpleNamespace(type="search_result_location", cited_text=f"passage {cited}", search_result_index=cited)] if cited is not None else None
        content.append(SimpleNamespace(type="text", text=text, citations=citations))
    return SimpleNamespace(content=content, stop_reason=stop_reason, model=model, usage=SimpleNamespace(input_tokens=1000, output_tokens=200))


@pytest.fixture(scope="session")
def index():
    documents, problems = read_folder(PROJECT / "documents")
    assert problems == []
    chunks = [chunk for document in documents for chunk in split_document(document)]
    embedder = LetterEmbedder()
    return VectorIndex(embedder.name).update(chunks, embedder)[0]


@pytest.fixture
def desk(index):
    reranker = WordReranker(index.keywords.rarity)
    return HelpDesk(index, LetterEmbedder(), reranker, QuotingWriter(reranker.enough))
