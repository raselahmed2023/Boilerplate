"""Finds spelling mistakes in the formulas. Only Power BI itself can calculate them."""
import csv
import json
import re

import pytest

from formulas import PROJECT, measures, one_line, read, without_comments

MODEL = {
    "Sales": "OrderNo OrderDate DeliveryDate CustomerID ProductID Channel Quantity UnitPrice Discount Amount".split(),
    "Products": "ProductID Product ProductBn Category CostPrice ListPrice".split(),
    "Customers": "CustomerID Customer JoinedOn Area Division ManagerEmail".split(),
    "Date": ["Date", "Year", "Month No", "Month", "Year Month", "Weekday No", "Weekday", "Fiscal Year"],
}
# Every one of these was looked up on https://learn.microsoft.com/dax and https://learn.microsoft.com/powerquery-m
DAX_FUNCTIONS = set("""
    ADDCOLUMNS ALLSELECTED AVERAGEX CALCULATE CALENDAR CONCATENATEX COUNTROWS DATE DATEDIFF DISTINCTCOUNT DIVIDE EDATE
    FILTER FORMAT IF ISINSCOPE MAX MIN MONTH RANKX RELATED REMOVEFILTERS SAMEPERIODLASTYEAR SUM SUMMARIZECOLUMNS SUMX
    SWITCH TOPN TOTALYTD TRUE USERELATIONSHIP USERPRINCIPALNAME VALUES WEEKDAY YEAR
""".split())
M_FUNCTIONS = set("""
    Csv.Document File.Contents Folder.Files List.Select List.Transform Table.AddColumn Table.Combine Table.Distinct
    Table.ExpandTableColumn Table.NestedJoin Table.PromoteHeaders Table.RemoveColumns Table.SelectRows
    Table.TransformColumnTypes Table.TransformColumns Text.Combine Text.Lower Text.Proper Text.Split Text.Trim
""".split())
M_VALUES = {"Currency.Type", "Int64.Type", "JoinKind.LeftOuter", "QuoteStyle.Csv"}
# A variable can't have the name of a table or a reserved word: https://learn.microsoft.com/dax/var-dax
# These are the words from https://learn.microsoft.com/sql/mdx/mdx-reserved-words that somebody might choose.
RESERVED = set("""
    AFTER ALL AVERAGE BEFORE COLUMN COUNT CURRENT ERROR FILTER GROUP HEAD INDEX ITEM LAG LEAD LEVEL MAX MEASURE MEDIAN MEMBER
    MIN NAME PARENT RANK ROOT ROWS SCOPE SELF SET SORT SUM TAIL THIS TOTALS TYPE UNIQUE VALUE YTD
""".split())
DAX_FILES = sorted(path.name for path in (PROJECT / "measures").glob("*.dax"))
M_FILES = sorted(path.name for path in (PROJECT / "queries").glob("*.pq"))


def brackets_match(text: str) -> bool:
    code = re.sub(r'"[^"\n]*"', "", re.sub(r"//.*", "", text))
    open_brackets = []
    for sign in re.findall(r"[()\[\]{}]", code):
        if sign in "([{":
            open_brackets.append(sign)
        elif not open_brackets or open_brackets.pop() + sign not in ("()", "[]", "{}"):
            return False
    return not open_brackets


@pytest.mark.parametrize("name", DAX_FILES)
def test_dax_uses_only_names_that_exist(name):
    text = without_comments(read(f"measures/{name}"))
    code = re.sub(r'"[^"\n]*"', '""', text)
    assert brackets_match(text)
    assert set(re.findall(r"\b([A-Z][A-Z\d.]+)\s*\(", code)) <= DAX_FUNCTIONS
    for quoted, plain, column in re.findall(r"(?:'(\w+)'|(\b\w+))\[([^\]]+)\]", code):
        table = quoted or plain
        defined_here = f"MEASURE {table}[{column}]" in code
        assert defined_here or column in MODEL[table], f"{table}[{column}]"
    # Names without a table are measures. The date table and the roles use columns of the table they belong to.
    alone = set(re.findall(r"(?<![\w'])\[([^\]]+)\]", code))
    assert alone <= set(measures()) | {"Date", "Division", "ManagerEmail"}


@pytest.mark.parametrize("name", DAX_FILES)
def test_variables_have_free_names(name):
    names = set(re.findall(r"\bVAR (\w+)", without_comments(read(f"measures/{name}"))))
    assert not {name.upper() for name in names} & (RESERVED | {table.upper() for table in MODEL})


def test_all_measures_has_the_same_formulas():
    define = without_comments(read("measures/all-measures.dax")).split("EVALUATE")[0]
    together = {name: one_line(formula) for name, formula in re.findall(r"MEASURE Sales\[([^\]]+)\] =(.*?)(?=MEASURE|\Z)", define, re.S)}
    assert together == measures()


@pytest.mark.parametrize("name", M_FILES)
def test_m_uses_only_names_that_exist(name):
    text = without_comments(read(f"queries/{name}"))
    code = re.sub(r'"[^"\n]*"', "", text)
    assert brackets_match(text)
    assert set(re.findall(r"\b[A-Z]\w+\.[A-Z]\w+", code)) <= M_FUNCTIONS | M_VALUES


@pytest.mark.parametrize(("query", "file"), [
    ("Products", "products"), ("Areas", "areas"), ("Customers", "customers"), ("ReadSales", "sales/2026"),
])
def test_m_names_the_columns_of_the_file(query, file):
    typed = re.search(r"Table\.TransformColumnTypes\(Headers, \{(.*?)\n    \}", read(f"queries/{query}.pq"), re.S)[1]
    with (PROJECT / f"data/{file}.csv").open(encoding="utf-8", newline="") as data:
        assert re.findall(r'\{"(\w+)"', typed) == next(csv.reader(data))


def test_theme_has_a_name_and_real_colors():
    theme = json.loads(read("theme/shop-theme.json"))
    assert theme["name"] and len(set(theme["dataColors"])) == len(theme["dataColors"]) == 8
    assert all(re.fullmatch(r"#[0-9A-F]{6}", color) for color in theme["dataColors"])
