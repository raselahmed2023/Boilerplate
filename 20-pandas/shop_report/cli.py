"""Prints the report and saves it as Excel, CSV and pictures."""

import argparse
import sys
from collections.abc import Sequence
from pathlib import Path

import pandas as pd

from shop_report import charts, files, reports
from shop_report.build import Report, build_report
from shop_report.checks import DataProblem


def print_report(report: Report) -> None:
    for name in ["Months", "Categories", "Best products", "Ways to pay"]:
        print(f"\n{name}\n{report.tables[name].to_string(float_format='{:,.1f}'.format)}")
    print("", *report.notes, sep="\n")
    print(f"\nOrders that somebody must look at: {len(report.rejected)}")
    print(report.rejected[["order_id", "problem"]].to_string(index=False))


def save_report(report: Report, folder: Path) -> None:
    folder.mkdir(parents=True, exist_ok=True)
    files.write_workbook(folder / "report.xlsx", report.tables)
    report.rejected.to_csv(folder / "rejected-orders.csv", index=False, encoding="utf-8-sig")
    reports.to_long(report.tables["Categories"]).to_csv(folder / "category-sales.csv", index=False)
    charts.draw_daily_sales(report.tables["Days"], folder / "daily-sales.png")
    charts.draw_categories(report.tables["Categories"], folder / "categories.png")


def main(argv: Sequence[str] | None = None) -> int:
    # Windows may use an older encoding that has no ৳ sign.
    for stream in (sys.stdout, sys.stderr):
        if hasattr(stream, "reconfigure"):
            stream.reconfigure(encoding="utf-8")

    parser = argparse.ArgumentParser(prog="shop_report", description="Makes the monthly report of the shop.")
    parser.add_argument("--data", type=Path, default=Path("data"), help="the folder with the lists")
    parser.add_argument("--output", type=Path, default=Path("output"), help="where to save the report")
    parser.add_argument("--month", help="only one month, like 2026-10")
    args = parser.parse_args(argv)

    try:
        report = build_report(args.data, args.month)
    except (OSError, DataProblem, pd.errors.ParserError) as error:
        print(error, file=sys.stderr)
        return 1

    print_report(report)
    save_report(report, args.output)
    print(f"\nSaved in {args.output}")
    return 0
