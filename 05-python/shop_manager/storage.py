"""Reads and writes the shop's JSON records and CSV files."""

import csv
import json
import logging
from collections.abc import Iterable, Iterator
from contextlib import contextmanager
from datetime import date
from decimal import Decimal
from pathlib import Path

from shop_manager.decorators import log_duration
from shop_manager.errors import InvalidEntryError, StorageError
from shop_manager.models import Category, Expense, ShopRecords, StockItem, parse_money

logger = logging.getLogger(__name__)

CSV_COLUMNS = ["date", "category", "amount", "note"]


def parse_expense(row: dict[str, str]) -> Expense:
    try:
        return Expense(
            spent_on=date.fromisoformat(row["date"]),
            category=Category(row["category"]),
            amount=parse_money(row["amount"]),
            note=row.get("note") or "",
        )
    except (KeyError, TypeError, ValueError) as error:
        raise InvalidEntryError(f"An expense has a missing or wrong value: {error}") from error


def expense_to_row(expense: Expense) -> dict[str, str]:
    return {
        "date": expense.spent_on.isoformat(),
        "category": expense.category.value,
        "amount": str(expense.amount),
        "note": expense.note,
    }


@log_duration
def load_records(path: Path) -> ShopRecords:
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        items = [
            StockItem(row["name"], Decimal(row["unit_price"]), int(row["quantity"]))
            for row in data["stock"]
        ]
        expenses = [parse_expense(row) for row in data["expenses"]]
    except FileNotFoundError:
        logger.info("%s does not exist yet, so the records are empty.", path)
        return ShopRecords()
    except (OSError, ValueError, KeyError, TypeError, ArithmeticError) as error:
        raise StorageError(f"{path} could not be read: {error}") from error

    return ShopRecords(expenses, {item.name.casefold(): item for item in items})


@log_duration
def save_records(path: Path, records: ShopRecords) -> None:
    data = {
        "expenses": [expense_to_row(expense) for expense in records.expenses],
        "stock": [
            {"name": item.name, "unit_price": str(item.unit_price), "quantity": item.quantity}
            for item in records.stock.values()
        ],
    }

    # Write a new file first, so a crash can't leave half-written records.
    temporary = path.with_suffix(".tmp")
    try:
        temporary.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
        temporary.replace(path)
    except OSError as error:
        raise StorageError(f"{path} could not be saved: {error}") from error
    finally:
        temporary.unlink(missing_ok=True)


@contextmanager
def open_records(path: Path) -> Iterator[ShopRecords]:
    """Loads the records and saves them afterwards, but only if nothing went wrong."""
    records = load_records(path)
    yield records
    save_records(path, records)


def read_expenses_csv(path: Path) -> Iterator[Expense]:
    """Yields one expense at a time, so large files don't fill the memory."""
    try:
        with path.open(encoding="utf-8-sig", newline="") as file:
            for line, row in enumerate(csv.DictReader(file), start=2):
                try:
                    yield parse_expense(row)
                except InvalidEntryError as error:
                    raise InvalidEntryError(f"{path.name}, line {line}: {error}") from error
    except OSError as error:
        raise StorageError(f"{path} could not be read: {error}") from error


def write_expenses_csv(path: Path, expenses: Iterable[Expense]) -> None:
    try:
        with path.open("w", encoding="utf-8-sig", newline="") as file:
            writer = csv.DictWriter(file, fieldnames=CSV_COLUMNS)
            writer.writeheader()
            writer.writerows(expense_to_row(expense) for expense in expenses)
    except OSError as error:
        raise StorageError(f"{path} could not be saved: {error}") from error
