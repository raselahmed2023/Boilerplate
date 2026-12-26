"""A price screen for the shop window. One client for the order API serves every request.

Start the order API on port 4000 first. Then run: uvicorn advanced.lifespan:app --port 4001
"""

import logging
from collections.abc import AsyncIterator
from typing import Annotated

from fastapi import Depends, FastAPI
from httpx2 import AsyncClient

logger = logging.getLogger("uvicorn.error")


async def open_shop_client() -> AsyncIterator[AsyncClient]:
    # When the server starts
    async with AsyncClient(base_url="http://localhost:4000", timeout=5) as client:
        logger.info("Ready to ask the order API")
        yield client
    # When the server stops
    logger.info("The connections to the order API are closed")


ShopClient = Annotated[AsyncClient, Depends(open_shop_client, scope="lifespan")]
app = FastAPI(title="Price screen")


@app.get("/prices")
async def show_prices(shop: ShopClient, search: str = "") -> list[str]:
    answer = await shop.get("/api/products", params={"search": search})
    answer.raise_for_status()
    return [f"{product['name']}: ৳{product['price']:,}" for product in answer.json()["data"]]
