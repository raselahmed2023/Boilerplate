"""Lets Claude judge whether an answer says only what its passages say."""

import json
from collections.abc import Sequence

from help_desk.claude import ask_claude
from help_desk.errors import AnswerError
from help_desk.models import Hit

JUDGE = """You check answers of a shop's help desk. You get a question, the passages from the shop's documents and \
the answer. Go through the answer fact by fact.

- unsupported: list every fact in the answer that the passages don't say. Different words with the same meaning are fine.
- answers_question: false if the answer talks about something else. Saying honestly that the documents don't \
contain the answer counts as true if that is so."""

VERDICT = {
    "type": "object",
    "properties": {
        "unsupported": {"type": "array", "items": {"type": "string"}},
        "answers_question": {"type": "boolean"},
    },
    "required": ["unsupported", "answers_question"],
    "additionalProperties": False,
}


def judge(client, question: str, hits: Sequence[Hit], answer: str) -> dict:
    """Returns {"unsupported": [...], "answers_question": True}. Costs one request."""
    case = {"question": question, "passages": [hit.chunk.text for hit in hits], "answer": answer}
    response = ask_claude(client, JUDGE, json.dumps(case, ensure_ascii=False), schema=VERDICT)
    text = "".join(block.text for block in response.content if block.type == "text")
    try:
        verdict = json.loads(text)
        return {"unsupported": list(verdict["unsupported"]), "answers_question": bool(verdict["answers_question"])}
    except (ValueError, KeyError, TypeError) as error:
        raise AnswerError("The judge gave no usable verdict.") from error
