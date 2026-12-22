"""Lets only staff through."""

import secrets
from typing import Annotated

from fastapi import Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from app.core.config import Settings, get_settings

bearer = HTTPBearer(auto_error=False, description="The API_KEY from .env")


async def require_staff(
    credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(bearer)],
    settings: Annotated[Settings, Depends(get_settings)],
) -> None:
    sent = credentials.credentials if credentials else ""
    expected = settings.api_key.get_secret_value()

    # This comparison takes the same time however much of the key is right.
    if not secrets.compare_digest(sent.encode(), expected.encode()):
        raise HTTPException(401, "Send a valid API key.", headers={"WWW-Authenticate": "Bearer"})
