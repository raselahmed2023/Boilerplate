"""The addresses under /api/orders."""

from typing import Annotated
from uuid import UUID

from fastapi import APIRouter, Depends, Query, Response, status

from app.core.security import require_staff
from app.schemas.common import error_docs
from app.schemas.order import NewOrder, Order, OrderPage, OrderStatus, StatusChange
from app.services.dependencies import Orders

router = APIRouter(prefix="/api/orders", tags=["Orders"])

# Orders contain names and phone numbers, so only staff can see them.
STAFF_ONLY = [Depends(require_staff)]


@router.post("", status_code=status.HTTP_201_CREATED, responses=error_docs(400, 404, 409, 422))
async def create_order(new_order: NewOrder, orders: Orders, response: Response) -> Order:
    """Anyone can place an order. The shop works out the prices."""
    order = await orders.create(new_order)
    response.headers["Location"] = f"/api/orders/{order.id}"
    return order


@router.get("", dependencies=STAFF_ONLY, responses=error_docs(401, 422))
async def list_orders(
    orders: Orders,
    order_status: Annotated[OrderStatus | None, Query(alias="status")] = None,
    page: Annotated[int, Query(ge=1, le=1_000_000)] = 1,
    limit: Annotated[int, Query(ge=1, le=50)] = 10,
) -> OrderPage:
    return await orders.list_orders(order_status, page, limit)


@router.get("/{order_id}", dependencies=STAFF_ONLY, responses=error_docs(401, 404, 422))
async def get_order(order_id: UUID, orders: Orders) -> Order:
    return await orders.get(order_id)


@router.patch("/{order_id}/status", dependencies=STAFF_ONLY, responses=error_docs(400, 401, 404, 409, 422))
async def change_status(order_id: UUID, change: StatusChange, orders: Orders) -> Order:
    return await orders.change_status(order_id, change.status)
