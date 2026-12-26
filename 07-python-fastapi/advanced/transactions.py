"""A book of what customers owe. Every payment is saved completely or not at all.

Run it with: uvicorn advanced.transactions:app --port 4001
"""

import sqlite3
from collections.abc import Iterator
from contextlib import closing
from pathlib import Path
from typing import Annotated

from fastapi import Depends, FastAPI, HTTPException, status
from pydantic import Field

from app.schemas.common import ApiModel
from app.schemas.order import Name


def database_file() -> Path:
    """The tests replace this with a temporary file."""
    return Path("customer-dues.db")


DatabaseFile = Annotated[Path, Depends(database_file, scope="lifespan")]


def create_tables(file: DatabaseFile) -> None:
    with closing(sqlite3.connect(file)) as database:
        database.executescript("""
            CREATE TABLE IF NOT EXISTS customers (name TEXT PRIMARY KEY, due INTEGER NOT NULL);
            CREATE TABLE IF NOT EXISTS payments (customer TEXT NOT NULL, amount INTEGER NOT NULL);
            INSERT OR IGNORE INTO customers VALUES ('Nusrat Jahan', 1200), ('Karim Uddin', 450);
        """)


def open_transaction(file: DatabaseFile) -> Iterator[sqlite3.Connection]:
    # FastAPI may use another thread for each step, so SQLite must allow that.
    database = sqlite3.connect(file, check_same_thread=False)
    try:
        yield database
        database.commit()  # Skipped if the request fails
    finally:
        database.close()  # Always runs, and forgets what wasn't committed


# With "function", the commit runs before the answer is sent.
Transaction = Annotated[sqlite3.Connection, Depends(open_transaction, scope="function")]


class Payment(ApiModel):
    customer: Name
    amount: int = Field(ge=1, strict=True)  # In whole taka


class Due(ApiModel):
    customer: str
    due: int


app = FastAPI(title="Customer dues", dependencies=[Depends(create_tables, scope="lifespan")])


@app.post("/api/payments", status_code=status.HTTP_201_CREATED)
def record_payment(payment: Payment, database: Transaction) -> Due:
    database.execute("INSERT INTO payments VALUES (?, ?)", (payment.customer, payment.amount))
    row = database.execute(
        "UPDATE customers SET due = due - :amount WHERE name = :customer AND due >= :amount RETURNING due",
        payment.model_dump(),
    ).fetchone()
    if row is None:
        raise HTTPException(409, "This customer doesn't owe that much.")  # The payment above is undone
    return Due(customer=payment.customer, due=row[0])
