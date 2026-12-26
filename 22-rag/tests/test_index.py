from types import SimpleNamespace

import numpy as np
import pytest

from help_desk.embeddings import LetterEmbedder, VoyageEmbedder
from help_desk.errors import IndexMismatchError
from help_desk.index import Changes, VectorIndex
from help_desk.keywords import KeywordSearch
from help_desk.reranking import VoyageReranker, WordReranker, rerank
from help_desk.search import Filters, fuse, search

from .conftest import make_chunk


class CountingEmbedder(LetterEmbedder):
    def __init__(self, name="letters-2048"):
        self.name = name
        self.embedded = []

    def embed_documents(self, texts):
        self.embedded += texts
        return super().embed_documents(texts)


def everything(chunk):
    return True


def test_similar_spelling_gives_similar_vectors():
    embedder = LetterEmbedder()
    refund, refunds, money = embedder.embed_documents(["refund", "refunds", "money back"])
    assert np.linalg.norm(refund) == pytest.approx(1)
    assert refund @ refunds > 0.6
    assert refund @ money < 0.1  # The same meaning, but this simple model doesn't know it
    bangla = embedder.embed_documents(["ডেলিভারি", "ডেলিভারির"])
    assert bangla[0] @ bangla[1] > 0.6


def test_the_search_gives_the_same_order_as_comparing_one_by_one(index):
    question = LetterEmbedder().embed_question("What does delivery outside Dhaka cost?")
    slow = sorted(range(len(index.chunks)), key=lambda n: -sum(float(a) * float(b) for a, b in zip(index.vectors[n], question, strict=True)))
    assert index.nearest(question, 5, everything) == slow[:5]


def test_an_update_embeds_only_new_texts():
    embedder = CountingEmbedder()
    first, second, third = make_chunk("One."), make_chunk("Two."), make_chunk("Three.")
    index, changes = VectorIndex(embedder.name).update([first, second], embedder)
    assert changes == Changes(added=2, reused=0, removed=0)

    embedder.embedded.clear()
    index, changes = index.update([second, third], embedder)
    assert changes == Changes(added=1, reused=1, removed=1)
    assert embedder.embedded == [third.search_text]
    assert np.allclose(index.vectors, embedder.embed_documents([second.search_text, third.search_text]))


def test_a_new_date_needs_no_new_vector():
    embedder = CountingEmbedder()
    index, _ = VectorIndex(embedder.name).update([make_chunk()], embedder)
    index, changes = index.update([make_chunk(updated="2026-12-20")], embedder)
    assert changes.added == 0
    assert index.chunks[0].updated == "2026-12-20"


def test_another_model_makes_all_vectors_new():
    old, _ = VectorIndex("letters-2048").update([make_chunk()], CountingEmbedder())
    _, changes = old.update([make_chunk()], CountingEmbedder("letters-new"))
    assert changes.added == 1


def test_save_and_load(tmp_path, index):
    index.save(tmp_path)
    loaded = VectorIndex.load(tmp_path, LetterEmbedder())
    assert loaded.chunks == index.chunks
    assert np.array_equal(loaded.vectors, index.vectors)
    assert [path.name for path in tmp_path.iterdir()] == ["index.npz"]
    with pytest.raises(IndexMismatchError, match='made with "letters-2048"'):
        VectorIndex.load(tmp_path, CountingEmbedder("letters-new"))


def test_an_empty_index_finds_nothing():
    embedder = LetterEmbedder()
    index, _ = VectorIndex(embedder.name).update([], embedder)
    assert search(index, embedder, WordReranker(index.keywords.rarity), "refund", Filters()) == []


def test_rare_words_and_short_passages_score_higher():
    scores = KeywordSearch(["delivery lamp", "delivery rug", "delivery rug " + "word " * 30]).scores("rug delivery")
    assert scores[1] > scores[2] > scores[0] > 0


def test_fusion_prefers_what_both_lists_like():
    points = fuse([[1, 2, 3], [4, 2, 5]])
    assert list(points)[0] == 2
    assert points[1] == points[4] == 1 / 61


def test_filters_work_before_the_search(index):
    def places(**filters):
        embedder = LetterEmbedder()
        hits = search(index, embedder, WordReranker(index.keywords.rarity), "voucher for unhappy customers", Filters(**filters))
        return [hit.chunk.source for hit in hits]

    assert places(staff=True)[0] == "staff-refunds.en.md"
    assert "staff-refunds.en.md" not in places()
    assert all(source == "warranty.bn.md" for source in places(language="bn", topic="warranty"))


def test_reranking_looks_at_question_and_passage_together():
    lamp, fan = make_chunk("The lamp has a warranty of one year."), make_chunk("The fan has a warranty of two years.")
    hits = rerank(WordReranker(lambda word: 1.0), "fan warranty", [lamp, fan], keep=1)
    assert [hit.chunk for hit in hits] == [fan]
    assert hits[0].score == 1


class FakeVoyage:
    def __init__(self):
        self.calls = []

    def embed(self, texts, model, input_type):
        self.calls.append((len(texts), model, input_type))
        return SimpleNamespace(embeddings=[[1.0, 0.0]] * len(texts))

    def rerank(self, query, documents, model):
        self.calls.append((query, len(documents), model))
        # Like the real service: best first, with the number of each document
        return SimpleNamespace(results=[SimpleNamespace(index=1, relevance_score=0.9), SimpleNamespace(index=0, relevance_score=0.2)])


def test_the_real_embedding_model_is_called_correctly():
    client = FakeVoyage()
    embedder = VoyageEmbedder(client)
    assert embedder.embed_documents(["text"] * 150).shape == (150, 2)
    assert embedder.embed_question("text").shape == (2,)
    assert client.calls == [(100, "voyage-4", "document"), (50, "voyage-4", "document"), (1, "voyage-4", "query")]


def test_the_real_reranker_is_called_correctly():
    client = FakeVoyage()
    assert VoyageReranker(client).scores("question", ["a", "b"]) == [0.2, 0.9]
    assert client.calls == [("question", 2, "rerank-3")]
