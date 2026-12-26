"""Adds what the other lists know, and works out the amounts."""

import numpy as np
import pandas as pd


def add_details(orders: pd.DataFrame, products: pd.DataFrame, areas: pd.DataFrame) -> pd.DataFrame:
    """Adds the name, category and cost of the product, and the division of the area."""
    return (
        orders
        .merge(products, how="left", left_on="product_code", right_on="code", validate="many_to_one")
        .merge(areas, how="left", on="area", validate="many_to_one")
        .drop(columns=["code", "price"])
    )


def add_amounts(orders: pd.DataFrame) -> pd.DataFrame:
    amount = orders["quantity"] * orders["unit_price"]
    return orders.assign(
        amount=amount,
        profit=amount - orders["quantity"] * orders["cost"],
        size=np.where(amount >= 3000, "large", "small"),
        month=orders["ordered_on"].dt.strftime("%Y-%m"),
    )


def only_in_first(first: pd.DataFrame, second: pd.DataFrame, key: str) -> list[str]:
    """The values of the key that the second table doesn't have."""
    return sorted(first.merge(second, how="left_anti", on=key)[key].unique())
