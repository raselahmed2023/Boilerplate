"""Answers a new order at once and sends the text message afterwards.

Run it with: uvicorn advanced.background_tasks:app --port 4001
"""

import asyncio
import logging

from fastapi import BackgroundTasks, FastAPI, status

from app.core.errors import add_error_handlers
from app.schemas.order import NewOrder, Order
from app.services.dependencies import Orders
from app.services.order_service import OrderService
from app.services.product_service import PRODUCTS, ProductService

logger = logging.getLogger("uvicorn.error")

app = FastAPI(title="Orders with a text message")
app.state.orders = OrderService(ProductService(PRODUCTS))
add_error_handlers(app)


async def send_sms(phone: str, text: str) -> None:
    """Stands in for a request to an SMS service, which can take a few seconds."""
    await asyncio.sleep(3)
    logger.info("SMS to the number ending in %s: %s", phone[-3:], text)


async def confirm_by_sms(order: Order) -> None:
    try:
        await send_sms(order.customer.phone, f"We have your order. Total: ৳{order.total:,}")
    except Exception:
        # The customer already has the answer, so only the log can tell the staff.
        logger.exception("No SMS was sent for order %s", order.id)


@app.post("/api/orders", status_code=status.HTTP_201_CREATED)
async def create_order(new_order: NewOrder, orders: Orders, background: BackgroundTasks) -> Order:
    order = await orders.create(new_order)
    background.add_task(confirm_by_sms, order)
    return order
