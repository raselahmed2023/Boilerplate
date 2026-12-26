"""The tables of the monthly report."""

import pandas as pd


def only_delivered(orders: pd.DataFrame, month: str | None = None) -> pd.DataFrame:
    """Keeps what was really sold, of one month like "2026-10" or of all months."""
    delivered = orders["status"] == "delivered"
    if month is None:
        return orders[delivered]
    return orders[delivered & (orders["month"] == month)]


def ways_to_pay(orders: pd.DataFrame) -> pd.DataFrame:
    """How many orders were paid in each way, and their share in percent."""
    counts = orders["payment"].value_counts()
    return pd.DataFrame({"orders": counts, "percent": (counts / counts.sum() * 100).round(1)})


def largest_orders(sales: pd.DataFrame, count: int = 5) -> pd.DataFrame:
    """The orders with the highest amounts. The older one comes first if two are equal."""
    ordered = sales.sort_values(["amount", "ordered_on"], ascending=[False, True])
    return ordered.head(count)[["order_id", "customer", "name", "amount"]]


def sales_by_month(sales: pd.DataFrame) -> pd.DataFrame:
    return sales.groupby("month").agg(
        orders=("order_id", "size"),
        customers=("customer", "nunique"),
        sales=("amount", "sum"),
        profit=("profit", "sum"),
        average=("amount", "mean"),
    )


def best_products(sales: pd.DataFrame, count: int = 5) -> pd.DataFrame:
    return (
        sales
        .assign(profit_each=pd.col("unit_price") - pd.col("cost"))
        .groupby("name")
        .agg(pieces=("quantity", "sum"), sales=("amount", "sum"), profit_each=("profit_each", "mean"))
        .sort_values("sales", ascending=False)
        .head(count)
        .round(0)
    )


def category_by_month(sales: pd.DataFrame) -> pd.DataFrame:
    """One row for each category, one column for each month."""
    return sales.pivot_table(index="category", columns="month", values="amount", aggfunc="sum", fill_value=0)


def to_long(table: pd.DataFrame) -> pd.DataFrame:
    """Turns the wide table back into one row for each category and month."""
    return table.reset_index().melt(id_vars="category", var_name="month", value_name="sales")
