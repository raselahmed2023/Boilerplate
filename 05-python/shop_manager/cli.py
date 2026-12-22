"""The commands a shop owner can type."""

import argparse
import logging
import sys
from collections.abc import Sequence
from datetime import date
from pathlib import Path

from shop_manager import reports, storage
from shop_manager.errors import ShopError
from shop_manager.models import Category, Expense, ShopRecords, parse_money

logger = logging.getLogger(__name__)


def add_expense(records: ShopRecords, args: argparse.Namespace) -> str:
    expense = Expense(args.date, Category(args.category), parse_money(args.amount), args.note)
    records.expenses.append(expense)
    return f"Saved: {reports.format_taka(expense.amount)} for {expense.category.value}."


def show_expenses(records: ShopRecords, args: argparse.Namespace) -> str:
    return reports.expense_report(reports.filter_by_month(records.expenses, args.month))


def import_expenses(records: ShopRecords, args: argparse.Namespace) -> str:
    before = len(records.expenses)
    records.expenses.extend(storage.read_expenses_csv(args.file))
    return f"Expenses imported: {len(records.expenses) - before}"


def export_expenses(records: ShopRecords, args: argparse.Namespace) -> str:
    storage.write_expenses_csv(args.file, records.expenses)
    return f"Expenses exported to {args.file}: {len(records.expenses)}"


def add_stock(records: ShopRecords, args: argparse.Namespace) -> str:
    item = records.add_stock(args.name, args.quantity, parse_money(args.price))
    return f"{item.name}: {item.quantity} in stock."


def sell_stock(records: ShopRecords, args: argparse.Namespace) -> str:
    item = records.find_item(args.name)
    price = item.sell(args.quantity)
    return f"Sold {args.quantity} x {item.name} for {reports.format_taka(price)}. {item.quantity} left."


def show_stock(records: ShopRecords, args: argparse.Namespace) -> str:
    return reports.stock_report(records.stock.values())


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(prog="shop_manager", description="Keep your shop's expenses and stock.")
    parser.add_argument("--records", type=Path, default=Path("shop-records.json"), help="where to keep the records")
    parser.add_argument("--verbose", action="store_true", help="show what the program is doing")
    commands = parser.add_subparsers(title="commands", required=True)

    command = commands.add_parser("spend", help="record an expense")
    command.add_argument("amount")
    command.add_argument("category", choices=[category.value for category in Category])
    command.add_argument("--note", default="")
    command.add_argument("--date", type=date.fromisoformat, default=date.today(), help="like 2026-12-22")
    command.set_defaults(run=add_expense)

    command = commands.add_parser("expenses", help="show expenses by category")
    command.add_argument("--month", help="like 2026-12")
    command.set_defaults(run=show_expenses)

    command = commands.add_parser("import", help="add expenses from a CSV file")
    command.add_argument("file", type=Path)
    command.set_defaults(run=import_expenses)

    command = commands.add_parser("export", help="save all expenses to a CSV file")
    command.add_argument("file", type=Path)
    command.set_defaults(run=export_expenses)

    command = commands.add_parser("restock", help="add products to the stock")
    command.add_argument("name")
    command.add_argument("quantity", type=int)
    command.add_argument("price", help="the price of one")
    command.set_defaults(run=add_stock)

    command = commands.add_parser("sell", help="take products out of the stock")
    command.add_argument("name")
    command.add_argument("quantity", type=int)
    command.set_defaults(run=sell_stock)

    command = commands.add_parser("stock", help="show the stock and its value")
    command.set_defaults(run=show_stock)

    return parser


def main(argv: Sequence[str] | None = None) -> int:
    # Windows may use an older encoding that has no ৳ sign.
    for stream in (sys.stdout, sys.stderr):
        if hasattr(stream, "reconfigure"):
            stream.reconfigure(encoding="utf-8")

    args = build_parser().parse_args(argv)
    logging.basicConfig(
        level=logging.DEBUG if args.verbose else logging.WARNING,
        format="%(levelname)s %(name)s: %(message)s",
    )

    try:
        with storage.open_records(args.records) as records:
            message = args.run(records, args)
    except ShopError as error:
        logger.debug("The command failed.", exc_info=True)
        print(error, file=sys.stderr)
        return 1

    print(message)
    return 0
