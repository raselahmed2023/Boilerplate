"""Reusable wrappers for functions."""

import logging
from collections.abc import Callable
from functools import wraps
from time import perf_counter
from typing import ParamSpec, TypeVar

Params = ParamSpec("Params")
Result = TypeVar("Result")

logger = logging.getLogger(__name__)


def log_duration(function: Callable[Params, Result]) -> Callable[Params, Result]:
    """Records how long a function takes, even if it fails."""

    @wraps(function)
    def wrapper(*args: Params.args, **kwargs: Params.kwargs) -> Result:
        started = perf_counter()
        try:
            return function(*args, **kwargs)
        finally:
            logger.debug("%s took %.1f ms", function.__name__, (perf_counter() - started) * 1000)

    return wrapper
