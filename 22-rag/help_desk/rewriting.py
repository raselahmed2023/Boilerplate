"""Changes a question into one that fits the words in the documents."""

from collections.abc import Sequence

from help_desk.claude import ask_claude
from help_desk.text import topic_words, words

# What customers say, and what our documents say
SAME_MEANING = {
    "money back": "refund",
    "reimburse": "refund",
    "guarantee": "warranty",
    "shipping": "delivery",
    "send back": "return",
    "swap": "exchange",
    "cash on delivery": "paying in cash courier",
    "track": "following tracking number",
    "bill": "receipt",
    "গ্যারান্টি": "ওয়ারেন্টি",
    "চার্জ": "খরচ",
    "ক্যাশ অন ডেলিভারি": "নগদ টাকায় দাম কুরিয়ার",
    "পাল্টানো": "বদলানো",
    "বিল": "রসিদ",
}

# Bangla typed with English letters, as in many messages
BANGLISH = {
    "taka": "টাকা", "ferot": "ফেরত", "kobe": "কবে", "pabo": "পাব", "koto": "কত", "din": "দিন", "lage": "লাগে",
    "khoroch": "খরচ", "dhakar": "ঢাকার", "baire": "বাইরে", "bhetore": "ভেতরে", "ponno": "পণ্য", "bhanga": "ভাঙা",
    "rosid": "রসিদ", "hariye": "হারিয়ে", "delivery": "ডেলিভারি", "warranty": "ওয়ারেন্টি", "ki": "কি",
}  # fmt: skip


def to_bangla(question: str) -> str:
    """Writes "taka ferot kobe pabo" with Bangla letters. English questions stay as they are."""
    asked = words(question)
    known = [word for word in asked if word in BANGLISH and word not in ("delivery", "warranty")]
    if len(known) < 2:
        return question
    return " ".join(BANGLISH.get(word, word) for word in asked)


def add_synonyms(question: str) -> str:
    """Adds the words of the documents and keeps the customer's own words."""
    asked = f" {' '.join(words(question))} "
    extra = [ours for theirs, ours in SAME_MEANING.items() if f" {theirs} " in asked]
    return " ".join([question, *extra])


def join_with_previous(earlier: Sequence[str], question: str) -> str:
    """A simple rule for follow-up questions: a very short one gets the question before it."""
    if earlier and len(topic_words(question)) <= 2:
        return f"{earlier[-1]} {question}"
    return question


REWRITE = """You get the earlier questions of a customer and a new question. Write the new question so that somebody \
understands it without the earlier ones. Keep its language and its meaning, and don't answer it. If it is already \
clear, repeat it unchanged. Reply with the question only."""


def stand_alone(client, earlier: Sequence[str], question: str) -> str:
    """Lets Claude do the same. Only needed when there are earlier questions."""
    if not earlier:
        return question
    message = "Earlier questions:\n" + "\n".join(f"- {text}" for text in earlier[-5:]) + f"\n\nNew question: {question}"
    response = ask_claude(client, REWRITE, message, effort="low")
    return "".join(block.text for block in response.content if block.type == "text").strip() or question
