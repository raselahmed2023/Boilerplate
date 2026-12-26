# For each question: the right passage, and what two searches found
tests = [
    ("What does delivery cost?",    "charges",  ["charges", "times", "refunds"], ["times", "charges", "refunds"]),
    ("When do I get my money back", "refunds",  ["returns", "refunds", "claims"], ["claims", "times", "returns"]),
    ("I lost my receipt",           "receipt",  ["claims", "charges", "receipt"], ["receipt", "claims", "times"]),
    ("Lamp stopped working",        "coverage", ["claims", "charges", "times"],  ["coverage", "claims", "times"]),
]

def recall_at(k, found_lists):
    return sum(right in found[:k] for (_, right, *_), found in zip(tests, found_lists)) / len(tests)

def mean_reciprocal_rank(found_lists):
    points = 0
    for (_, right, *_), found in zip(tests, found_lists):
        if right in found:
            points += 1 / (found.index(right) + 1)
    return points / len(tests)

searches = {"search A": [test[2] for test in tests], "search B": [test[3] for test in tests]}

print("            recall@1  recall@3   MRR")
for name, found_lists in searches.items():
    print(f"{name:<12}{recall_at(1, found_lists):>8.0%}{recall_at(3, found_lists):>10.0%}{mean_reciprocal_rank(found_lists):>6.2f}")

# Both find 3 of 4, but B puts the right passage higher.
# The questions that failed tell you what to repair:
for name, found_lists in searches.items():
    for (question, right, *_), found in zip(tests, found_lists):
        if right not in found:
            print(f"{name} misses: {question!r}, expected {right!r}, found {found}")
