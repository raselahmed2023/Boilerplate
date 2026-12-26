import pandas as pd
import pytest

from shop_report.files import ORDER_COLUMNS, read_orders, write_workbook

ROW = "W-1,2026-10-05,Nusrat Jahan,Dhaka,007,1,220,cash,delivered\n"


def test_every_list_is_read_as_text(tmp_path):
    header = ",".join(ORDER_COLUMNS) + "\n"
    (tmp_path / "orders-2026-10.csv").write_text(header + ROW, encoding="utf-8")
    (tmp_path / "orders-2026-11.csv").write_text(header + ROW.replace("W-1", "W-2"), encoding="utf-8-sig")

    orders = read_orders(tmp_path)

    assert orders["order_id"].tolist() == ["W-1", "W-2"]
    assert orders.index.tolist() == [0, 1]
    assert orders["product_code"].tolist() == ["007", "007"]  # As a number, it would be 7
    assert set(orders.dtypes.astype(str)) == {"str"}


def test_a_missing_column_is_named(tmp_path):
    (tmp_path / "orders-2026-10.csv").write_text("order_id,area\nW-1,Dhaka\n", encoding="utf-8")
    with pytest.raises(ValueError, match="unit_price"):
        read_orders(tmp_path)


def test_a_folder_without_lists_gives_a_clear_error(tmp_path):
    with pytest.raises(FileNotFoundError, match="no order lists"):
        read_orders(tmp_path)


def test_the_workbook_has_a_sheet_for_each_table(tmp_path):
    table = pd.DataFrame({"sales": [2840, 5640]}, index=pd.Index(["2026-09", "2026-10"], name="month"))
    write_workbook(tmp_path / "report.xlsx", {"Months": table, "Copy": table})

    sheets = pd.read_excel(tmp_path / "report.xlsx", sheet_name=None, index_col="month", dtype={"month": "str"})

    assert list(sheets) == ["Months", "Copy"]
    pd.testing.assert_frame_equal(sheets["Months"], table)
