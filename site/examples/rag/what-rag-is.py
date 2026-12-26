# A tiny shop with three documents and no language model
documents = {
    "delivery": "Delivery inside Dhaka costs ৳70. Outside Dhaka it costs ৳130.",
    "returns": "You can return an unused product within 7 days.",
    "warranty": "Lamps have a warranty of 1 year.",
}

def retrieve(question):
    """Finds the document that shares the most words with the question."""
    asked = set(question.lower().strip("?").split())
    def shared(name):
        return len(asked & set(documents[name].lower().replace(".", "").split()))
    best = max(documents, key=shared)
    return best if shared(best) else None

def build_prompt(question, name):
    return (
        "Answer only from this document. If it doesn't have the answer, say so.\n\n"
        f"[{name}] {documents[name]}\n\n"
        f"Question: {question}"
    )

for question in ["What does delivery outside Dhaka cost?", "How long is the warranty on lamps?", "Who won yesterday?"]:
    print("Question: ", question)
    name = retrieve(question)
    if name is None:
        print("Nothing found, so the honest answer is: I don't know.\n")
    else:
        print("Retrieved:", name)
        # Here a real program sends the prompt to a language model
        print("--- prompt ---")
        print(build_prompt(question, name))
        print("--------------\n")
