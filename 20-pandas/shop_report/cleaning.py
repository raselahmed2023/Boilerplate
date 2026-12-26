"""Turns the raw order lists into tidy orders. The raw table itself never changes."""

import pandas as pd

AREA_NAMES = {"ঢাকা": "Dhaka", "Chittagong": "Chattogram", "Barisal": "Barishal"}
PAYMENT_NAMES = {"cod": "cash", "cash on delivery": "cash", "mobile wallet": "wallet"}
BANGLA_DIGITS = str.maketrans("০১২৩৪৫৬৭৮৯", "0123456789")


def tidy_text(orders: pd.DataFrame) -> pd.DataFrame:
    """Gives every area, code, way of paying and status one spelling."""
    return orders.assign(
        order_id=orders["order_id"].str.strip(),
        customer=orders["customer"].str.replace(r"\s+", " ", regex=True).str.strip().str.title(),
        area=orders["area"].str.strip().str.title().replace(AREA_NAMES),
        product_code=orders["product_code"].str.strip().str.upper(),
        payment=orders["payment"].str.strip().str.lower().replace(PAYMENT_NAMES),
        status=orders["status"].str.strip().str.lower(),
    )


def read_number(column: pd.Series) -> pd.Series:
    """Finds the number in texts such as "৳1,250", "850.00" and "২ pcs"."""
    text = column.str.translate(BANGLA_DIGITS).str.replace(",", "")
    digits = text.str.extract(r"(-?[0-9]+(?:\.[0-9]+)?)", expand=False)
    return pd.to_numeric(digits).astype("Int64")  # Refuses 850.5 instead of cutting it off


def read_date(column: pd.Series) -> pd.Series:
    """The website writes 2026-10-05, and the phone list writes 05/10/2026."""
    website = pd.to_datetime(column, format="%Y-%m-%d", errors="coerce")
    phone = pd.to_datetime(column, format="%d/%m/%Y", errors="coerce")
    return website.fillna(phone)


def fill_gaps(orders: pd.DataFrame, products: pd.DataFrame) -> pd.DataFrame:
    """Fills a missing price from the price list and names what nobody wrote down."""
    list_price = orders["product_code"].map(products.set_index("code")["price"])
    return orders.assign(
        unit_price=orders["unit_price"].fillna(list_price.astype("Int64")),
        area=orders["area"].fillna("Unknown"),
        payment=orders["payment"].fillna("unknown"),
    )


def clean_orders(raw: pd.DataFrame, products: pd.DataFrame) -> pd.DataFrame:
    """The whole cleaning, one step after another."""
    return (
        raw.pipe(tidy_text)
        .assign(
            ordered_on=read_date(raw["ordered_on"]),
            quantity=read_number(raw["quantity"]),
            unit_price=read_number(raw["unit_price"]),
        )
        .drop_duplicates(subset="order_id")
        .pipe(fill_gaps, products)
        .reset_index(drop=True)
    )


def split_orders(orders: pd.DataFrame, products: pd.DataFrame) -> tuple[pd.DataFrame, pd.DataFrame]:
    """Separates usable orders from those that a person must look at."""
    problem = pd.Series("", index=orders.index).case_when([
        (orders["ordered_on"].isna(), "The date can't be read"),
        (~orders["product_code"].isin(products["code"]), "The product isn't in the list"),
        (orders["quantity"].isna(), "The quantity can't be read"),
        (~orders["quantity"].between(1, 50).fillna(True), "The quantity can't be right"),
    ])
    usable = orders[problem == ""].astype({"quantity": "int64", "unit_price": "int64"})
    return usable, orders.assign(problem=problem)[problem != ""]
