# Docker

[English](README.md) | [বাংলা](README.bn.md)

এখানে আছে একটি ছোট দোকানের API ও তার PostgreSQL ডেটাবেস, দুটি আলাদা Container-এ। একটিমাত্র কমান্ডেই দুটি তৈরি হয়ে চালু হয়ে যায়। API লেখা হয়েছে TypeScript-এ, আর Multi-Stage Build থাকায় এর Image আকারে ছোট।

**[শেখার পথের](../LEARNING-PATH.bn.md#ধাপ-৫-সবার-জন্য-প্রকাশ) পঞ্চম ধাপ।** আগে পড়ুন: [REST-এর মূল কথা](../06-node-express/CONCEPTS.bn.md#rest-এর-মূল-কথা) এবং [Environment Variable](../06-node-express/CONCEPTS.bn.md#environment-variable)।

## যেভাবে চালাবেন

[Docker Desktop](https://www.docker.com/products/docker-desktop/) লাগবে, আর Linux হলে Compose Plugin-সহ Docker Engine। Node.js বা PostgreSQL আলাদা করে লাগবে না।

```bash
cd 12-docker
cp .env.example .env
docker compose up --build --detach
docker compose ps
```

প্রথমবার Image ডাউনলোড হয় বলে কয়েক মিনিট লাগে। দুটি Service-এর পাশেই `healthy` দেখা গেলে `http://localhost:8080/api/products` খুলুন।

এবার একটি অর্ডার দিন। Windows-এ `curl`-এর বদলে `curl.exe` লিখুন।

```bash
curl -X POST http://localhost:8080/api/orders -H "Content-Type: application/json" -d "@sample-order.json"
```

সবকিছু বন্ধ করতে নিচের কমান্ডটি চালান। অর্ডারগুলো Volume-এ থেকে যায়, তাই পরের বার চালু করলেও পাওয়া যাবে।

```bash
docker compose down
```

## কমান্ডের তালিকা

| কমান্ড | যা করে |
|---|---|
| `docker compose up --build --detach` | Image তৈরি করে দুটি Container চালু করে |
| `docker compose ps` | Container-গুলোর অবস্থা দেখায় |
| `docker compose logs --follow api` | API-র নতুন বার্তা দেখায় |
| `docker compose exec db psql -U shop shop` | ডেটাবেস খোলে, আর `\q` লিখলে বন্ধ হয় |
| `docker compose down` | Container থামিয়ে সরিয়ে ফেলে, তবে তথ্য রেখে দেয় |
| `docker compose down --volumes` | তথ্যও মুছে ফেলে |

## ঠিকানার তালিকা

| অনুরোধ | যা করে |
|---|---|
| `GET /health` | API ডেটাবেসে পৌঁছাতে পারছে কি না জানায় |
| `GET /api/products` | পণ্যের তালিকা দেখায় |
| `POST /api/orders` | অর্ডার নেয় ও মজুত কমায় |

## এই ক্রমে কোড পড়ুন

1. [`docker-compose.yml`](docker-compose.yml): পুরো ব্যবস্থার ছবি। প্রথমে দুটি Service খুঁজে বের করুন, তারপর দেখুন কী দিয়ে এগুলো যুক্ত।
2. [`api/Dockerfile`](api/Dockerfile): API কীভাবে ধাপে ধাপে একটি Image হয়ে ওঠে।
3. [`db/init.sql`](db/init.sql): নতুন ডেটাবেসে শুরুতে যে টেবিল ও পণ্যগুলো থাকে।
4. [`api/src/server.ts`](api/src/server.ts): ডেটাবেসের সঙ্গে যুক্ত হয়, API চালু করে এবং গুছিয়ে বন্ধ করে।
5. [`api/src/app.ts`](api/src/app.ts), [`api/src/shop.ts`](api/src/shop.ts): ঠিকানাগুলো এবং সেগুলোর পেছনের SQL।

## ফাইলের তালিকা

| ফাইল | যা আছে |
|---|---|
| `docker-compose.yml` | দুটি Service, তাদের Network, Volume ও Healthcheck |
| `api/Dockerfile` | API-র Image তৈরির ধাপগুলো |
| `api/.dockerignore` | যেসব ফাইল Image-এ যাবে না |
| `api/src/` | API-র কোড |
| `api/tests/` | ৪টি পরীক্ষা, যা Docker ছাড়াই চলে |
| `db/init.sql` | টেবিল তৈরি করে ও পণ্য যোগ করে |
| `.env.example` | পাসওয়ার্ড ও Port |
| `CONCEPTS.bn.md` | এখানে ব্যবহৃত Docker-এর প্রতিটি ধারণার ব্যাখ্যা |

পরীক্ষাগুলো চালাতে [Node.js](https://nodejs.org/) ২২.১৮ বা তার পরের সংস্করণ লাগবে:

```bash
cd 12-docker/api
npm install
npm test
```

## নিজে পরীক্ষা করুন

1. `api/src/app.ts` ফাইলে কোনো একটি বার্তা বদলে আবার `docker compose up --build --detach` চালান। `npm ci`-এর পাশে `CACHED` লেখা দেখা যাবে।
2. একটি অর্ডার দিয়ে `docker compose down` চালান, তারপর আবার চালু করুন। মজুত আগের মতোই কম থাকবে। এরপর `docker compose down --volumes` দিয়ে একই কাজ করে দেখুন।
3. `docker compose stop db` চালিয়ে আধা মিনিট অপেক্ষা করুন, তারপর `docker compose ps` দেখুন। API এখন `unhealthy`। `docker compose start db` চালালে আবার ঠিক হয়ে যাবে।

## সমস্যা হলে

- **Port আগে থেকেই ব্যবহার হচ্ছে:** `.env` ফাইলে অন্য একটি `API_PORT` দিন।
- **`.env` বদলানোর পর পাসওয়ার্ড ভুল দেখাচ্ছে:** Volume-এ এখনো আগের পাসওয়ার্ডটিই আছে। তথ্যগুলো দরকার না হলে `docker compose down --volumes` চালান।

## নিজের প্রকল্পে ব্যবহার করুন

`Dockerfile` ও `.dockerignore` নিজের `package.json`-এর পাশে কপি করুন, আর `docker-compose.yml` রাখুন তার এক ফোল্ডার ওপরে। শেষের `CMD`-তে নিজের শুরুর ফাইলের নাম দিন। সত্যিকারের সার্ভারে লম্বা একটি পাসওয়ার্ড দিন এবং API-র সামনে HTTPS-সহ একটি ওয়েব সার্ভার রাখুন।

---

**এরপর পড়ুন:** [Python](../05-python/README.bn.md), অথবা [শেখার পথ](../LEARNING-PATH.bn.md) পৃষ্ঠায় ফিরে যান।
