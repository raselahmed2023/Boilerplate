"""Stops the report when the table can't be right."""

import pandas as pd

NEEDED = ["order_id", "ordered_on", "name", "category", "quantity", "unit_price", "amount"]


class DataProblem(ValueError):
    """The table breaks a rule, so nobody should read the report."""


def check_unique(table: pd.DataFrame, key: str) -> pd.DataFrame:
    """A key that appears twice would count orders twice after merging."""
    twice = table.loc[table[key].duplicated(), key]
    if not twice.empty:
        raise DataProblem(f"This {key} is in the list twice: {', '.join(twice)}")
    return table


def check_sales(sales: pd.DataFrame) -> pd.DataFrame:
    broken = {
        "an order appears twice": sales["order_id"].duplicated(),
        "a needed value is missing": sales[NEEDED].isna().any(axis="columns"),
        "a quantity isn't between 1 and 50": ~sales["quantity"].between(1, 50),
        "an amount isn't quantity times price": sales["amount"] != sales["quantity"] * sales["unit_price"],
    }
    found = [f"{rule} ({rows.sum()} rows)" for rule, rows in broken.items() if rows.any()]
    if found:
        raise DataProblem("; ".join(found))
    return sales
