"""Reads the shop's lists and writes the finished report."""

from pathlib import Path

import pandas as pd

ORDER_COLUMNS = ["order_id", "ordered_on", "customer", "area", "product_code", "quantity", "unit_price", "payment", "status"]


def read_orders(folder: Path) -> pd.DataFrame:
    """Reads all monthly lists as text, so that no value is changed on the way."""
    paths = sorted(folder.glob("orders-*.csv"))
    if not paths:
        raise FileNotFoundError(f"There are no order lists in {folder}.")

    lists = [pd.read_csv(path, dtype="str", usecols=ORDER_COLUMNS, encoding="utf-8-sig") for path in paths]
    return pd.concat(lists, ignore_index=True)


def read_products(folder: Path) -> pd.DataFrame:
    return pd.read_csv(folder / "products.csv")


def read_areas(folder: Path) -> pd.DataFrame:
    return pd.read_csv(folder / "areas.csv")


def write_workbook(path: Path, sheets: dict[str, pd.DataFrame]) -> None:
    """Writes one Excel file with a sheet for each table."""
    with pd.ExcelWriter(path, engine="openpyxl") as workbook:
        for name, table in sheets.items():
            table.to_excel(workbook, sheet_name=name)
