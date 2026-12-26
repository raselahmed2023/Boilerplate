"""A sales report as a CSV file. It is sent in parts, so its size doesn't matter.

Run it with: uvicorn advanced.csv_report:app --port 4001
"""

import csv
from collections.abc import Iterable, Iterator
from datetime import date, timedelta
from io import StringIO
from typing import Annotated

from fastapi import Depends, FastAPI, Query
from fastapi.responses import StreamingResponse

from app.core.security import require_staff
from app.services.product_service import PRODUCTS

Sale = tuple[date, str, int, int]

app = FastAPI(title="Sales report")


def read_sales(count: int) -> Iterator[Sale]:
    """Stands in for a database cursor, which hands over one row at a time."""
    for number in range(count):
        product = PRODUCTS[number % len(PRODUCTS)]
        quantity = number % 4 + 1
        yield date(2026, 1, 1) + timedelta(days=number // 300), product.name, quantity, product.price * quantity


def csv_parts(sales: Iterable[Sale], rows_per_part: int = 1000) -> Iterator[str]:
    part = StringIO()
    part.write("\ufeff")  # Helps Excel to show Bangla text
    writer = csv.writer(part)
    writer.writerow(["date", "product", "quantity", "total"])
    for number, sale in enumerate(sales, start=1):
        writer.writerow(sale)
        if number % rows_per_part == 0:
            yield part.getvalue()
            part.seek(0)
            part.truncate()  # Start again with an empty part
    yield part.getvalue()


@app.get("/api/reports/sales.csv", dependencies=[Depends(require_staff)])
async def sales_report(rows: Annotated[int, Query(ge=1, le=1_000_000)] = 100_000) -> StreamingResponse:
    download = {"Content-Disposition": 'attachment; filename="sales.csv"'}
    return StreamingResponse(csv_parts(read_sales(rows)), media_type="text/csv", headers=download)
