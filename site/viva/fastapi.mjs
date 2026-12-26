// Oral exam questions for each lesson, with an answer to say aloud.
export default {
  "app-and-apirouter": [
    {
      q: ["What is an `APIRouter`, and why do we use it?", "`APIRouter` কী, আর এটি কেন ব্যবহার করি?"],
      a: ["An `APIRouter` groups the addresses of one topic in its own file, for example all addresses for orders. That keeps a growing project tidy. The app gets to know the router with `app.include_router(...)`.", "`APIRouter` একটি বিষয়ের সব ঠিকানা আলাদা একটি ফাইলে গুছিয়ে রাখে, যেমন অর্ডারের সব ঠিকানা। এতে প্রকল্প বড় হলেও গোছানো থাকে। `app.include_router(...)` লিখে Router-টি App-এর সঙ্গে যুক্ত করতে হয়।"],
    },
    {
      q: ["What happens from the moment a request arrives until the client gets JSON?", "অনুরোধ আসার পর থেকে Client-এর JSON পাওয়া পর্যন্ত কী কী ঘটে?"],
      a: ["The app receives the request and looks for the first address that matches the path and the method. It checks and converts the values and calls the function below the decorator. FastAPI then turns the returned object into JSON.", "App অনুরোধটি নেয় এবং ঠিকানা ও Method মিলিয়ে প্রথম যেটি পায় সেটি বেছে নেয়। এরপর মানগুলো যাচাই ও রূপান্তর করে Decorator-এর নিচের Function-টি চালায়। শেষে ফেরত দেওয়া Object-কে FastAPI নিজেই JSON বানায়।"],
    },
  ],
  "path-query-body": [
    {
      q: ["What is the difference between path, query and body parameters?", "Path, Query ও Body Parameter-এর মধ্যে পার্থক্য কী?"],
      a: ["A path parameter is part of the address and names one thing, such as `/api/orders/42`. A query parameter comes after the question mark and filters or sorts, such as `?page=2`. The body carries larger data as JSON, for example a new order.", "Path Parameter ঠিকানারই অংশ এবং নির্দিষ্ট একটি জিনিস বোঝায়, যেমন `/api/orders/42`। Query Parameter থাকে প্রশ্নবোধক চিহ্নের পরে এবং বাছাইয়ের কাজে লাগে, যেমন `?page=2`। Body-তে JSON হিসেবে বড় তথ্য যায়, যেমন নতুন একটি অর্ডার।"],
    },
    {
      q: ["Why do you set a maximum for `limit` in a list of orders?", "অর্ডারের তালিকায় `limit`-এর সর্বোচ্চ মান ঠিক করে দেন কেন?"],
      a: ["Without a maximum, one client could ask for a million orders at once and keep the server busy. With `Query(ge=1, le=50)`, FastAPI refuses such a request by itself. The client gets the rest of the orders page by page.", "সীমা না থাকলে একজনই একবারে দশ লাখ অর্ডার চেয়ে সার্ভারকে ব্যস্ত করে রাখতে পারেন। `Query(ge=1, le=50)` লিখলে FastAPI নিজেই এমন অনুরোধ ফিরিয়ে দেয়। বাকি অর্ডারগুলো Client এক পৃষ্ঠা করে নিতে পারে।"],
    },
  ],
  "status-codes": [
    {
      q: ["What is an HTTP status code? Name a few that you use.", "HTTP Status Code কী? আপনি ব্যবহার করেন এমন কয়েকটি বলুন।"],
      a: ["It is a number in every answer that tells the client what happened. `200` means OK, `201` means something was created, and `404` means it wasn't found. In general, codes from 400 are the client's mistake, and codes from 500 are the server's.", "প্রতিটি উত্তরের সঙ্গে থাকা এই সংখ্যা জানায় কী ঘটেছে। `200` মানে সব ঠিক আছে, `201` মানে নতুন কিছু তৈরি হয়েছে, আর `404` মানে খুঁজে পাওয়া যায়নি। সাধারণভাবে ৪০০-র ঘরের কোড Client-এর ভুল, আর ৫০০-র ঘরের কোড সার্ভারের ত্রুটি বোঝায়।"],
    },
    {
      q: ["Why is it better to send `201` with a `Location` header than a plain `200` for a new order?", "নতুন অর্ডারের জন্য শুধু `200` না পাঠিয়ে `Location` Header-সহ `201` পাঠানো ভালো কেন?"],
      a: ["`200` only says that the request worked. `201` says clearly that something new exists, and `Location` gives its address, for example `/api/orders/42`. The client can open the new order straight away without guessing the address.", "`200` শুধু জানায় যে অনুরোধটি সফল। `201` স্পষ্ট করে জানায় যে নতুন কিছু তৈরি হয়েছে, আর `Location` দেয় তার ঠিকানা, যেমন `/api/orders/42`। তাই Client অনুমান না করেই নতুন অর্ডারটি খুলতে পারে।"],
    },
  ],
  "response-models": [
    {
      q: ["What is a response model in FastAPI?", "FastAPI-তে Response Model কী?"],
      a: ["It is the type that my function returns, for example `-> Product`. FastAPI checks the answer against it, removes every field that isn't in the model and shows the shape in the documentation. So I decide exactly what leaves the server.", "আমার Function যে Type ফেরত দেয় সেটিই Response Model, যেমন `-> Product`। FastAPI উত্তরটি এর সঙ্গে মেলায়, Model-এ নেই এমন ঘর বাদ দেয় এবং নির্দেশিকায় গঠনটি দেখায়। তাই সার্ভার থেকে কী বাইরে যাবে তা আমিই ঠিক করি।"],
    },
    {
      q: ["How does a response model help to protect private data?", "গোপন তথ্য রক্ষায় Response Model কীভাবে সাহায্য করে?"],
      a: ["Suppose a user record in the database also holds a password hash. If I return it through a model with only the name and the email, FastAPI drops the hash. Even if someone adds a new private field later, it stays inside until I add it to the model.", "ধরুন ডেটাবেসে ব্যবহারকারীর তথ্যের সঙ্গে পাসওয়ার্ডের Hash-ও আছে। শুধু নাম ও ইমেইল আছে এমন Model দিয়ে ফেরত দিলে FastAPI সেটি বাদ দেয়। পরে নতুন কোনো গোপন ঘর যোগ হলেও Model-এ না লেখা পর্যন্ত তা বাইরে যায় না।"],
    },
  ],
  "swagger-docs": [
    {
      q: ["How does FastAPI create documentation, and what can you do on the page?", "FastAPI কীভাবে নির্দেশিকা তৈরি করে, আর পেজটিতে কী কী করা যায়?"],
      a: ["FastAPI reads my addresses, type hints and models and writes the documentation from them. At `/docs`, I see every address with its parameters and answers. With **Try it out**, I can send a real request without any other tool.", "FastAPI আমার লেখা ঠিকানা, Type Hint ও Model দেখে নিজেই নির্দেশিকা লিখে দেয়। `/docs` খুললে প্রতিটি ঠিকানা, তার Parameter ও উত্তর দেখা যায়। **Try it out** চেপে অন্য কোনো টুল ছাড়াই সত্যিকারের অনুরোধ পাঠানো যায়।"],
    },
    {
      q: ["What is the difference between OpenAPI and Swagger UI?", "OpenAPI ও Swagger UI-এর মধ্যে পার্থক্য কী?"],
      a: ["OpenAPI is a format that describes an API in a way programs can read, and FastAPI offers it at `/openapi.json`. Swagger UI is the web page that shows this description to people. Other tools can use the same file to create client code.", "OpenAPI হলো API-এর বর্ণনা লেখার একটি নিয়ম, যা প্রোগ্রাম পড়তে পারে। FastAPI এটি দেয় `/openapi.json` ঠিকানায়। Swagger UI হলো সেই পেজ, যা বর্ণনাটি মানুষকে দেখায়। একই ফাইল থেকে অন্য টুল Client-এর কোডও তৈরি করতে পারে।"],
    },
  ],
  "environment-config": [
    {
      q: ["What are environment variables, and why do secrets belong there?", "Environment Variable কী, আর গোপন মান সেখানে রাখতে হয় কেন?"],
      a: ["They are settings that live outside the code, on the computer that runs the program. A secret key in the code would be visible to everyone who can read the repository. With environment variables, each server also gets its own values without a change in the code.", "এগুলো এমন সেটিং, যা কোডের বাইরে, প্রোগ্রাম যে কম্পিউটারে চলে সেখানে থাকে। গোপন Key কোডে লিখলে কোড যাঁরা দেখতে পারেন তাঁরা সবাই তা দেখে ফেলবেন। এভাবে রাখলে কোড না বদলেই প্রতিটি সার্ভারে আলাদা মানও দেওয়া যায়।"],
    },
    {
      q: ["What is the advantage of `BaseSettings` over reading each variable yourself?", "প্রতিটি মান নিজে পড়ার চেয়ে `BaseSettings` ব্যবহারের সুবিধা কী?"],
      a: ["I describe all settings in one class with their types, and `BaseSettings` reads, converts and checks them. If a value is missing or too short, the server doesn't start and names the problem. Otherwise I would notice it only when a request fails.", "আমি এক Class-এ সব সেটিং তাদের Type-সহ লিখি, আর `BaseSettings` সেগুলো পড়ে, রূপান্তর করে ও যাচাই করে। কোনো মান না থাকলে বা খুব ছোট হলে সার্ভার চালু হয় না এবং সমস্যাটি জানায়। নইলে অনুরোধ ব্যর্থ হওয়ার পরে তা টের পেতাম।"],
    },
  ],
  "pydantic-validation": [
    {
      q: ["What is Pydantic, and what does FastAPI use it for?", "Pydantic কী, আর FastAPI এটি কী কাজে ব্যবহার করে?"],
      a: ["Pydantic is a library in which I describe valid data as a class with types and limits. FastAPI checks each request against this model before my function runs. If something is wrong, the client gets a `422` that names the field.", "Pydantic একটি Library, যেখানে সঠিক তথ্য কেমন হবে তা Type ও সীমাসহ একটি Class-এ লিখতে হয়। আমার Function চলার আগেই FastAPI প্রতিটি অনুরোধ এর সঙ্গে মেলায়। কিছু ভুল থাকলে Client পায় `422`, আর কোন ঘরে সমস্যা তা-ও জানতে পারে।"],
    },
    {
      q: ["The website already checks the form. Why must the API check the data again?", "ওয়েবসাইটের Form তো আগেই যাচাই করে। API-কে আবার যাচাই করতে হয় কেন?"],
      a: ["The check in the browser only helps the user to fill in the form. Anyone can skip it and send a request directly, for example with `curl`. Only the check on the server is reliable, so I describe the rules in a Pydantic model there.", "ব্রাউজারের যাচাই শুধু ব্যবহারকারীকে Form পূরণে সাহায্য করে। যে কেউ তা এড়িয়ে সরাসরি অনুরোধ পাঠাতে পারেন, যেমন `curl` দিয়ে। ভরসা করা যায় শুধু সার্ভারের যাচাইয়ে, তাই নিয়মগুলো সেখানে Pydantic Model-এ লিখি।"],
    },
  ],
  "dependency-injection": [
    {
      q: ["What is Dependency Injection in FastAPI?", "FastAPI-তে Dependency Injection কী?"],
      a: ["My function only says what it needs, and FastAPI provides it. I write `Depends(get_settings)` at a parameter, and FastAPI calls `get_settings` and passes me the result. It suits things many addresses share, such as settings, services or a login check.", "আমার Function শুধু জানায় তার কী লাগবে, আর FastAPI তা এনে দেয়। Parameter-এ `Depends(get_settings)` লিখলে FastAPI নিজেই `get_settings` চালিয়ে ফলাফলটি দেয়। সেটিং, Service বা লগইন যাচাইয়ের মতো যা অনেক ঠিকানায় লাগে, তার জন্য এটি আদর্শ।"],
    },
    {
      q: ["Can a dependency have dependencies of its own? Give an example.", "একটি Dependency-র কি নিজের Dependency থাকতে পারে? উদাহরণ দিন।"],
      a: ["Yes, FastAPI works out the whole chain. For example, `require_staff` needs the key from the request and the settings with the right key, and it gets both with `Depends`. An address that uses `require_staff` doesn't have to know anything about them.", "হ্যাঁ, পুরো ধারাটি FastAPI নিজেই সামলায়। যেমন `require_staff`-এর লাগে অনুরোধে আসা Key আর সঠিক Key-সহ সেটিং, দুটিই সে `Depends` দিয়ে পায়। যে ঠিকানা `require_staff` ব্যবহার করে, তাকে এসবের কিছুই জানতে হয় না।"],
    },
  ],
  "async-def-vs-def": [
    {
      q: ["What do `async def` and `await` do?", "`async def` ও `await` কী কাজ করে?"],
      a: ["A server spends much of its time waiting, for example for a database. In an `async def` function, `await` marks the place where it waits. During that time, the server can work on other requests, so many customers are served at once.", "সার্ভারের অনেকটা সময় যায় অপেক্ষায়, যেমন ডেটাবেসের উত্তরের জন্য। `async def` Function-এ কোথায় অপেক্ষা করতে হবে তা `await` দিয়ে বোঝানো হয়। সেই ফাঁকে সার্ভার অন্য অনুরোধের কাজ করে, তাই একসঙ্গে অনেক ক্রেতা উত্তর পান।"],
    },
    {
      q: ["How do you decide between `async def` and a normal `def` in FastAPI?", "FastAPI-তে `async def` নাকি সাধারণ `def` লিখবেন, তা কীভাবে ঠিক করেন?"],
      a: ["I look at the library I call. If it supports `await`, I write `async def`. If it is slow and has no `await`, such as one that creates a PDF, I write `def`, because FastAPI then runs it in a separate thread and the others aren't blocked.", "আমি যে Library ব্যবহার করছি সেটি দেখি। এটি `await` সমর্থন করলে `async def` লিখি। ধীর হলে এবং `await` না থাকলে, যেমন PDF তৈরির Library, `def` লিখি। তখন FastAPI এটি আলাদা Thread-এ চালায়, তাই অন্যরা আটকে থাকেন না।"],
    },
  ],
  "exception-handlers": [
    {
      q: ["How do you send an error such as \"not found\" in FastAPI?", "FastAPI-তে \"খুঁজে পাওয়া যায়নি\"-এর মতো ত্রুটি কীভাবে পাঠাবেন?"],
      a: ["The simple way is `raise HTTPException(404, \"Not found\")`. It stops the function at that line, and the client gets the code and the message. I must use `raise` and not `return`, otherwise the answer doesn't get the right code.", "সহজ উপায় হলো `raise HTTPException(404, \"Not found\")` লেখা। Function সেখানেই থেমে যায়, আর Client কোড ও বার্তাটি পায়। এখানে `return` নয়, `raise` লিখতে হবে, নইলে উত্তরে সঠিক কোডটি যাবে না।"],
    },
    {
      q: ["What is a custom exception handler, and what does it improve in a larger app?", "নিজস্ব Exception Handler কী, আর বড় App-এ এটি কী সুবিধা দেয়?"],
      a: ["It is a function that turns one kind of exception into an answer. The services raise clear errors such as `NotFoundError`, and one handler decides the code and the shape. The client can then read every error in the same way, and I change the format in one place.", "এটি এমন একটি Function, যা এক ধরনের Exception-কে উত্তরে রূপ দেয়। Service থেকে আসে `NotFoundError`-এর মতো স্পষ্ট ত্রুটি, আর কোড ও গঠন ঠিক করে একটি Handler। তাই Client সব ত্রুটি একইভাবে পড়তে পারে, আর গঠন বদলাতে হলে এক জায়গায় বদলালেই হয়।"],
    },
  ],
  "middleware-and-cors": [
    {
      q: ["What is middleware, and what do you use it for?", "Middleware কী, আর এটি কী কাজে ব্যবহার করেন?"],
      a: ["Middleware is code that runs around every request. One part runs before my function, then `await call_next(request)` gets the answer, and the rest runs afterwards. I use it for things all addresses need, such as logging or measuring time.", "Middleware হলো এমন কোড, যা প্রতিটি অনুরোধকে ঘিরে চলে। এক অংশ আমার Function-এর আগে চলে, `await call_next(request)` উত্তরটি আনে, তারপর বাকি অংশ চলে। Log রাখা বা সময় মাপার মতো যা সব ঠিকানায় লাগে, তার জন্য এটি ব্যবহার করি।"],
    },
    {
      q: ["What is CORS, and what do you do when the browser reports a CORS error?", "CORS কী, আর ব্রাউজার CORS-এর ত্রুটি দেখালে কী করবেন?"],
      a: ["CORS is a browser rule: a page on one address may read answers from another address only if that server allows it. So I fix the API, not the page. I add `CORSMiddleware` and list the address of my website in `allow_origins`.", "CORS ব্রাউজারের একটি নিয়ম: এক ঠিকানার পেজ অন্য ঠিকানার উত্তর পড়তে পারে শুধু সেই সার্ভার অনুমতি দিলে। তাই পেজ নয়, API ঠিক করতে হয়। আমি `CORSMiddleware` যোগ করি এবং `allow_origins`-এ নিজের ওয়েবসাইটের ঠিকানা লিখে দিই।"],
    },
  ],
  "api-testing": [
    {
      q: ["How do you test a FastAPI app without starting a server?", "সার্ভার চালু না করে FastAPI App কীভাবে পরীক্ষা করবেন?"],
      a: ["I use `TestClient`, which sends requests directly to the app. In a function such as `test_get_product`, I call `client.get(...)` and check the status code and the JSON with `assert`. pytest finds and runs all these functions.", "আমি `TestClient` ব্যবহার করি, যা সরাসরি App-এ অনুরোধ পাঠায়। `test_get_product`-এর মতো একটি Function-এ `client.get(...)` ডেকে `assert` দিয়ে Status Code ও JSON মিলিয়ে দেখি। এমন সব Function pytest নিজেই খুঁজে নিয়ে চালায়।"],
    },
    {
      q: ["What is a fixture, and why is it better than repeating the setup in each test?", "Fixture কী, আর প্রতিটি পরীক্ষায় একই প্রস্তুতি বারবার লেখার চেয়ে এটি ভালো কেন?"],
      a: ["A fixture prepares something that tests need, such as a client or a sample order. I write it once, and each test gets a fresh copy, so one test can't spoil the data of another. If the setup changes, I change it in one place only.", "পরীক্ষার জন্য যা লাগে, যেমন একটি Client বা নমুনা অর্ডার, Fixture তা প্রস্তুত করে দেয়। এটি একবার লিখলেই হয়, আর প্রতিটি পরীক্ষা নতুন করে তা পায়। তাই এক পরীক্ষা অন্যটির তথ্য নষ্ট করে না, আর প্রস্তুতি বদলাতে হলে এক জায়গায় বদলালেই চলে।"],
    },
  ],
  lifespan: [
    {
      q: ["What do you prepare when the server starts, and what not?", "সার্ভার চালু হওয়ার সময় কী কী তৈরি রাখেন, আর কী রাখেন না?"],
      a: ["I prepare things that are slow to open and that all requests can share: a pool of database connections, an HTTP client or a large file in memory. Things that belong to one request, such as a transaction, don't fit there. I also don't save important data only at shutdown, because after a crash that part never runs.", "যা খুলতে সময় লাগে এবং সব অনুরোধ ভাগ করে ব্যবহার করতে পারে, তা তৈরি রাখি: ডেটাবেসের সংযোগগুলো, HTTP Client বা মেমোরিতে রাখা বড় ফাইল। যা একটি অনুরোধের নিজস্ব, যেমন Transaction, তা সেখানে মানায় না। জরুরি তথ্যও শুধু বন্ধ হওয়ার সময় জমা রাখি না, কারণ সার্ভার হঠাৎ থেমে গেলে ওই অংশ আর চলে না।"],
    },
    {
      q: ["You start the API with four processes. What does that mean for the lifespan?", "API-টি চারটি Process-এ চালালেন। Lifespan-এর বেলায় এর মানে কী?"],
      a: ["Each process is a program of its own, so the startup runs four times and there are four clients or pools. I count that: four pools with ten connections each can open forty connections to the database. Work that must happen only once, such as changing the tables, doesn't belong there. I run it before I start the server.", "প্রতিটি Process আলাদা একটি প্রোগ্রাম, তাই চালু হওয়ার কোড চলে চারবার, আর Client বা সংযোগের ভান্ডারও হয় চারটি। এটি হিসাবে রাখি: প্রতিটিতে দশটি করে হলে ডেটাবেসে চল্লিশটি সংযোগ খুলতে পারে। যে কাজ একবারই করতে হবে, যেমন টেবিলের গঠন বদলানো, তা সেখানে রাখি না। সার্ভার চালু করার আগেই তা সেরে নিই।"],
    },
  ],
  "dependencies-with-yield": [
    {
      q: ["What is the difference between `return` and `yield` in a dependency?", "Dependency-তে `return` ও `yield`-এর মধ্যে পার্থক্য কী?"],
      a: ["With `return`, the dependency is finished as soon as my function has the value. With `yield`, it only pauses and goes on later, so it can close a connection or a file. I write that part in `finally`, and then it runs even if the request fails. It is the same idea as a context manager in Python.", "`return` লিখলে মানটি দেওয়ার সঙ্গে সঙ্গেই Dependency-র কাজ শেষ। `yield` লিখলে সেটি শুধু থামে এবং পরে আবার চলে, তাই সংযোগ বা ফাইল বন্ধ করতে পারে। ওই অংশ রাখি `finally`-তে, তাহলে অনুরোধ ব্যর্থ হলেও সেটি চলে। Python-এর Context Manager-ও ঠিক এভাবেই কাজ করে।"],
    },
    {
      q: ["How do you keep your tests away from the real database?", "পরীক্ষার সময় আসল ডেটাবেসে যেন হাত না পড়ে, তা কীভাবে নিশ্চিত করেন?"],
      a: ["The app gets its database through a dependency. In the tests, I put another function into `app.dependency_overrides`, for example one that returns the path of a temporary file. The rest of the code doesn't change and is really tested. Afterwards, I clear the overrides, so that the next test isn't affected.", "App তার ডেটাবেস পায় একটি Dependency থেকে। পরীক্ষায় আমি `app.dependency_overrides`-এ অন্য একটি Function বসাই, যেমন যেটি অস্থায়ী একটি ফাইলের পথ ফেরত দেয়। বাকি কোড একই থাকে, তাই সেটির সত্যিকারের পরীক্ষাই হয়। শেষে বসানো Function-গুলো মুছে দিই, যাতে পরের পরীক্ষায় তার প্রভাব না পড়ে।"],
    },
  ],
  "background-tasks": [
    {
      q: ["How do background tasks work in FastAPI?", "FastAPI-তে Background Task কীভাবে কাজ করে?"],
      a: ["I add a parameter with the type `BackgroundTasks` and call `add_task` with a function and its values. FastAPI sends the answer and then runs the tasks one after the other in the same process. A normal `def` function runs in a thread. If one task raises an error, the ones after it don't run, so I catch errors inside each task.", "`BackgroundTasks` Type-এর একটি Parameter যোগ করি এবং `add_task`-এ একটি Function ও তার মানগুলো দিই। FastAPI উত্তর পাঠিয়ে তারপর একই Process-এ কাজগুলো একটির পর একটি করে। সাধারণ `def` Function চলে আলাদা Thread-এ। একটি কাজে ত্রুটি হলে পরেরগুলো আর চলে না, তাই প্রতিটি কাজের ভেতরেই ত্রুটি ধরি।"],
    },
    {
      q: ["When do you need a queue such as Celery?", "কখন Celery-র মতো Queue দরকার হয়?"],
      a: ["When the work must not get lost, takes minutes or needs a second try. Background tasks live in the server's memory, so a crash deletes them. A queue stores them elsewhere, for example in Redis, and workers carry them out, even on another computer. For a short SMS that may fail now and then, a background task is enough.", "যে কাজ হারানো চলবে না, কয়েক মিনিট লাগে বা আবার চেষ্টা করতে হতে পারে, তার জন্য। Background Task থাকে সার্ভারের মেমোরিতে, তাই সার্ভার হঠাৎ বন্ধ হলে মুছে যায়। Queue সেগুলো অন্য জায়গায় রাখে, যেমন Redis-এ, আর Worker সেগুলো করে, চাইলে অন্য কম্পিউটারেও। ছোট একটি SMS মাঝেমধ্যে না গেলেও চললে Background Task-ই যথেষ্ট।"],
    },
  ],
  websockets: [
    {
      q: ["Why use a WebSocket instead of asking the server every few seconds?", "কয়েক সেকেন্ড পরপর সার্ভারকে জিজ্ঞেস না করে WebSocket ব্যবহার করবেন কেন?"],
      a: ["If the browser keeps asking, most answers say that nothing has changed, and a change still arrives late. With a WebSocket, the server sends the change at once. In return, it has to look after every open connection. If only the server sends something, Server-Sent Events are often enough. They use normal HTTP, and the browser connects again by itself.", "ব্রাউজার বারবার জিজ্ঞেস করলে বেশির ভাগ উত্তরই হয় \"কিছু বদলায়নি\", আবার পরিবর্তনের খবরও আসে দেরিতে। WebSocket-এ সার্ভার সঙ্গে সঙ্গেই খবরটি পাঠায়। তবে প্রতিটি খোলা সংযোগের দেখাশোনাও তাকে করতে হয়। শুধু সার্ভারই খবর পাঠালে অনেক সময় Server-Sent Events যথেষ্ট। সেটি সাধারণ HTTP-তে চলে, আর সংযোগ কেটে গেলে ব্রাউজার নিজেই আবার যুক্ত হয়।"],
    },
    {
      q: ["How do you decide who may connect to a WebSocket?", "কে WebSocket-এ যুক্ত হতে পারবে, তা কীভাবে ঠিক করেন?"],
      a: ["CORS doesn't help, because browsers let any website open a WebSocket. So I check the visitor before `accept()`. JavaScript in the browser can't add an `Authorization` header here, so I often use the login cookie and then also compare the `Origin` header with my website. If something is wrong, I raise a `WebSocketException`.", "CORS এখানে কাজে আসে না, কারণ ব্রাউজার যেকোনো ওয়েবসাইটকেই WebSocket খুলতে দেয়। তাই `accept()`-এর আগেই যাচাই করি। ব্রাউজারের JavaScript এখানে `Authorization` Header যোগ করতে পারে না। সে জন্য সাধারণত লগইনের Cookie দেখি, আর `Origin` Header আমার ওয়েবসাইটের সঙ্গে মেলে কি না তা-ও দেখি। কিছু না মিললে `WebSocketException` দিই।"],
    },
  ],
  "streaming-responses": [
    {
      q: ["Why does a `StreamingResponse` need so little memory?", "`StreamingResponse`-এ এত কম মেমোরি লাগে কেন?"],
      a: ["It takes a generator, and each `yield` hands over a small part of the answer. The server sends this part and can then forget it, so the memory never holds the whole file. But the data must also arrive in small pieces, for example row by row from the database. If I load everything into a list first, nothing is saved.", "এটি একটি Generator নেয়, আর প্রতিটি `yield` উত্তরের ছোট একটি অংশ দেয়। সার্ভার অংশটি পাঠিয়ে ভুলে যেতে পারে, তাই পুরো ফাইল কখনোই মেমোরিতে থাকে না। তবে তথ্যও আসতে হবে অল্প অল্প করে, যেমন ডেটাবেস থেকে এক সারি এক সারি করে। আগে সব একটি List-এ তুলে নিলে কোনো লাভ হয় না।"],
    },
    {
      q: ["What do you do about errors in the middle of a stream?", "পাঠানোর মাঝপথে ত্রুটি হলে কী করেন?"],
      a: ["The status and the headers go out before the first part, so I can't send a `500` later. The connection breaks off, and the client has half a file. That's why I check the login, the filters and the database connection first. For an important export, I would rather create the whole file with a queue and offer it for download afterwards.", "প্রথম অংশের আগেই Status ও Header চলে যায়, তাই পরে আর `500` পাঠানো যায় না। সংযোগ কেটে যায়, আর Client-এর হাতে থাকে অর্ধেক ফাইল। তাই লগইন, বাছাইয়ের মান ও ডেটাবেসের সংযোগ আগেই যাচাই করি। জরুরি রিপোর্ট হলে Queue দিয়ে আগে পুরো ফাইলটি তৈরি করি, তারপর ডাউনলোড করতে দিই।"],
    },
  ],
};
