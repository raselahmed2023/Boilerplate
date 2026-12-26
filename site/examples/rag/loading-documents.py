import re
import unicodedata
from html.parser import HTMLParser

class PageText(HTMLParser):
    """Collects the text of a web page, but not its menu, scripts and footer."""
    SKIP = {"nav", "script", "style", "footer"}

    def __init__(self):
        super().__init__()
        self.skipping = 0
        self.lines = []

    def handle_starttag(self, tag, attrs):
        self.skipping += tag in self.SKIP
        if tag == "h2":
            self.lines.append("\n##")

    def handle_endtag(self, tag):
        self.skipping -= tag in self.SKIP

    def handle_data(self, data):
        if data.strip() and not self.skipping:
            self.lines.append(re.sub(r"\s+", " ", data.strip()))

page = """<html><nav>Home | Cart | Login</nav>
<h2>Refunds</h2><p>You get a refund   within
5 working days.</p><script>track()</script><footer>© 2026</footer></html>"""
reader = PageText()
reader.feed(page)
print(" ".join(reader.lines).strip())

# The same Bangla letter, stored in two ways
one, two = "সম\u09df", "সম\u09af\u09bc"
print("\nThey look the same:", one, two)
print("Equal?             ", one == two)
print("After normalizing: ", unicodedata.normalize("NFC", one) == unicodedata.normalize("NFC", two))

# An almost empty result means that something went wrong
for name, text in {"returns.html": " ".join(reader.lines), "scan.pdf": "\x0c "}.items():
    letters = sum(letter.isalpha() for letter in text)
    print(f"{name}: {letters} letters", "" if letters > 20 else "-> probably a scan, needs OCR")
