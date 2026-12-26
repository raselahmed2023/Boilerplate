"""Cuts documents into passages that are small enough to be found and quoted."""

from collections.abc import Iterator

from help_desk.models import Chunk, Document
from help_desk.text import sentences, words

MAX_WORDS = 60


def split_sections(text: str) -> Iterator[tuple[str, str]]:
    """Yields each heading that starts with ## together with the text below it."""
    for section in text.split("\n## ")[1:]:
        heading, _, body = section.partition("\n")
        yield heading.strip(), body.strip()


def split_long(text: str, max_words: int = MAX_WORDS) -> Iterator[str]:
    """Yields passages of whole sentences. Each one repeats the last sentence of the one before."""
    passage: list[str] = []
    for sentence in sentences(text):
        if passage and len(words(" ".join([*passage, sentence]))) > max_words:
            yield " ".join(passage)
            passage = passage[-1:]
        passage.append(sentence)
    if passage:
        yield " ".join(passage)


def split_document(document: Document, max_words: int = MAX_WORDS) -> list[Chunk]:
    return [
        Chunk(document.source, document.title, heading, text, document.language, document.topic, document.audience, document.updated)
        for heading, body in split_sections(document.text)
        for text in split_long(body, max_words)
    ]
