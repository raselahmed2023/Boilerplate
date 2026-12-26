"""Reads the shop's documents and what is written about them in the first lines."""

from pathlib import Path

from help_desk.errors import DocumentError
from help_desk.models import Document
from help_desk.safety import suspicious_lines
from help_desk.text import normalize

ALLOWED = {
    "language": {"en", "bn"},
    "topic": {"delivery", "returns", "warranty"},
    "audience": {"customers", "staff"},
}


def read_document(path: Path) -> Document:
    """Reads a Markdown file that starts with facts between two lines of ---."""
    try:
        content = normalize(path.read_text(encoding="utf-8-sig"))
    except UnicodeDecodeError as error:
        raise DocumentError(f"{path.name} is not a text file in UTF-8.") from error

    start, facts_text, text = (content.split("---\n", 2) + ["", ""])[:3]
    facts = {} if start else dict(line.split(": ", 1) for line in facts_text.splitlines() if ": " in line)
    missing = {"title", "updated", *ALLOWED} - facts.keys()
    if missing:
        raise DocumentError(f"{path.name} needs these facts at the top: {', '.join(sorted(missing))}.")
    for name, values in ALLOWED.items():
        if facts[name] not in values:
            raise DocumentError(f"{path.name}: {name} must be one of {', '.join(sorted(values))}.")

    if lines := suspicious_lines(text):
        raise DocumentError(f'{path.name} seems to give orders to an AI: "{lines[0]}"')
    return Document(path.name, facts["title"], facts["language"], facts["topic"], facts["audience"], facts["updated"], text.strip())


def read_folder(folder: Path) -> tuple[list[Document], list[str]]:
    """Returns the documents that can be used, and the problems of the others."""
    if not folder.is_dir():  # Otherwise a typing mistake would empty the index
        raise DocumentError(f"There is no folder {folder}.")
    documents, problems = [], []
    for path in sorted(folder.glob("*.md")):
        try:
            documents.append(read_document(path))
        except DocumentError as error:
            problems.append(str(error))
    return documents, problems
