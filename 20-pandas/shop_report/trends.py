"""How the sales develop from day to day, and from order to order."""

import pandas as pd


def daily_sales(sales: pd.DataFrame) -> pd.Series:
    """The sales of each day. A day without an order gets a zero and isn't left out."""
    return sales.resample("D", on="ordered_on")["amount"].sum()


def add_trend(daily: pd.Series) -> pd.DataFrame:
    month = daily.index.strftime("%Y-%m")
    return pd.DataFrame({
        "sales": daily,
        "week_average": daily.rolling(7).mean().round(),
        "month_so_far": daily.groupby(month).cumsum(),
        "change": daily.diff(7),
    })


def rank_in_category(sales: pd.DataFrame) -> pd.DataFrame:
    """The place of each product inside its own category."""
    totals = sales.groupby(["category", "name"], as_index=False)["amount"].sum()
    place = totals.groupby("category")["amount"].rank(method="min", ascending=False)
    return totals.assign(place=place.astype("int64")).sort_values(["category", "place"])


def days_between_orders(sales: pd.DataFrame) -> pd.Series:
    """For each order, the days since the same customer's previous order."""
    in_order = sales.sort_values(["ordered_on", "order_id"])
    return in_order.groupby("customer")["ordered_on"].diff().dt.days
