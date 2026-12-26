export default {
  "app-and-apirouter": {
    q: ['What does `prefix="/api/products"` on an `APIRouter` do?', '`APIRouter`-এ `prefix="/api/products"` দিলে কী হয়?'],
    a: [["Every address in the router begins with it", "Router-এর সব ঠিকানা এটি দিয়ে শুরু হয়"], ["It names the file", "এটি ফাইলের নাম দেয়"], ["It adds a login", "এটি লগইন যোগ করে"]],
    why: ["Inside the router, you write only the rest of the address.", "Router-এর ভেতরে শুধু ঠিকানার বাকি অংশ লিখতে হয়।"],
  },
  "path-query-body": {
    q: ["A function has the parameter `page: int`, and the address doesn't contain `{page}`. Where does it come from?", "Function-এ `page: int` আছে, কিন্তু ঠিকানায় `{page}` নেই। মানটি কোথা থেকে আসে?"],
    a: [["The query, such as `?page=2`", "Query থেকে, যেমন `?page=2`"], ["The body", "Body থেকে"], ["A header", "Header থেকে"]],
    why: ["Simple types come from the query. A Pydantic model comes from the body.", "সরল Type আসে Query থেকে। Pydantic Model আসে Body থেকে।"],
  },
  "status-codes": {
    q: ['A function returns `{"error": "Not found"}`. Which code does the client get?', 'একটি Function `{"error": "Not found"}` ফেরত দিল। Client কোন কোড পাবে?'],
    a: ["`200`", "`404`", "`500`"],
    why: ["FastAPI sends `200` unless you raise an exception or choose another code.", "আপনি Exception না তুললে বা অন্য কোড না দিলে FastAPI `200` পাঠায়।"],
  },
  "response-models": {
    q: ["The response model has no `cost_price`, but your data does. What does the client receive?", "Response Model-এ `cost_price` নেই, কিন্তু আপনার তথ্যে আছে। Client কী পাবে?"],
    a: [["The answer without `cost_price`", "`cost_price` ছাড়া উত্তর"], ["An error", "একটি ত্রুটি"], ["Everything", "সবকিছু"]],
    why: ["FastAPI leaves out every field that isn't in the model.", "Model-এ নেই এমন সব ঘর FastAPI বাদ দেয়।"],
  },
  "swagger-docs": {
    q: ["Where do you find the page on which you can try the API?", "API চালিয়ে দেখার পৃষ্ঠাটি কোথায় পাবেন?"],
    a: ["`/docs`", "`/openapi.json`", "`/swagger.html`"],
    why: ["`/openapi.json` holds the same information, but for programs.", "`/openapi.json`-এ একই তথ্য থাকে, তবে তা প্রোগ্রামের জন্য।"],
  },
  "environment-config": {
    q: ["`BaseSettings` can't find `API_KEY`. What happens?", "`BaseSettings` `API_KEY` খুঁজে পেল না। কী হবে?"],
    a: [["The server doesn't start and names the missing value", "সার্ভার চালু হবে না, আর কোনটি নেই তা জানাবে"], ["It uses an empty key", "ফাঁকা Key ব্যবহার করবে"], ["It asks the first visitor", "প্রথম দর্শককে জিজ্ঞাসা করবে"]],
    why: ["It is better to notice this at the start than when the first customer comes.", "প্রথম ক্রেতা আসার পর জানার চেয়ে শুরুতেই জানা ভালো।"],
  },
  "pydantic-validation": {
    q: ["Which name belongs to Pydantic v2?", "কোন নামটি Pydantic v2-এর?"],
    a: ["`.model_dump()`", "`.dict()`", "`@validator`"],
    why: ["The other two are from v1. In v2, `@validator` became `@field_validator`.", "বাকি দুটি v1-এর। v2-তে `@validator` হয়েছে `@field_validator`।"],
  },
  "dependency-injection": {
    q: ["Which line is right?", "কোন লাইনটি ঠিক?"],
    a: ["`Depends(get_settings)`", "`Depends(get_settings())`", "`get_settings(Depends)`"],
    why: ["FastAPI needs the function itself, so that it can call it for each request.", "FastAPI-র Function-টিই দরকার, যাতে প্রতিটি অনুরোধে সে নিজে ডাকতে পারে।"],
  },
  "async-def-vs-def": {
    q: ["Your library is slow and doesn't support `await`. What do you write?", "আপনার Library ধীর, আর `await` সমর্থন করে না। কী লিখবেন?"],
    a: [["A normal `def`", "সাধারণ `def`"], ["`async def`", "`async def`"], ["Either one, it's the same", "যেকোনোটি, একই কথা"]],
    why: ["FastAPI runs a normal `def` in its own thread. Inside `async def`, it would stop everybody.", "সাধারণ `def`-কে FastAPI আলাদা Thread-এ চালায়। `async def`-এর ভেতরে থাকলে সবাই আটকে যেত।"],
  },
  "exception-handlers": {
    q: ["What should a customer see after an unexpected error?", "অপ্রত্যাশিত ত্রুটির পর ক্রেতার কী দেখা উচিত?"],
    a: [["A short, general message", "ছোট ও সাধারণ একটি বার্তা"], ["`str(error)`", "`str(error)`"], ["The full traceback", "পুরো Traceback"]],
    why: ["The real error can reveal file names or passwords. Keep it in the log.", "আসল ত্রুটিতে ফাইলের নাম বা পাসওয়ার্ড বেরিয়ে পড়তে পারে। সেটি Log-এ রাখুন।"],
  },
  "middleware-and-cors": {
    q: ["In a middleware, what does the code after `await call_next(request)` see?", "Middleware-এ `await call_next(request)`-এর পরের কোড কী পায়?"],
    a: [["The finished answer", "তৈরি হওয়া উত্তর"], ["Only the request", "শুধু অনুরোধ"], ["Nothing, it never runs", "কিছুই না, এটি চলে না"]],
    why: ["That is why you can measure the time or add a header there.", "তাই সেখানে সময় মাপা বা Header যোগ করা যায়।"],
  },
  "api-testing": {
    q: ["How does a pytest test receive a fixture?", "pytest-এর Test কীভাবে Fixture পায়?"],
    a: [["By naming it as a parameter", "Parameter হিসেবে তার নাম লিখে"], ["By importing it", "Import করে"], ["By calling it", "সেটিকে ডেকে"]],
    why: ["pytest looks at the names of the parameters and prepares each one.", "pytest Parameter-এর নাম দেখে প্রতিটি তৈরি করে দেয়।"],
  },
};
