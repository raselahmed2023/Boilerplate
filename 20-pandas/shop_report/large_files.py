"""Shows how to handle a list that is too large for comfort.

python -m shop_report.large_files
"""

import sys
import timeit
from pathlib import Path

import numpy as np
import pandas as pd

SMALL_TYPES = {"area": "category", "status": "category", "quantity": "int8", "unit_price": "int32"}
AREAS = ["Dhaka", "Gazipur", "Chattogram", "Sylhet", "Khulna"]


def make_large_file(path: Path, rows: int) -> None:
    random = np.random.default_rng(2026)
    pd.DataFrame({
        "order_id": np.arange(1, rows + 1),
        "ordered_on": pd.Timestamp("2026-01-01") + pd.to_timedelta(random.integers(0, 365, rows), unit="D"),
        "area": random.choice(AREAS, rows, p=[0.5, 0.15, 0.2, 0.1, 0.05]),
        "quantity": random.integers(1, 7, rows),
        "unit_price": random.choice([180, 220, 350, 480, 850, 1450, 2400], rows),
        "status": random.choice(["delivered", "returned"], rows, p=[0.94, 0.06]),
    }).to_csv(path, index=False)


def megabytes(table: pd.DataFrame) -> float:
    return table.memory_usage(deep=True).sum() / 1_000_000


def sales_by_area(path: Path, rows_at_once: int = 100_000) -> pd.Series:
    """Adds up a file of any size, with only one part of it in memory."""
    totals = pd.Series(dtype="int64")
    columns = ["area", "quantity", "unit_price", "status"]
    with pd.read_csv(path, usecols=columns, chunksize=rows_at_once) as parts:
        for part in parts:
            sold = part[part["status"] == "delivered"]
            amounts = (sold["quantity"] * sold["unit_price"]).groupby(sold["area"]).sum()
            totals = totals.add(amounts, fill_value=0)
    return totals.astype("int64").sort_values(ascending=False)


def main(folder: Path = Path("output"), rows: int = 500_000) -> None:
    sys.stdout.reconfigure(encoding="utf-8")
    folder.mkdir(parents=True, exist_ok=True)
    csv_path, parquet_path = folder / "many-orders.csv", folder / "many-orders.parquet"
    make_large_file(csv_path, rows)

    usual = pd.read_csv(csv_path)
    small = pd.read_csv(csv_path, dtype=SMALL_TYPES, parse_dates=["ordered_on"])
    small.to_parquet(parquet_path)
    print(f"In memory: {megabytes(usual):.1f} MB with the usual types, {megabytes(small):.1f} MB with small ones")
    print(f"On disk: {csv_path.stat().st_size / 1e6:.1f} MB as CSV, {parquet_path.stat().st_size / 1e6:.1f} MB as Parquet")

    for name, read in {"CSV": lambda: pd.read_csv(csv_path), "Parquet": lambda: pd.read_parquet(parquet_path)}.items():
        seconds = min(timeit.repeat(read, number=1, repeat=3))  # The first reading also loads parts of the library
        print(f"Reading {name}: {seconds:.2f} s")
    print(sales_by_area(csv_path))


if __name__ == "__main__":
    main()
