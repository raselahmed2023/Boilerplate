"""Puts the API together. Run it with: uvicorn app.main:app --reload --port 4000"""

import logging
from collections.abc import Awaitable, Callable
from time import perf_counter

from fastapi import FastAPI, Request, Response
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import get_settings
from app.core.errors import add_error_handlers
from app.routers import orders, products
from app.services.order_service import OrderService
from app.services.product_service import PRODUCTS, ProductService

logger = logging.getLogger("uvicorn.error")


async def log_duration(request: Request, call_next: Callable[[Request], Awaitable[Response]]) -> Response:
    started = perf_counter()
    response = await call_next(request)
    duration = (perf_counter() - started) * 1000
    logger.info("%s %s took %.1f ms", request.method, request.url.path, duration)
    return response


def create_app() -> FastAPI:
    """Builds a new app, so that every test can have its own."""
    settings = get_settings()
    app = FastAPI(title="Order API", version="1.0.0", description="A small shop's products and orders.")

    app.state.products = ProductService(PRODUCTS)
    app.state.orders = OrderService(app.state.products)

    app.middleware("http")(log_duration)
    app.add_middleware(
        CORSMiddleware,
        allow_origins=[settings.allowed_origin],
        allow_methods=["GET", "POST", "PATCH"],
        allow_headers=["Authorization", "Content-Type"],
        expose_headers=["Location"],
    )
    add_error_handlers(app)

    app.include_router(products.router)
    app.include_router(orders.router)

    @app.get("/health", tags=["Health"])
    async def health() -> dict[str, str]:
        return {"status": "ok"}

    return app


app = create_app()
