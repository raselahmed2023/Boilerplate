import numpy as np

chunks = [  # score = similarity to the question "What do I get after a mistake?"
    {"text": "Offer a voucher of ৳200",  "audience": "staff",     "language": "en", "score": 0.91},
    {"text": "The manager signs above ৳2,000", "audience": "staff", "language": "en", "score": 0.84},
    {"text": "ভুল পণ্য এলে কুরিয়ার বিনা খরচে", "audience": "customers", "language": "bn", "score": 0.80},
    {"text": "We send a new product free of charge", "audience": "customers", "language": "en", "score": 0.77},
    {"text": "The delivery charge is refunded", "audience": "customers", "language": "en", "score": 0.70},
]
scores = np.array([chunk["score"] for chunk in chunks])

def allowed(chunk, staff, language):
    return (staff or chunk["audience"] == "customers") and chunk["language"] == language

def filter_after(k, **who):
    best = np.argsort(-scores)[:k]
    return [chunks[n]["text"] for n in best if allowed(chunks[n], **who)]

def filter_before(k, **who):
    mask = np.array([allowed(chunk, **who) for chunk in chunks])
    best = np.argsort(-np.where(mask, scores, -np.inf))[:k]
    return [chunks[n]["text"] for n in best if mask[n]]

customer = {"staff": False, "language": "en"}
print("Customer, best 3 and then filtered:", filter_after(3, **customer))
print("Customer, filtered and then best 3:", filter_before(3, **customer))
print("Staff:", filter_before(3, staff=True, language="en"))
