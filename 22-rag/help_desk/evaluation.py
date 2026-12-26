"""Measures how good the search and the answers are, with questions whose answers are known."""

import json
from collections.abc import Callable, Sequence
from dataclasses import dataclass
from pathlib import Path

from help_desk.desk import HelpDesk
from help_desk.models import Answer, Hit
from help_desk.text import normalize, words


@dataclass(frozen=True, slots=True)
class Question:
    text: str
    place: str | None  # Where the answer is, or None if the documents don't have it
    facts: tuple[str, ...] = ()  # What the answer must mention


@dataclass(frozen=True, slots=True)
class SearchScore:
    recall: float  # In how many cases the right passage was among those found
    mrr: float  # 1 if it was always first, 0.5 if always second
    missed: tuple[str, ...]


def load_questions(path: Path) -> list[Question]:
    return [Question(item["question"], item["place"], tuple(item.get("facts", ()))) for item in json.loads(path.read_text(encoding="utf-8"))]


def score_search(find: Callable[[str], Sequence[Hit]], questions: Sequence[Question]) -> SearchScore:
    asked = [question for question in questions if question.place]
    points, missed = 0.0, []
    for question in asked:
        places = [hit.chunk.place for hit in find(question.text)]
        if question.place in places:
            points += 1 / (places.index(question.place) + 1)
        else:
            missed.append(question.text)
    return SearchScore(1 - len(missed) / len(asked), points / len(asked), tuple(missed))


def problems_of(answer: Answer, question: Question) -> list[str]:
    """Checks that need no language model, so they can run after every change."""
    if question.place is None:
        return ["should have said that it doesn't know"] if answer.found else []
    if not answer.found:
        return ["found nothing"]

    problems = []
    if question.place not in [quote.chunk.place for quote in answer.quotes]:
        problems.append(f"names another source: {answer.quotes[0].chunk.place}")
    said = f" {' '.join(words(answer.text))} "
    problems += [f"doesn't mention {fact}" for fact in question.facts if f" {' '.join(words(fact))} " not in said]
    problems += ["quotes words that aren't in the document" for quote in answer.quotes if normalize(quote.text) not in quote.chunk.text]
    return problems


def check_answers(desk: HelpDesk, questions: Sequence[Question]) -> dict[str, list[str]]:
    """The questions with a problem, and what is wrong with each answer."""
    results = {question.text: problems_of(desk.answer(question.text), question) for question in questions}
    return {text: problems for text, problems in results.items() if problems}
