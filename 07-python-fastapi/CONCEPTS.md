# Python + FastAPI concepts

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

FastAPI builds web APIs from ordinary Python functions with type hints. It uses the types to check requests, convert values and write the documentation. These concepts come from an API that shows a shop's products and manages its orders.

<!-- contents -->
**Beginner:** [FastAPI App and APIRouter](#fastapi-app-and-apirouter) · [Path, Query and Body Parameters](#path-query-and-body-parameters) · [HTTP Status Codes](#http-status-codes) · [Response Models](#response-models) · [Automatic Swagger Documentation](#automatic-swagger-documentation) · [Environment Config](#environment-config)

**Intermediate:** [Pydantic v2 Validation](#pydantic-v2-validation) · [Dependency Injection](#dependency-injection) · [async def vs def](#async-def-vs-def) · [HTTPException and Custom Handlers](#httpexception-and-custom-handlers) · [Middleware and CORS](#middleware-and-cors) · [API Testing](#api-testing)

**Advanced:** [Lifespan: Startup and Shutdown](#lifespan-startup-and-shutdown) · [Dependencies with yield](#dependencies-with-yield) · [Background Tasks](#background-tasks) · [WebSockets](#websockets) · [Streaming Responses](#streaming-responses)
<!-- /contents -->

## FastAPI App and APIRouter
<!-- id: app-and-apirouter; level: beginner -->

`FastAPI()` creates the **app**, which receives every request. An **APIRouter** groups the addresses of one topic in its own file. `prefix` sets the beginning of every address, and `tags` groups them in the documentation.

A **decorator** such as `@router.get("")` connects a method and an address to the function below it. `app.include_router(...)` then adds the router to the app.

<!-- example -->
### Real-world example: showing one product

```python app/routers/products.py
@router.get("/{product_id}", responses=error_docs(404))
async def get_product(product_id: str, products: Products) -> Product:
    return await products.get(product_id)
```

The router's prefix is `/api/products`, so this function answers `/api/products/floor-rug`. FastAPI turns the returned product into JSON.

<!-- mistake -->
### Common mistake: putting `/{product_id}` before a fixed address

FastAPI uses the first address that matches. If `/{product_id}` comes before `/popular`, then "popular" is treated as a product id. Put fixed addresses first.

## Path, Query and Body Parameters
<!-- id: path-query-body; level: beginner -->

FastAPI looks at your function's parameters to decide where each value comes from:

| Parameter | Comes from | Example |
|---|---|---|
| Its name is in the address, like `{order_id}` | Path | `/api/orders/42` |
| A simple type, such as `int` or `str` | Query | `?page=2` |
| A Pydantic model | Body | The JSON of a new order |

Values are converted to the type you wrote, so `page` really is a number. If that isn't possible, the client gets a `422` answer.

<!-- example -->
### Real-world example: filters and pages for orders

```python app/routers/orders.py
async def list_orders(
    orders: Orders,
    order_status: Annotated[OrderStatus | None, Query(alias="status")] = None,
    page: Annotated[int, Query(ge=1, le=1_000_000)] = 1,
    limit: Annotated[int, Query(ge=1, le=50)] = 10,
) -> OrderPage:
```

`ge` means "at least" and `le` means "at most". Nobody can ask for more than 50 orders at once, so one request can't keep the server busy.

<!-- mistake -->
### Common mistake: expecting a single value from the body

A simple parameter such as `status: str` is read from the address, even in a `PATCH` request. Put body values into a Pydantic model, as `StatusChange` does here.

## HTTP Status Codes
<!-- id: status-codes; level: beginner -->

Every answer has a number that tells the client what happened. FastAPI sends `200` for success unless you choose another code.

| Code | Meaning | In this API |
|---|---|---|
| `200` | OK | The data was found |
| `201` | Created | The order was placed |
| `400` | Bad request | The JSON is broken |
| `401` | Unauthorized | The API key is missing or wrong |
| `404` | Not found | There is no such product |
| `409` | Conflict | Not enough in stock |
| `422` | Invalid values | The phone number is wrong |
| `500` | Server error | An unexpected problem |

<!-- example -->
### Real-world example: a new order

```python app/routers/orders.py
@router.post("", status_code=status.HTTP_201_CREATED, responses=error_docs(400, 404, 409, 422))
async def create_order(new_order: NewOrder, orders: Orders, response: Response) -> Order:
    """Anyone can place an order. The shop works out the prices."""
    order = await orders.create(new_order)
    response.headers["Location"] = f"/api/orders/{order.id}"
    return order
```

`201` says that something new exists, and the `Location` header says where to find it.

<!-- mistake -->
### Common mistake: returning an error with status 200

`return {"error": "Not found"}` is sent with `200`, so the client thinks everything went well. Raise an exception instead, and the answer gets the right code.

## Response Models
<!-- id: response-models; level: beginner -->

The return type of your function is its **response model**. FastAPI checks the answer against it, leaves out every other field and shows its shape in the documentation.

So you decide exactly what leaves the server. A cost price or a password that isn't in the model is never sent.

<!-- example -->
### Real-world example: Python names inside, JSON names outside

```python app/schemas/common.py
class ApiModel(BaseModel):
    """Python code uses snake_case, while the JSON uses camelCase."""

    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True)
```

Every schema extends `ApiModel`. The code can use `unit_price`, while a JavaScript website receives `unitPrice`.

<!-- mistake -->
### Common mistake: one model for input and output

If one `Order` model were used for both, customers would have to send a `total` that the shop should work out itself. Use separate models, such as `NewOrder` and `Order`.

## Automatic Swagger Documentation
<!-- id: swagger-docs; level: beginner -->

FastAPI writes the documentation from your code. Start the server and open `/docs`. You see every address with its parameters and possible answers, and you can send real requests with **Try it out**.

`/openapi.json` holds the same information for programs. Other tools can use it to create client code. **OpenAPI** is the name of this format, and **Swagger UI** is the page that shows it.

<!-- example -->
### Real-world example: documenting the possible errors

```python app/schemas/common.py
def error_docs(*statuses: int) -> dict[int | str, dict[str, type[ErrorResponse]]]:
    """Shows the possible errors in the automatic documentation."""
    return {status: {"model": ErrorResponse} for status in statuses}
```

`responses=error_docs(404)` tells readers that the product may not exist and what the error looks like.

<!-- mistake -->
### Common mistake: forgetting that everyone can see `/docs`

On a public server, the page is open to all visitors. That is fine for a public API. For a private one, turn it off with `FastAPI(docs_url=None, redoc_url=None, openapi_url=None)`. This only hides the page, so staff addresses still need their key.

## Environment Config
<!-- id: environment-config; level: beginner -->

Settings such as secret keys belong in **environment variables**, not in the code. While you develop, you keep them in a `.env` file.

`BaseSettings` from `pydantic-settings` reads and checks them. `api_key` is filled from `API_KEY`. If a value is missing, the server doesn't start and tells you which one.

<!-- example -->
### Real-world example: the settings of this API

```python app/core/config.py
api_key: SecretStr = Field(min_length=16)
allowed_origin: str
```

`SecretStr` shows `**********` when it is printed, so the key doesn't end up in your logs by accident.

<!-- mistake -->
### Common mistake: committing `.env`

A secret stays in the Git history even after you delete the file. Commit only `.env.example`. If a real key was committed, create a new one straight away.

## Pydantic v2 Validation
<!-- id: pydantic-validation; level: intermediate -->

A **Pydantic** model describes what valid data looks like. FastAPI checks each request against it before your function runs, so your code only ever sees valid data.

- `Field(ge=1, le=10)` limits a value
- `StringConstraints(pattern=...)` checks text against a pattern
- `StrEnum` allows only certain words
- `@field_validator` adds a rule of your own

<!-- example -->
### Real-world example: a rule for the whole list

```python app/schemas/order.py
@field_validator("items")
@classmethod
def list_each_product_once(cls, items: list[NewOrderItem]) -> list[NewOrderItem]:
    if len({item.product_id for item in items}) < len(items):
        raise ValueError("List each product only once.")
    return items
```

A set keeps only different values. If it is shorter than the list, a product appears twice.

<!-- mistake -->
### Common mistake: using examples from Pydantic v1

Many articles still show the old names. In v2, `@validator` became `@field_validator`, `.dict()` became `.model_dump()` and `class Config` became `model_config`.

## Dependency Injection
<!-- id: dependency-injection; level: intermediate -->

With **Dependency Injection**, a function says what it needs and FastAPI provides it. You write `Depends(...)` with a function that prepares the value.

It suits things that many addresses share, such as services, settings, a database connection or a login check. In tests, you can replace any dependency with your own version.

<!-- example -->
### Real-world example: letting only staff through

```python app/core/security.py
async def require_staff(
    credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(bearer)],
    settings: Annotated[Settings, Depends(get_settings)],
) -> None:
```

This dependency has two dependencies of its own. Any address with `dependencies=[Depends(require_staff)]` is now for staff only.

<!-- mistake -->
### Common mistake: calling the function yourself

Write `Depends(get_settings)`, not `Depends(get_settings())`. FastAPI needs the function itself, so that it can call it for each request.

## async def vs def
<!-- id: async-def-vs-def; level: intermediate -->

A server often waits, for example for a database. With `async def` and `await`, it can answer other customers in the meantime.

| Write | When |
|---|---|
| `async def` | You use `await`, or the work is very short |
| `def` | You call a slow library that doesn't support `await` |

FastAPI runs a normal `def` function in a separate thread, so it doesn't block the others.

<!-- example -->
### Real-world example: an order and its PDF invoice

```python Two kinds of work
@router.get("/{order_id}")
async def get_order(order_id: UUID, orders: Orders) -> Order:
    return await orders.get(order_id)


@router.get("/{order_id}/invoice")
def download_invoice(order_id: UUID) -> Response:
    pdf = create_pdf(order_id)  # Slow, and has no await
    return Response(pdf, media_type="application/pdf")
```

The first function waits with `await`. The second one keeps a thread busy while the PDF is made, but other customers still get their answers. The invoice is only an illustration and isn't part of this project.

<!-- mistake -->
### Common mistake: slow code inside `async def`

`time.sleep(5)` or `requests.get(...)` inside `async def` stops the whole server for everyone. Use `await asyncio.sleep(5)` and an async library such as `httpx2`, or write a normal `def`.

## HTTPException and Custom Handlers
<!-- id: exception-handlers; level: intermediate -->

`raise HTTPException(404, "Not found")` stops the function and sends an error. That is enough for small apps.

In a larger one, services should not know about HTTP. They raise their own exceptions, and an **exception handler** turns them into answers. Every error then has the same shape.

<!-- example -->
### Real-world example: from a shop problem to an answer

```python app/core/errors.py
@app.exception_handler(ShopError)
async def handle_shop_error(request: Request, error: ShopError) -> JSONResponse:
    return error_response(error.status, error.code, str(error))
```

`NotFoundError` and `ConflictError` both extend `ShopError`, so this one handler answers them all.

<!-- mistake -->
### Common mistake: sending the real error to the client

`str(error)` is fine for messages you wrote yourself. For an unexpected error, it can reveal file names or passwords. The last handler in `errors.py` therefore sends only a general message.

## Middleware and CORS
<!-- id: middleware-and-cors; level: intermediate -->

**Middleware** runs around every request. The code before `await call_next(request)` runs first, then your function, then the code after it. It suits logging and measuring time.

**CORS** is about browsers. A page on one address can't read answers from another address unless your API allows it. `CORSMiddleware` sends the headers that do so.

<!-- example -->
### Real-world example: measuring every request

```python app/main.py
async def log_duration(request: Request, call_next: Callable[[Request], Awaitable[Response]]) -> Response:
    started = perf_counter()
    response = await call_next(request)
    duration = (perf_counter() - started) * 1000
    logger.info("%s %s took %.1f ms", request.method, request.url.path, duration)
    return response
```

The log now shows lines such as `GET /api/products took 0.9 ms`, so slow requests are easy to find.

<!-- mistake -->
### Common mistake: allowing every website

`allow_origins=["*"]` is handy while you try things out, but it lets any website read your API's answers. List your own website's address. CORS also doesn't replace a login, because tools such as `curl` ignore it.

## API Testing
<!-- id: api-testing; level: intermediate -->

`TestClient` sends requests to your app without starting a server, so tests are fast. **pytest** runs every function whose name starts with `test_`, and `assert` checks the result.

A **fixture** prepares something for a test, such as a client or a sample order. A test receives it by writing its name as a parameter.

<!-- example -->
### Real-world example: an order that can't be filled

```python tests/test_orders.py
def test_an_order_that_cannot_be_filled_takes_nothing(client, new_order):
    new_order["items"] = [{"productId": "tote-bag", "quantity": 1}, {"productId": "floor-rug", "quantity": 4}]
    response = client.post("/api/orders", json=new_order)

    assert response.status_code == 409
    assert response.json()["error"]["message"] == 'Only 3 of "Floor rug" left in stock.'
    assert stock_of(client, "tote-bag") == 24
```

The last line matters most: when one product is missing, the other one must stay in stock too.

<!-- mistake -->
### Common mistake: testing only what works

Customers also send wrong phone numbers, broken JSON and orders that are too large. Test those cases as well, because that is where most surprises hide.

## Lifespan: Startup and Shutdown
<!-- id: lifespan; level: advanced -->

Some things should be ready before the first request arrives, such as a pool of database connections, an HTTP client or a large file in memory. Opening them again for every request would be slow.

The time from the start of the server to its end is called its **lifespan**. A dependency with `scope="lifespan"` runs once, when the server starts, and all requests share its value. The part after `yield` runs when the server stops.

This form is new in FastAPI 0.166. Older code and most videos show another one, which still works: a function with `@asynccontextmanager` that you pass as `FastAPI(lifespan=...)`. Don't use `@app.on_event("startup")` any more, because it is deprecated.

<!-- example -->
### Real-world example: one client for a price screen

```python advanced/lifespan.py
async def open_shop_client() -> AsyncIterator[AsyncClient]:
    # When the server starts
    async with AsyncClient(base_url="http://localhost:4000", timeout=5) as client:
        logger.info("Ready to ask the order API")
        yield client
    # When the server stops
    logger.info("The connections to the order API are closed")


ShopClient = Annotated[AsyncClient, Depends(open_shop_client, scope="lifespan")]
```

A screen in the shop window asks the order API for prices. A function only has to write `shop: ShopClient` to use the client. It keeps its connections open between the requests, so each question is answered faster. When the server stops, `async with` closes them.

<!-- mistake -->
### Common mistake: testing without `with`

`TestClient(app)` alone doesn't run the startup, and FastAPI reports that the dependency "was not initialized". Write `with TestClient(app) as client:`. The startup then runs at the beginning of the block and the shutdown at its end.

## Dependencies with yield
<!-- id: dependencies-with-yield; level: advanced -->

A dependency can also clean up. Your function gets the value from `yield`, and the code after it runs later. Put it in `finally` if it must run even after an error. An error in your function appears at the `yield`. If you catch it there, raise it again.

`scope` decides when the last part runs:

| `scope` | The part after `yield` runs |
|---|---|
| `"function"` | After your function, before the answer is sent |
| `"request"`, if you write nothing | After the answer was sent |

In a test, you can replace a dependency: `app.dependency_overrides[database_file] = test_file`. Here, `test_file` is a function that returns another path. Everything that needs `database_file` then uses it.

<!-- example -->
### Real-world example: a payment is saved completely or not at all

```python advanced/transactions.py
def open_transaction(file: DatabaseFile) -> Iterator[sqlite3.Connection]:
    # FastAPI may use another thread for each step, so SQLite must allow that.
    database = sqlite3.connect(file, check_same_thread=False)
    try:
        yield database
        database.commit()  # Skipped if the request fails
    finally:
        database.close()  # Always runs, and forgets what wasn't committed


# With "function", the commit runs before the answer is sent.
Transaction = Annotated[sqlite3.Connection, Depends(open_transaction, scope="function")]
```

A payment needs two changes: one new line in the book, and a smaller amount that the customer owes. If the second one fails, `commit` never runs, and the first one isn't saved either. `close` runs in both cases.

<!-- mistake -->
### Common mistake: saving after the answer

With the usual scope, the commit would run after the answer was sent. If the disk is full, the customer has already read "201 Created", but nothing was saved. Use `scope="function"` for a commit. The usual scope is right for things that the answer still needs, such as a file that is being sent.

## Background Tasks
<!-- id: background-tasks; level: advanced -->

Customers shouldn't have to wait for work that doesn't change their answer, such as sending an SMS. Add a parameter with the type `BackgroundTasks` and hand over the work: `add_task(function, value)`. FastAPI sends the answer first and then runs the tasks, one after the other, in the same process.

This suits short work that may fail now and then. The tasks exist only in the server's memory. If the server crashes, they are lost, and nobody tries again after an error.

If the work is important, takes minutes or needs a second try, use a **queue** such as Celery with Redis. The tasks are then stored outside your server, and other programs, the **workers**, carry them out.

<!-- example -->
### Real-world example: an SMS after the order

```python advanced/background_tasks.py
async def confirm_by_sms(order: Order) -> None:
    try:
        await send_sms(order.customer.phone, f"We have your order. Total: ৳{order.total:,}")
    except Exception:
        # The customer already has the answer, so only the log can tell the staff.
        logger.exception("No SMS was sent for order %s", order.id)


@app.post("/api/orders", status_code=status.HTTP_201_CREATED)
async def create_order(new_order: NewOrder, orders: Orders, background: BackgroundTasks) -> Order:
    order = await orders.create(new_order)
    background.add_task(confirm_by_sms, order)
    return order
```

The SMS service needs three seconds here, but the customer has the answer after a few milliseconds. By then, nobody can send an error to the customer any more. So the task catches it and writes the order's id to the log.

<!-- mistake -->
### Common mistake: leaving the important part to a task

If you save the order itself in a background task, the customer reads "201 Created" before anything is saved. After a crash, the order is gone. Save first, then answer, and leave only the message to the task.

## WebSockets
<!-- id: websockets; level: advanced -->

Normally the browser asks and the server answers. A **WebSocket** is a connection that stays open, so the server can send something at any time. This suits chats and live displays.

- `accept()` opens the connection.
- `send_json()` sends a message, and `receive_text()` waits for one.
- When the other side leaves, `receive_text()` raises `WebSocketDisconnect`.

In the browser, `new WebSocket("wss://…")` starts the connection. If it breaks, your JavaScript has to open a new one.

uvicorn needs one more package for this: `python -m pip install websockets`. And CORS doesn't protect a WebSocket, so check in your own code who may connect.

<!-- example -->
### Real-world example: customers follow their order

```python advanced/live_status.py
@app.websocket("/api/orders/{order_id}/live")
async def follow_order(socket: WebSocket, order_id: UUID) -> None:
    try:
        order = await app.state.orders.get(order_id)
    except NotFoundError:
        raise WebSocketException(status.WS_1008_POLICY_VIOLATION) from None

    await socket.accept()
    watchers.add((order_id, socket))
    try:
        await socket.send_json({"status": order.status})
        while True:
            await socket.receive_text()  # Waits until the customer leaves
    except WebSocketDisconnect:
        pass
    finally:
        watchers.discard((order_id, socket))
```

`watchers` holds all open connections. When staff change a status, `LiveOrders` in the same file sends it to everyone who is watching this order. `finally` removes the connection in every case, or the set would only grow. The messages contain no name or phone number, because everyone who has the order's id can connect.

<!-- mistake -->
### Common mistake: expecting it to work with several processes

Each server process has its own `watchers`. If the customer is connected to one process and the change arrives at another, no message is sent. With several processes, pass the changes on through a shared service, such as Redis.

## Streaming Responses
<!-- id: streaming-responses; level: advanced -->

Usually, the server builds the whole answer in memory and then sends it. For a report with 100,000 rows, that is a waste, and a few such requests at once can fill the memory.

A `StreamingResponse` takes a generator. It sends each part as soon as `yield` hands it over, and then the part can be forgotten. The download also starts at once.

This only helps if every step works in small pieces. If you first load all rows into a list, the memory is already full. The parts shouldn't be tiny either. In our test, 50,000 rows took 18 seconds when sent one by one, and less than one second in parts of 1,000.

<!-- example -->
### Real-world example: a year of sales as a CSV file

```python advanced/csv_report.py
def csv_parts(sales: Iterable[Sale], rows_per_part: int = 1000) -> Iterator[str]:
    part = StringIO()
    part.write("\ufeff")  # Helps Excel to show Bangla text
    writer = csv.writer(part)
    writer.writerow(["date", "product", "quantity", "total"])
    for number, sale in enumerate(sales, start=1):
        writer.writerow(sale)
        if number % rows_per_part == 0:
            yield part.getvalue()
            part.seek(0)
            part.truncate()  # Start again with an empty part
    yield part.getvalue()
```

The function that answers the request returns `StreamingResponse(csv_parts(sales), media_type="text/csv")`. `part` is a small file in memory. It is emptied after every 1,000 rows, so the report never needs more than about half a megabyte, however long it is.

<!-- mistake -->
### Common mistake: counting on an error code in the middle

The status `200` is sent before the first part. If the database fails at row 50,000, it is too late for a `500`. The connection breaks off, and the customer has half a file. So check the login and the filters before you return the `StreamingResponse`.
