"""Turns the shop's records into text for people."""

from collections import defaultdict
from collections.abc import Iterable
from decimal import Decimal

from shop_manager.models import Category, Expense, StockItem


def format_taka(amount: Decimal) -> str:
    return f"৳{amount:,.2f}"


def filter_by_month(expenses: Iterable[Expense], month: str | None) -> list[Expense]:
    """Keeps the expenses of one month, written like 2026-12."""
    return [expense for expense in expenses if month is None or f"{expense.spent_on:%Y-%m}" == month]


def total_by_category(expenses: Iterable[Expense]) -> dict[Category, Decimal]:
    totals: defaultdict[Category, Decimal] = defaultdict(Decimal)
    for expense in expenses:
        totals[expense.category] += expense.amount
    return dict(sorted(totals.items(), key=lambda pair: pair[1], reverse=True))


def expense_report(expenses: list[Expense]) -> str:
    if not expenses:
        return "No expenses found."

    totals = total_by_category(expenses)
    lines = [f"{category.value:<12}{format_taka(amount):>14}" for category, amount in totals.items()]
    lines.append(f"{'total':<12}{format_taka(sum(totals.values(), Decimal())):>14}")
    return "\n".join(lines)


def stock_report(items: Iterable[StockItem]) -> str:
    lines = [
        f"{item.name:<20}{item.quantity:>5} x {format_taka(item.unit_price):>10} = {format_taka(item.value):>12}"
        for item in sorted(items, key=lambda item: item.name)
    ]
    return "\n".join(lines) or "The stock is empty."
