from hashlib import sha256

embedded = 0
def embed(text):
    """Stands in for a model that costs money for each text."""
    global embedded
    embedded += 1
    return [len(text)]

def fingerprint(text):
    return sha256(text.encode()).hexdigest()[:8]

print("Same text:   ", fingerprint("Return it within 7 days."), fingerprint("Return it within 7 days."))
print("Other number:", fingerprint("Return it within 10 days."), "\n")

def update(index, chunks):
    """Makes a new index from the complete list, and reuses every vector that still fits."""
    global embedded
    embedded = 0
    new = {}
    for text in chunks:
        code = fingerprint(text)
        new[code] = index[code] if code in index else (text, embed(text))
    removed = [text for code, (text, _) in index.items() if code not in new]
    print(f"{len(new)} chunks, {embedded} embedded, removed: {removed}")
    return new

monday = ["Delivery costs ৳70.", "Return it within 7 days.", "Lamps have 1 year."]
tuesday = ["Delivery costs ৳70.", "Return it within 10 days.", "Lamps have 1 year."]
wednesday = ["Delivery costs ৳70.", "Return it within 10 days."]

index = update({}, monday)
index = update(index, tuesday)      # One text changed
index = update(index, wednesday)    # One document was deleted
index = update(index, wednesday)    # Nothing changed, nothing to pay
