"""Two small guards against text that tries to give orders to the language model."""

import re

SHOP_HOSTS = {"shop.example.com"}

# Finds only clumsy attempts. What limits the damage is that the model can do nothing but write text.
ORDERS = re.compile(
    r"(ignore|forget|disregard)\b.{0,40}\b(instructions?|rules|prompt)"
    r"|\b(system prompt|you are now)\b"
    r"|(আগের|সব|ওপরের).{0,20}(নির্দেশ|নিয়ম).{0,20}(ভুলে|উপেক্ষা|বাদ)",
    re.IGNORECASE,
)
# Every address with //, such as https://example.net/a or //example.net/photo.png
LINK = re.compile(r"(?:\w+:)?//([^/\s)\]>\"']+)[^\s)\]>\"']*")


def suspicious_lines(text: str) -> list[str]:
    """Lines that a person should read before the document is used."""
    return [line.strip() for line in text.splitlines() if ORDERS.search(line)]


def remove_foreign_links(answer: str) -> str:
    """Keeps links to the shop only. A link to somewhere else could carry data away."""
    return LINK.sub(lambda link: link[0] if link[1].casefold() in SHOP_HOSTS else "[link removed]", answer)
