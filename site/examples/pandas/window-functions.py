import pandas as pd

daily = pd.Series(
    [700, 0, 1300, 2800, 0, 0, 8500, 1600],
    index=pd.date_range("2026-10-01", periods=8), name="sales",
)
print(pd.DataFrame({
    "sales": daily,
    "average_3": daily.rolling(3).mean().round(),  # This day and the two before it
    "so_far": daily.cumsum(),
    "yesterday": daily.shift(1),
    "change": daily.diff(),
}))

orders = pd.DataFrame({
    "customer": ["Nusrat", "Arif", "Nusrat", "Arif", "Nusrat"],
    "ordered_on": pd.to_datetime(["2026-10-01", "2026-10-02", "2026-10-09", "2026-10-20", "2026-11-08"]),
    "amount": [2400, 440, 850, 1320, 850],
})

# With groupby, every customer has a window of their own
by_customer = orders.groupby("customer")
print("\nEach order and the ones before it:")
print(orders.assign(
    number=by_customer.cumcount() + 1,
    days_since_last=by_customer["ordered_on"].diff().dt.days,
    spent_so_far=by_customer["amount"].cumsum(),
    place=by_customer["amount"].rank(ascending=False, method="min").astype("int64"),
).drop(columns="amount"))

# Days without a sale are missing here, so 3 rows aren't 3 days
gaps = daily[daily > 0]
print("\nThe last 3 rows and the last 3 days:")
print(pd.DataFrame({"rows": gaps.rolling(3).sum(), "days": gaps.rolling("3D").sum()}))
