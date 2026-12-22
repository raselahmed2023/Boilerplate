"""Gives every error the same shape."""

from collections.abc import Mapping, Sequence
from http import HTTPStatus

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException


class ShopError(Exception):
    """An expected problem. The services raise it without knowing about HTTP."""

    status = 400
    code = "bad_request"


class NotFoundError(ShopError):
    status = 404
    code = "not_found"


class ConflictError(ShopError):
    status = 409
    code = "conflict"


def error_response(
    status: int,
    code: str,
    message: str,
    details: Sequence[dict[str, str]] = (),
    headers: Mapping[str, str] | None = None,
) -> JSONResponse:
    body = {"error": {"code": code, "message": message, "details": list(details)}}
    return JSONResponse(body, status_code=status, headers=headers)


def add_error_handlers(app: FastAPI) -> None:
    @app.exception_handler(ShopError)
    async def handle_shop_error(request: Request, error: ShopError) -> JSONResponse:
        return error_response(error.status, error.code, str(error))

    @app.exception_handler(HTTPException)
    async def handle_http_error(request: Request, error: HTTPException) -> JSONResponse:
        code = HTTPStatus(error.status_code).phrase.lower().replace(" ", "_")
        return error_response(error.status_code, code, str(error.detail), headers=error.headers)

    @app.exception_handler(RequestValidationError)
    async def handle_validation_error(request: Request, error: RequestValidationError) -> JSONResponse:
        problems = error.errors()
        if any(problem["type"] == "json_invalid" for problem in problems):
            return error_response(400, "invalid_json", "The request body is not valid JSON.")

        details = [
            # The first part is "body" or "query"; the rest is the field.
            {"field": ".".join(map(str, problem["loc"][1:])), "message": problem["msg"]}
            for problem in problems
        ]
        return error_response(422, "validation_failed", "Some values are not valid.", details)

    @app.exception_handler(Exception)
    async def handle_unexpected_error(request: Request, error: Exception) -> JSONResponse:
        # The server's log gets the full details; the client doesn't.
        return error_response(500, "server_error", "Something went wrong. Please try again later.")
