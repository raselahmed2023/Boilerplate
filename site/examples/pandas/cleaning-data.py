import pandas as pd

raw = pd.DataFrame({
    "order_id": ["W-1", "P-2", "W-1", "P-3", "W-4"],
    "ordered_on": ["2026-10-05", "06/10/2026", "2026-10-05", "32/10/2026", "2026-10-08"],
    "area": [" DHAKA", "ঢাকা", " DHAKA", "Chittagong", None],
    "quantity": ["2 pcs", "1", "2 pcs", "3", "200"],
}, dtype="str")
print("As it came:")
print(raw)

dates = pd.to_datetime(raw["ordered_on"], format="%Y-%m-%d", errors="coerce")
orders = (
    raw.assign(
        ordered_on=dates.fillna(pd.to_datetime(raw["ordered_on"], format="%d/%m/%Y", errors="coerce")),
        area=raw["area"].str.strip().str.title().replace({"ঢাকা": "Dhaka", "Chittagong": "Chattogram"}).fillna("Unknown"),
        quantity=pd.to_numeric(raw["quantity"].str.extract(r"([0-9]+)", expand=False)),
    )
    .drop_duplicates(subset="order_id")
    .reset_index(drop=True)
)
print("\nTidy:")
print(orders)

# Put aside what can't be right, and say why
problem = pd.Series("", index=orders.index).case_when([
    (orders["ordered_on"].isna(), "The date can't be read"),
    (~orders["quantity"].between(1, 50), "The quantity can't be right"),
])
print("\nFor a person to look at:")
print(orders.assign(problem=problem).loc[problem != "", ["order_id", "problem"]])

usable = orders[problem == ""]
print(f"\n{len(raw)} rows came in, {len(raw) - len(orders)} was a copy, {len(orders) - len(usable)} rejected, {len(usable)} usable")
