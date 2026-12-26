"""Splits English and Bangla text into words and sentences."""

import re
import unicodedata

# \w alone cuts Bangla words into pieces, because vowel signs such as া are not letters for Python.
WORD = re.compile(r"[\w\u0980-\u09ef]+")
SENTENCE_END = re.compile(r"(?<=[.!?।])\s+")
# Bangla digits become ordinary ones. Two invisible characters, which many keyboards put into words like র‍্যাক, are left out.
UNIFORM = str.maketrans("০১২৩৪৫৬৭৮৯", "0123456789", "\u200c\u200d")

# Words that appear everywhere and say nothing about the topic.
COMMON_WORDS = frozenset(
    "a about an and are as at be been by can could do does for from get got had has have how i if in is it me "
    "much many my need no not now of on or our please should so that the their them then there they this to us "
    "want was we what when where which who will with would you your "
    "অথবা আপনার আপনাদের আপনি আমরা আমাদের আমার আমি আর এই এখন এটি এবং ও কখন করব করা করি করে করতে কি কী কীভাবে কে "
    "কেন কোথায় কোন গেছে চাই জন্য তা থেকে না নেই পর্যন্ত পাই পাব বা যদি যে সে হবে হয় হলে".split()
)


def normalize(text: str) -> str:
    """Gives letters that look the same the same codes, and tidies the line endings."""
    return unicodedata.normalize("NFC", text).replace("\r\n", "\n").strip()


def words(text: str) -> list[str]:
    """Lower-case words with ordinary digits, so that ৭ and 7 are the same."""
    return WORD.findall(normalize(text).translate(UNIFORM).casefold())


def topic_words(text: str) -> list[str]:
    return [word for word in words(text) if word not in COMMON_WORDS]


def sentences(text: str) -> list[str]:
    return [part.strip() for line in text.splitlines() for part in SENTENCE_END.split(line) if part.strip()]


def language_of(text: str) -> str:
    """Bangla if at least half of the letters are Bangla, otherwise English."""
    letters = [letter for letter in text if letter.isalpha()]
    bangla = sum("\u0980" <= letter <= "\u09ff" for letter in letters)
    return "bn" if letters and bangla * 2 >= len(letters) else "en"
