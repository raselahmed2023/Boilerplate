import math
from collections import Counter

passages = [
    "Error E14 means that the lamp is too hot",
    "The lamp switches off by itself when it gets warm",
    "Error E41 means that the battery is empty",
    "Fans have a warranty of one year",
]
question = "What does E14 mean"
# A search by meaning could give this order: for it, E14 and E41 are nearly the same
by_meaning = [2, 0, 1, 3]

texts = [Counter(text.lower().split()) for text in passages]
average = sum(text.total() for text in texts) / len(texts)

def bm25(question, text, k1=1.5, b=0.75):
    score = 0.0
    for word in question.lower().split():
        found_in = sum(word in other for other in texts)
        rarity = math.log(1 + (len(texts) - found_in + 0.5) / (found_in + 0.5))
        count = text[word]
        score += rarity * count * (k1 + 1) / (count + k1 * (1 - b + b * text.total() / average))
    return score

scores = [bm25(question, text) for text in texts]
by_words = [n for n in sorted(range(len(texts)), key=lambda n: -scores[n]) if scores[n] > 0]
print("Keyword scores:", [round(score, 2) for score in scores])

def fuse(*rankings, k=60):
    points = Counter()
    for ranking in rankings:
        for place, number in enumerate(ranking, start=1):
            points[number] += 1 / (k + place)
    return points.most_common()

print("By meaning:", by_meaning)
print("By words:  ", by_words)
print("Together:")
for number, points in fuse(by_meaning, by_words):
    print(f"  {points:.4f}  {passages[number]}")
