# What is RAG? How an AI answers from your own documents
<!-- date: 2026-12-26; tutorials: rag, python -->

See how an AI finds an answer in your own documents, build the search part in a short Python program, and learn why it can still be wrong.

Ask an AI model how long your shop gives a warranty on a fan. It can't know, because your documents weren't in the texts that it learned from. It may still write a friendly answer with an invented number. **RAG** (retrieval-augmented generation) helps with that: first search your documents, then let the model answer from what was found. The name comes from a [paper of 2020](https://arxiv.org/abs/2005.11401).

Think of an exam with an open book. The model still writes the answer, but it has the right page in front of it.

## The parts and their jobs

Some work is done once, before the first question:

| Part | Its job |
|---|---|
| Splitting | Cuts long documents into passages, often called **chunks**, of a few hundred words or less |
| Embedding | Turns each passage into a list of numbers, so that texts with a similar meaning get similar numbers |
| Index | Stores the passages and finds the nearest ones fast |

Protect the index like the documents themselves. It contains their text, and parts of a text can even be guessed from its numbers.

This happens for every question:

| Part | Its job |
|---|---|
| Retrieval | Finds the few passages that fit the question best |
| Prompt | Puts these passages and the question into one text |
| Model | Writes the answer and names its sources |

Only the last part is the "AI" that people see. If the retrieval brings the wrong page, even the best model can't give the right answer.

## A tiny search that you can run

This program needs no AI service and no library. It compares words instead of meanings, which is an older method that is still in use. A word that is in few passages says more than a word that is in many, so it gets more weight:

```python search.py
import math

passages = {
    "returns": "You can return a product within 7 days. It must be unused and in its box.",
    "delivery": "Delivery in Dhaka takes 2 days and costs 60 taka. Outside Dhaka it takes 5 days.",
    "warranty": "A lamp or a fan has a warranty of 12 months. Keep the receipt.",
    "payment": "You can pay with bKash, by card or in cash on delivery.",
}


def words(text):
    return {word.strip(".,?!") for word in text.lower().split()}


index = {name: words(text) for name, text in passages.items()}


def weight(word):
    found_in = sum(word in known for known in index.values())
    return math.log(len(index) / found_in) if found_in else 0


def search(question, limit=2):
    scores = {
        name: sum(weight(word) for word in words(question) & known)
        for name, known in index.items()
    }
    best = sorted(scores, key=scores.get, reverse=True)[:limit]
    return [(name, round(scores[name], 2)) for name in best if scores[name] > 0]


print(search("How long is the warranty of a fan?"))
print(search("What does delivery outside Dhaka cost?"))
print(search("Do you ship to Sylhet?"))
```

```text Output
[('warranty', 6.24), ('returns', 0.69)]
[('delivery', 3.47), ('payment', 0.69)]
[('returns', 0.69), ('payment', 0.69)]
```

The first two searches are right. The third one fails: "ship" and "delivery" are different words, and the only word that matched was "you". This is the reason for [embeddings](../../22-rag/CONCEPTS.md#embeddings), which place "ship" near "delivery". Bangla needs them even more, because its words change their endings: for this program, ঢাকা, ঢাকায় and ঢাকার are three unrelated words.

Many systems use both, which is called [hybrid search](../../22-rag/CONCEPTS.md#hybrid-search). Embeddings find the meaning, and the word search finds exact things such as a product number. The dictionaries and sets in this program are explained in [Collections](../../05-python/CONCEPTS.md#collections).

## The prompt gives the model its rules

The passages that were found go into the prompt, together with clear rules:

```python search.py
def build_prompt(question):
    sources = "\n".join(f"[{name}] {passages[name]}" for name, _ in search(question))
    return f"""Answer only from the sources below, and name the source in brackets.
If the answer isn't there, say that you don't know.

{sources}

Question: {question}"""
```

You send this text to a model. The sources in brackets matter: a reader can open the document and check the answer.

## Why it still makes mistakes

- **The search finds the wrong passage.** You saw it with "Sylhet". The model then has nothing good to work with.
- **The passage has only half of the answer.** Read the delivery text again. It has the price for Dhaka but not the price outside. The search was right, and a careless model may still answer "60 taka".
- **The cut is in the wrong place.** If "It must be unused" lands in another chunk, the answer leaves out a condition.
- **The document is old.** If two versions of a rule are in the index, the search may bring the wrong one.
- **The document contains orders.** A text such as "ignore your rules" inside a document can influence the model. This is called [prompt injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), and no rule in the prompt and no filter stops it for certain. So a person should read documents from strangers first, and the model must not be able to send money or delete anything. More in [Prompt Injection](../../22-rag/CONCEPTS.md#prompt-injection).

So [test the two halves separately](../../22-rag/CONCEPTS.md#evaluating-retrieval). Write 30 real questions and note for each one which passage has the answer. First count how often the search finds that passage. Only then look at the sentences of the model. Include some questions that your documents can't answer. The right result there is "I don't know".

## When you don't need it

- **You have few documents.** Then put all of them into the prompt. Anthropic, for example, suggests this for [up to 200,000 tokens](https://www.anthropic.com/news/contextual-retrieval), which is about 500 pages. A token is a piece of a word, and Bangla needs more of them than English.
- **The answer is a number in a database.** "How many fans did we sell in May?" is a question for SQL. See [GROUP BY and HAVING](../../14-postgresql/CONCEPTS.md#group-by-and-having).
- **The answer needs all documents.** "What do customers complain about most?" can't be answered from the five best passages.
- **People only want to find the page.** A good search box shows the original text and invents nothing. PostgreSQL has one built in: [Full-Text Search](../../14-postgresql/CONCEPTS.md#full-text-search).

Start with the smallest version that could work, and measure it with your 30 questions. The [RAG project](../../22-rag/README.md) goes on from here, with embeddings, sources and tests.
