import pandas as pd

from shop_report import trends


def test_a_day_without_orders_counts_as_zero(sales):
    daily = trends.daily_sales(sales)
    assert len(daily) == 32  # From 1 September to 2 October
    assert daily["2026-09-02"] == 0
    assert daily["2026-10-01"] == 660 + 4800


def test_trend():
    daily = pd.Series(range(1, 15), index=pd.date_range("2026-09-24", periods=14))
    trend = trends.add_trend(daily)

    assert trend["week_average"].isna().sum() == 6  # The first full week ends on the seventh day
    assert trend["week_average"].iloc[6] == 4  # The average of 1 to 7
    assert trend["month_so_far"]["2026-09-30"] == 28
    assert trend["month_so_far"]["2026-10-01"] == 8  # A new month starts again
    assert trend["change"].iloc[-1] == 7


def test_rank_starts_again_in_each_category(sales):
    ranked = trends.rank_in_category(sales).set_index("name")["place"]
    assert ranked.to_dict() == {"Floor rug": 1, "Clay mug": 1, "Spice jar": 2}


def test_days_between_orders(sales):
    days = trends.days_between_orders(sales)
    assert days.dropna().to_dict() == {2: 30, 4: 1}  # Nusrat's second and third order
