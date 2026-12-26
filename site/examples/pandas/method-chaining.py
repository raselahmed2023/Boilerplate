import pandas as pd

sales = pd.DataFrame({
    "name": ["Floor rug", "Clay mug", "Clay mug", "Jute bag", "Floor rug"],
    "quantity": [1, 6, 2, 1, 2],
    "unit_price": [2400, 220, 220, 850, 2400],
    "status": ["delivered", "delivered", "returned", "delivered", "delivered"],
})

def show_size(table, step):
    """Looks into a chain without changing anything."""
    print(f"{step:<16}{table.shape[0]} rows, {table.shape[1]} columns")
    return table

def add_vat(table, percent):
    return table.assign(with_vat=pd.col("sales") * (100 + percent) // 100)

best = (
    sales
    .pipe(show_size, "at the start")
    .loc[pd.col("status") == "delivered"]
    .assign(amount=pd.col("quantity") * pd.col("unit_price"))
    .pipe(show_size, "with amounts")
    .groupby("name", as_index=False)
    .agg(pieces=("quantity", "sum"), sales=("amount", "sum"))
    .sort_values("sales", ascending=False, ignore_index=True)
    .pipe(add_vat, percent=15)
    .pipe(show_size, "at the end")
)
print()
print(best)
print("\nThe first table is unchanged:", list(sales.columns))

# "amount" exists only inside the chain, so sales["amount"] fails
try:
    sales.assign(amount=pd.col("quantity") * pd.col("unit_price"))[sales["amount"] > 1000]
except KeyError as error:
    print("KeyError:", error)
