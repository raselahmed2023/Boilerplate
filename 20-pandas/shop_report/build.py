"""The way from the raw lists to the finished tables."""

from dataclasses import dataclass
from pathlib import Path

import pandas as pd

from shop_report import checks, cleaning, files, joining, reports, trends


@dataclass(frozen=True)
class Report:
    sales: pd.DataFrame
    rejected: pd.DataFrame
    tables: dict[str, pd.DataFrame]
    notes: list[str]


def prepare_orders(folder: Path) -> tuple[pd.DataFrame, pd.DataFrame]:
    """Returns the usable orders with all details, and the rejected ones."""
    raw = files.read_orders(folder)
    products = files.read_products(folder).pipe(checks.check_unique, "code")
    areas = files.read_areas(folder).pipe(checks.check_unique, "area")
    orders, rejected = cleaning.split_orders(cleaning.clean_orders(raw, products), products)
    complete = (
        orders
        .pipe(joining.add_details, products, areas)
        .pipe(joining.add_amounts)
        .pipe(checks.check_sales)
        .sort_values(["ordered_on", "order_id"], ignore_index=True)
    )
    return complete, rejected


def make_notes(sales: pd.DataFrame, areas: pd.DataFrame) -> list[str]:
    days = trends.days_between_orders(sales).median()
    return [
        f"Areas without a sale: {', '.join(joining.only_in_first(areas, sales, 'area')) or 'none'}",
        f"Areas that aren't in the list: {', '.join(joining.only_in_first(sales, areas, 'area')) or 'none'}",
        f"Usual time until a customer orders again: {days:.0f} days" if days >= 0 else "No customer has ordered twice",
    ]


def build_report(folder: Path, month: str | None = None) -> Report:
    orders, rejected = prepare_orders(folder)
    sales = reports.only_delivered(orders, month)
    if sales.empty:
        raise checks.DataProblem(f"No delivered orders for {month or 'any month'}")

    tables = {
        "Months": reports.sales_by_month(sales),
        "Categories": reports.category_by_month(sales),
        "Best products": reports.best_products(sales),
        "Places": trends.rank_in_category(sales).set_index(["category", "place"]),
        "Largest orders": reports.largest_orders(sales).set_index("order_id"),
        "Ways to pay": reports.ways_to_pay(sales),
        "Days": trends.add_trend(trends.daily_sales(sales)),
    }
    return Report(sales, rejected, tables, make_notes(sales, files.read_areas(folder)))
