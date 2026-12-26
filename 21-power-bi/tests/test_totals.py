"""Compares check_totals.py with a second calculation in SQL, which shares no code with it."""
import sqlite3
from datetime import date

import pytest

import check_totals as shop
from check_totals import DATA, load, read


@pytest.fixture(scope="module")
def lines():
    return load()


@pytest.fixture(scope="module")
def sql():
    database = sqlite3.connect(":memory:")
    for name, files in {
        "products": ["products.csv"], "areas": ["areas.csv"], "customers": ["customers.csv"],
        "raw_sales": ["sales/2024.csv", "sales/2025.csv", "sales/2026.csv"],
    }.items():
        rows = [row for file in files for row in read(DATA / file)]
        database.execute(f"CREATE TABLE {name} ({', '.join(rows[0])})")
        database.executemany(f"INSERT INTO {name} VALUES ({', '.join('?' * len(rows[0]))})", [tuple(row.values()) for row in rows])
    database.execute("""
        CREATE TABLE sales AS
        SELECT s.OrderNo, s.Channel, s.Quantity * 1 AS Quantity, s.Quantity * s.UnitPrice - s.Discount AS Amount,
               s.Quantity * p.CostPrice AS Cost, p.Product, UPPER(TRIM(p.Category)) AS Category, a.Division, a.ManagerEmail,
               SUBSTR(s.OrderDate, 7) || '-' || SUBSTR(s.OrderDate, 4, 2) || '-' || SUBSTR(s.OrderDate, 1, 2) AS Day,
               SUBSTR(s.DeliveryDate, 7) || '-' || SUBSTR(s.DeliveryDate, 4, 2) AS DeliveryMonth
        FROM (SELECT DISTINCT * FROM raw_sales) AS s
        JOIN products AS p USING (ProductID)
        JOIN (SELECT DISTINCT CustomerID, AreaID FROM customers) AS c USING (CustomerID)
        JOIN areas AS a USING (AreaID)
        WHERE s.Status = 'Delivered'
    """)
    return lambda query, *values: database.execute(query, values).fetchone()[0]


@pytest.mark.parametrize(("measure", "query"), [
    (shop.total_sales, "SELECT SUM(Amount) FROM sales"),
    (shop.orders, "SELECT COUNT(DISTINCT OrderNo) FROM sales"),
    (shop.items_sold, "SELECT SUM(Quantity) FROM sales"),
    (shop.total_cost, "SELECT SUM(Cost) FROM sales"),
    (shop.profit, "SELECT SUM(Amount - Cost) FROM sales"),
    (shop.profit_margin, "SELECT SUM(Amount - Cost) * 1.0 / SUM(Amount) FROM sales"),
    (shop.average_order, "SELECT SUM(Amount) * 1.0 / COUNT(DISTINCT OrderNo) FROM sales"),
    (shop.online_sales, "SELECT SUM(Amount) FROM sales WHERE Channel <> 'Shop'"),
    (shop.large_orders, "SELECT COUNT(*) FROM (SELECT 1 FROM sales GROUP BY OrderNo HAVING SUM(Amount) >= 5000)"),
    (shop.average_daily_sales, "SELECT AVG(Total) FROM (SELECT SUM(Amount) AS Total FROM sales GROUP BY Day)"),
    (shop.best_product, "SELECT Product FROM sales GROUP BY Product ORDER BY SUM(Amount) DESC LIMIT 1"),
])
def test_measure_agrees_with_sql(lines, sql, measure, query):
    result = measure(lines)
    assert result == (pytest.approx(sql(query)) if isinstance(result, float) else sql(query))


@pytest.mark.parametrize("division", ["Dhaka", "Chattogram", "Sylhet", "Rajshahi", "Khulna"])
def test_division_agrees_with_sql(lines, sql, division):
    assert shop.total_sales(shop.keep(lines, division=division)) == sql("SELECT SUM(Amount) FROM sales WHERE Division = ?", division)


@pytest.mark.parametrize("category", ["Textiles", "Lighting", "Decor", "Kitchen"])
def test_category_agrees_with_sql(lines, sql, category):
    assert shop.total_sales(shop.keep(lines, category=category)) == sql("SELECT SUM(Amount) FROM sales WHERE Category = UPPER(?)", category)


def test_a_manager_sees_only_the_own_divisions(lines, sql):
    seen = shop.keep(lines, manager="tanvir@example.com")
    assert {line.customer.division for line in seen} == {"Rajshahi", "Khulna"}
    assert shop.total_sales(seen) == sql("SELECT SUM(Amount) FROM sales WHERE ManagerEmail = 'tanvir@example.com'")


def test_last_year_is_fair_only_with_the_same_days(lines, sql):
    last_sale = max(line.order_date for line in lines)
    assert shop.sales_last_year(lines, 2026) == sql("SELECT SUM(Amount) FROM sales WHERE Day LIKE '2025%'")
    assert shop.sales_same_days_last_year(lines, 2026, last_sale) == sql("SELECT SUM(Amount) FROM sales WHERE Day BETWEEN '2025-01-01' AND '2025-11-30'")
    assert shop.sales_last_year(lines, 2025) == shop.sales_same_days_last_year(lines, 2025, last_sale)
    assert shop.sales_last_year(lines, 2024) == 0 and shop.growth(5, 0) is None


def test_a_year_before_a_leap_day():
    assert shop.one_year_earlier(date(2028, 2, 29)) == date(2027, 2, 28)
    assert shop.one_year_earlier(date(2026, 11, 30)) == date(2025, 11, 30)


def test_the_last_sale_counts_for_the_whole_shop(sql, capsys):
    # The last order from Rajshahi is on 26 November, but the measure removes the filter on the division.
    shop.main(["--division", "Rajshahi"])
    same_days = sql("SELECT SUM(Amount) FROM sales WHERE Division = 'Rajshahi' AND Day BETWEEN '2025-01-01' AND '2025-11-30'")
    assert shop.taka(same_days) in capsys.readouterr().out.splitlines()[-1]


def test_december_2026_has_deliveries_but_no_orders(lines, sql):
    assert shop.total_sales(shop.between(lines, date(2026, 12, 1), date(2026, 12, 31))) == 0
    assert shop.sales_by_delivery_date(lines, 2026, 12) == sql("SELECT SUM(Amount) FROM sales WHERE DeliveryMonth = '2026-12'") > 0


def test_the_fiscal_year_starts_in_july():
    assert [shop.fiscal_year(day) for day in (date(2025, 6, 30), date(2025, 7, 1))] == ["FY 2025", "FY 2026"]


def test_without_sales_there_is_nothing_to_divide():
    assert shop.average_order([]) is shop.profit_margin([]) is shop.average_daily_sales([]) is shop.best_product([]) is None


def test_command_line_filters_like_slicers(capsys):
    shop.main(["--year", "2026", "--division", "Dhaka"])
    assert "Total Sales" in capsys.readouterr().out
    with pytest.raises(SystemExit, match="No sales"):
        shop.main(["--division", "Atlantis"])
