import re

passages = {
    1: "Delivery inside Dhaka costs ৳70. Outside Dhaka it costs ৳130.",
    2: "You get a refund within 5 working days.",
}

# Three answers as a language model could write them, prepared by hand
answers = {
    "good": 'Outside Dhaka, you pay ৳130 [1: "Outside Dhaka it costs ৳130"].',
    "wrong quote": 'You get a refund within 3 days [2: "a refund within 3 working days"].',
    "wrong number": 'Delivery is free on Fridays [7: "free on Fridays"].',
    "no source": "Delivery is always free.",
}
CITATION = re.compile(r'\[(\d+): "([^"]+)"\]')

def check(answer):
    citations = CITATION.findall(answer)
    if not citations:
        return "no citation, so don't show it"
    for number, quote in citations:
        if int(number) not in passages:
            return f"passage {number} doesn't exist"
        if quote not in passages[int(number)]:
            return f'passage {number} doesn\'t say "{quote}"'
    return "every quote is in its passage"

for name, answer in answers.items():
    print(f"{name}: {check(answer)}")

# For the customer, only the number stays in the text
good = answers["good"]
print("\n" + CITATION.sub(r"[\1]", good))
for number in dict.fromkeys(number for number, _ in CITATION.findall(good)):
    print(f"[{number}] {passages[int(number)]}")
