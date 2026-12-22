import json
from pathlib import Path

import pytest

from shop_manager.cli import main

SAMPLE = Path(__file__).parent.parent / "data" / "december-expenses.csv"


@pytest.fixture
def run(tmp_path, capsys):
    """Runs a command and returns its exit code, output and errors."""

    def run_command(*words):
        code = main(["--records", str(tmp_path / "records.json"), *words])
        return code, *capsys.readouterr()

    return run_command


def test_expenses_are_grouped_by_category(run):
    run("import", str(SAMPLE))
    code, output, _ = run("expenses", "--month", "2026-12")

    assert code == 0
    assert "transport        ৳1,550.00" in output
    assert "total           ৳41,000.50" in output
    assert run("expenses", "--month", "2026-11")[1] == "No expenses found.\n"


def test_restock_then_sell(run):
    run("restock", "Storage basket", "10", "650")
    assert run("sell", "storage basket", "4")[1] == "Sold 4 x Storage basket for ৳2,600.00. 6 left.\n"


def test_a_failed_sale_changes_nothing(run, tmp_path):
    run("restock", "Storage basket", "3", "650")
    code, output, errors = run("sell", "Storage basket", "5")

    assert (code, output) == (1, "")
    assert errors == "Can't sell 5 of Storage basket: only 3 in stock.\n"
    saved = json.loads((tmp_path / "records.json").read_text(encoding="utf-8"))
    assert saved["stock"][0]["quantity"] == 3


def test_a_bad_import_adds_nothing(run, tmp_path):
    bad = tmp_path / "bad.csv"
    bad.write_text("date,category,amount\n2026-12-01,rent,18000\n2026-12-02,rent,free\n", encoding="utf-8")

    assert run("import", str(bad))[0] == 1
    assert run("expenses")[1] == "No expenses found.\n"
