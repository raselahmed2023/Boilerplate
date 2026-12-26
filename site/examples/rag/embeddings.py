import numpy as np

# Vectors written by hand, so that you can read them. A real model has about
# 1,000 numbers for each text, and nobody can say what a single one means.
#                          delivery  money  damage
texts = {
    "refund":              [0.0,      1.0,   0.2],
    "money back":          [0.1,      0.9,   0.1],
    "delivery charge":     [0.9,      0.5,   0.0],
    "the courier is late": [1.0,      0.0,   0.1],
    "the lamp is broken":  [0.1,      0.1,   1.0],
}

def similarity(first, second):
    a, b = np.array(texts[first]), np.array(texts[second])
    return a @ b / (np.linalg.norm(a) * np.linalg.norm(b))

print('Most similar to "refund":')
for text in sorted(texts, key=lambda text: similarity("refund", text), reverse=True):
    print(f"  {similarity('refund', text):.2f}  {text}")

# "refund" and "money back" are close, although they share no word.
# A comparison of letters can't see that:
def letter_groups(text):
    return {text[start:start + 3] for start in range(len(text) - 2)}

def shared(first, second):
    return sorted(letter_groups(first) & letter_groups(second)) or "none"

print("\nThe same groups of three letters:")
print("  refund and refunds:   ", shared("refund", "refunds"))
print("  refund and money back:", shared("refund", "money back"))
