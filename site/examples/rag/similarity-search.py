import numpy as np

passages = [
    "Delivery inside Dhaka costs 70 taka",
    "Return a product within 7 days",
    "The refund arrives within 5 days",
    "A lamp has a warranty of 1 year",
]
words = sorted({word for text in passages for word in text.lower().split()})

def embed(text):
    """Counts the known words and gives the vector the length 1."""
    asked = text.lower().split()
    vector = np.array([asked.count(word) for word in words], dtype=float)
    length = np.linalg.norm(vector)
    return vector / length if length else vector

# One row for each passage
matrix = np.array([embed(text) for text in passages])
print("Shape of the matrix:", matrix.shape)

def search(question, k=2):
    scores = matrix @ embed(question)       # All comparisons in one multiplication
    order = np.argsort(-scores)[:k]         # The numbers of the best k
    print(f"\n{question}")
    for number in order:
        print(f"  {scores[number]:.2f}  {passages[number]}")

search("warranty of a lamp")
search("when can I return a product")

# A search always finds something, even if nothing fits
search("bus to Sylhet at 5")
search("mobile phones")
