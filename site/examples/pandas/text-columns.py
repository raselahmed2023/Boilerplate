import pandas as pd

orders = pd.DataFrame({
    "order_id": ["W-1001", "P-1002", "W-1003", "P-1004"],
    "customer": ["nusrat  JAHAN", " Arif Chowdhury", "Joy Tripura", None],
    "quantity": ["2 pcs", "৩", "1", "12 pcs"],
    "unit_price": ["৳2,400", "220.00", "850", "৳180"],
})

names = orders["customer"].str.replace(r"\s+", " ", regex=True).str.strip().str.title()
print("Tidy names, and the gap stays a gap:")
print(names)

print("\nParts of a text:")
print(names.str.split(" ", n=1, expand=True).rename(columns={0: "first", 1: "last"}))
print("\nBy phone:", orders["order_id"].str.startswith("P").tolist())
print("Contains 'jahan':", names.str.contains("jahan", case=False).tolist())

# From a text to a number: Bangla digits, commas, then only the number
digits = str.maketrans("০১২৩৪৫৬৭৮৯", "0123456789")
def read_number(column):
    text = column.str.translate(digits).str.replace(",", "")
    return pd.to_numeric(text.str.extract(r"([0-9]+(?:\.[0-9]+)?)", expand=False))

print("\nAs numbers:")
print(orders.assign(quantity=read_number(orders["quantity"]), unit_price=read_number(orders["unit_price"]))[["quantity", "unit_price"]])

# replace compares whole values, str.replace looks inside them
print("\nreplace:    ", orders["unit_price"].replace(",", "").tolist())
print("str.replace:", orders["unit_price"].str.replace(",", "").tolist())
