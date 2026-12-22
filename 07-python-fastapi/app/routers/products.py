"""The addresses under /api/products."""

from typing import Annotated

from fastapi import APIRouter, Query

from app.schemas.common import error_docs
from app.schemas.product import Product, ProductList
from app.services.dependencies import Products

router = APIRouter(prefix="/api/products", tags=["Products"])


@router.get("", responses=error_docs(422))
async def list_products(
    products: Products,
    search: Annotated[str, Query(max_length=80)] = "",
    in_stock: Annotated[bool | None, Query(alias="inStock")] = None,
) -> ProductList:
    return ProductList(data=await products.list_products(search, in_stock))


@router.get("/{product_id}", responses=error_docs(404))
async def get_product(product_id: str, products: Products) -> Product:
    return await products.get(product_id)
