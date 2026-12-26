"""Calculates the numbers of the report from the CSV files, without Power BI.

    python check_totals.py                                   the whole shop
    python check_totals.py --year 2026 --division Dhaka      the same as two slicers

Each function has the name of its measure in measures/. If a number in your report is
different, set the same filters here and compare step by step.
"""
import argparse
import csv
import sys
from collections import defaultdict
from collections.abc import Callable, Iterable
from dataclasses import dataclass
from datetime import date, datetime
from pathlib import Path

DATA = Path(__file__).parent / "data"


@dataclass(frozen=True, slots=True)
class Product:
    name: str
    category: str
    cost_price: int


@dataclass(frozen=True, slots=True)
class Customer:
    name: str
    area: str
    division: str
    manager: str


@dataclass(frozen=True, slots=True)
class Line:
    """One product in one order, with everything that belongs to it."""

    order_no: str
    order_date: date
    delivery_date: date
    channel: str
    quantity: int
    amount: int
    product: Product
    customer: Customer


Lines = list[Line]


def read(path: Path) -> list[dict[str, str]]:
    with path.open(encoding="utf-8", newline="") as file:
        return list(csv.DictReader(file))


def to_date(text: str) -> date:
    return datetime.strptime(text, "%d/%m/%Y").date()


def clean(text: str) -> str:
    return " ".join(text.split()).title()


def load(folder: Path = DATA) -> Lines:
    """The same steps as in queries/: clean, remove double rows, leave out cancelled orders."""
    products = {
        row["ProductID"]: Product(row["Product"], clean(row["Category"]), int(row["CostPrice"]))
        for row in read(folder / "products.csv")
    }
    areas = {row["AreaID"]: row for row in read(folder / "areas.csv")}
    customers = {}
    for row in read(folder / "customers.csv"):
        area = areas[row["AreaID"]]
        customers[row["CustomerID"]] = Customer(clean(row["Customer"]), area["Area"], area["Division"], area["ManagerEmail"])

    rows = [tuple(row.items()) for path in sorted((folder / "sales").glob("*.csv")) for row in read(path)]
    lines = []
    for row in map(dict, dict.fromkeys(rows)):  # dict.fromkeys keeps each row once
        if row["Status"] == "Cancelled":
            continue
        quantity = int(row["Quantity"])
        lines.append(Line(
            order_no=row["OrderNo"], order_date=to_date(row["OrderDate"]), delivery_date=to_date(row["DeliveryDate"]),
            channel=row["Channel"], quantity=quantity,
            amount=quantity * int(row["UnitPrice"]) - int(row["Discount"] or 0),
            product=products[row["ProductID"]], customer=customers[row["CustomerID"]],
        ))
    return lines


# The measures --------------------------------------------------------------


def total_sales(lines: Lines) -> int:
    return sum(line.amount for line in lines)


def orders(lines: Lines) -> int:
    return len({line.order_no for line in lines})


def items_sold(lines: Lines) -> int:
    return sum(line.quantity for line in lines)


def average_order(lines: Lines) -> float | None:
    return total_sales(lines) / orders(lines) if lines else None


def total_cost(lines: Lines) -> int:
    return sum(line.quantity * line.product.cost_price for line in lines)


def profit(lines: Lines) -> int:
    return total_sales(lines) - total_cost(lines)


def profit_margin(lines: Lines) -> float | None:
    return profit(lines) / total_sales(lines) if lines else None


def online_sales(lines: Lines) -> int:
    return total_sales([line for line in lines if line.channel in ("Facebook", "Website")])


def large_orders(lines: Lines) -> int:
    """Orders of ৳5,000 or more."""
    return sum(amount >= 5_000 for amount in group(lines, lambda line: line.order_no).values())


def average_daily_sales(lines: Lines) -> float | None:
    """For each day with a sale. Quiet days don't count."""
    days = group(lines, lambda line: line.order_date)
    return sum(days.values()) / len(days) if days else None


def best_product(lines: Lines) -> str | None:
    products = group(lines, lambda line: line.product.name)
    return max(products, key=products.__getitem__) if products else None


def one_year_earlier(day: date) -> date:
    """29 February becomes 28 February, as in SAMEPERIODLASTYEAR."""
    return day.replace(year=day.year - 1, day=28 if (day.month, day.day) == (2, 29) else day.day)


def sales_last_year(lines: Lines, year: int) -> int:
    return total_sales(between(lines, date(year - 1, 1, 1), date(year - 1, 12, 31)))


def sales_same_days_last_year(lines: Lines, year: int, last_sale: date) -> int:
    """The year before, but only up to the day of the shop's last sale in an unfinished year."""
    last_day = min(date(year, 12, 31), last_sale)
    return total_sales(between(lines, date(year - 1, 1, 1), one_year_earlier(last_day)))


def growth(now: int, before: int) -> float | None:
    return (now - before) / before if before else None


def sales_by_delivery_date(lines: Lines, year: int, month: int) -> int:
    return total_sales([line for line in lines if (line.delivery_date.year, line.delivery_date.month) == (year, month)])


def fiscal_year(day: date) -> str:
    """From July to June, named after the year in which it ends."""
    return f"FY {day.year + (day.month >= 7)}"


# Tables --------------------------------------------------------------------


def group(lines: Lines, key: Callable[[Line], object]) -> dict:
    """The total sales for each value of the key, sorted by key."""
    totals: defaultdict = defaultdict(int)
    for line in lines:
        totals[key(line)] += line.amount
    return dict(sorted(totals.items()))


def between(lines: Lines, first: date, last: date) -> Lines:
    return [line for line in lines if first <= line.order_date <= last]


def keep(lines: Iterable[Line], **wanted: str | int | None) -> Lines:
    """Does what slicers do: keep(lines, year=2026, division="Dhaka")."""
    values: dict[str, Callable[[Line], object]] = {
        "year": lambda line: line.order_date.year,
        "division": lambda line: line.customer.division,
        "category": lambda line: line.product.category,
        "manager": lambda line: line.customer.manager,
    }
    return [line for line in lines if all(value is None or values[name](line) == value for name, value in wanted.items())]


def taka(amount: float | None) -> str:
    return "(blank)" if amount is None else f"৳{amount:,.0f}"


def percent(share: float | None) -> str:
    return "(blank)" if share is None else f"{share:.1%}"


def report(lines: Lines) -> list[tuple[str, str]]:
    """The names of the measures and their values, as the report shows them."""
    return [
        ("Total Sales", taka(total_sales(lines))),
        ("Orders", f"{orders(lines):,}"),
        ("Items Sold", f"{items_sold(lines):,}"),
        ("Average Order", taka(average_order(lines))),
        ("Total Cost", taka(total_cost(lines))),
        ("Profit", taka(profit(lines))),
        ("Profit Margin", percent(profit_margin(lines))),
        ("Online Sales", taka(online_sales(lines))),
        ("Large Orders", f"{large_orders(lines):,}"),
        ("Average Daily Sales", taka(average_daily_sales(lines))),
        ("Best Product", best_product(lines) or "(blank)"),
    ]


def print_groups(title: str, lines: Lines, key: Callable[[Line], object]) -> None:
    everything = total_sales(lines)
    print(f"\nTotal Sales by {title}")
    for value, amount in group(lines, key).items():
        print(f"  {value:<16}{taka(amount):>16}{percent(amount / everything):>9}")


def print_years(lines: Lines, last_sale: date) -> None:
    print("\nYear     Total Sales  Sales Last Year   Growth  Same Days Last Year  Fair Growth")
    for year, now in group(lines, lambda line: line.order_date.year).items():
        before, same_days = sales_last_year(lines, year), sales_same_days_last_year(lines, year, last_sale)
        print(f"{year}{taka(now):>16}{taka(before or None):>17}{percent(growth(now, before)):>9}"
              f"{taka(same_days or None):>21}{percent(growth(now, same_days)):>13}")


def main(arguments: list[str] | None = None) -> None:
    parser = argparse.ArgumentParser(description="Calculates the numbers of the report from the CSV files.")
    parser.add_argument("--year", type=int)
    parser.add_argument("--division", help="for example Dhaka")
    parser.add_argument("--category", help="for example Textiles")
    parser.add_argument("--manager", help="what this person sees with row-level security, for example kamal@example.com")
    filters = vars(parser.parse_args(arguments))
    # Row-level security comes first. The measure for the last sale removes all other filters.
    visible = keep(load(), manager=filters.pop("manager"))
    last_sale = max((line.order_date for line in visible), default=date.max)
    year = filters.pop("year")
    all_years = keep(visible, **filters)
    lines = keep(all_years, year=year)
    if not lines:
        sys.exit("No sales with these filters. Check the spelling, for example Dhaka.")

    for name, value in report(lines):
        print(f"{name:<22}{value:>16}")
    print_groups("Category", lines, lambda line: line.product.category)
    print_groups("Division", lines, lambda line: line.customer.division)
    print_groups("Fiscal Year", lines, lambda line: fiscal_year(line.order_date))
    print_years(all_years, last_sale)


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
