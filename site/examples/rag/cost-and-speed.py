from functools import lru_cache

# US dollars for a million tokens, claude-opus-5-6, December 2026
SENT, WRITTEN, FROM_CACHE = 4.00, 20.00, 0.20

def cost(sent, written, from_cache=0):
    return (sent * SENT + written * WRITTEN + from_cache * FROM_CACHE) / 1_000_000

RULES, PASSAGE, QUESTION, ANSWER = 200, 150, 20, 150
print("Passages  one answer  10,000 answers")
for count in (3, 10, 30):
    one = cost(RULES + count * PASSAGE + QUESTION, ANSWER)
    print(f"{count:>8}  ${one:.4f}     ${one * 10_000:>6.2f}")

# No search at all: 40 pages in every prompt, about 30,000 tokens
print(f"\nAll 40 pages, no cache:   ${cost(30_000 + QUESTION, ANSWER):.4f}")
print(f"All 40 pages, from cache: ${cost(QUESTION, ANSWER, from_cache=30_000):.4f}")

# Many customers ask the same. A saved answer costs nothing.
requests = 0

@lru_cache(maxsize=1000)
def answer(question):
    global requests
    requests += 1
    return f"(the answer to: {question})"

def clean(question):
    return " ".join(question.lower().strip(" ?!.").split())

for question in ["Delivery charge?", "delivery charge", "  Delivery  charge ?", "Return a lamp?"]:
    answer(clean(question))
print(f"\n4 questions, {requests} requests")
answer.cache_clear()  # After every change of the documents
