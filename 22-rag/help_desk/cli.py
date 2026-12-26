"""The commands of the help desk."""

import argparse
import os
import sys
from collections.abc import Sequence
from importlib.util import find_spec
from pathlib import Path

from help_desk.answers import ClaudeWriter, QuotingWriter
from help_desk.chunking import split_document
from help_desk.claude import make_client
from help_desk.desk import HelpDesk
from help_desk.documents import read_folder
from help_desk.embeddings import Embedder, LetterEmbedder, VoyageEmbedder
from help_desk.errors import HelpDeskError
from help_desk.evaluation import check_answers, load_questions, score_search
from help_desk.index import VectorIndex
from help_desk.judging import judge
from help_desk.models import Answer
from help_desk.prompt import as_text
from help_desk.reranking import Reranker, VoyageReranker, WordReranker
from help_desk.search import MODES, Filters, search
from help_desk.text import language_of

PROJECT = Path(__file__).parent.parent


def make_embedder(args: argparse.Namespace) -> Embedder:
    if args.embedder == "letters":
        return LetterEmbedder()
    if not os.environ.get("VOYAGE_API_KEY") or find_spec("voyageai") is None:
        raise HelpDeskError("The embedder voyage needs the package voyageai and a key in VOYAGE_API_KEY. See the README.")
    return VoyageEmbedder()


def make_reranker(args: argparse.Namespace, index: VectorIndex) -> Reranker:
    return VoyageReranker() if args.embedder == "voyage" else WordReranker(index.keywords.rarity)


def make_desk(args: argparse.Namespace, answers: str) -> HelpDesk:
    embedder = make_embedder(args)
    index = VectorIndex.load(args.index, embedder)
    if answers == "auto":
        answers = "claude" if os.environ.get("ANTHROPIC_API_KEY") else "quotes"
    client = make_client() if answers == "claude" else None
    reranker = make_reranker(args, index)
    writer = ClaudeWriter(client) if client else QuotingWriter(reranker.enough)
    return HelpDesk(index, embedder, reranker, writer, client)


def show_answer(answer: Answer) -> str:
    lines = [answer.text]
    if answer.quotes:
        lines.append("")
    for number, quote in enumerate(answer.quotes, start=1):
        lines.append(f"[{number}] {quote.chunk.title} > {quote.chunk.heading} ({quote.chunk.source}, updated {quote.chunk.updated})")
    if answer.cost is not None:
        lines.append(f"This answer cost ${answer.cost:.4f}.")
    return "\n".join(lines)


def build_index(args: argparse.Namespace) -> str:
    embedder = make_embedder(args)
    documents, problems = read_folder(args.documents)
    for problem in problems:
        print(f"Left out: {problem}", file=sys.stderr)

    try:
        old = VectorIndex.load(args.index, embedder)
    except HelpDeskError:
        old = VectorIndex(embedder.name)
    chunks = [chunk for document in documents for chunk in split_document(document)]
    index, changes = old.update(chunks, embedder)
    index.save(args.index)
    return f"{len(documents)} documents, {len(chunks)} passages: {changes.added} new, {changes.reused} unchanged, {changes.removed} removed."


def show_search(args: argparse.Namespace) -> str:
    embedder = make_embedder(args)
    index = VectorIndex.load(args.index, embedder)
    filters = Filters(language=args.language or language_of(args.question), topic=args.topic, staff=args.staff)
    hits = search(index, embedder, make_reranker(args, index), args.question, filters, args.mode)
    return "\n".join(f"{hit.score:.3f}  {hit.chunk.place}" for hit in hits) or "Nothing found."


def ask(args: argparse.Namespace) -> str:
    return show_answer(make_desk(args, args.answers).answer(args.question, staff=args.staff))


def show_prompt(args: argparse.Namespace) -> str:
    return as_text(args.question, make_desk(args, "quotes").find(args.question, args.staff))


def chat(args: argparse.Namespace) -> str:
    desk = make_desk(args, args.answers)
    earlier: list[str] = []
    print("Ask a question, or press Enter to stop.")
    while question := input("> ").strip():
        print(show_answer(desk.answer(question, earlier, args.staff)))
        earlier.append(question)
    return "Goodbye."


def evaluate(args: argparse.Namespace) -> str:
    questions = load_questions(args.questions)
    desk = make_desk(args, args.answers)

    def plain(mode: str):
        return lambda text: search(desk.index, desk.embedder, desk.reranker, text, Filters(language=language_of(text)), mode)

    lines = ["Search               found   MRR"]
    for mode in MODES:
        score = score_search(plain(mode), questions)
        lines.append(f"{mode:<19} {score.recall:>6.0%}  {score.mrr:.2f}")
    score = score_search(lambda text: desk.find(desk.clear_question(text, ())), questions)
    lines.append(f"{'with rewriting':<19} {score.recall:>6.0%}  {score.mrr:.2f}")
    lines += [f"  not found: {text}" for text in score.missed]

    wrong = check_answers(desk, questions)
    lines.append(f"\nAnswers: {len(questions) - len(wrong)} of {len(questions)} pass every check")
    lines += [f"  {text}\n    {', '.join(problems)}" for text, problems in wrong.items()]

    if args.judge:
        client = desk.client or make_client()
        for question in questions:
            text = desk.clear_question(question.text, ())
            hits = desk.find(text)
            verdict = judge(client, text, hits, desk.writer.answer(text, hits).text)
            if verdict["unsupported"] or not verdict["answers_question"]:
                lines.append(f"  The judge objects: {question.text}\n    {verdict}")
    return "\n".join(lines)


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(prog="help_desk", description="Answers questions from the shop's documents.")
    parser.add_argument("--documents", type=Path, default=PROJECT / "documents", help="the folder with the documents")
    parser.add_argument("--index", type=Path, default=PROJECT / "index", help="the folder for the finished index")
    parser.add_argument("--embedder", choices=["letters", "voyage"], default="letters", help="voyage needs VOYAGE_API_KEY and costs money")
    commands = parser.add_subparsers(title="commands", required=True)

    def add(name: str, run, help: str, question: bool = True) -> argparse.ArgumentParser:
        command = commands.add_parser(name, help=help)
        command.set_defaults(run=run, staff=False)
        if question:
            command.add_argument("question")
        return command

    def add_choices(command: argparse.ArgumentParser, default: str) -> None:
        command.add_argument("--answers", choices=["auto", "quotes", "claude"], default=default, help="claude costs money for each question")

    add("index", build_index, "read the documents and update the index", question=False)

    command = add("search", show_search, "show which passages are found")
    command.add_argument("--mode", choices=MODES, default="reranked")
    command.add_argument("--language", choices=["en", "bn"])
    command.add_argument("--topic", choices=["delivery", "returns", "warranty"])
    command.add_argument("--staff", action="store_true", help="also search the documents for staff")

    for name, run, help in [("ask", ask, "answer a question"), ("prompt", show_prompt, "show the prompt instead of an answer")]:
        command = add(name, run, help)
        command.add_argument("--staff", action="store_true", help="also use the documents for staff")
        if name == "ask":
            add_choices(command, "auto")

    command = add("chat", chat, "answer several questions in a row", question=False)
    add_choices(command, "auto")

    command = add("evaluate", evaluate, "measure the search and the answers", question=False)
    command.add_argument("--questions", type=Path, default=PROJECT / "evaluation" / "questions.json")
    command.add_argument("--judge", action="store_true", help="let Claude judge each answer, costs money")
    add_choices(command, "quotes")
    return parser


def main(argv: Sequence[str] | None = None) -> int:
    # Windows may use an older encoding that has no Bangla letters.
    for stream in (sys.stdin, sys.stdout, sys.stderr):
        if hasattr(stream, "reconfigure"):
            stream.reconfigure(encoding="utf-8")

    args = build_parser().parse_args(argv)
    try:
        print(args.run(args))
    except HelpDeskError as error:
        print(error, file=sys.stderr)
        return 1
    except (EOFError, KeyboardInterrupt):  # Ctrl+C ends a chat too
        print()
    return 0
