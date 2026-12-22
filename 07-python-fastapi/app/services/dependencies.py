"""Gives the routers the services they ask for."""

from typing import Annotated

from fastapi import Depends, Request

from app.services.order_service import OrderService
from app.services.product_service import ProductService


async def get_product_service(request: Request) -> ProductService:
    service: ProductService = request.app.state.products
    return service


async def get_order_service(request: Request) -> OrderService:
    service: OrderService = request.app.state.orders
    return service


Products = Annotated[ProductService, Depends(get_product_service)]
Orders = Annotated[OrderService, Depends(get_order_service)]
