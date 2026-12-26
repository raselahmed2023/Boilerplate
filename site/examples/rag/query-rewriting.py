import re

SAME_MEANING = {"money back": "refund", "guarantee": "warranty", "shipping": "delivery"}
BANGLISH = {"taka": "টাকা", "ferot": "ফেরত", "kobe": "কবে", "pabo": "পাব", "khoroch": "খরচ", "koto": "কত"}
SMALL = {"and", "what", "about", "the", "a", "is", "in", "to", "how", "much", "does", "do", "i", "get", "my"}

def words(text):
    return re.findall(r"[\w\u0980-\u09ef]+", text.lower())

def rewrite(question, earlier=None):
    asked = words(question)
    # 1. Bangla in English letters becomes Bangla
    if sum(word in BANGLISH for word in asked) >= 2:
        question = " ".join(BANGLISH.get(word, word) for word in asked)
    # 2. A very short question gets the one before it
    elif earlier and len([word for word in asked if word not in SMALL]) <= 2:
        question = f"{earlier} {question}"
    # 3. Words of the documents are added, and nothing is taken away
    extra = [ours for theirs, ours in SAME_MEANING.items() if theirs in question.lower()]
    return " ".join([question, *extra])

earlier = None
for question in ["How much is shipping in Dhaka?", "And in Sylhet?", "When do I get my money back?", "taka ferot kobe pabo"]:
    print(f"{question:<30} -> {rewrite(question, earlier)}")
    earlier = question

# Rules can't understand everything. For the rest, a language model gets this:
print(f"""
--- prompt ---
Write the new question so that it can be understood alone. Don't answer it.
Earlier: How long is the warranty on a fan?
New: What if I dropped it?
--------------""")
