"""The things that move through the program, from a document to an answer."""

from dataclasses import dataclass
from hashlib import sha256


@dataclass(frozen=True, slots=True)
class Document:
    """One file with a policy of the shop."""

    source: str  # The file name, such as returns.en.md
    title: str
    language: str  # "en" or "bn"
    topic: str
    audience: str  # "customers" or "staff"
    updated: str  # Like 2026-12-01
    text: str


@dataclass(frozen=True, slots=True)
class Chunk:
    """A passage that is searched, and given to the language model, as a whole."""

    source: str
    title: str
    heading: str
    text: str
    language: str
    topic: str
    audience: str
    updated: str

    @property
    def place(self) -> str:
        """Where a person finds the passage."""
        return f"{self.source}#{self.heading}"

    @property
    def search_text(self) -> str:
        """The title and the heading say what the passage is about, so they are searched too."""
        return f"{self.title}. {self.heading}. {self.text}"

    @property
    def fingerprint(self) -> str:
        """The same text always has the same fingerprint, and a changed text has another one."""
        return sha256(self.search_text.encode()).hexdigest()


@dataclass(frozen=True, slots=True)
class Hit:
    """A passage that was found, and how well it fits. Compare scores only within one search."""

    chunk: Chunk
    score: float


@dataclass(frozen=True, slots=True)
class Quote:
    """Words from a document that support an answer."""

    text: str
    chunk: Chunk


@dataclass(frozen=True, slots=True)
class Answer:
    text: str
    quotes: tuple[Quote, ...] = ()
    cost: float | None = None  # In US dollars, if the price is known

    @property
    def found(self) -> bool:
        return bool(self.quotes)
