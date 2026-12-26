from time import perf_counter
import numpy as np

class VectorIndex:
    """Keeps vectors in a matrix, and the texts in the same order."""

    def __init__(self, size):
        self.vectors = np.empty((0, size), dtype=np.float32)
        self.texts = []

    def add(self, vectors, texts):
        vectors = vectors / np.linalg.norm(vectors, axis=1, keepdims=True)
        self.vectors = np.vstack([self.vectors, vectors.astype(np.float32)])
        self.texts += texts

    def search(self, vector, k=3):
        scores = self.vectors @ (vector / np.linalg.norm(vector)).astype(np.float32)
        best = np.argpartition(-scores, k)[:k]      # The best k, not sorted yet
        best = best[np.argsort(-scores[best])]
        return [(self.texts[n], round(float(scores[n]), 2)) for n in best]

random = np.random.default_rng(seed=7)
vectors = random.normal(size=(20_000, 128))
index = VectorIndex(128)
index.add(vectors, [f"passage {n}" for n in range(len(vectors))])

# A question that is close to passage 1234
question = vectors[1234] + random.normal(scale=0.5, size=128)
started = perf_counter()
print(index.search(question))
print(f"Compared with {len(index.texts):,} vectors in {(perf_counter() - started) * 1000:.1f} ms")
print(f"Memory: {index.vectors.nbytes / 1_000_000:.1f} MB")

# This grows in step with the number of vectors
million = 1_000_000 * 1024 * 4 / 1e9
print(f"A million vectors with 1,024 numbers need about {million:.1f} GB")
