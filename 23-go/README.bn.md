# Go

[English](README.md) | [বাংলা](README.bn.md)

এটি একটি ডেলিভারি দোকানের পার্সেল ডেস্ক। ছোট একটি ওয়েব সেবা পার্সেল জমা নেয়, ডেলিভারির মাশুল হিসাব করে এবং গ্রাহকের দরজা পর্যন্ত প্রতিটি পার্সেলের খবর রাখে। দ্বিতীয় একটি প্রোগ্রাম সব শাখার কাছে একসঙ্গে পার্সেলের তথ্য চায়, তারপর একটি প্রতিবেদন দেখায়। দুটিতেই Go-র নিজস্ব লাইব্রেরি ছাড়া আর কিছুই লাগে না।

**[শেখার পথের](../LEARNING-PATH.bn.md#বাড়তি-পথ) একটি বাড়তি পথ।** আগে অন্য একটি ভাষা শিখে নিন, যেমন [JavaScript](../03-javascript/README.bn.md) বা [Python](../05-python/README.bn.md)।

## যেভাবে চালাবেন

[Go](https://go.dev/dl/) 1.27 বা তার পরের সংস্করণ ইনস্টল করুন। এরপর তিনটি নমুনা শাখার প্রতিবেদন দেখুন:

```bash
cd 23-go
go run ./cmd/report
```

```text
Branch          Parcels  Delivered     Weight      Cash
mirpur                6          3     6.5 kg     ৳1930
uttara                4          2     7.4 kg     ৳1800
khulna                5          3     7.2 kg     ৳4610
all                  15          8    21.1 kg     ৳8340

Area            Parcels       Fees
dhaka                 6       ৳400
outside               6       ৳980
suburbs               3       ৳290
```

"Cash" হলো দরজায় গিয়ে কুরিয়ারের তুলে আনা টাকা। এবার ওয়েব সেবাটি চালু করুন:

```bash
go run ./cmd/server
```

ব্রাউজারে `http://localhost:8080/parcels` খুলুন। সেখানে দেখবেন `[]`, কারণ এখনো কোনো পার্সেল নেই। একই ফোল্ডারে দ্বিতীয় একটি টার্মিনাল খুলে একটি পার্সেল জমা দিন, তারপর সেটি রওনা করিয়ে দিন। Windows-এ `curl`-এর বদলে `curl.exe` লিখুন।

```bash
curl -d "@requests/new-parcel.json" http://localhost:8080/parcels
curl -X PATCH -d "@requests/on-the-way.json" http://localhost:8080/parcels/1001
```

পার্সেলগুলো জমা থাকে `parcels.json` ফাইলে, যা Git-এ যুক্ত হয় না। সেবাটি বন্ধ করতে `Ctrl+C` চাপুন।

কিছু ইনস্টল না করেও প্রতিটি পাঠ [ব্রাউজারে](https://boilerplate-tutorials.vercel.app/bn/go) চালিয়ে দেখতে পারেন।

## ঠিকানাগুলো

| অনুরোধ | যা করে |
|---|---|
| `GET /parcels?area=dhaka&status=waiting` | পার্সেলের তালিকা দেখায়। দুটি ছাঁকনিই ইচ্ছামতো বাদ দেওয়া যায় |
| `POST /parcels` | নতুন পার্সেল জমা নেয় ও মাশুল হিসাব করে |
| `GET /parcels/{id}` | একটি পার্সেল দেখায় |
| `PATCH /parcels/{id}` | `status` বা `cash` বদলায়, অথবা দুটিই |

একটি পার্সেল `waiting` থেকে হয় `on-the-way`, তারপর `delivered` অথবা `returned`। এলাকা তিনটি: `dhaka` (৳৬০), `suburbs` (৳৯০) ও `outside` (৳১৩০)। প্রথম কেজির পরে প্রতি কেজিতে আরও ৳২০ লাগে।

কোনো Field-এ ভুল থাকলে উত্তরেই তার নাম পাওয়া যায়:

```json
{ "error": "grams must be between 1 and 30000", "field": "grams" }
```

এই সেবায় লগইনের ব্যবস্থা নেই, তাই এটি শুধু আপনার নিজের কম্পিউটার থেকেই খোলা যায়। অন্যদের ব্যবহার করতে দেওয়ার আগে লগইন যোগ করুন।

## পরীক্ষা চালানো

```bash
go test ./...
go vet ./...
go test -race ./...
```

শেষ কমান্ডটি Data Race-ও খোঁজে। Windows ও Linux-এ এর জন্য `gcc`-এর মতো একটি C Compiler লাগে। না থাকলে কমান্ডটি বাদ দিন।

## এই ক্রমে কোড পড়ুন

নতুন একটি পার্সেল এলে (`POST /parcels`) কী কী ঘটে, তা অনুসরণ করুন:

1. [`cmd/server/main.go`](cmd/server/main.go): সব অংশ জোড়া দিয়ে সার্ভার চালু করে।
2. [`internal/api/api.go`](internal/api/api.go): কোন ঠিকানার কাজ কোন Function করবে, তা ঠিক করে `New()`, আর নতুন পার্সেল সামলায় `create()`।
3. [`internal/api/json.go`](internal/api/json.go): JSON পড়ে ও লেখে, আর প্রতিটি ত্রুটির Status ঠিক করে।
4. [`internal/parcel/parcel.go`](internal/parcel/parcel.go): পার্সেল বলতে কী বোঝায়, আর কোন ধাপের পরে কোন ধাপে যাওয়া যায়।
5. [`internal/store/store.go`](internal/store/store.go): পার্সেলগুলো জমা রাখে, একসঙ্গে অনেক অনুরোধ এলেও।
6. [`internal/notify/notify.go`](internal/notify/notify.go): আড়ালে গ্রাহকদের বার্তা পাঠায়।
7. [`internal/report/load.go`](internal/report/load.go): সবশেষে সেই প্রতিবেদন, যা সব শাখার কাছে একসঙ্গে তথ্য চায়।

## ফাইলের তালিকা

| ফাইল | যা আছে |
|---|---|
| `go.mod` | Module-এর নাম ও Go-র সংস্করণ |
| `cmd/server/` | ওয়েব সেবা |
| `cmd/report/` | কমান্ড লাইনের প্রতিবেদন |
| `internal/parcel/` | পার্সেল, মাশুল, ধাপ ও ত্রুটি |
| `internal/store/` | মেমোরিতে ও ফাইলে পার্সেল জমা রাখা |
| `internal/api/` | অনুরোধ ও উত্তর |
| `internal/notify/` | গ্রাহকদের বার্তার সারি |
| `internal/report/` | শাখাগুলোর তথ্য আনা ও যোগ করা |
| `data/` | তিনটি শাখার নমুনা পার্সেল |
| `requests/` | `curl` দিয়ে পাঠানোর JSON |
| `CONCEPTS.bn.md` | এখানে ব্যবহৃত Go-র প্রতিটি ধারণার ব্যাখ্যা |

পরীক্ষাগুলো আছে কোডের পাশেই, `_test.go` দিয়ে শেষ হওয়া ফাইলে।

## নিজে পরীক্ষা করুন

1. `requests/new-parcel.json` ফাইলে `grams` বদলে `0` করে আবার পাঠান। কোন Field-এ ভুল, উত্তরেই তা দেখবেন।
2. একই পার্সেলের জন্য `requests/on-the-way.json` দুবার পাঠান। দ্বিতীয়বার `409` পাবেন, কারণ ওই ধাপে আর যাওয়া যায় না।
3. সেবাটি চালু রেখে সেটিকেও প্রতিবেদনে যোগ করুন: `go run ./cmd/report data/khulna.json http://localhost:8080/parcels`।
4. সেবাটি বন্ধ করে একই প্রতিবেদন আবার চালান। কোন শাখা উত্তর দেয়নি, তা জানা যাবে, আর ভুল যোগফল দেখানো হবে না।
5. `internal/parcel/fee.go` ফাইলে `Dhaka`-র মাশুল বদলে `go test ./...` চালান। আর কোথায় কোথায় বদলাতে হবে, পরীক্ষাগুলো তা দেখিয়ে দেবে।

## নিজের প্রকল্পে ব্যবহার করুন

1. এই ফোল্ডারটি কপি করুন। `go.mod` ফাইলে ও import-গুলোতে Module-এর নাম বদলে নিন।
2. `internal/parcel/` ফোল্ডারে এলাকা ও মাশুল নিজের মতো করে নিন।
3. ডেটাবেস ব্যবহার করতে চাইলে এমন একটি Type লিখুন, যাতে `internal/api/api.go` ফাইলের `Store`-এর চারটি Method আছে। `cmd/server/main.go` ফাইলে `store.Open`-এর জায়গায় সেটি বসান। বাকি সব যেমন আছে তেমনই থাকবে।
4. সত্যিকারের বার্তা পাঠাতে চাইলে এমন একটি Type লিখুন, যাতে `internal/notify/notify.go` ফাইলের `Send` Method আছে। `cmd/server/main.go` ফাইলে `LogSender`-এর জায়গায় সেটি বসান।

---

**এরপর পড়ুন:** দ্রুত প্রোগ্রামের আরেকটি ভাষা [Rust](../17-rust/README.bn.md), অথবা [শেখার পথ](../LEARNING-PATH.bn.md) পৃষ্ঠায় ফিরে যান।
