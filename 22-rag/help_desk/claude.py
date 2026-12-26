"""The only file that talks to Claude."""

import os

from help_desk.errors import AnswerError

MODEL = os.environ.get("HELP_DESK_MODEL", "claude-opus-5-6")

# US dollars for a million tokens (input, output), December 2026: https://claude.com/pricing
PRICES = {"claude-opus-5-6": (4.00, 20.00), "claude-sonnet-5-6": (2.00, 10.00)}


def make_client():
    """Finds ANTHROPIC_API_KEY, or the sign-in from "ant auth login", by itself."""
    try:
        import anthropic  # Loaded only when it's needed
    except ModuleNotFoundError as error:
        raise AnswerError("Install the packages first: python -m pip install -r requirements.txt") from error

    try:
        client = anthropic.Anthropic()
        signed_in = client.api_key or client.auth_token or client.credentials
    except anthropic.CredentialsError:
        signed_in = False
    if not signed_in:
        raise AnswerError('Claude needs a sign-in. Run "ant auth login" or set ANTHROPIC_API_KEY, or use --answers quotes.')
    return client


def ask_claude(client, system: str, content: list[dict] | str, *, effort: str = "medium", schema: dict | None = None):
    """Sends one request and returns the complete response, or explains why there is none."""
    import anthropic

    output = {"effort": effort}
    if schema:
        output["format"] = {"type": "json_schema", "schema": schema}
    try:
        response = client.beta.messages.create(
            model=MODEL,
            max_tokens=16_000,
            system=system,
            messages=[{"role": "user", "content": content}],
            output_config=output,
            # If a safety check declines the request, another Claude model gets it.
            betas=["server-side-fallback-2026-07-01"],
            fallbacks="default",
        )
    except anthropic.AuthenticationError as error:
        raise AnswerError("Claude doesn't accept the key. Check ANTHROPIC_API_KEY.") from error
    except anthropic.RateLimitError as error:
        raise AnswerError("Too many requests at the moment. Try again in a minute.") from error
    except anthropic.APIStatusError as error:
        raise AnswerError(f"Claude refused the request: {error.message}") from error
    except anthropic.APIConnectionError as error:
        raise AnswerError("Claude can't be reached. Check your internet connection.") from error
    except anthropic.AnthropicError as error:
        raise AnswerError(f"Claude couldn't be asked: {error}") from error

    if response.stop_reason != "end_turn":
        raise AnswerError(f"Claude stopped early: {response.stop_reason}.")
    return response


def cost_of(response) -> float | None:
    """What a response cost in US dollars, or None if this file doesn't know the price."""
    if response.model not in PRICES:
        return None
    input_price, output_price = PRICES[response.model]
    return (response.usage.input_tokens * input_price + response.usage.output_tokens * output_price) / 1_000_000
