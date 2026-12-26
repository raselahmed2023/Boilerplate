import pandas as pd
import pytest

from shop_report.large_files import SMALL_TYPES, main, make_large_file, megabytes, sales_by_area


@pytest.fixture(scope="module")
def path(tmp_path_factory):
    path = tmp_path_factory.mktemp("large") / "many-orders.csv"
    make_large_file(path, rows=5000)
    return path


def test_parts_give_the_same_totals_as_the_whole_file(path):
    whole = pd.read_csv(path).query("status == 'delivered'")
    expected = (whole["quantity"] * whole["unit_price"]).groupby(whole["area"]).sum()
    assert sales_by_area(path, rows_at_once=700).to_dict() == expected.to_dict()


def test_small_types_keep_the_values_and_save_memory(path):
    usual, small = pd.read_csv(path), pd.read_csv(path, dtype=SMALL_TYPES, parse_dates=["ordered_on"])
    assert small["quantity"].sum() == usual["quantity"].sum()
    assert small["area"].tolist() == usual["area"].tolist()
    assert megabytes(small) < megabytes(usual) / 2


def test_the_demonstration_runs(tmp_path, capsys):
    main(tmp_path, rows=2000)
    assert "as Parquet" in capsys.readouterr().out
