def read_amount(text: str) -> None:
    try:
        amount = int(text)
    except ValueError:
        print(f"'{text}' is not a number")
    else:
        print(f"Saved {amount}")
    finally:
        print("Ready for the next one")

read_amount("250")
read_amount("two hundred")
