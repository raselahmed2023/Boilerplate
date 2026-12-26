# Python + FastAPI

[English](README.md) | [বাংলা](README.bn.md)

এটি একটি ছোট দোকানের Async REST API। ক্রেতারা এর মাধ্যমে পণ্য দেখতে ও অর্ডার দিতে পারেন। কর্মীরা অর্ডারের তালিকা দেখতে পারেন এবং প্রতিটি অর্ডারকে ধাপে ধাপে "pending" থেকে "delivered" পর্যন্ত এগিয়ে নিতে পারেন। প্রতিটি অনুরোধ যাচাই করা ও নির্দেশিকার পেজ তৈরির কাজ FastAPI নিজেই করে।

**[শেখার পথের](../LEARNING-PATH.bn.md#ধাপ-৬-python-ও-সমস্যা-সমাধান) ষষ্ঠ ধাপ।** আগে পড়ুন: [Virtual Environment](../05-python/CONCEPTS.bn.md#virtual-environment), [Type Hint](../05-python/CONCEPTS.bn.md#type-hint) এবং [Decorator](../05-python/CONCEPTS.bn.md#decorator)।

## যেভাবে চালাবেন

আপনার কম্পিউটারে [Python](https://www.python.org/downloads/) 3.11 বা তার পরের সংস্করণ থাকতে হবে। macOS বা Linux-এ:

```bash
cd 07-python-fastapi
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
cp .env.example .env
python -m uvicorn app.main:app --reload --port 4000
```

Windows-এর PowerShell-এ:

```powershell
cd 07-python-fastapi
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
cp .env.example .env
python -m uvicorn app.main:app --reload --port 4000
```

PowerShell চালু করার Script-টি চালাতে না দিলে ওই লাইনটি বাদ দিন এবং `python`-এর বদলে `.venv\Scripts\python` লিখুন।

এরপর ব্রাউজারে `http://localhost:4000/docs` খুলুন। সেখানে প্রতিটি ঠিকানার বিবরণ পড়া যায় এবং সত্যিকারের অনুরোধও পাঠানো যায়। কর্মীদের ঠিকানাগুলোর জন্য **Authorize** চেপে `.env` ফাইলের `API_KEY` লিখুন।

তথ্য শুধু মেমোরিতে থাকে, তাই সার্ভার আবার চালু করলে সবকিছু নতুন করে শুরু হয়।

## পরীক্ষা চালানো

```bash
python -m pytest
```

## ঠিকানার তালিকা

| অনুরোধ | কার জন্য | যা করে |
|---|---|---|
| `GET /health` | সবাই | সার্ভার চলছে কি না জানায় |
| `GET /api/products?search=rug&inStock=true` | সবাই | পণ্যের তালিকা দেখায় |
| `GET /api/products/{product_id}` | সবাই | একটি পণ্য দেখায় |
| `POST /api/orders` | সবাই | নতুন অর্ডার নেয় |
| `GET /api/orders?status=pending&page=1&limit=10` | কর্মী | অর্ডারের তালিকা দেখায়, নতুনগুলো আগে |
| `GET /api/orders/{order_id}` | কর্মী | একটি অর্ডার দেখায় |
| `PATCH /api/orders/{order_id}/status` | কর্মী | অর্ডারের অবস্থা বদলায় |

একটি অর্ডার `pending` থেকে `packed`, `shipped` হয়ে `delivered` হয়। পাঠানোর আগে পর্যন্ত সেটিকে `cancelled` করা যায়, তখন পণ্যগুলো আবার মজুতে ফিরে যায়।

চাইলে টার্মিনালও ব্যবহার করতে পারেন। Windows-এ `curl`-এর বদলে `curl.exe` লিখুন।

```bash
curl -X POST http://localhost:4000/api/orders -H "Content-Type: application/json" -d "@sample-order.json"
curl http://localhost:4000/api/orders -H "Authorization: Bearer change-this-to-a-long-random-value"
```

## এই ক্রমে কোড পড়ুন

একটি নতুন অর্ডার, অর্থাৎ `POST /api/orders`, কোডের ভেতর দিয়ে কীভাবে যায় তা অনুসরণ করুন:

1. [`app/main.py`](app/main.py): পুরো অ্যাপটি সাজায়।
2. [`app/routers/orders.py`](app/routers/orders.py): ঠিকানা অনুযায়ী কোন Function চলবে, তা ঠিক করে।
3. [`app/schemas/order.py`](app/schemas/order.py): অর্ডারের নিয়ম। FastAPI প্রতিটি অনুরোধ এগুলোর সঙ্গে মিলিয়ে যাচাই করে।
4. [`app/services/order_service.py`](app/services/order_service.py): দাম হিসাব করে, মজুত থেকে পণ্য কমায় এবং অর্ডারটি জমা রাখে।
5. [`app/core/errors.py`](app/core/errors.py): সব ত্রুটি শেষে এখানে আসে এবং একই রকম গঠন পায়।

## ফাইলের তালিকা

| ফাইল | যা আছে |
|---|---|
| `app/main.py` | সব অংশ এক জায়গায় জোড়া দেয় |
| `app/core/config.py` | সেটিং পড়ে ও যাচাই করে |
| `app/core/errors.py` | সব ত্রুটিকে একই গঠন দেয় |
| `app/core/security.py` | কর্মীদের API Key যাচাই করে |
| `app/routers/` | ঠিকানা ও সেগুলোর উত্তর |
| `app/schemas/` | তথ্যের গঠন ও নিয়ম |
| `app/services/` | দোকানের নিয়মকানুন, পণ্য ও অর্ডার |
| `advanced/` | উচ্চতর স্তরের প্রতিটি পাঠের জন্য ছোট একটি প্রোগ্রাম। কীভাবে চালাতে হয়, তা প্রতিটির প্রথম লাইনগুলোতে লেখা আছে |
| `tests/` | নিয়ম ও ঠিকানাগুলোর পরীক্ষা |
| `CONCEPTS.bn.md` | এখানে ব্যবহৃত FastAPI-এর প্রতিটি ধারণার ব্যাখ্যা |

## নিজে পরীক্ষা করুন

1. `/docs` পেজ থেকে পণ্যের পরিমাণ `0` দিয়ে একটি অর্ডার পাঠান। কোন ঘরে ভুল, উত্তরেই তা লেখা থাকবে।
2. চারটি কার্পেট অর্ডার করুন। মজুতে আছে মাত্র তিনটি, তাই `409` পাবেন।
3. `.env` থেকে `API_KEY` মুছে সার্ভার চালু করুন। কোন সেটিং বাদ পড়েছে, ত্রুটির শেষ কয়েক লাইনে তা লেখা থাকবে।

## নিজের প্রকল্পে ব্যবহার করুন

1. এই ফোল্ডারটি কপি করুন এবং `app/services/product_service.py` ফাইলে নিজের পণ্য বসান।
2. `.env` ফাইলে লম্বা ও এলোমেলো একটি `API_KEY` এবং আপনার ওয়েবসাইটের ঠিকানা দিন।
3. সত্যিকারের ক্রেতাদের জন্য চালু করার আগে ডেটাবেস ও HTTPS যোগ করুন। অনুরোধের আকারের এবং একজন কতবার অনুরোধ পাঠাতে পারবেন তার সীমাও ঠিক করুন। সবার জন্য একটি Key না রেখে প্রত্যেক কর্মীর আলাদা লগইনের ব্যবস্থা করুন।

[Express-এর উদাহরণে](../06-node-express/README.bn.md) একই API JavaScript দিয়ে বানানো হয়েছে, তাই দুটি মিলিয়ে দেখতে পারেন। কিছু ত্রুটির বার্তার ভাষা আলাদা, আর অর্ডারের পরিচয় ভুল গঠনে লিখলে এখানে `422` ও সেখানে `404` পাওয়া যায়।

---

**এরপর পড়ুন:** [NumPy](../19-numpy/README.bn.md), অথবা [শেখার পথ](../LEARNING-PATH.bn.md) পৃষ্ঠায় ফিরে যান।
