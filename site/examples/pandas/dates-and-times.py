import pandas as pd

written = pd.Series(["2026-10-05", "05/10/2026", "32/10/2026"])
website = pd.to_datetime(written, format="%Y-%m-%d", errors="coerce")
phone = pd.to_datetime(written, format="%d/%m/%Y", errors="coerce")
print("Two ways of writing, one type:")
print(website.fillna(phone))

print("\nWithout a format, pandas puts the month first:", pd.to_datetime("05/10/2026").strftime("%d %B"))

sales = pd.DataFrame({
    "ordered_on": pd.to_datetime(["2026-10-05", "2026-10-07", "2026-10-07", "2026-11-02"]),
    "amount": [2400, 440, 850, 4800],
})
print("\nParts of a date:")
print(sales.assign(
    day=sales["ordered_on"].dt.day_name(),
    month=sales["ordered_on"].dt.strftime("%Y-%m"),
))

print("\nFrom 7 October:", sales.loc[sales["ordered_on"] >= "2026-10-07", "amount"].tolist())
print("Days since the order:", (pd.Timestamp("2026-11-10") - sales["ordered_on"]).dt.days.tolist())

print("\nEach month (ME is the end of the month):")
print(sales.resample("ME", on="ordered_on")["amount"].sum())

print("\nEach day, also the one without a sale:")
print(sales.head(3).resample("D", on="ordered_on")["amount"].sum())

meeting = pd.Timestamp("2026-10-05 15:00+06:00")  # Dhaka is 6 hours ahead of UTC
print("\n3 pm in Dhaka is", meeting.tz_convert("UTC").strftime("%H:%M"), "in UTC")
