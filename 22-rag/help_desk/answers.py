"""Two ways to answer from the passages: quote the best one, or let Claude write."""

from collections.abc import Sequence
from typing import Protocol

from help_desk.claude import ask_claude, cost_of
from help_desk.models import Answer, Hit, Quote
from help_desk.prompt import NOT_FOUND, RULES, as_blocks
from help_desk.safety import remove_foreign_links
from help_desk.text import language_of


class Writer(Protocol):
    def answer(self, question: str, hits: Sequence[Hit]) -> Answer: ...


class QuotingWriter:
    """Shows the best passages word for word. Free, works without internet and can't invent anything."""

    def __init__(self, enough: float) -> None:
        self.enough = enough  # Below this score, the best passage is probably about something else

    def answer(self, question: str, hits: Sequence[Hit]) -> Answer:
        if not hits or hits[0].score < self.enough:
            return Answer(NOT_FOUND[language_of(question)])
        best = [hit.chunk for hit in hits[:2] if hit.score >= hits[0].score * 0.9]  # Two, if they fit equally well
        text = "\n\n".join(f"{chunk.text} [{number}]" for number, chunk in enumerate(best, start=1))
        return Answer(text, tuple(Quote(chunk.text, chunk) for chunk in best))


def read_citations(response, hits: Sequence[Hit]) -> tuple[str, list[Quote]]:
    """Puts a number like [1] after each cited part, and collects the quotes behind the numbers."""
    text, quotes = "", []
    for block in response.content:
        if block.type != "text":
            continue
        text += block.text
        for citation in block.citations or []:
            quote = Quote(citation.cited_text, hits[citation.search_result_index].chunk)
            if quote not in quotes:
                quotes.append(quote)
            text += f" [{quotes.index(quote) + 1}]"
    return text.strip(), quotes


class ClaudeWriter:
    """Claude writes a short answer and cites the passages that it used."""

    def __init__(self, client) -> None:
        self.client = client

    def answer(self, question: str, hits: Sequence[Hit]) -> Answer:
        if not hits:
            return Answer(NOT_FOUND[language_of(question)])
        response = ask_claude(self.client, RULES, as_blocks(question, hits))
        text, quotes = read_citations(response, hits)
        if not quotes:  # An answer without a source is not shown to a customer
            text = NOT_FOUND[language_of(question)]
        return Answer(remove_foreign_links(text), tuple(quotes), cost_of(response))
