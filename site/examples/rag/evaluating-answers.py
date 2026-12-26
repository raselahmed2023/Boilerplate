import json

passage = "Orders of ৳3,000 or more are delivered free. For furniture over 20 kg we add ৳400."

# Each test: question, answer of the help desk (prepared by hand), facts it must mention
tests = [
    ("When is delivery free?", "From ৳3,000, but furniture over 20 kg costs ৳400.", ["৳3,000", "৳400"]),
    ("When is delivery free?", "Delivery is free.", ["৳3,000", "৳400"]),
    ("When is delivery free?", "From ৳3,000. Heavy furniture costs ৳400, and gift wrapping is free.", ["৳3,000", "৳400"]),
    ("Do you have jobs?", "I couldn't find this in our documents.", None),
    ("Do you have jobs?", "Yes, send us your CV!", None),
]

def problems(answer, facts):
    if facts is None:  # The documents have no answer
        return [] if "couldn't find" in answer else ["should have said that it doesn't know"]
    return [f"doesn't mention {fact}" for fact in facts if fact not in answer]

passed = 0
for question, answer, facts in tests:
    found = problems(answer, facts)
    passed += not found
    print("ok  " if not found else "BAD ", answer, "|", ", ".join(found))
print(f"{passed} of {len(tests)} passed\n")

# Answer 3 passed, although nobody promised free gift wrapping. Fixed checks can't
# see invented facts, so a second model gets this case and lists them:
case = {"question": tests[2][0], "passages": [passage], "answer": tests[2][1]}
print("List every fact in the answer that the passages don't say.")
print(json.dumps(case, ensure_ascii=False, indent=2))
