import re

text = (
    "Delivery inside Dhaka costs ৳70. Outside Dhaka it costs ৳130. "
    "Orders of ৳3,000 or more are delivered free. For furniture over 20 kg we add ৳400. "
    "We don't deliver on Fridays."
)

print("Cut after every 60 characters:")
for start in range(0, len(text), 60):
    print("  |" + text[start:start + 60] + "|")

def chunks_of_sentences(text, max_words, overlap):
    passage = []
    for sentence in re.split(r"(?<=[.!?।])\s+", text):
        if passage and len(" ".join([*passage, sentence]).split()) > max_words:
            yield " ".join(passage)
            passage = passage[len(passage) - overlap:]
        passage.append(sentence)
    yield " ".join(passage)

print("\nWhole sentences, at most 16 words:")
for chunk in chunks_of_sentences(text, 16, overlap=0):
    print("  -", chunk)

print("\nWith an overlap of one sentence:")
for chunk in chunks_of_sentences(text, 16, overlap=1):
    print("  -", chunk)

# The heading says what "it" is about, so every chunk gets it
print("\nReady for the search:")
print(" ", "Delivery charges. " + next(chunks_of_sentences(text, 16, overlap=1)))
