"""The help desk itself: from a question to an answer with its source."""

from collections.abc import Sequence

from help_desk.answers import Writer
from help_desk.embeddings import Embedder
from help_desk.index import VectorIndex
from help_desk.models import Answer, Hit
from help_desk.reranking import Reranker
from help_desk.rewriting import add_synonyms, join_with_previous, stand_alone, to_bangla
from help_desk.search import Filters, search
from help_desk.text import language_of


class HelpDesk:
    def __init__(self, index: VectorIndex, embedder: Embedder, reranker: Reranker, writer: Writer, client=None) -> None:
        self.index = index
        self.embedder = embedder
        self.reranker = reranker
        self.writer = writer
        self.client = client  # Only for rewriting follow-up questions with Claude

    def clear_question(self, question: str, earlier: Sequence[str]) -> str:
        question = to_bangla(question)
        return stand_alone(self.client, earlier, question) if self.client else join_with_previous(earlier, question)

    def find(self, question: str, staff: bool = False) -> list[Hit]:
        """Retrieval: the passages that may contain the answer."""
        filters = Filters(language=language_of(question), staff=staff)
        return search(self.index, self.embedder, self.reranker, add_synonyms(question), filters)

    def answer(self, question: str, earlier: Sequence[str] = (), staff: bool = False) -> Answer:
        question = self.clear_question(question, earlier)
        hits = self.find(question, staff)
        return self.writer.answer(question, hits)
