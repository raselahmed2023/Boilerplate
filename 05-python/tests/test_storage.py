from datetime import date
from decimal import Decimal

import pytest

from shop_manager.errors import InvalidEntryError, StorageError
from shop_manager.models import Category, Expense
from shop_manager.storage import load_records, open_records, read_expenses_csv, write_expenses_csv

VAN = Expense(date(2026, 12, 7), Category.TRANSPORT, Decimal("1200.00"), "কার্পেট পৌঁছানোর ভ্যান")


@pytest.fixture
def path(tmp_path):
    return tmp_path / "records.json"


def test_records_come_back_unchanged(path):
    with open_records(path) as records:
        records.expenses.append(VAN)
        records.add_stock("Coasters", 20, Decimal("320.00"))

    loaded = load_records(path)
    assert loaded.expenses == [VAN]
    assert loaded.find_item("coasters").quantity == 20


def test_nothing_is_saved_when_a_command_fails(path):
    with pytest.raises(RuntimeError):
        with open_records(path) as records:
            records.expenses.append(VAN)
            raise RuntimeError("power cut")

    assert not path.exists()


def test_damaged_records_give_a_clear_error(path):
    path.write_text("{not json", encoding="utf-8")
    with pytest.raises(StorageError, match="could not be read"):
        load_records(path)


def test_csv_files_can_be_exported_and_imported(tmp_path):
    file = tmp_path / "expenses.csv"
    write_expenses_csv(file, [VAN])
    assert list(read_expenses_csv(file)) == [VAN]


def test_a_csv_mistake_names_the_line(tmp_path):
    file = tmp_path / "expenses.csv"
    file.write_text("date,category,amount,note\n2026-12-01,rent,18000,\n2026-12-02,snacks,90,\n", encoding="utf-8")
    with pytest.raises(InvalidEntryError, match="line 3"):
        list(read_expenses_csv(file))
