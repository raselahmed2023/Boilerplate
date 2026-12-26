"""Reads the files in measures/ and queries/ as text, so that the tests can look inside them."""
import re
from pathlib import Path

PROJECT = Path(__file__).parent.parent
MEASURE_FILES = ["01-basics", "02-calculate", "03-time", "04-context"]


def read(path: str) -> str:
    return (PROJECT / path).read_text(encoding="utf-8")


def without_comments(text: str) -> str:
    return re.sub(r"^\s*//.*\n?", "", text, flags=re.M)


def one_line(text: str) -> str:
    return " ".join(text.split())


def measures() -> dict[str, str]:
    """The name and the formula of every measure: a formula ends at an empty line."""
    found = {}
    for name in MEASURE_FILES:
        for block in without_comments(read(f"measures/{name}.dax")).split("\n\n"):
            if block.strip():
                measure, formula = block.split("=", 1)
                found[measure.strip()] = one_line(formula)
    return found
