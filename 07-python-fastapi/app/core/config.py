"""Settings that differ between your computer and the real server."""

from functools import lru_cache

from pydantic import Field, SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    # Real environment variables win over the values in .env.
    # Error messages must not show the key, so the input stays hidden.
    model_config = SettingsConfigDict(env_file=".env", extra="ignore", hide_input_in_errors=True)

    api_key: SecretStr = Field(min_length=16)
    allowed_origin: str


@lru_cache
def get_settings() -> Settings:
    """Reads the settings once and then reuses them."""
    return Settings()
