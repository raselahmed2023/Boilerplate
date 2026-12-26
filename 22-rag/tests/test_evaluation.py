import pytest

from help_desk.cli import main
from help_desk.evaluation import Question, check_answers, load_questions, problems_of, score_search
from help_desk.models import Answer, Hit, Quote
from help_desk.search import MODES, Filters, search
from help_desk.text import language_of

from .conftest import PROJECT, FakeClaude, claude_says, make_chunk

QUESTIONS = load_questions(PROJECT / "evaluation" / "questions.json")
NEW_QUESTIONS = load_questions(PROJECT / "evaluation" / "new-questions.json")


def test_every_expected_place_exists(index):
    places = {chunk.place for chunk in index.chunks}
    assert {question.place for question in QUESTIONS + NEW_QUESTIONS if question.place} <= places


def test_recall_and_mrr():
    a, b = Hit(make_chunk(heading="A"), 1), Hit(make_chunk(heading="B"), 1)
    questions = [Question("first", "test.en.md#A"), Question("second", "test.en.md#B"), Question("missing", "test.en.md#C"), Question("unknown", None)]
    score = score_search(lambda text: [a, b], questions)
    assert score.recall == pytest.approx(2 / 3)
    assert score.mrr == pytest.approx((1 + 1 / 2 + 0) / 3)
    assert score.missed == ("missing",)


@pytest.mark.parametrize(("mode", "recall"), [("keywords", 0.80), ("vectors", 0.90), ("hybrid", 0.90), ("reranked", 0.85)])
def test_the_search_does_not_get_worse(desk, mode, recall):
    assert mode in MODES
    score = score_search(lambda text: search(desk.index, desk.embedder, desk.reranker, text, Filters(language=language_of(text)), mode), QUESTIONS)
    assert score.recall >= recall


def test_rewriting_finds_more(desk):
    for questions, recall in ((QUESTIONS, 0.95), (NEW_QUESTIONS, 1.0)):
        assert score_search(lambda text: desk.find(desk.clear_question(text, ())), questions).recall >= recall


def test_the_answers_do_not_get_worse(desk):
    assert len(check_answers(desk, QUESTIONS)) <= 2


def test_each_problem_of_an_answer_is_named():
    chunk = make_chunk("Delivery costs ৳70.")
    question = Question("What does it cost?", "test.en.md#Charges", ("৳70",))
    assert problems_of(Answer("It costs ৳70.", (Quote("costs ৳70", chunk),)), question) == []
    assert problems_of(Answer("It costs ৳170.", (Quote("costs ৳70", chunk),)), question) == ["doesn't mention ৳70"]
    assert problems_of(Answer("It costs ৳70.", (Quote("free of charge", chunk),)), question) == ["quotes words that aren't in the document"]
    assert problems_of(Answer("It costs ৳70.", (Quote("Delivery", make_chunk("Delivery", heading="Time")),)), question) == ["names another source: test.en.md#Time"]
    assert problems_of(Answer("Not found."), question) == ["found nothing"]
    assert problems_of(Answer("It costs ৳70.", (Quote("costs ৳70", chunk),)), Question("Other", None)) == ["should have said that it doesn't know"]


@pytest.fixture
def run(tmp_path, capsys, monkeypatch):
    monkeypatch.delenv("ANTHROPIC_API_KEY", raising=False)

    def run_command(*arguments):
        code = main(["--index", str(tmp_path / "index"), *arguments])
        return code, *capsys.readouterr()

    return run_command


def test_the_commands(run, monkeypatch):
    code, _, errors = run("ask", "Refund?")
    assert code == 1 and "There is no index yet" in errors

    assert run("index")[1] == "7 documents, 35 passages: 35 new, 0 unchanged, 0 removed.\n"
    assert run("index")[1] == "7 documents, 35 passages: 0 new, 35 unchanged, 0 removed.\n"

    output = run("ask", "taka ferot kobe pabo?")[1]
    assert "৫ কর্মদিবসের মধ্যে" in output
    assert "[1] পণ্য ফেরত > টাকা ফেরত (returns.bn.md, updated 2026-12-01)" in output

    assert "delivery.en.md#Delivery charges" in run("search", "delivery cost", "--mode", "keywords")[1]
    assert '<passage number="1" source="returns.en.md#Refunds"' in run("prompt", "When do I get my refund?")[1]
    assert "Answers: 24 of 26" in run("evaluate")[1]

    typed = iter(["What does delivery inside Dhaka cost?", "And outside?", ""])
    monkeypatch.setattr("builtins.input", lambda prompt: next(typed))
    assert run("chat")[1].count("৳130") == 2


def test_voyage_without_a_key_is_explained(run, monkeypatch):
    monkeypatch.delenv("VOYAGE_API_KEY", raising=False)
    code, _, errors = run("--embedder", "voyage", "index")
    assert code == 1 and "VOYAGE_API_KEY" in errors


def test_a_chat_can_be_ended_with_the_keyboard(run, monkeypatch):
    def interrupt(prompt):
        raise KeyboardInterrupt

    run("index")
    monkeypatch.setattr("builtins.input", interrupt)
    assert run("chat")[0] == 0


def test_the_judge_gets_the_question_that_was_answered(run, monkeypatch):
    client = FakeClaude(*[claude_says('{"unsupported": [], "answers_question": true}')] * len(QUESTIONS))
    monkeypatch.setattr("help_desk.cli.make_client", lambda: client)
    run("index")
    assert "The judge objects" not in run("evaluate", "--judge")[1]
    assert len(client.requests) == 26
    assert any("টাকা ফেরত কবে পাব" in request["messages"][0]["content"] for request in client.requests)
