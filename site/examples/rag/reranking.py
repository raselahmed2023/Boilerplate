import numpy as np

question = "can i return a lamp without the box"
passages = [
    "return a lamp or a rug or a fan within 7 days",
    "a lamp has a warranty of 1 year",
    "a product without the box can not go back",
    "you can use a lamp without the app",
    "we return your call",
]

# Stage 1: fast. Each text became a vector before anybody asked.
words = sorted({word for text in passages for word in text.split()})
def embed(text):
    vector = np.array([text.split().count(word) for word in words], dtype=float)
    return vector / np.linalg.norm(vector)

matrix = np.array([embed(text) for text in passages])
scores = matrix @ embed(question)
candidates = np.argsort(-scores)[:4]
print("Stage 1, by vectors:")
for n in candidates:
    print(f"  {scores[n]:.2f}  {passages[n]}")

# Stage 2: slower. It reads the question and one passage together, and knows
# which words matter. A real reranker is a neural network that learned this.
IMPORTANT = {"return": 2, "back": 2, "lamp": 1, "box": 3}
SAME = {"return": "back", "back": "return"}
def rerank_score(question, passage):
    offered = set(passage.split())
    asked = [word for word in question.split() if word in IMPORTANT]
    found = sum(IMPORTANT[word] for word in asked if word in offered or SAME.get(word) in offered)
    return found / sum(IMPORTANT[word] for word in asked)

print("\nStage 2, question and passage together:")
for n in sorted(candidates, key=lambda n: -rerank_score(question, passages[n]))[:2]:
    print(f"  {rerank_score(question, passages[n]):.2f}  {passages[n]}")
