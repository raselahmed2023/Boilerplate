export default {
  "app-and-apirouter": [
    {
      q: ['What does `prefix="/api/products"` on an `APIRouter` do?', '`APIRouter`-এ `prefix="/api/products"` দিলে কী হয়?'],
      a: [["Every address in the router begins with it", "Router-এর সব ঠিকানা এটি দিয়ে শুরু হয়"], ["It names the file", "এটি ফাইলের নাম দেয়"], ["It adds a login", "এটি লগইন যোগ করে"]],
      why: ["Inside the router, you write only the rest of the address.", "Router-এর ভেতরে শুধু ঠিকানার বাকি অংশ লিখতে হয়।"],
    },
    {
      q: ['A router has `prefix="/api/orders"`, and a function has `@router.get("/{order_id}")`. Which address does it answer?', 'Router-এ আছে `prefix="/api/orders"`, আর Function-এ আছে `@router.get("/{order_id}")`। এটি কোন ঠিকানার উত্তর দেয়?'],
      a: ["`/api/orders/42`", "`/orders/42`", "`/api/42`"],
      why: ["The `prefix` comes first, then the address from the decorator.", "আগে বসে `prefix`-এর অংশ, তারপর Decorator-এর ঠিকানা।"],
    },
    {
      q: ["`/{product_id}` stands above `/popular` in the same router. What happens to a request for `/popular`?", "একই Router-এ `/popular`-এর ওপরে `/{product_id}` লেখা আছে। `/popular`-এ অনুরোধ এলে কী হবে?"],
      a: [['"popular" is taken as a product id', '"popular" শব্দটিকে পণ্যের পরিচয় ধরা হবে'], ["FastAPI prefers the fixed address", "FastAPI নির্দিষ্ট ঠিকানাটিই বেছে নেবে"], ["Both functions answer the request", "দুটি Function-ই উত্তর দেবে"]],
      why: ["FastAPI uses the first address that matches. Write the fixed addresses first.", "যে ঠিকানা আগে মেলে, FastAPI সেটিই ব্যবহার করে। তাই নির্দিষ্ট ঠিকানাগুলো আগে লিখুন।"],
    },
  ],
  "path-query-body": [
    {
      q: ["A function has the parameter `page: int`, and the address doesn't contain `{page}`. Where does it come from?", "Function-এ `page: int` আছে, কিন্তু ঠিকানায় `{page}` নেই। মানটি কোথা থেকে আসে?"],
      a: [["The query, such as `?page=2`", "Query থেকে, যেমন `?page=2`"], ["The body", "Body থেকে"], ["A header", "Header থেকে"]],
      why: ["Simple types come from the query. A Pydantic model comes from the body.", "সরল Type আসে Query থেকে। Pydantic Model আসে Body থেকে।"],
    },
    {
      q: ["The parameter is `limit: Annotated[int, Query(ge=1, le=50)] = 10`. What does `?limit=80` lead to?", "Parameter-টি হলো `limit: Annotated[int, Query(ge=1, le=50)] = 10`। `?limit=80` পাঠালে কী হবে?"],
      a: [["An answer with the code `422`", "`422` কোডসহ একটি উত্তর"], ["A list of at most 50 orders", "সর্বোচ্চ ৫০টি অর্ডারের তালিকা"], ["A list of at most 10 orders", "সর্বোচ্চ ১০টি অর্ডারের তালিকা"]],
      why: ["`le=50` means at most 50. FastAPI refuses a larger value and doesn't correct it for you.", "`le=50` মানে সর্বোচ্চ ৫০। এর বেশি হলে FastAPI মানটি ঠিক করে নেয় না, অনুরোধটি ফিরিয়ে দেয়।"],
    },
    {
      q: ["A `PATCH` request sends the new status as JSON. How do you receive it?", "`PATCH` অনুরোধে নতুন অবস্থাটি JSON হিসেবে আসে। এটি কীভাবে নেবেন?"],
      a: [["With a Pydantic model as the parameter", "Parameter হিসেবে একটি Pydantic Model দিয়ে"], ["With the simple parameter `status: str`", "`status: str` লেখা সাধারণ Parameter দিয়ে"], ["With `{status}` in the address", "ঠিকানায় `{status}` লিখে"]],
      why: ["A simple type such as `str` is read from the address, whatever the method is. A model is read from the body.", "Method যা-ই হোক, `str`-এর মতো সাধারণ Type ঠিকানা থেকে পড়া হয়। Model পড়া হয় Body থেকে।"],
    },
  ],
  "status-codes": [
    {
      q: ['A function returns `{"error": "Not found"}`. Which code does the client get?', 'একটি Function `{"error": "Not found"}` ফেরত দিল। Client কোন কোড পাবে?'],
      a: ["`200`", "`404`", "`500`"],
      why: ["FastAPI sends `200` unless you raise an exception or choose another code.", "আপনি Exception না তুললে বা অন্য কোড না দিলে FastAPI `200` পাঠায়।"],
    },
    {
      q: ["A customer orders 5 rugs, but only 3 are in stock. Which code does this API send?", "ক্রেতা একটি পণ্যের ৫টি চাইলেন, কিন্তু মজুতে আছে ৩টি। এই API কোন কোড পাঠাবে?"],
      a: ["`409`", "`401`", "`500`"],
      why: ["`409` means conflict: the request itself is fine, but it doesn't fit the current stock.", "`409` মানে বর্তমান অবস্থার সঙ্গে মেলে না। অনুরোধটি ঠিক আছে, কিন্তু মজুতে এত পণ্য নেই।"],
    },
    {
      q: ["What is the difference between `404` and `422`?", "`404` ও `422`-এর পার্থক্য কী?"],
      a: [["`404`: it doesn't exist, `422`: a value is invalid", "`404`: জিনিসটি নেই, `422`: কোনো মান গ্রহণযোগ্য নয়"], ["`404`: a value is invalid, `422`: it doesn't exist", "`404`: কোনো মান গ্রহণযোগ্য নয়, `422`: জিনিসটি নেই"], ["`404`: the key is missing, `422`: the server failed", "`404`: Key দেওয়া হয়নি, `422`: সার্ভারে ত্রুটি হয়েছে"]],
      why: ["An unknown product gives `404`. A wrong phone number in an order gives `422`.", "অজানা পণ্য চাইলে আসে `404`। অর্ডারে ভুল ফোন নম্বর দিলে আসে `422`।"],
    },
  ],
  "response-models": [
    {
      q: ["The response model has no `cost_price`, but your data does. What does the client receive?", "Response Model-এ `cost_price` নেই, কিন্তু আপনার তথ্যে আছে। Client কী পাবে?"],
      a: [["The answer without `cost_price`", "`cost_price` ছাড়া উত্তর"], ["An error", "একটি ত্রুটি"], ["Everything", "সবকিছু"]],
      why: ["FastAPI leaves out every field that isn't in the model.", "Model-এ নেই এমন সব ঘর FastAPI বাদ দেয়।"],
    },
    {
      q: ["The model uses `alias_generator=to_camel` and has the field `unit_price`. Which name does the JSON show?", "Model-এ `alias_generator=to_camel` আছে, আর একটি ঘরের নাম `unit_price`। JSON-এ কোন নাম দেখা যাবে?"],
      a: ["`unitPrice`", "`unit_price`", "`UnitPrice`"],
      why: ["Python code keeps its usual snake_case, while a JavaScript website receives the camelCase it expects.", "Python-এর কোডে থাকে নিজের ধাঁচের নাম, আর JavaScript-এর ওয়েবসাইট পায় তার চেনা ধাঁচের নাম।"],
    },
    {
      q: ["Why are there two models, `NewOrder` and `Order`, instead of one?", "একটির বদলে `NewOrder` ও `Order` নামে দুটি Model কেন?"],
      a: [["The shop works out the `total`, not the customer", "`total` হিসাব করে দোকান, ক্রেতা নয়"], ["FastAPI can use every model only once", "FastAPI একটি Model একবারই ব্যবহার করতে পারে"], ["The second one is only for the documentation", "দ্বিতীয়টি শুধু নির্দেশিকার জন্য লাগে"]],
      why: ["With one model for both, customers would have to send values that only the shop should decide.", "দুই কাজে একটি Model থাকলে ক্রেতাকে এমন মান পাঠাতে হতো, যা ঠিক করার কথা দোকানের।"],
    },
  ],
  "swagger-docs": [
    {
      q: ["Where do you find the page on which you can try the API?", "API চালিয়ে দেখার পৃষ্ঠাটি কোথায় পাবেন?"],
      a: ["`/docs`", "`/openapi.json`", "`/swagger.html`"],
      why: ["`/openapi.json` holds the same information, but for programs.", "`/openapi.json`-এ একই তথ্য থাকে, তবে তা প্রোগ্রামের জন্য।"],
    },
    {
      q: ["You add `responses=error_docs(404)` to an address. What changes?", "একটি ঠিকানায় `responses=error_docs(404)` যোগ করলেন। কী বদলাবে?"],
      a: [["The documentation shows the `404` answer", "নির্দেশিকায় `404` উত্তরটি দেখা যাবে"], ["The address always answers with `404`", "ঠিকানাটি সব সময় `404` দেবে"], ["The address disappears from the page", "ঠিকানাটি পেজ থেকে হারিয়ে যাবে"]],
      why: ["It only describes a possible error for the reader. The function itself works as before.", "এটি শুধু পাঠককে একটি সম্ভাব্য ত্রুটির কথা জানায়। Function আগের মতোই কাজ করে।"],
    },
    {
      q: ["You turned off `/docs` on a private API. Are the staff addresses safe now?", "নিজেদের ব্যবহারের API-তে `/docs` বন্ধ করলেন। কর্মীদের ঠিকানাগুলো কি এখন নিরাপদ?"],
      a: [["No, they still need a check of the key", "না, Key যাচাই করা তবু লাগবে"], ["Yes, nobody can call them any more", "হ্যাঁ, আর কেউ সেগুলো ডাকতে পারবে না"], ["Yes, but only until the next restart", "হ্যাঁ, তবে সার্ভার আবার চালু করা পর্যন্ত"]],
      why: ["Only the page is hidden. Anyone who knows or guesses an address can still send a request.", "শুধু পেজটি আড়াল হয়েছে। ঠিকানা জানা থাকলে বা অনুমান করলে যে কেউ অনুরোধ পাঠাতে পারে।"],
    },
  ],
  "environment-config": [
    {
      q: ["`BaseSettings` can't find `API_KEY`. What happens?", "`BaseSettings` `API_KEY` খুঁজে পেল না। কী হবে?"],
      a: [["The server doesn't start and names the missing value", "সার্ভার চালু হবে না, আর কোনটি নেই তা জানাবে"], ["It uses an empty key", "ফাঁকা Key ব্যবহার করবে"], ["It asks the first visitor", "প্রথম দর্শককে জিজ্ঞাসা করবে"]],
      why: ["It is better to notice this at the start than when the first customer comes.", "প্রথম ক্রেতা আসার পর জানার চেয়ে শুরুতেই জানা ভালো।"],
    },
    {
      q: ["The setting is `api_key: SecretStr`. What does `print(settings.api_key)` show?", "সেটিংটি হলো `api_key: SecretStr`। `print(settings.api_key)` লিখলে কী দেখা যাবে?"],
      a: [["Only stars instead of the key", "Key-এর বদলে শুধু তারকা চিহ্ন"], ["The complete key as normal text", "সাধারণ লেখায় পুরো Key"], ["The first four letters of the key", "Key-এর প্রথম চারটি অক্ষর"]],
      why: ["`SecretStr` hides the value when it is printed, so it doesn't end up in a log by accident.", "ছাপানোর সময় `SecretStr` মানটি লুকিয়ে রাখে, তাই ভুল করে Log-এ চলে যায় না।"],
    },
    {
      q: ["You committed a real key in `.env` and deleted the file in the next commit. What is still necessary?", "আসল Key-সহ `.env` Git-এ জমা দিয়ে পরের Commit-এ মুছে ফেললেন। এরপরও কী করা জরুরি?"],
      a: [["To create a new key straight away", "সঙ্গে সঙ্গে নতুন একটি Key তৈরি করা"], ["Nothing, because the file is gone", "কিছুই না, কারণ ফাইলটি আর নেই"], ["To write the key into the code", "Key-টি কোডের ভেতরে লিখে রাখা"]],
      why: ["The old key can still be read in the Git history, so it must stop working.", "পুরোনো Key এখনো Git-এর ইতিহাসে পড়া যায়, তাই সেটি অচল করে দিতে হবে।"],
    },
  ],
  "pydantic-validation": [
    {
      q: ["Which name belongs to Pydantic v2?", "কোন নামটি Pydantic v2-এর?"],
      a: ["`.model_dump()`", "`.dict()`", "`@validator`"],
      why: ["The other two are from v1. In v2, `@validator` became `@field_validator`.", "বাকি দুটি v1-এর। v2-তে `@validator` হয়েছে `@field_validator`।"],
    },
    {
      q: ["The field is `quantity: int = Field(ge=1, le=10)`. Which value is accepted?", "ঘরটি হলো `quantity: int = Field(ge=1, le=10)`। কোন মানটি গ্রহণ করা হবে?"],
      a: ["`10`", "`0`", "`11`"],
      why: ["`ge` means at least and `le` means at most, so 1 and 10 themselves are allowed.", "`ge` মানে কমপক্ষে আর `le` মানে সর্বোচ্চ, তাই ১ ও ১০ দুটিই চলে।"],
    },
    {
      q: ["When do you need `@field_validator` instead of `Field`?", "কখন `Field`-এর বদলে `@field_validator` লাগে?"],
      a: [["When a rule needs your own code", "নিয়মটির জন্য নিজের কোড লাগলে"], ["When a number has a lower limit", "সংখ্যার সবচেয়ে ছোট সীমা থাকলে"], ["When a field must be a whole number", "ঘরে শুধু পূর্ণ সংখ্যা চাইলে"]],
      why: ['`Field` covers simple limits. "Each product only once" compares the whole list, so it needs a function.', "সাধারণ সীমার জন্য `Field` যথেষ্ট। একই পণ্য দুবার আছে কি না দেখতে পুরো তালিকা মেলাতে হয়, তাই Function লাগে।"],
    },
  ],
  "dependency-injection": [
    {
      q: ["Which line is right?", "কোন লাইনটি ঠিক?"],
      a: ["`Depends(get_settings)`", "`Depends(get_settings())`", "`get_settings(Depends)`"],
      why: ["FastAPI needs the function itself, so that it can call it for each request.", "FastAPI-র Function-টিই দরকার, যাতে প্রতিটি অনুরোধে সে নিজে ডাকতে পারে।"],
    },
    {
      q: ["You want only staff to use an address. What do you add to its decorator?", "একটি ঠিকানা শুধু কর্মীদের জন্য রাখতে চান। Decorator-এ কী যোগ করবেন?"],
      a: ["`dependencies=[Depends(require_staff)]`", "`dependencies=[require_staff()]`", '`tags=["staff"]`'],
      why: ["FastAPI then runs the check before your function. Tags only sort the documentation.", "তখন আপনার Function-এর আগে FastAPI যাচাইটি চালায়। Tag শুধু নির্দেশিকা গুছিয়ে দেখায়।"],
    },
    {
      q: ["Why does Dependency Injection make testing easier?", "Dependency Injection থাকলে পরীক্ষা করা সহজ হয় কেন?"],
      a: [["You can swap a dependency for your own version", "Dependency বদলে নিজের বানানো একটি বসানো যায়"], ["FastAPI skips all dependencies during the tests", "পরীক্ষার সময় FastAPI সব Dependency বাদ দেয়"], ["FastAPI writes a test for each dependency", "প্রতিটি Dependency-র পরীক্ষা FastAPI লিখে দেয়"]],
      why: ["A test can use simple settings or a small fake database, and the function stays unchanged.", "পরীক্ষায় সহজ সেটিং বা ছোট নকল ডেটাবেস ব্যবহার করা যায়, অথচ Function-টি বদলাতে হয় না।"],
    },
  ],
  "async-def-vs-def": [
    {
      q: ["Your library is slow and doesn't support `await`. What do you write?", "আপনার Library ধীর, আর `await` সমর্থন করে না। কী লিখবেন?"],
      a: [["A normal `def`", "সাধারণ `def`"], ["`async def`", "`async def`"], ["Either one, it's the same", "যেকোনোটি, একই কথা"]],
      why: ["FastAPI runs a normal `def` in its own thread. Inside `async def`, it would stop everybody.", "সাধারণ `def`-কে FastAPI আলাদা Thread-এ চালায়। `async def`-এর ভেতরে থাকলে সবাই আটকে যেত।"],
    },
    {
      q: ["Your database library supports `await`. What do you write?", "আপনার ডেটাবেসের Library `await` সমর্থন করে। কী লিখবেন?"],
      a: [["`async def`, with `await` before the call", "`async def`, আর ডাকার আগে `await`"], ["`def`, with `await` before the call", "`def`, আর ডাকার আগে `await`"], ["`async def`, with `time.sleep` before the call", "`async def`, আর ডাকার আগে `time.sleep`"]],
      why: ["While it waits for the database, the server answers others. Python allows `await` only inside `async def`.", "ডেটাবেসের জন্য অপেক্ষার ফাঁকে সার্ভার অন্যদের উত্তর দেয়। আর `await` শুধু `async def`-এর ভেতরেই লেখা যায়।"],
    },
    {
      q: ["Someone writes `time.sleep(5)` inside `async def`. What do the other customers notice?", "কেউ `async def`-এর ভেতরে `time.sleep(5)` লিখলেন। অন্য ক্রেতারা কী টের পাবেন?"],
      a: [["They wait until the five seconds are over", "পাঁচ সেকেন্ড শেষ না হওয়া পর্যন্ত অপেক্ষা করতে হবে"], ["Nothing, they are served in the meantime", "কিছুই না, সেই ফাঁকে তাঁরা উত্তর পাবেন"], ["They get the error code `404` at once", "সঙ্গে সঙ্গে `404` কোড পাবেন"]],
      why: ["`time.sleep` never gives control back, so the server stands still. `await asyncio.sleep(5)` lets others through.", "`time.sleep` মাঝখানে অন্য কাজের সুযোগ দেয় না, তাই সার্ভার থেমে থাকে। `await asyncio.sleep(5)` সেই সুযোগ দেয়।"],
    },
  ],
  "exception-handlers": [
    {
      q: ["What should a customer see after an unexpected error?", "অপ্রত্যাশিত ত্রুটির পর ক্রেতার কী দেখা উচিত?"],
      a: [["A short, general message", "ছোট ও সাধারণ একটি বার্তা"], ["`str(error)`", "`str(error)`"], ["The full traceback", "পুরো Traceback"]],
      why: ["The real error can reveal file names or passwords. Keep it in the log.", "আসল ত্রুটিতে ফাইলের নাম বা পাসওয়ার্ড বেরিয়ে পড়তে পারে। সেটি Log-এ রাখুন।"],
    },
    {
      q: ["There is one handler: `@app.exception_handler(ShopError)`. A service raises `ConflictError`, which extends `ShopError`. What happens?", "Handler আছে একটি: `@app.exception_handler(ShopError)`। Service থেকে এল `ConflictError`, যা `ShopError` থেকে তৈরি। কী হবে?"],
      a: [["The handler for `ShopError` answers it", "`ShopError`-এর Handler উত্তর দেবে"], ["Nobody handles it, so the server stops", "কেউ সামলাবে না, তাই সার্ভার থেমে যাবে"], ["The client gets `200` and an empty body", "Client পাবে `200` আর ফাঁকা Body"]],
      why: ["A handler also takes care of every exception that extends its own.", "একটি Handler তার Exception থেকে তৈরি অন্য সব Exception-ও সামলায়।"],
    },
    {
      q: ["Why do the services raise `NotFoundError` and not `HTTPException`?", "Service থেকে `HTTPException` না দিয়ে `NotFoundError` দেওয়া হয় কেন?"],
      a: [["Services shouldn't have to know about HTTP", "Service-এর HTTP সম্পর্কে জানার কথা নয়"], ["`HTTPException` can't send the code `404`", "`HTTPException` দিয়ে `404` পাঠানো যায় না"], ["`HTTPException` works only in the tests", "`HTTPException` শুধু পরীক্ষায় কাজ করে"]],
      why: ["The handler turns the exception into an answer, so every error has the same shape.", "Exception-কে উত্তরে রূপ দেয় Handler, তাই সব ত্রুটির গঠন একই থাকে।"],
    },
  ],
  "middleware-and-cors": [
    {
      q: ["In a middleware, what does the code after `await call_next(request)` see?", "Middleware-এ `await call_next(request)`-এর পরের কোড কী পায়?"],
      a: [["The finished answer", "তৈরি হওয়া উত্তর"], ["Only the request", "শুধু অনুরোধ"], ["Nothing, it never runs", "কিছুই না, এটি চলে না"]],
      why: ["That is why you can measure the time or add a header there.", "তাই সেখানে সময় মাপা বা Header যোগ করা যায়।"],
    },
    {
      q: ["You want to log how long every request takes. Where does this code belong?", "প্রতিটি অনুরোধে কত সময় লাগে তা Log-এ রাখতে চান। কোডটি কোথায় লিখবেন?"],
      a: [["In one middleware", "একটি Middleware-এ"], ["In every function", "প্রতিটি Function-এ"], ["In the CORS settings", "CORS-এর সেটিংয়ে"]],
      why: ["A middleware runs around every request, so you write the code only once.", "Middleware প্রতিটি অনুরোধকে ঘিরে চলে, তাই কোডটি একবার লিখলেই হয়।"],
    },
    {
      q: ["With CORS, your API allows only your own website. Someone calls it with `curl`. What happens?", "CORS দিয়ে শুধু নিজের ওয়েবসাইটকে অনুমতি দিয়েছেন। কেউ `curl` দিয়ে API-টি ডাকলেন। কী হবে?"],
      a: [["The API answers, because `curl` ignores CORS", "উত্তর যাবে, কারণ `curl` CORS মানে না"], ["The API refuses, because `curl` has no address", "উত্তর যাবে না, কারণ `curl`-এর ঠিকানা নেই"], ["The API asks `curl` for a login first", "API আগে `curl`-কে লগইন করতে বলবে"]],
      why: ["Only browsers follow the CORS rules. To protect data, you need a login or a key.", "CORS-এর নিয়ম মানে শুধু ব্রাউজার। তথ্য রক্ষা করতে লগইন বা Key লাগবে।"],
    },
  ],
  "api-testing": [
    {
      q: ["How does a pytest test receive a fixture?", "pytest-এর Test কীভাবে Fixture পায়?"],
      a: [["By naming it as a parameter", "Parameter হিসেবে তার নাম লিখে"], ["By importing it", "Import করে"], ["By calling it", "সেটিকে ডেকে"]],
      why: ["pytest looks at the names of the parameters and prepares each one.", "pytest Parameter-এর নাম দেখে প্রতিটি তৈরি করে দেয়।"],
    },
    {
      q: ["Which of these functions does pytest run as a test?", "এগুলোর মধ্যে কোন Function-টি pytest পরীক্ষা হিসেবে চালাবে?"],
      a: ["`def test_new_order(client):`", "`def new_order_test(client):`", "`def check_new_order(client):`"],
      why: ["pytest looks for functions whose name starts with `test_`. It passes over the others in silence.", "যেসব Function-এর নাম `test_` দিয়ে শুরু, pytest সেগুলোই চালায়। অন্যগুলো কিছু না জানিয়েই বাদ দেয়।"],
    },
    {
      q: ["Your tests send only correct orders. Which test should you add next?", "আপনার পরীক্ষাগুলো শুধু সঠিক অর্ডার পাঠায়। এরপর কোন পরীক্ষাটি যোগ করবেন?"],
      a: [["One with a wrong phone number", "ভুল ফোন নম্বর দিয়ে একটি"], ["One more with a correct order", "সঠিক অর্ডার দিয়ে আরও একটি"], ["One that only starts the server", "শুধু সার্ভার চালু করার একটি"]],
      why: ["Real customers send wrong values too. The test shows whether the API refuses them with the right code.", "আসল ক্রেতারা ভুল মানও পাঠান। API সঠিক কোড দিয়ে তা ফিরিয়ে দেয় কি না, পরীক্ষাটি তা দেখায়।"],
    },
  ],
  lifespan: [
    {
      q: ["`open_shop_client` has `scope=\"lifespan\"`, and 200 requests arrive at one server process. How often does it run?", "`open_shop_client`-এ `scope=\"lifespan\"` লেখা আছে। একটি সার্ভার Process-এ ২০০টি অনুরোধ এল। এটি কতবার চলবে?"],
      a: [["Once", "একবার"], ["200 times", "২০০ বার"], ["Once for each customer", "প্রতি ক্রেতার জন্য একবার"]],
      why: ["It runs when the server starts, even before the first request. All requests share its value.", "এটি চলে সার্ভার চালু হওয়ার সময়, প্রথম অনুরোধেরও আগে। সব অনুরোধ একই মান ব্যবহার করে।"],
    },
    {
      q: ["At startup, the database can't be reached, and the lifespan dependency raises an error. What happens?", "চালু হওয়ার সময় ডেটাবেসে পৌঁছানো গেল না, আর Lifespan Dependency-তে ত্রুটি হলো। কী ঘটবে?"],
      a: [["The server doesn't start", "সার্ভার চালু হবে না"], ["The first request gets a `500`", "প্রথম অনুরোধ `500` পাবে"], ["The server tries again every minute", "সার্ভার প্রতি মিনিটে আবার চেষ্টা করবে"]],
      why: ["uvicorn ends with \"Application startup failed\". So you notice the problem before your customers do.", "uvicorn \"Application startup failed\" লিখে থেমে যায়। তাই ক্রেতাদের আগে আপনিই সমস্যাটি টের পান।"],
    },
    {
      q: ["A test calls `TestClient(app).get(\"/prices\")`, and FastAPI says that a lifespan dependency \"was not initialized\". What do you change?", "একটি পরীক্ষায় লেখা আছে `TestClient(app).get(\"/prices\")`। FastAPI জানাল, Lifespan Dependency \"was not initialized\"। কী বদলাবেন?"],
      a: ["`with TestClient(app) as client:`", "`await TestClient(app)`", "`TestClient(app, lifespan=True)`"],
      why: ["Startup and shutdown run only at the beginning and the end of the `with` block.", "চালু ও বন্ধ হওয়ার কোড চলে শুধু `with` ব্লকের শুরুতে ও শেষে।"],
    },
  ],
  "dependencies-with-yield": [
    {
      q: ["In a dependency, `yield db` and `db.commit()` stand in `try`, and `db.close()` stands in `finally`. Your function raises an error. Which one still runs?", "একটি Dependency-তে `yield db` ও `db.commit()` আছে `try`-এ, আর `db.close()` আছে `finally`-তে। আপনার Function-এ ত্রুটি হলো। তবু কোনটি চলবে?"],
      a: [["Only `db.close()`", "শুধু `db.close()`"], ["Only `db.commit()`", "শুধু `db.commit()`"], ["Both of them", "দুটিই"]],
      why: ["The error appears at `yield`, so the next line is skipped. `finally` runs in every case.", "ত্রুটিটি দেখা দেয় `yield`-এর জায়গায়, তাই পরের লাইন বাদ পড়ে। `finally` সব ক্ষেত্রেই চলে।"],
    },
    {
      q: ["A dependency has no `scope`, and its commit after `yield` fails. What has the customer received?", "একটি Dependency-তে `scope` লেখা নেই, আর `yield`-এর পরের `commit` ব্যর্থ হলো। ক্রেতা কী পেয়েছেন?"],
      a: [["The answer for success", "সফল হওয়ার উত্তর"], ["A `500` error", "`500` ত্রুটি"], ["No answer at all", "কোনো উত্তরই না"]],
      why: ["By default, this part runs after the answer. With `scope=\"function\"`, the customer would get the `500`.", "কিছু না লিখলে এই অংশ চলে উত্তরের পরে। `scope=\"function\"` লিখলে ক্রেতা `500` পেতেন।"],
    },
    {
      q: ["In a test, `database_file` should be replaced by the function `test_file`. What do you write?", "পরীক্ষার সময় `database_file`-এর জায়গায় `test_file` Function বসাতে চান। কী লিখবেন?"],
      a: ["`app.dependency_overrides[database_file] = test_file`", "`app.state.database_file = Depends(test_file)`", "`Depends(database_file, scope=\"test\") = test_file`"],
      why: ["The key is the real function, and the value is its replacement. Clear the overrides after the test.", "Key হলো আসল Function, আর মান হলো তার বদলি। পরীক্ষা শেষে এগুলো মুছে দিন।"],
    },
  ],
  "background-tasks": [
    {
      q: ["When does FastAPI run a background task?", "FastAPI কখন Background Task চালায়?"],
      a: [["After the answer was sent", "উত্তর পাঠানোর পরে"], ["Before your function starts", "আপনার Function শুরুর আগে"], ["When the server has nothing to do", "সার্ভারের হাতে কাজ না থাকলে"]],
      why: ["So the customer doesn't wait for it. For the same reason, an error in the task can't change the answer.", "তাই ক্রেতাকে অপেক্ষা করতে হয় না। একই কারণে সেখানে ত্রুটি হলেও উত্তর আর বদলানো যায় না।"],
    },
    {
      q: ["What is wrong with `background.add_task(send_sms(order))`?", "`background.add_task(send_sms(order))` লেখায় ভুল কোথায়?"],
      a: [["It calls `send_sms` itself", "`send_sms` এখানেই ডাকা হয়ে যাচ্ছে"], ["It has no `await` in front", "সামনে `await` লেখা নেই"], ["It passes on only one order", "মাত্র একটি অর্ডার দেওয়া হচ্ছে"]],
      why: ["Hand over the function and its value separately: `add_task(send_sms, order)`.", "Function ও তার মান আলাদা করে দিন: `add_task(send_sms, order)`।"],
    },
    {
      q: ["The server crashes while 40 SMS are waiting as background tasks. What happens to them?", "৪০টি SMS Background Task হিসেবে অপেক্ষায় আছে, এমন সময় সার্ভার হঠাৎ বন্ধ হয়ে গেল। এগুলোর কী হবে?"],
      a: [["They are lost", "হারিয়ে যাবে"], ["They are sent after the restart", "আবার চালু হলে পাঠানো হবে"], ["The browser sends them again", "ব্রাউজার আবার পাঠাবে"]],
      why: ["The tasks exist only in the server's memory. A queue such as Celery with Redis keeps them outside.", "কাজগুলো থাকে শুধু সার্ভারের মেমোরিতে। Redis-সহ Celery-র মতো Queue সেগুলো বাইরে জমা রাখে।"],
    },
  ],
  websockets: [
    {
      q: ["What can the server do over a WebSocket, but not with a normal request?", "WebSocket-এ সার্ভার এমন কী করতে পারে, যা সাধারণ অনুরোধে পারে না?"],
      a: [["Send something without being asked", "কেউ না চাইলেও কিছু পাঠাতে"], ["Send data in the JSON format", "JSON আকারে তথ্য পাঠাতে"], ["Answer several customers", "একাধিক ক্রেতাকে উত্তর দিতে"]],
      why: ["The connection stays open. With a normal request, the browser always has to ask first.", "সংযোগটি খোলা থাকে। সাধারণ অনুরোধে সব সময় ব্রাউজারকেই আগে চাইতে হয়।"],
    },
    {
      q: ["The server waits at `await socket.receive_text()`, and the customer closes the page. What happens?", "সার্ভার `await socket.receive_text()` লাইনে অপেক্ষা করছে, আর ক্রেতা পাতাটি বন্ধ করলেন। কী ঘটবে?"],
      a: [["It raises `WebSocketDisconnect`", "`WebSocketDisconnect` ত্রুটি আসবে"], ["It returns an empty text", "ফাঁকা একটি লেখা ফেরত আসবে"], ["It goes on waiting for a day", "আরও এক দিন অপেক্ষা চলবে"]],
      why: ["Catch it and remove the connection from your list, best in `finally`.", "এটি ধরে সংযোগটি তালিকা থেকে সরিয়ে দিন। `finally`-তে করাই সবচেয়ে ভালো।"],
    },
    {
      q: ["Your API runs in four processes. Some customers don't see that their order was shipped. What is the likely reason?", "আপনার API চারটি Process-এ চলে। কিছু ক্রেতা দেখতে পাচ্ছেন না যে অর্ডার পাঠানো হয়েছে। সম্ভাব্য কারণ কী?"],
      a: [["They are connected to another process", "তাঁরা অন্য একটি Process-এ যুক্ত"], ["Their browser doesn't allow CORS", "তাঁদের ব্রাউজারে CORS বন্ধ"], ["A WebSocket sends only one message", "WebSocket একটিই বার্তা পাঠায়"]],
      why: ["Each process knows only its own connections. A shared service such as Redis passes the news on to all.", "প্রতিটি Process শুধু নিজের সংযোগগুলো চেনে। Redis-এর মতো সাধারণ একটি মাধ্যম খবরটি সবার কাছে পৌঁছে দেয়।"],
    },
  ],
  "streaming-responses": [
    {
      q: ["`text = \"\".join(all_lines)`, then `return StreamingResponse(iter([text]))`. Does this save memory?", "আগে `text = \"\".join(all_lines)`, তারপর `return StreamingResponse(iter([text]))`। এতে কি মেমোরি বাঁচে?"],
      a: [["No, the whole text exists first", "না, পুরো লেখাটি আগেই তৈরি হয়"], ["Yes, the text is sent in parts", "হ্যাঁ, লেখাটি ভাগে ভাগে যায়"], ["Yes, `iter` makes the text shorter", "হ্যাঁ, `iter` লেখাটি ছোট করে"]],
      why: ["Streaming helps only if a generator creates the parts one after the other.", "Generator একটির পর একটি অংশ তৈরি করলে তবেই লাভ হয়।"],
    },
    {
      q: ["A report is half sent when the database fails. What does the customer get?", "রিপোর্টের অর্ধেক পাঠানো হয়েছে, এমন সময় ডেটাবেসে সমস্যা হলো। ক্রেতা কী পাবেন?"],
      a: [["Status `200` and half a file", "`200` ও অর্ধেক ফাইল"], ["Status `500` and no file", "`500`, কোনো ফাইল নয়"], ["Status `200` and the whole file", "`200` ও পুরো ফাইল"]],
      why: ["The status goes out before the first part and can't be changed later.", "প্রথম অংশের আগেই কোডটি চলে যায়, পরে আর বদলানো যায় না।"],
    },
    {
      q: ["Why does `csv_parts` collect 1,000 rows before each `yield`?", "`csv_parts` প্রতিটি `yield`-এর আগে ১,০০০ সারি জমা করে কেন?"],
      a: [["Thousands of tiny parts would be slow", "হাজার হাজার ছোট অংশ পাঠাতে দেরি হয়"], ["A CSV file needs at least 1,000 rows", "CSV ফাইলে অন্তত ১,০০০ সারি লাগে"], ["`yield` can't hand over a single row", "`yield` একটিমাত্র সারি দিতে পারে না"]],
      why: ["Each part costs some extra work. Parts of 1,000 rows are fast and still small enough for the memory.", "প্রতিটি অংশ পাঠাতে কিছু বাড়তি কাজ লাগে। ১,০০০ সারির অংশ দ্রুত যায়, আবার মেমোরিতেও কম জায়গা নেয়।"],
    },
  ],
};
