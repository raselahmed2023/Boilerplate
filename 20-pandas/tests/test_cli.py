import subprocess
import sys

import pandas as pd
from conftest import DATA

from shop_report.cli import main


def test_the_report_is_printed_and_saved(tmp_path, capsys):
    assert main(["--data", str(DATA), "--output", str(tmp_path)]) == 0

    printed = capsys.readouterr().out
    assert "Best products" in printed
    assert "The product isn't in the list" in printed
    assert sorted(path.name for path in tmp_path.iterdir()) == [
        "categories.png", "category-sales.csv", "daily-sales.png", "rejected-orders.csv", "report.xlsx",
    ]
    assert len(pd.read_csv(tmp_path / "rejected-orders.csv")) == 8
    assert pd.read_csv(tmp_path / "category-sales.csv").shape == (9, 3)
    assert (tmp_path / "daily-sales.png").read_bytes().startswith(b"\x89PNG")


def test_a_wrong_folder_gives_a_message(tmp_path, capsys):
    assert main(["--data", str(tmp_path)]) == 1
    assert "no order lists" in capsys.readouterr().err


def test_first_look_runs():
    result = subprocess.run([sys.executable, DATA.parent / "first_look.py"], capture_output=True, encoding="utf-8", check=True)
    assert result.stdout.startswith("(109, 9)")
