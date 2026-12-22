"""What all schemas share, and the shape of an error."""

from pydantic import BaseModel, ConfigDict
from pydantic.alias_generators import to_camel


class ApiModel(BaseModel):
    """Python code uses snake_case, while the JSON uses camelCase."""

    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True)


class ErrorDetail(ApiModel):
    field: str
    message: str


class ErrorInfo(ApiModel):
    code: str
    message: str
    details: list[ErrorDetail] = []


class ErrorResponse(ApiModel):
    error: ErrorInfo


def error_docs(*statuses: int) -> dict[int | str, dict[str, type[ErrorResponse]]]:
    """Shows the possible errors in the automatic documentation."""
    return {status: {"model": ErrorResponse} for status in statuses}
