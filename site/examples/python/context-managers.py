from contextlib import contextmanager

@contextmanager
def open_till():
    print("Open the till")
    try:
        yield {"cash": 500}
    finally:
        # This runs even after an error
        print("Close the till")

with open_till() as till:
    till["cash"] += 250
    print("Cash:", till["cash"])

try:
    with open_till() as till:
        raise ValueError("Wrong amount")
except ValueError as error:
    print("Problem:", error)
