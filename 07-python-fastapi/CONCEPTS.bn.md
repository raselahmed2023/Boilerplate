# Python + FastAPI-এর ধারণাসমূহ

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

FastAPI দিয়ে Type Hint যুক্ত সাধারণ Python Function থেকেই ওয়েব API তৈরি করা যায়। Type দেখে এটি অনুরোধ যাচাই করে, মান রূপান্তর করে এবং API-এর নির্দেশিকাও লিখে দেয়। এখানকার ধারণাগুলো একটি দোকানের API থেকে নেওয়া হয়েছে, যা পণ্য দেখায় ও অর্ডার সামলায়।

<!-- contents -->
**প্রাথমিক স্তর:** [FastAPI App ও APIRouter](#fastapi-app-ও-apirouter) · [Path, Query ও Body Parameter](#path-query-ও-body-parameter) · [HTTP Status Code](#http-status-code) · [Response Model](#response-model) · [নিজে থেকে তৈরি Swagger নির্দেশিকা](#নিজে-থেকে-তৈরি-swagger-নির্দেশিকা) · [Environment-এর সেটিং](#environment-এর-সেটিং)

**মধ্যম স্তর:** [Pydantic v2 দিয়ে তথ্য যাচাই](#pydantic-v2-দিয়ে-তথ্য-যাচাই) · [Dependency Injection](#dependency-injection) · [async def ও def-এর পার্থক্য](#async-def-ও-def-এর-পার্থক্য) · [HTTPException ও নিজস্ব Handler](#httpexception-ও-নিজস্ব-handler) · [Middleware ও CORS](#middleware-ও-cors) · [API পরীক্ষা](#api-পরীক্ষা)

**উচ্চতর স্তর:** [Lifespan: সার্ভার চালু ও বন্ধ হওয়ার সময়](#lifespan-সার্ভার-চালু-ও-বন্ধ-হওয়ার-সময়) · [yield দিয়ে Dependency](#yield-দিয়ে-dependency) · [Background Task](#background-task) · [WebSocket](#websocket) · [Streaming Response](#streaming-response)
<!-- /contents -->

## FastAPI App ও APIRouter
<!-- id: app-and-apirouter; level: beginner -->

`FastAPI()` যে **App** তৈরি করে, সব অনুরোধ প্রথমে সেখানেই আসে। **APIRouter** একটি বিষয়ের সব ঠিকানা আলাদা একটি ফাইলে গুছিয়ে রাখে। প্রতিটি ঠিকানার শুরুর অংশ ঠিক করে `prefix`, আর নির্দেশিকার পাতায় ঠিকানাগুলো ভাগ করে দেখাতে লাগে `tags`।

`@router.get("")`-এর মতো **Decorator** একটি Method ও ঠিকানাকে তার নিচের Function-এর সঙ্গে যুক্ত করে। এরপর `app.include_router(...)` দিয়ে Router-টি App-এ যোগ করতে হয়।

<!-- example -->
### বাস্তব উদাহরণ: একটি পণ্য দেখানো

```python app/routers/products.py
@router.get("/{product_id}", responses=error_docs(404))
async def get_product(product_id: str, products: Products) -> Product:
    return await products.get(product_id)
```

Router-এর `prefix` হলো `/api/products`, তাই `/api/products/floor-rug` ঠিকানার উত্তর দেয় এই Function। ফেরত দেওয়া পণ্যটিকে FastAPI নিজেই JSON-এ রূপ দেয়।

<!-- mistake -->
### সাধারণ ভুল: নির্দিষ্ট ঠিকানার আগে `/{product_id}` লেখা

যে ঠিকানা আগে মিলে যায়, FastAPI সেটিই ব্যবহার করে। `/popular`-এর আগে `/{product_id}` থাকলে "popular" শব্দটিকেই পণ্যের পরিচয় ধরে নেওয়া হয়। তাই নির্দিষ্ট ঠিকানাগুলো আগে লিখুন।

## Path, Query ও Body Parameter
<!-- id: path-query-body; level: beginner -->

কোন মান কোথা থেকে আসবে, FastAPI তা Function-এর Parameter দেখেই ঠিক করে:

| Parameter | যেখান থেকে আসে | উদাহরণ |
|---|---|---|
| ঠিকানায় যার নাম আছে, যেমন `{order_id}` | Path | `/api/orders/42` |
| সাধারণ Type, যেমন `int` বা `str` | Query | `?page=2` |
| Pydantic Model | Body | নতুন অর্ডারের JSON |

মানগুলো আপনার লেখা Type-এ রূপান্তরিত হয়ে আসে, তাই `page` সত্যিই একটি সংখ্যা। রূপান্তর করা না গেলে উত্তরে `422` যায়।

<!-- example -->
### বাস্তব উদাহরণ: অর্ডার বাছাই ও পৃষ্ঠা ভাগ

```python app/routers/orders.py
async def list_orders(
    orders: Orders,
    order_status: Annotated[OrderStatus | None, Query(alias="status")] = None,
    page: Annotated[int, Query(ge=1, le=1_000_000)] = 1,
    limit: Annotated[int, Query(ge=1, le=50)] = 10,
) -> OrderPage:
```

`ge` মানে "কমপক্ষে" আর `le` মানে "সর্বোচ্চ"। একবারে ৫০টির বেশি অর্ডার চাওয়ার সুযোগ নেই, তাই একটি অনুরোধ সার্ভারকে ব্যস্ত করে রাখতে পারে না।

<!-- mistake -->
### সাধারণ ভুল: একটি সাধারণ মান Body থেকে আসবে ভাবা

`status: str`-এর মতো সাধারণ Parameter ঠিকানা থেকেই পড়া হয়, এমনকি `PATCH` অনুরোধেও। Body-এর মান একটি Pydantic Model-এ রাখুন, যেমন এখানে আছে `StatusChange`।

## HTTP Status Code
<!-- id: status-codes; level: beginner -->

প্রতিটি উত্তরের সঙ্গে একটি সংখ্যা থাকে, যা বলে দেয় কী ঘটেছে। কাজ সফল হলে FastAPI নিজে থেকে `200` পাঠায়, চাইলে অন্য সংখ্যাও ঠিক করে দেওয়া যায়।

| সংখ্যা | অর্থ | এই API-তে যখন আসে |
|---|---|---|
| `200` | সব ঠিক আছে | তথ্য পাওয়া গেছে |
| `201` | নতুন কিছু তৈরি হয়েছে | অর্ডার নেওয়া হয়েছে |
| `400` | অনুরোধ ঠিক নেই | JSON লেখায় ভুল আছে |
| `401` | পরিচয় নিশ্চিত নয় | API Key নেই বা ভুল |
| `404` | খুঁজে পাওয়া যায়নি | এমন কোনো পণ্য নেই |
| `409` | বর্তমান অবস্থার সঙ্গে মেলে না | মজুতে যথেষ্ট পণ্য নেই |
| `422` | মান গ্রহণযোগ্য নয় | ফোন নম্বর ভুল |
| `500` | সার্ভারের ত্রুটি | অপ্রত্যাশিত কোনো সমস্যা |

<!-- example -->
### বাস্তব উদাহরণ: একটি নতুন অর্ডার

```python app/routers/orders.py
@router.post("", status_code=status.HTTP_201_CREATED, responses=error_docs(400, 404, 409, 422))
async def create_order(new_order: NewOrder, orders: Orders, response: Response) -> Order:
    """Anyone can place an order. The shop works out the prices."""
    order = await orders.create(new_order)
    response.headers["Location"] = f"/api/orders/{order.id}"
    return order
```

`201` জানায় যে নতুন কিছু তৈরি হয়েছে, আর `Location` Header জানায় সেটি কোথায় পাওয়া যাবে।

<!-- mistake -->
### সাধারণ ভুল: 200 দিয়ে ত্রুটি পাঠানো

`return {"error": "Not found"}` লিখলে উত্তরটি `200` নিয়ে যায়, ফলে অপর পক্ষ ধরে নেয় সব ঠিক আছে। এর বদলে `raise` দিয়ে একটি Exception তৈরি করুন, তাহলে উত্তরে সঠিক সংখ্যাটি যাবে।

## Response Model
<!-- id: response-models; level: beginner -->

Function যে Type ফেরত দেয়, সেটিই তার **Response Model**। FastAPI উত্তরটি এর সঙ্গে মিলিয়ে দেখে, বাড়তি সব ঘর বাদ দেয় এবং নির্দেশিকায় এর গঠন দেখায়।

তাই সার্ভার থেকে ঠিক কী কী বাইরে যাবে তা আপনার হাতে। কেনা দাম বা পাসওয়ার্ড Model-এ না থাকলে তা কখনো বাইরে যায় না।

<!-- example -->
### বাস্তব উদাহরণ: ভেতরে Python-এর নাম, বাইরে JSON-এর নাম

```python app/schemas/common.py
class ApiModel(BaseModel):
    """Python code uses snake_case, while the JSON uses camelCase."""

    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True)
```

প্রতিটি Schema তৈরি হয়েছে `ApiModel` থেকে। কোডে লেখা যায় `unit_price`, আর JavaScript দিয়ে বানানো ওয়েবসাইট পায় `unitPrice`।

<!-- mistake -->
### সাধারণ ভুল: নেওয়া ও পাঠানোর জন্য একই Model ব্যবহার করা

দুই কাজেই একটি `Order` Model থাকলে ক্রেতাকে `total` পাঠাতে হতো, অথচ সেই হিসাব করার কথা দোকানের। তাই `NewOrder` ও `Order`-এর মতো আলাদা Model রাখুন।

## নিজে থেকে তৈরি Swagger নির্দেশিকা
<!-- id: swagger-docs; level: beginner -->

FastAPI আপনার কোড থেকেই API-এর নির্দেশিকা লিখে দেয়। সার্ভার চালু করে `/docs` খুলুন। সেখানে প্রতিটি ঠিকানা, তার Parameter ও সম্ভাব্য উত্তর দেখা যায়, আর **Try it out** চেপে সত্যিকারের অনুরোধও পাঠানো যায়।

একই তথ্য অন্য প্রোগ্রামের পড়ার উপযোগী করে রাখা থাকে `/openapi.json` ঠিকানায়। তা দেখে অন্য টুল API ব্যবহারের কোড তৈরি করে দিতে পারে। এই তথ্য লেখার নিয়মটির নাম **OpenAPI**, আর যে পেজে তা দেখা যায় তার নাম **Swagger UI**।

<!-- example -->
### বাস্তব উদাহরণ: সম্ভাব্য ত্রুটিগুলো নির্দেশিকায় দেখানো

```python app/schemas/common.py
def error_docs(*statuses: int) -> dict[int | str, dict[str, type[ErrorResponse]]]:
    """Shows the possible errors in the automatic documentation."""
    return {status: {"model": ErrorResponse} for status in statuses}
```

`responses=error_docs(404)` লেখা থাকলে পাঠক জানতে পারেন যে পণ্যটি না-ও পাওয়া যেতে পারে এবং তখন উত্তর দেখতে কেমন হবে।

<!-- mistake -->
### সাধারণ ভুল: `/docs` যে সবাই দেখতে পান তা ভুলে যাওয়া

সবার জন্য খোলা সার্ভারে এই পেজটিও যে কেউ দেখতে পারেন। API সবার জন্য হলে তাতে অসুবিধা নেই। নিজেদের ব্যবহারের API হলে `FastAPI(docs_url=None, redoc_url=None, openapi_url=None)` লিখে এটি বন্ধ করুন। এতে শুধু পেজটি আড়াল হয়, কর্মীদের ঠিকানায় Key-এর যাচাই থাকতেই হবে।

## Environment-এর সেটিং
<!-- id: environment-config; level: beginner -->

গোপন Key-এর মতো সেটিং কোডে না লিখে **Environment Variable**-এ রাখতে হয়। কোড লেখার সময় এগুলো থাকে `.env` ফাইলে।

`pydantic-settings`-এর `BaseSettings` এগুলো পড়ে ও যাচাই করে। `api_key`-এর মান আসে `API_KEY` থেকে। কোনো মান না থাকলে সার্ভার চালু হয় না এবং কোনটি নেই তা জানিয়ে দেয়।

<!-- example -->
### বাস্তব উদাহরণ: এই API-এর সেটিং

```python app/core/config.py
api_key: SecretStr = Field(min_length=16)
allowed_origin: str
```

`SecretStr` ছাপাতে গেলে শুধু `**********` দেখা যায়, তাই ভুল করে Log-এ Key চলে যাওয়ার ভয় থাকে না।

<!-- mistake -->
### সাধারণ ভুল: `.env` ফাইল Git-এ জমা দেওয়া

ফাইলটি পরে মুছে ফেললেও গোপন মানটি Git-এর ইতিহাসে থেকে যায়। শুধু `.env.example` জমা দিন। আসল Key জমা পড়ে গেলে সঙ্গে সঙ্গে নতুন একটি তৈরি করুন।

## Pydantic v2 দিয়ে তথ্য যাচাই
<!-- id: pydantic-validation; level: intermediate -->

সঠিক তথ্য দেখতে কেমন হবে, তার বর্ণনা থাকে **Pydantic** Model-এ। আপনার Function চলার আগেই FastAPI প্রতিটি অনুরোধ এর সঙ্গে মিলিয়ে দেখে। তাই আপনার কোডে শুধু সঠিক তথ্যই পৌঁছায়।

- `Field(ge=1, le=10)` মানের সীমা ঠিক করে
- `StringConstraints(pattern=...)` লেখাটি নির্দিষ্ট ধাঁচের কি না দেখে
- `StrEnum` শুধু নির্দিষ্ট কয়েকটি শব্দ গ্রহণ করে
- `@field_validator` দিয়ে নিজের নিয়ম যোগ করা যায়

<!-- example -->
### বাস্তব উদাহরণ: পুরো তালিকার জন্য একটি নিয়ম

```python app/schemas/order.py
@field_validator("items")
@classmethod
def list_each_product_once(cls, items: list[NewOrderItem]) -> list[NewOrderItem]:
    if len({item.product_id for item in items}) < len(items):
        raise ValueError("List each product only once.")
    return items
```

Set-এ একই মান দুবার থাকে না। তাই তালিকার চেয়ে Set ছোট হলে বোঝা যায় কোনো পণ্য দুবার লেখা হয়েছে।

<!-- mistake -->
### সাধারণ ভুল: Pydantic v1-এর উদাহরণ দেখে লেখা

অনেক লেখায় এখনো পুরোনো নামগুলো পাওয়া যায়। v2-তে `@validator` হয়েছে `@field_validator`, `.dict()` হয়েছে `.model_dump()`, আর `class Config` হয়েছে `model_config`।

## Dependency Injection
<!-- id: dependency-injection; level: intermediate -->

**Dependency Injection**-এ একটি Function শুধু বলে দেয় তার কী কী লাগবে, আর FastAPI সেগুলো এনে দেয়। যে Function মানটি তৈরি করে, তাকে `Depends(...)`-এর ভেতরে লিখতে হয়।

Service, সেটিং, ডেটাবেসের সংযোগ বা লগইন যাচাইয়ের মতো যেসব জিনিস অনেক ঠিকানায় লাগে, সেগুলোর জন্য এটি আদর্শ। পরীক্ষার সময় যেকোনো Dependency বদলে নিজের বানানো একটি বসানো যায়।

<!-- example -->
### বাস্তব উদাহরণ: শুধু কর্মীদের ঢুকতে দেওয়া

```python app/core/security.py
async def require_staff(
    credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(bearer)],
    settings: Annotated[Settings, Depends(get_settings)],
) -> None:
```

এই Dependency-র নিজেরও দুটি Dependency আছে। এখন কোনো ঠিকানায় `dependencies=[Depends(require_staff)]` লিখলেই সেটি শুধু কর্মীদের জন্য হয়ে যায়।

<!-- mistake -->
### সাধারণ ভুল: Function-টি নিজেই চালিয়ে ফেলা

`Depends(get_settings())` নয়, লিখুন `Depends(get_settings)`। FastAPI-এর দরকার Function-টি, যাতে প্রতিটি অনুরোধের সময় সে নিজেই তা চালাতে পারে।

## async def ও def-এর পার্থক্য
<!-- id: async-def-vs-def; level: intermediate -->

সার্ভারকে প্রায়ই অপেক্ষা করতে হয়, যেমন ডেটাবেসের উত্তরের জন্য। `async def` ও `await` ব্যবহার করলে সেই ফাঁকে সে অন্য ক্রেতাদের উত্তর দিতে পারে।

| যা লিখবেন | যখন লিখবেন |
|---|---|
| `async def` | ভেতরে `await` থাকলে, অথবা কাজটি খুব ছোট হলে |
| `def` | `await` সমর্থন করে না এমন ধীর Library ব্যবহার করলে |

সাধারণ `def` Function-কে FastAPI আলাদা একটি Thread-এ চালায়, তাই অন্য অনুরোধগুলো আটকে থাকে না।

<!-- example -->
### বাস্তব উদাহরণ: অর্ডার ও তার PDF চালান

```python Two kinds of work
@router.get("/{order_id}")
async def get_order(order_id: UUID, orders: Orders) -> Order:
    return await orders.get(order_id)


@router.get("/{order_id}/invoice")
def download_invoice(order_id: UUID) -> Response:
    pdf = create_pdf(order_id)  # Slow, and has no await
    return Response(pdf, media_type="application/pdf")
```

প্রথম Function-টি `await` দিয়ে অপেক্ষা করে। দ্বিতীয়টি PDF তৈরির সময় একটি Thread ব্যস্ত রাখে, তবু অন্য ক্রেতারা উত্তর পেতে থাকেন। চালানের অংশটি শুধু বোঝানোর জন্য, এই প্রকল্পে সেটি নেই।

<!-- mistake -->
### সাধারণ ভুল: `async def`-এর ভেতরে ধীর কোড লেখা

`async def`-এর ভেতরে `time.sleep(5)` বা `requests.get(...)` লিখলে সবার জন্যই পুরো সার্ভার থেমে থাকে। এর বদলে `await asyncio.sleep(5)` ও `httpx2`-এর মতো Async Library ব্যবহার করুন, অথবা সাধারণ `def` লিখুন।

## HTTPException ও নিজস্ব Handler
<!-- id: exception-handlers; level: intermediate -->

`raise HTTPException(404, "Not found")` লিখলে Function থেমে যায় এবং ত্রুটির উত্তর চলে যায়। ছোট App-এর জন্য এটুকুই যথেষ্ট।

বড় App-এ Service-এর HTTP সম্পর্কে জানার কথা নয়। Service নিজস্ব Exception তৈরি করে, আর **Exception Handler** সেটিকে উত্তরে রূপ দেয়। এতে সব ত্রুটির গঠন একই থাকে।

<!-- example -->
### বাস্তব উদাহরণ: দোকানের সমস্যা থেকে উত্তর

```python app/core/errors.py
@app.exception_handler(ShopError)
async def handle_shop_error(request: Request, error: ShopError) -> JSONResponse:
    return error_response(error.status, error.code, str(error))
```

`NotFoundError` ও `ConflictError` দুটিই `ShopError` থেকে তৈরি, তাই এই একটি Handler সবগুলোর উত্তর দেয়।

<!-- mistake -->
### সাধারণ ভুল: আসল ত্রুটির বিবরণ বাইরে পাঠানো

নিজের লেখা বার্তার ক্ষেত্রে `str(error)` পাঠানো নিরাপদ। কিন্তু অপ্রত্যাশিত ত্রুটিতে ফাইলের নাম বা পাসওয়ার্ডও থাকতে পারে। তাই `errors.py`-এর শেষ Handler শুধু একটি সাধারণ বার্তা পাঠায়।

## Middleware ও CORS
<!-- id: middleware-and-cors; level: intermediate -->

**Middleware** প্রতিটি অনুরোধকে ঘিরে চলে। আগে চলে `await call_next(request)`-এর ওপরের কোড, তারপর আপনার Function, সবশেষে নিচের কোড। Log রাখা ও সময় মাপার কাজে এটি খুব উপযোগী।

**CORS** হলো ব্রাউজারের একটি নিয়ম। এক ঠিকানার পেজ অন্য ঠিকানার উত্তর পড়তে পারে না, যদি না আপনার API অনুমতি দেয়। অনুমতির Header-গুলো পাঠায় `CORSMiddleware`।

<!-- example -->
### বাস্তব উদাহরণ: প্রতিটি অনুরোধের সময় মাপা

```python app/main.py
async def log_duration(request: Request, call_next: Callable[[Request], Awaitable[Response]]) -> Response:
    started = perf_counter()
    response = await call_next(request)
    duration = (perf_counter() - started) * 1000
    logger.info("%s %s took %.1f ms", request.method, request.url.path, duration)
    return response
```

এখন Log-এ `GET /api/products took 0.9 ms`-এর মতো লাইন দেখা যায়, তাই ধীর অনুরোধগুলো সহজেই চেনা যায়।

<!-- mistake -->
### সাধারণ ভুল: সব ওয়েবসাইটকে অনুমতি দেওয়া

পরীক্ষার সময় `allow_origins=["*"]` সুবিধাজনক, কিন্তু এতে যেকোনো ওয়েবসাইট আপনার API-এর উত্তর পড়তে পারে। তাই নিজের ওয়েবসাইটের ঠিকানা লিখে দিন। আর CORS কখনো লগইনের বিকল্প নয়, কারণ `curl`-এর মতো টুল এটি মানে না।

## API পরীক্ষা
<!-- id: api-testing; level: intermediate -->

`TestClient` সার্ভার চালু না করেই App-এ অনুরোধ পাঠায়, তাই পরীক্ষা খুব দ্রুত শেষ হয়। `test_` দিয়ে শুরু হওয়া প্রতিটি Function চালায় **pytest**, আর ফলাফল মিলিয়ে দেখে `assert`।

**Fixture** পরীক্ষার জন্য আগে থেকে কিছু প্রস্তুত করে রাখে, যেমন একটি Client বা নমুনা অর্ডার। Parameter হিসেবে নামটি লিখলেই পরীক্ষাটি তা পেয়ে যায়।

<!-- example -->
### বাস্তব উদাহরণ: যে অর্ডার নেওয়া সম্ভব নয়

```python tests/test_orders.py
def test_an_order_that_cannot_be_filled_takes_nothing(client, new_order):
    new_order["items"] = [{"productId": "tote-bag", "quantity": 1}, {"productId": "floor-rug", "quantity": 4}]
    response = client.post("/api/orders", json=new_order)

    assert response.status_code == 409
    assert response.json()["error"]["message"] == 'Only 3 of "Floor rug" left in stock.'
    assert stock_of(client, "tote-bag") == 24
```

শেষ লাইনটিই সবচেয়ে গুরুত্বপূর্ণ। একটি পণ্য যথেষ্ট না থাকলে অন্য পণ্যটিও মজুত থেকে কমানো চলবে না।

<!-- mistake -->
### সাধারণ ভুল: শুধু সফল ঘটনাগুলো পরীক্ষা করা

ক্রেতারা ভুল ফোন নম্বর, ভাঙা JSON বা অতিরিক্ত বড় অর্ডারও পাঠান। এসবও পরীক্ষা করুন, কারণ অপ্রত্যাশিত সমস্যা বেশির ভাগ সময় এখানেই লুকিয়ে থাকে।

## Lifespan: সার্ভার চালু ও বন্ধ হওয়ার সময়
<!-- id: lifespan; level: advanced -->

কিছু জিনিস প্রথম অনুরোধ আসার আগেই তৈরি থাকা দরকার, যেমন ডেটাবেসের সংযোগগুলো, একটি HTTP Client বা মেমোরিতে রাখা বড় কোনো ফাইল। প্রতিটি অনুরোধে এগুলো নতুন করে খুললে উত্তর দিতে দেরি হয়।

সার্ভার চালু হওয়া থেকে বন্ধ হওয়া পর্যন্ত পুরো সময়টাকে বলে **Lifespan**। Dependency-তে `scope="lifespan"` লিখলে সেটি চলে মাত্র একবার, সার্ভার চালু হওয়ার সময়, আর সব অনুরোধ তার মানটি ভাগ করে ব্যবহার করে। `yield`-এর পরের অংশ চলে সার্ভার বন্ধ হওয়ার সময়।

এভাবে লেখার সুযোগ এসেছে FastAPI 0.166 থেকে। পুরোনো কোডে ও বেশির ভাগ ভিডিওতে অন্য একটি রূপ দেখবেন, যা এখনো চলে: `@asynccontextmanager` দেওয়া একটি Function, যা `FastAPI(lifespan=...)` লিখে দিতে হয়। তবে `@app.on_event("startup")` আর ব্যবহার করবেন না, এটি বাতিলের পথে।

<!-- example -->
### বাস্তব উদাহরণ: দাম দেখানোর পর্দার জন্য একটিই Client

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

দোকানের জানালায় রাখা একটি পর্দা অর্ডারের API থেকে দাম জেনে নেয়। Client-টি ব্যবহার করতে Function-এ শুধু `shop: ShopClient` লিখলেই হয়। দুই অনুরোধের মাঝখানেও এর সংযোগ খোলা থাকে, তাই উত্তর আসে তাড়াতাড়ি। সার্ভার বন্ধ হলে `async with` সংযোগগুলো বন্ধ করে দেয়।

<!-- mistake -->
### সাধারণ ভুল: `with` ছাড়া পরীক্ষা করা

শুধু `TestClient(app)` লিখলে চালু হওয়ার সময়ের কোড চলে না, আর FastAPI জানায় যে Dependency-টি "was not initialized"। লিখুন `with TestClient(app) as client:`। তাহলে ব্লকের শুরুতে চালু হওয়ার কোড চলবে, আর শেষে চলবে বন্ধ হওয়ার কোড।

## yield দিয়ে Dependency
<!-- id: dependencies-with-yield; level: advanced -->

Dependency কাজ শেষে সব গুছিয়েও রাখতে পারে। `yield` যে মান দেয়, আপনার Function সেটি পায়, আর তার পরের কোড চলে পরে। ত্রুটি হলেও যে কোড চলতেই হবে, সেটি রাখুন `finally`-তে। আপনার Function-এ ত্রুটি হলে তা দেখা দেয় `yield`-এর জায়গায়। সেখানে সেটি ধরলে আবার `raise` করুন।

শেষের অংশটি কখন চলবে, তা ঠিক করে `scope`:

| `scope` | `yield`-এর পরের অংশ কখন চলে |
|---|---|
| `"function"` | আপনার Function-এর পরে, উত্তর পাঠানোর আগে |
| `"request"`, কিছু না লিখলে এটিই | উত্তর পাঠানোর পরে |

পরীক্ষার সময় একটি Dependency বদলে দেওয়া যায়: `app.dependency_overrides[database_file] = test_file`। এখানে `test_file` একটি Function, যা অন্য একটি ফাইলের পথ ফেরত দেয়। যাদের `database_file` লাগে, তারা সবাই তখন এটিই পায়।

<!-- example -->
### বাস্তব উদাহরণ: বাকির টাকা জমা হবে পুরোটা, নয়তো একেবারেই না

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

একজন ক্রেতা টাকা দিলে দুটি পরিবর্তন লাগে: খাতায় নতুন একটি লাইন, আর তাঁর বাকির পরিমাণ কমানো। দ্বিতীয়টি ব্যর্থ হলে `commit` আর চলে না, ফলে প্রথমটিও জমা হয় না। `close` চলে দুই ক্ষেত্রেই।

<!-- mistake -->
### সাধারণ ভুল: উত্তর পাঠানোর পরে তথ্য জমা করা

`scope` না লিখলে `commit` চলত উত্তর পাঠানোর পরে। তখন ডিস্কে জায়গা না থাকলে ক্রেতা "201 Created" পেয়ে যেতেন, অথচ কিছুই জমা হতো না। তাই `commit`-এর জন্য লিখুন `scope="function"`। উত্তর পাঠানোর সময়ও যা লাগে, যেমন পাঠানো হচ্ছে এমন একটি ফাইল, তার জন্য `scope` না লেখাই ঠিক।

## Background Task
<!-- id: background-tasks; level: advanced -->

যে কাজে উত্তর বদলায় না, যেমন SMS পাঠানো, তার জন্য ক্রেতাকে বসিয়ে রাখা উচিত নয়। `BackgroundTasks` Type-এর একটি Parameter যোগ করুন এবং কাজটি তার হাতে দিন: `add_task(function, value)`। FastAPI আগে উত্তর পাঠায়, তারপর একই Process-এ কাজগুলো একটির পর একটি করে।

ছোট কাজ, যা মাঝেমধ্যে ব্যর্থ হলেও চলে, তার জন্য এটি মানায়। কাজগুলো থাকে শুধু সার্ভারের মেমোরিতে। সার্ভার হঠাৎ বন্ধ হয়ে গেলে সেগুলো হারিয়ে যায়, আর ত্রুটি হলে কেউ আবার চেষ্টা করে না।

কাজটি গুরুত্বপূর্ণ হলে, কয়েক মিনিট লাগলে বা আবার চেষ্টা করার দরকার হলে **Queue** ব্যবহার করুন, যেমন Redis-সহ Celery। তখন কাজগুলো জমা থাকে আপনার সার্ভারের বাইরে, আর সেগুলো করে অন্য কিছু প্রোগ্রাম, যাদের বলে **Worker**।

<!-- example -->
### বাস্তব উদাহরণ: অর্ডারের পরে একটি SMS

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

এখানে SMS পাঠাতে তিন সেকেন্ড লাগে, কিন্তু ক্রেতা উত্তর পান কয়েক মিলিসেকেন্ডেই। এরপর আর তাঁকে ত্রুটির কথা জানানোর উপায় থাকে না। তাই কাজটি নিজেই ত্রুটি ধরে এবং কোন অর্ডারে সমস্যা হলো তা Log-এ লিখে রাখে।

<!-- mistake -->
### সাধারণ ভুল: আসল কাজটিই পরে করার জন্য রেখে দেওয়া

অর্ডার জমা রাখার কাজটিই Background Task-এ দিলে কিছু জমা হওয়ার আগেই ক্রেতা "201 Created" পেয়ে যান। সার্ভার তখন হঠাৎ বন্ধ হলে অর্ডারটি আর পাওয়া যায় না। আগে জমা রাখুন, তারপর উত্তর দিন, আর পরের জন্য রাখুন শুধু বার্তা পাঠানো।

## WebSocket
<!-- id: websockets; level: advanced -->

সাধারণত ব্রাউজার প্রশ্ন করে, সার্ভার উত্তর দেয়। **WebSocket** এমন একটি সংযোগ, যা খোলা থাকে, তাই সার্ভার যেকোনো সময় কিছু পাঠাতে পারে। চ্যাট বা সরাসরি বদলাতে থাকা তথ্য দেখাতে এটি মানায়।

- `accept()` সংযোগটি খোলে।
- `send_json()` বার্তা পাঠায়, আর `receive_text()` বার্তার জন্য অপেক্ষা করে।
- অপর পক্ষ চলে গেলে `receive_text()` থেকে `WebSocketDisconnect` আসে।

ব্রাউজারে সংযোগ শুরু হয় `new WebSocket("wss://…")` দিয়ে। সেটি কেটে গেলে আপনার JavaScript-কেই নতুন করে খুলতে হয়।

এর জন্য uvicorn-এর আরও একটি Package লাগে: `python -m pip install websockets`। আর CORS দিয়ে WebSocket রক্ষা করা যায় না, তাই কে যুক্ত হতে পারবে তা নিজের কোডেই যাচাই করুন।

<!-- example -->
### বাস্তব উদাহরণ: ক্রেতা নিজের অর্ডারের খবর দেখছেন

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

খোলা সব সংযোগ থাকে `watchers`-এ। কর্মী কোনো অর্ডারের অবস্থা বদলালে একই ফাইলের `LiveOrders` সেটি পাঠিয়ে দেয় ওই অর্ডার যাঁরা দেখছেন তাঁদের সবার কাছে। `finally` সব ক্ষেত্রেই সংযোগটি সরিয়ে দেয়, নইলে `watchers` শুধু বড়ই হতো। অর্ডারের পরিচয় জানা থাকলে যে কেউ যুক্ত হতে পারেন, তাই বার্তায় নাম বা ফোন নম্বর নেই।

<!-- mistake -->
### সাধারণ ভুল: একাধিক Process-এও এটি চলবে ভাবা

প্রতিটি Process-এর `watchers` আলাদা। ক্রেতা একটি Process-এ যুক্ত, আর পরিবর্তনটি এল অন্যটিতে, এমন হলে কোনো বার্তা যায় না। একাধিক Process চালালে পরিবর্তনের খবর সবার কাছে পৌঁছাতে Redis-এর মতো একটি সাধারণ মাধ্যম ব্যবহার করুন।

## Streaming Response
<!-- id: streaming-responses; level: advanced -->

সাধারণত সার্ভার পুরো উত্তরটি মেমোরিতে তৈরি করে, তারপর পাঠায়। এক লাখ সারির একটি রিপোর্টে এটি অপচয়, আর এমন কয়েকটি অনুরোধ একসঙ্গে এলে মেমোরি ভরে যেতে পারে।

`StreamingResponse` একটি Generator নেয়। `yield` থেকে একটি অংশ পেলেই সেটি পাঠিয়ে দেয়, তারপর সেই অংশ আর মনে রাখতে হয় না। ডাউনলোডও শুরু হয় সঙ্গে সঙ্গে।

প্রতিটি ধাপ অল্প অল্প করে কাজ করলে তবেই লাভ হয়। আগে সব সারি একটি List-এ তুলে নিলে মেমোরি তখনই ভরে যায়। আবার অংশগুলো খুব ছোট হওয়াও ভালো নয়। আমাদের পরীক্ষায় ৫০,০০০ সারি একটি একটি করে পাঠাতে লেগেছে ১৮ সেকেন্ড, আর ১,০০০টি করে পাঠাতে এক সেকেন্ডেরও কম।

<!-- example -->
### বাস্তব উদাহরণ: সারা বছরের বিক্রির CSV ফাইল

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

যে Function অনুরোধের উত্তর দেয়, সে ফেরত দেয় `StreamingResponse(csv_parts(sales), media_type="text/csv")`। `part` হলো মেমোরিতে রাখা ছোট একটি ফাইল। প্রতি ১,০০০ সারির পর সেটি খালি করা হয়। তাই রিপোর্ট যত লম্বাই হোক, আধা মেগাবাইটের মতো মেমোরিতেই কাজ হয়ে যায়।

<!-- mistake -->
### সাধারণ ভুল: মাঝপথে ত্রুটির কোড পাঠানো যাবে ভাবা

প্রথম অংশের আগেই `200` চলে যায়। ৫০,০০০ নম্বর সারিতে গিয়ে ডেটাবেসে সমস্যা হলে তখন আর `500` পাঠানো যায় না। সংযোগ কেটে যায়, আর ক্রেতার হাতে থাকে অর্ধেক ফাইল। তাই লগইন ও বাছাইয়ের মানগুলো `StreamingResponse` ফেরত দেওয়ার আগেই যাচাই করুন।
