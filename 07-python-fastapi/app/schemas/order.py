"""What an order looks like, and which values are allowed."""

from datetime import datetime
from enum import StrEnum
from typing import Annotated
from uuid import UUID

from pydantic import Field, StringConstraints, field_validator

from app.schemas.common import ApiModel


class Area(StrEnum):
    INSIDE_DHAKA = "inside-dhaka"
    OUTSIDE_DHAKA = "outside-dhaka"


class OrderStatus(StrEnum):
    PENDING = "pending"
    PACKED = "packed"
    SHIPPED = "shipped"
    DELIVERED = "delivered"
    CANCELLED = "cancelled"


Name = Annotated[str, StringConstraints(strip_whitespace=True, min_length=2, max_length=80)]
Phone = Annotated[str, StringConstraints(pattern=r"^(\+88)?01[3-9][0-9]{8}$")]


class Customer(ApiModel):
    name: Name
    phone: Phone


class NewOrderItem(ApiModel):
    product_id: str = Field(min_length=1, max_length=80)
    quantity: int = Field(ge=1, le=10, strict=True)


class NewOrder(ApiModel):
    customer: Customer
    area: Area
    items: list[NewOrderItem] = Field(min_length=1, max_length=20)

    @field_validator("items")
    @classmethod
    def list_each_product_once(cls, items: list[NewOrderItem]) -> list[NewOrderItem]:
        if len({item.product_id for item in items}) < len(items):
            raise ValueError("List each product only once.")
        return items


class StatusChange(ApiModel):
    status: OrderStatus


class OrderLine(ApiModel):
    product_id: str
    name: str
    unit_price: int
    quantity: int
    line_total: int


class Order(ApiModel):
    id: UUID
    status: OrderStatus
    customer: Customer
    area: Area
    items: list[OrderLine]
    subtotal: int
    delivery_charge: int
    total: int
    created_at: datetime


class Pagination(ApiModel):
    page: int
    limit: int
    total: int


class OrderPage(ApiModel):
    data: list[Order]
    pagination: Pagination
