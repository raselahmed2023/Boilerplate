# Docker-এর ধারণাসমূহ

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

Docker একটি প্রোগ্রামকে তার প্রয়োজনীয় সবকিছুসহ একসঙ্গে বেঁধে দেয়, তাই সেটি সব কম্পিউটারে একইভাবে চলে। এখানকার ধারণাগুলো একটি ছোট দোকানের API ও তার PostgreSQL ডেটাবেস থেকে নেওয়া হয়েছে, যেগুলো একটিমাত্র কমান্ডেই একসঙ্গে চালু হয়।

<!-- contents -->
**প্রাথমিক স্তর:** [Image বনাম Container](#image-বনাম-container) · [Dockerfile-এর গঠন](#dockerfile-এর-গঠন) · [.dockerignore](#dockerignore) · [Port Mapping](#port-mapping) · [Environment Variable](#environment-variable) · [Log](#log)

**মধ্যম স্তর:** [Layer Caching](#layer-caching) · [Multi-Stage Build](#multi-stage-build) · [Volume](#volume) · [Docker Network](#docker-network) · [Docker Compose](#docker-compose) · [Healthcheck](#healthcheck)

**উচ্চতর স্তর:** [ঠিকভাবে থামা: Signal ও PID 1](#ঠিকভাবে-থামা-signal-ও-pid-1) · [কম অধিকারের Container](#কম-অধিকারের-container) · [মেমোরি ও CPU-র সীমা](#মেমোরি-ও-cpu-র-সীমা) · [Image তৈরির সময় গোপন তথ্য ও Cache](#image-তৈরির-সময়-গোপন-তথ্য-ও-cache) · [নানা প্রসেসরের জন্য একই Image](#নানা-প্রসেসরের-জন্য-একই-image)
<!-- /contents -->

## Image বনাম Container
<!-- id: images-vs-containers; level: beginner -->

**Image** হলো এমন একটি প্যাকেট, যা আর বদলায় না। এতে থাকে আপনার প্রোগ্রাম, Node.js এবং ছোট একটি Linux-এর প্রয়োজনীয় ফাইল। **Container** হলো সেই Image-এর চলমান একটি রূপ। একই Image থেকে একসঙ্গে অনেকগুলো Container চালানো যায়।

| Image | Container |
|---|---|
| রান্নার প্রণালির মতো | সেই প্রণালিতে রাঁধা খাবারের মতো |
| `docker build` দিয়ে তৈরি হয় | `docker run` দিয়ে চালু হয় |
| বদলায় না | যত দিন থাকে, নিজের আলাদা ফাইল রাখে |
| Docker Hub-এর মতো Registry থেকে সবাই নিতে পারে | একটি কম্পিউটারেই থাকে |

Container পুরো একটি আলাদা কম্পিউটার নয়। এটি আগে থেকে চলতে থাকা সিস্টেমের Kernel-ই ব্যবহার করে, তাই দ্রুত চালু হয় এবং আকারেও ছোট থাকে।

<!-- example -->
### বাস্তব উদাহরণ: এক Image থেকে দুটি Container

```bash Terminal
docker run --detach --name shop-db-1 --env POSTGRES_PASSWORD=practice postgres:17-alpine
docker run --detach --name shop-db-2 --env POSTGRES_PASSWORD=practice postgres:17-alpine
docker ps
docker rm --force shop-db-1 shop-db-2
```

Image একবারই ডাউনলোড হয়। আর ডেটাবেস দুটি একে অপরের কথা কিছুই জানে না।

<!-- mistake -->
### সাধারণ ভুল: চলমান Container-এর ভেতরে ফাইল বদলানো

Container-টি নতুন করে তৈরি হলেই পরিবর্তন হারিয়ে যায়, আর অন্য কেউ তা পায়ও না। তার বদলে `Dockerfile` বা নিজের কোড বদলে নতুন Image তৈরি করুন।

## Dockerfile-এর গঠন
<!-- id: dockerfile-anatomy; level: beginner -->

`Dockerfile` হলো একের পর এক ধাপের তালিকা, যা দিয়ে Image তৈরি হয়।

| ধাপ | যা করে |
|---|---|
| `FROM` | কোন Image থেকে শুরু হবে তা ঠিক করে |
| `WORKDIR` | পরের ধাপগুলো কোন ফোল্ডারে চলবে তা ঠিক করে |
| `COPY` | আপনার প্রকল্প থেকে ফাইল কপি করে |
| `RUN` | Image তৈরির সময় একটি কমান্ড চালায় |
| `USER` | পরের ধাপ ও প্রোগ্রামটি কার নামে চলবে তা ঠিক করে |
| `CMD` | Container চালু হলে কী চলবে তা বলে দেয় |

`RUN` চলে একবার, Image তৈরির সময়। আর `CMD` চলে প্রতিবার Container চালু হওয়ার সময়।

<!-- example -->
### বাস্তব উদাহরণ: API-র Image-এর শেষ ধাপগুলো

```dockerfile api/Dockerfile
# Don't run as root.
USER node
EXPOSE 4000
HEALTHCHECK --interval=10s --timeout=3s --start-period=10s --retries=3 \
  CMD ["wget", "-q", "-O", "/dev/null", "http://127.0.0.1:4000/health"]

CMD ["node", "dist/server.js"]
```

`EXPOSE` শুধু লিখে রাখে প্রোগ্রামটি কোন Port ব্যবহার করে। এটি Port খুলে দেয় না।

<!-- mistake -->
### সাধারণ ভুল: `CMD npm start` লেখা

তখন Docker ও আপনার প্রোগ্রামের মাঝখানে একটি Shell ও npm ঢুকে পড়ে। থামার সংকেত প্রোগ্রামের কাছে না-ও পৌঁছাতে পারে, ফলে Docker দশ সেকেন্ড অপেক্ষা করে জোর করে বন্ধ করে দেয়। বন্ধনী দেওয়া রূপটি ব্যবহার করুন এবং সরাসরি `node` চালান।

## .dockerignore
<!-- id: dockerignore; level: beginner -->

Image তৈরির সময় Docker আপনার প্রকল্পের ফোল্ডারের ফাইলগুলো পড়ে। কোনগুলো বাদ যাবে তা `.dockerignore`-এ লেখা থাকে। এটি অনেকটা `.gitignore`-এর মতোই কাজ করে।

এতে Image দ্রুত তৈরি হয়, আকারে ছোট থাকে, আর সবচেয়ে বড় কথা, গোপন তথ্য Image-এর ভেতরে ঢোকে না।

<!-- example -->
### বাস্তব উদাহরণ: API-র Image থেকে যা যা বাদ দেওয়া হয়েছে

```bash api/.dockerignore
# These files never reach the image.
node_modules
dist
tests

# Secrets
.env
.env.*
```

`node_modules` বাদ দেওয়া হয়েছে, কারণ Image নিজেই Linux-এর উপযোগী Package ইনস্টল করে নেয়।

<!-- mistake -->
### সাধারণ ভুল: গোপন ফাইল পরের ধাপে মুছে ফেলা

এক ধাপে `.env` কপি করে পরের ধাপে মুছলেও ফাইলটি আগের স্তরে থেকেই যায়, আর Image যার কাছে আছে সে তা পড়তে পারে। তাই ফাইলটি কখনো কপিই করবেন না।

## Port Mapping
<!-- id: port-mapping; level: beginner -->

Container-এর নিজস্ব নেটওয়ার্ক থাকে, তাই তার Port আপনার কম্পিউটার থেকে সরাসরি পাওয়া যায় না। **Port Mapping** আপনার কম্পিউটারের একটি Port-কে Container-এর একটি Port-এর সঙ্গে যুক্ত করে। বাঁ পাশের সংখ্যাটি আপনার কম্পিউটারের, ডান পাশেরটি Container-এর।

`"8080:4000"` মানে আপনি `http://localhost:8080` খুলবেন, আর Container উত্তর দেবে তার ৪০০০ নম্বর Port থেকে।

<!-- example -->
### বাস্তব উদাহরণ: শুধু এই কম্পিউটারের জন্য একটি Port

```yaml docker-compose.yml
    ports:
      # Your computer : container. 127.0.0.1 keeps it private to this computer.
      - "127.0.0.1:${API_PORT:-8080}:4000"
```

`127.0.0.1` না লিখলে একই নেটওয়ার্কের অন্য কম্পিউটার থেকেও Port-টিতে পৌঁছানো যেতে পারে। ডেটাবেসে কোনো `ports`-ই নেই, কারণ সেটি শুধু API-র দরকার।

<!-- mistake -->
### সাধারণ ভুল: Container-এর ভেতরে `localhost`-এ অপেক্ষা করা

সেখানে `localhost` মানে Container নিজেই, তাই বাইরের অনুরোধ কখনো পৌঁছায় না। প্রোগ্রামকে `0.0.0.0`-তে অপেক্ষা করতে দিন।

## Environment Variable
<!-- id: environment-variables; level: beginner -->

একই Image আপনার কম্পিউটারেও চলবে, সার্ভারেও চলবে। বদলাবে শুধু সেটিং, তাই সেগুলো বাইরে থেকে **Environment Variable** হিসেবে দেওয়া হয়।

`docker-compose.yml`-এর পাশে থাকা `.env` ফাইলটি Compose পড়ে নেয় এবং যেখানে `${NAME}` লেখা আছে সেখানে মান বসিয়ে দেয়।

| যেভাবে লেখা হয় | অর্থ |
|---|---|
| `${API_PORT:-8080}` | মান না থাকলে ৮০৮০ ব্যবহার করো |
| `${DB_PASSWORD:?message}` | মান না থাকলে এই বার্তা দেখিয়ে থেমে যাও |

<!-- example -->
### বাস্তব উদাহরণ: API-র সেটিং

```yaml docker-compose.yml
    environment:
      PORT: 4000
      PGHOST: db
      PGUSER: shop
      PGPASSWORD: ${DB_PASSWORD:?Copy .env.example to .env first}
      PGDATABASE: shop
```

`PG` দিয়ে শুরু হওয়া নামগুলো Node.js-এর PostgreSQL Library নিজেই চেনে, তাই কোডে কোনো ঠিকানা লিখতে হয় না।

<!-- mistake -->
### সাধারণ ভুল: Dockerfile-এ পাসওয়ার্ড লেখা

`ENV DB_PASSWORD=…` লিখলে পাসওয়ার্ডটি Image-এর অংশ হয়ে যায়, আর Image যার কাছে আছে সে-ই তা পড়তে পারে। গোপন তথ্য Container চালু করার সময় দিন।

## Log
<!-- id: logs; level: beginner -->

Container-এর প্রোগ্রাম তার বার্তাগুলো শুধু ছাপিয়ে দিলেই চলে, যেমন `console.log` দিয়ে। Docker সেগুলো জমা রাখে, তাই আলাদা Log ফাইল লাগে না।

| কমান্ড | যা দেখায় |
|---|---|
| `docker compose logs` | সব Service-এর বার্তা |
| `docker compose logs --follow api` | API-র এ পর্যন্ত আসা বার্তা, তারপর নতুনগুলো আসার সঙ্গে সঙ্গেই |
| `docker compose logs --tail 20 db` | ডেটাবেসের শেষ ২০ লাইন |

<!-- example -->
### বাস্তব উদাহরণ: কোনো Service কেন থেমে গেল তা খোঁজা

```bash Terminal
docker compose ps --all
docker compose logs --tail 20 api
```

প্রথম কমান্ডে দেখা যায় কোন Service থেমে গেছে। দ্বিতীয়টির শেষ কয়েক লাইনেই সাধারণত কারণটি পাওয়া যায়।

<!-- mistake -->
### সাধারণ ভুল: Log দিয়ে ডিস্ক ভরে যেতে দেওয়া

আলাদা করে না বললে Docker কোনো সীমা ছাড়াই ফাইলে Log জমাতে থাকে। সার্ভারে Compose ফাইলের `logging` অংশে `max-size` ও `max-file` ঠিক করে দিন। আর কখনো পাসওয়ার্ড ছাপাবেন না।

## Layer Caching
<!-- id: layer-caching; level: intermediate -->

`COPY` ও `RUN`-এর মতো ধাপগুলো একটি করে **Layer** বা স্তর তৈরি করে। আবার Image বানানোর সময় যেসব স্তরের ফাইল বদলায়নি, Docker সেগুলো আগের মতোই ব্যবহার করে। তবে প্রথম যে ধাপে পরিবর্তন পাওয়া যায়, তার পরের সবগুলো ধাপ আবার চলে।

তাই যা কম বদলায় তা ওপরে রাখুন, আর যা ঘন ঘন বদলায় তা নিচে।

<!-- example -->
### বাস্তব উদাহরণ: কোডের আগে Package

```dockerfile api/Dockerfile
# The packages change rarely, so they get their own layers before the code.
COPY package.json package-lock.json ./
RUN npm ci

COPY tsconfig.json tsconfig.build.json ./
COPY src ./src
RUN npm run build
```

শুধু কোড বদলালে `npm ci` আর চলে না, আর তাতেই সবচেয়ে বেশি সময় বাঁচে।

<!-- mistake -->
### সাধারণ ভুল: শুরুতেই `COPY . .` লেখা

তখন যেকোনো ফাইলে সামান্য কিছু বদলালেই সব Package আবার নতুন করে ইনস্টল হয়। আগে শুধু Package-এর ফাইলগুলো কপি করুন।

## Multi-Stage Build
<!-- id: multi-stage-builds; level: intermediate -->

একটি প্রোগ্রাম চালাতে যা লাগে, তৈরি করতে লাগে তার চেয়ে বেশি সরঞ্জাম। **Multi-Stage Build**-এ একাধিক `FROM` থাকে: প্রথম পর্যায়ে প্রোগ্রামটি তৈরি হয়, আর শেষ পর্যায় শুধু তৈরি জিনিসটুকু নেয়।

ফলে চূড়ান্ত Image ছোট হয়। আক্রমণকারী কাজে লাগাতে পারে এমন প্রোগ্রামও তাতে কম থাকে।

<!-- example -->
### বাস্তব উদাহরণ: যে Image শেষ পর্যন্ত চলে

```dockerfile api/Dockerfile
# Stage 2: the image that really runs. It has no compiler and no source code.
FROM node:24-alpine
ENV NODE_ENV=production
WORKDIR /app

COPY --from=build /app/package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
```

`--from=build` মানে `build` নামের প্রথম পর্যায় থেকে কপি করা। ওই পর্যায়ের বাকি সবকিছু সেখানেই পড়ে থাকে।

<!-- mistake -->
### সাধারণ ভুল: Development-এর Package বাদ দিতে ভুলে যাওয়া

`npm prune --omit=dev` না চালিয়ে `node_modules` কপি করলে TypeScript ও পরীক্ষার সরঞ্জামগুলোও চূড়ান্ত Image-এ চলে আসে।

## Volume
<!-- id: volumes; level: intermediate -->

Container মুছে ফেললে তার ভেতরের ফাইলও হারিয়ে যায়। **Volume** হলো Container-এর বাইরে Docker-এর রাখা একটি জায়গা, তাই সেখানকার তথ্য থেকে যায়।

| ধরন | উদাহরণ | যেখানে ব্যবহার করবেন |
|---|---|---|
| Named Volume | `db-data:/var/lib/postgresql/data` | ডেটাবেসের তথ্য রাখতে |
| Bind Mount | `./db/init.sql:/docker-entrypoint-initdb.d/init.sql` | নিজের প্রকল্পের ফাইল দিতে |

<!-- example -->
### বাস্তব উদাহরণ: ডেটাবেসের ফাইলগুলো

```yaml docker-compose.yml
    volumes:
      # The volume keeps the data when the container is replaced.
      - db-data:/var/lib/postgresql/data
      - ./db/init.sql:/docker-entrypoint-initdb.d/init.sql:ro
```

`:ro` মানে "শুধু পড়া যাবে", তাই Container আপনার ফাইলটি বদলাতে পারে না। `docker compose down` চালালেও Volume থেকে যায়, কিন্তু `docker compose down --volumes` সব তথ্যসহ তা মুছে ফেলে।

<!-- mistake -->
### সাধারণ ভুল: `init.sql` বদলে কোনো পার্থক্য না দেখা

Volume খালি থাকলেই কেবল PostgreSQL ফাইলটি চালায়। অনুশীলনের সময় Volume মুছে আবার শুরু করতে পারেন। কিন্তু সত্যিকারের তথ্যের জন্য Prisma ও Drizzle অংশের মতো Migration ব্যবহার করুন।

## Docker Network
<!-- id: networks; level: intermediate -->

একই **Network**-এ থাকা Container-গুলো নাম ধরে একে অপরকে খুঁজে পায়। API ডেটাবেসে পৌঁছায় `db` ঠিকানায়, কারণ Service-টির নামই `db`।

Compose নিজে থেকেই একটি Network তৈরি করে। তবে নিজে Network বানালে কে কার সঙ্গে যোগাযোগ করতে পারবে তা আপনি ঠিক করতে পারেন।

<!-- example -->
### বাস্তব উদাহরণ: ডেটাবেসের জন্য আলাদা Network

```yaml docker-compose.yml
networks:
  public:
  # Containers here can talk to each other, but not to the internet.
  private:
    internal: true
```

API দুটি Network-এই আছে। ডেটাবেস আছে শুধু `private`-এ।

<!-- mistake -->
### সাধারণ ভুল: অন্য Container-এ পৌঁছাতে `localhost` লেখা

API-র Container-এর ভেতরে `localhost` মানে API নিজেই। তাই Service-এর নাম এবং তার Container-এর ভেতরের Port ব্যবহার করুন: `db:5432`।

## Docker Compose
<!-- id: docker-compose; level: intermediate -->

বেশির ভাগ প্রোগ্রামেই একাধিক Container লাগে। **Compose** সবগুলোর বর্ণনা একটি ফাইলে রাখে এবং একটিমাত্র কমান্ডে সব চালু করে।

| কমান্ড | যা করে |
|---|---|
| `docker compose up --build --detach` | সবকিছু তৈরি করে আড়ালে চালু করে |
| `docker compose ps` | কী কী চলছে তা দেখায় |
| `docker compose exec db psql -U shop shop` | ডেটাবেসের ভেতরে কমান্ড লেখার জায়গা খোলে |
| `docker compose down` | Container-গুলো থামিয়ে সরিয়ে ফেলে |

<!-- example -->
### বাস্তব উদাহরণ: ঠিক ক্রমে চালু করা

```yaml docker-compose.yml
    depends_on:
      db:
        condition: service_healthy
```

ডেটাবেস শুধু চালু হওয়া পর্যন্ত নয়, উত্তর দেওয়ার জন্য প্রস্তুত হওয়া পর্যন্ত API অপেক্ষা করে।

<!-- mistake -->
### সাধারণ ভুল: শর্ত ছাড়া `depends_on` ব্যবহার করা

`depends_on: [db]` শুধু Container চালু হওয়া পর্যন্ত অপেক্ষা করে। PostgreSQL-এর আরও কয়েক সেকেন্ড লাগে, তাই API-র প্রথম Query-গুলো ব্যর্থ হয়।

## Healthcheck
<!-- id: healthchecks; level: intermediate -->

একটি প্রোগ্রাম চলছে, অথচ কাজ করছে না, এমনও হতে পারে। যেমন ডেটাবেসের সঙ্গে তার সংযোগ ছিঁড়ে গেছে। **Healthcheck** হলো ছোট একটি কমান্ড, যা Docker কিছুক্ষণ পরপর চালায়। পরপর কয়েকবার ব্যর্থ হলে Container-টি `unhealthy` হিসেবে চিহ্নিত হয়।

অবস্থাটি `docker compose ps` দিয়ে দেখা যায়।

<!-- example -->
### বাস্তব উদাহরণ: PostgreSQL কি প্রস্তুত?

```yaml docker-compose.yml
    healthcheck:
      test: ["CMD", "pg_isready", "-h", "127.0.0.1", "-U", "shop", "-d", "shop"]
      interval: 5s
      timeout: 3s
      retries: 10
```

প্রথমবার চালু হলে PostgreSQL আগে নিজের তথ্য গুছিয়ে নেয়, তখনো নেটওয়ার্ক থেকে তাকে পাওয়া যায় না। `-h 127.0.0.1` থাকায় পাওয়া না যাওয়া পর্যন্ত অপেক্ষা করা হয়।

<!-- mistake -->
### সাধারণ ভুল: `unhealthy` Container নিজে থেকেই আবার চালু হবে ভাবা

প্রোগ্রাম বন্ধ হয়ে গেলে `restart: unless-stopped` কাজে লাগে। কিন্তু Container চলছে অথচ `unhealthy`, এমন হলে এটি কিছুই করে না। নিজে অবস্থার খোঁজ রাখুন, অথবা Docker Swarm-এর মতো এমন ব্যবস্থা নিন যা এতে সাড়া দেয়। Kubernetes এই যাচাইটি দেখে না। তার নিজস্ব যাচাই আছে, যার নাম Probe।

## ঠিকভাবে থামা: Signal ও PID 1
<!-- id: signals-and-pid-1; level: advanced -->

`docker stop` প্রথমে `SIGTERM` নামের একটি সংকেত বা Signal পাঠায়। এর অর্থ "কাজ গুছিয়ে থামো"। দশ সেকেন্ড পরও Container চলতে থাকলে `SIGKILL` তাকে জোর করে বন্ধ করে, আর হাতে থাকা অনুরোধগুলো হারিয়ে যায়।

সংকেতটি পায় শুধু Container-এর প্রথম Process। তার নম্বর ১, তাই নাম **PID 1**। এখানে সাধারণত দুটি সমস্যা হয়:

- **সংকেত পৌঁছায় না।** `CMD node dist/server.js` লেখাকে বলে **Shell Form**। তাতে আপনার প্রোগ্রাম চলে একটি Shell-এর অধীনে, যে সংকেত পৌঁছে দেয় না। বন্ধনী দেওয়া রূপটির নাম **Exec Form**। তাতে সরাসরি `node` চালু হয়।
- **প্রোগ্রাম সাড়া দেয় না।** Linux-এ PID 1 আলাদা সুরক্ষা পায়। প্রোগ্রামে আলাদা কোড না থাকলে `SIGTERM`-এ তার কিছুই হয় না।

Compose-এ `init: true` লিখলে খুব ছোট একটি প্রোগ্রাম PID 1 হিসেবে চালু হয়। সে সংকেত পৌঁছে দেয় এবং শেষ হয়ে যাওয়া Process-গুলো পরিষ্কার করে।

<!-- example -->
### বাস্তব উদাহরণ: হাতে থাকা অর্ডার শেষ করে থামা

```ts api/src/server.ts
// "docker stop" sends SIGTERM. Finish the open requests, then stop.
function shutDown(signal: string) {
  console.log(`${signal} received, shutting down`);
  server.close(async () => {
    await pool.end();
    process.exit(0);
  });
}
process.on("SIGTERM", shutDown);
process.on("SIGINT", shutDown);
```

এই প্রকল্পে তিনটি ব্যবস্থাই আছে: `Dockerfile`-এ Exec Form, `docker-compose.yml`-এ `init: true`, আর এই কোড। তাই `docker compose stop api` চালালে পুরো দশ সেকেন্ড অপেক্ষা করতে হয় না।

<!-- mistake -->
### সাধারণ ভুল: শুধু সময় বাড়িয়ে দেওয়া

`stop_grace_period: 1m` লিখলে Docker দশ সেকেন্ডের বদলে এক মিনিট অপেক্ষা করে। সংকেত যদি প্রোগ্রামের কাছে না-ই পৌঁছায়, তাহলে জোর করে বন্ধ হওয়ার আগে শুধু বেশি সময় নষ্ট হয়। আগে নিশ্চিত করুন প্রোগ্রামটি সাড়া দিচ্ছে। সত্যিই লম্বা কোনো কাজ শেষ করার থাকলে তবেই বাড়তি সময় কাজে লাগে।

## কম অধিকারের Container
<!-- id: container-security; level: advanced -->

Container যে কম্পিউটারে চলে, তার Kernel-ই ব্যবহার করে। কোনো আক্রমণকারী আপনার প্রোগ্রামে ঢুকে পড়লে ক্ষতি কতটা হবে, তা নির্ভর করে Container-টির কী কী করার অধিকার আছে তার ওপর। তাই যা দরকার নেই, তা কেড়ে নিন:

| সেটিং | যা করে |
|---|---|
| `Dockerfile`-এ `USER node` | প্রোগ্রাম root হিসেবে চলে না |
| `read_only: true` | Container-এর নিজের ফাইলগুলো কেউ বদলাতে পারে না |
| `cap_drop: [ALL]` | **Capability**, অর্থাৎ root-এর আলাদা আলাদা অধিকার সরিয়ে দেয়, যেমন ফাইলের মালিক বদলানো |
| `no-new-privileges=true` | কোনো Process পরে বাড়তি অধিকার নিতে পারে না |

আর গোপন তথ্য কখনো Image-এ রাখবেন না। Image যার কাছে আছে, সে-ই তা পড়তে পারে।

<!-- example -->
### বাস্তব উদাহরণ: চারদিক থেকে আটকানো একটি API

```yaml Compose
services:
  api:
    build: ./api
    init: true
    read_only: true
    tmpfs:
      - /tmp
    cap_drop:
      - ALL
    security_opt:
      - no-new-privileges=true
```

`tmpfs` প্রোগ্রামকে অস্থায়ী ফাইলের জন্য মেমোরিতে একটিমাত্র জায়গা দেয়। এমন সেটিং একটি একটি করে যোগ করুন এবং প্রতিবার পরীক্ষা করুন। অন্য Image-এর আরও কিছু লাগতে পারে। যেমন ডেটাবেসকে তার তথ্য একটি Volume-এ লিখতে হয়।

<!-- mistake -->
### সাধারণ ভুল: কিছু কাজ না করলেই `privileged: true` লেখা

এতে Container সব Capability পেয়ে যায়, সঙ্গে কম্পিউটারের সব Device ব্যবহারের সুযোগও। দেয়াল বলতে তখন প্রায় কিছুই থাকে না। কোন অধিকারটির অভাবে কাজ আটকে আছে তা খুঁজে বের করুন, আর `cap_add` দিয়ে শুধু সেটিই দিন।

## মেমোরি ও CPU-র সীমা
<!-- id: resource-limits; level: advanced -->

সীমা ঠিক করে না দিলে একটি Container কম্পিউটারের সবটুকু মেমোরি ও সব প্রসেসর ব্যবহার করে ফেলতে পারে। তখন একটি প্রোগ্রামের ভুলে বাকিগুলোও থেমে যেতে পারে।

| Compose | `docker run` | সীমায় পৌঁছালে যা হয় |
|---|---|---|
| `mem_limit: 256m` | `--memory 256m` | Kernel ওই Container-এর একটি Process মেরে ফেলে |
| `cpus: 0.5` | `--cpus 0.5` | প্রোগ্রাম চলতে থাকে, তবে ধীরে |

আপনার প্রোগ্রামটি মারা পড়লে Container শেষ হয় **Exit Code 137** দিয়ে। এটি আসলে ১২৮ + ৯, আর `SIGKILL`-এর নম্বর ৯। প্রোগ্রাম কীভাবে শেষ হলো তা এই সংখ্যা থেকে জানা যায়, কেন হলো তা জানা যায় না। সেটি বলতে পারে `docker inspect`: মেমোরি ফুরিয়ে গিয়ে থাকলে `OOMKilled`-এর মান হয় `true` (OOM মানে Out of Memory)।

<!-- example -->
### বাস্তব উদাহরণ: যে রিপোর্টের মেমোরির খিদে মেটে না

```bash Terminal
docker run --name report --memory 64m --memory-swap 64m node:24-alpine \
  node -e "const orders = []; for (;;) orders.push(Buffer.alloc(1000000, 1))"
docker inspect --format '{{.State.ExitCode}} {{.State.OOMKilled}}' report
docker rm report
```

প্রোগ্রামটি শুধু তথ্য জমাতেই থাকে, ঠিক যেন একটি রিপোর্ট সব অর্ডার একবারে পড়ছে। ৬৪ MB-তে পৌঁছালে Kernel তা বন্ধ করে দেয়। দ্বিতীয় কমান্ডে দেখা যায় Exit Code কত এবং কারণটি মেমোরি কি না। `--memory-swap` না লিখলে, কম্পিউটারে Swap থাকলে Container ডিস্কে আরও ৬৪ MB ব্যবহার করতে পারত।

<!-- mistake -->
### সাধারণ ভুল: ১৩৭ দেখলেই মেমোরি বাড়িয়ে দেওয়া

`docker kill` চালালে, কিংবা `docker stop`-এর দশ সেকেন্ড পেরিয়ে গেলেও ১৩৭ আসে। তাই আগে `OOMKilled` দেখুন। আর মেমোরি যদি দিনের পর দিন বাড়তেই থাকে, তাহলে সীমা বাড়ালে সমস্যাটি শুধু এক সপ্তাহ পেছায়। তখন প্রোগ্রামের কোথায় মেমোরি আটকে থাকছে তা খুঁজুন।

## Image তৈরির সময় গোপন তথ্য ও Cache
<!-- id: build-secrets-and-cache; level: advanced -->

কিছু Image তৈরি করতে গোপন তথ্য লাগে, যেমন নিজেদের ব্যক্তিগত একটি npm Package নামানোর Token। `ARG` তার জায়গা নয়, কারণ `docker history` চালালেই মানটি দেখা যায়। আর `ENV`-এর মান তো তৈরি Image-এর ভেতরেই থেকে যায়।

Docker-এর যে অংশ Image তৈরি করে, তার নাম **BuildKit**। এর কাছে ভালো একটি উপায় আছে। `RUN --mount` কোনো কিছু শুধু একটিমাত্র ধাপকে দেয়:

| Mount | ধাপটি যা পায় | Image-এ যা থেকে যায় |
|---|---|---|
| `type=secret` | গোপন তথ্যের একটি ফাইল | কিছুই না |
| `type=cache` | এমন একটি ফোল্ডার, যা পরেরবারও থাকে | কিছুই না |

[Layer Caching](#layer-caching) যেখানে আর কাজে আসে না, Cache-এর ফোল্ডার সাহায্য করে সেখানে। `package-lock.json` বদলালে `npm ci` আবার চালাতেই হয়, তবে তখন ডাউনলোড হয় শুধু নতুন Package-গুলো।

<!-- example -->
### বাস্তব উদাহরণ: একটি ব্যক্তিগত Package

```dockerfile Dockerfile
# Build it with: docker build --secret id=npmrc,src=$HOME/.npmrc ./api
FROM node:24-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN --mount=type=secret,id=npmrc,target=/root/.npmrc,required=true \
    --mount=type=cache,target=/root/.npm \
    npm ci
```

Token আসে আপনার নিজের কম্পিউটারের `.npmrc` ফাইল থেকে। npm সেটি পায় `/root/.npmrc` ঠিকানায়, তবে শুধু এই ধাপ চলার সময়। `required=true` থাকায় `--secret` লিখতে ভুলে গেলে কাজ সেখানেই থেমে যায়।

<!-- mistake -->
### সাধারণ ভুল: ধাপের ভেতরেই গোপন তথ্য কপি করে ফেলা

সুরক্ষা পায় শুধু Mount করা ফাইলটি। ধাপটি যদি Token অন্য কোথাও লেখে, যেমন `cat /run/secrets/token >> .env` দিয়ে, তাহলে সেই কপি স্তরের অংশ হয়ে যায়। তাই যে প্রোগ্রামের Token লাগবে, তাকে সরাসরি Mount থেকেই পড়তে দিন।

## নানা প্রসেসরের জন্য একই Image
<!-- id: multi-platform-images; level: advanced -->

Intel ও AMD-র প্রসেসরকে বলা হয় **amd64**। নতুন Mac, Raspberry Pi এবং ক্লাউডের অনেক সার্ভারে থাকে **arm64**। একটির জন্য তৈরি প্রোগ্রাম অন্যটিতে চলে না। বেশির ভাগ সময় `exec format error` লেখা একটি বার্তা দেখিয়ে থেমে যায়।

**Multi-platform Image**-এ একটি নামের পেছনে প্রতিটি প্রসেসরের জন্য আলাদা সংস্করণ থাকে। নামটি নিয়ে যায় একটি **Manifest List**-এ। এটি ছোট একটি সূচিপত্রের মতো, যেখানে লেখা থাকে কোন সংস্করণ `linux/amd64`-এর আর কোনটি `linux/arm64`-এর। Image নামানোর সময় Docker নিজেই ঠিক সংস্করণটি বেছে নেয়।

`docker buildx build` একটি কমান্ডেই সব সংস্করণ তৈরি করে। যে প্রসেসর আপনার কম্পিউটারে নেই, **QEMU** দিয়ে তার নকল করা হয়। এতে `Dockerfile` বদলাতে হয় না, তবে সময় অনেক বেশি লাগতে পারে।

<!-- example -->
### বাস্তব উদাহরণ: ল্যাপটপ ও সার্ভারের জন্য একই নাম

```bash Terminal
docker buildx build --platform linux/amd64,linux/arm64 \
  --tag goldenfibre/shop-api:1.0 --push ./api
docker buildx imagetools inspect goldenfibre/shop-api:1.0
```

`--push` সব সংস্করণ একই নামে Registry-তে পাঠায়। দ্বিতীয় কমান্ডটি Manifest List দেখায়, যেখানে প্রতিটি সংস্করণের জন্য `Platform:` লেখা একটি লাইন থাকে। `goldenfibre`-এর জায়গায় Docker Hub-এ আপনার নিজের নাম লিখুন। Docker Engine ২৯-এর চেয়ে পুরোনো হলে, কিংবা পুরোনো সংস্করণ থেকে আপগ্রেড করা হলে, আগে `docker buildx create --driver docker-container --use` চালাতে হয়।

<!-- mistake -->
### সাধারণ ভুল: নতুন Mac-এ amd64 সার্ভারের Image তৈরি করা

`--platform` না লিখলে Image হয় সেই কম্পিউটারের প্রসেসরের জন্য, যেখানে তা তৈরি হচ্ছে। তাই সেটি Mac-এ চলে, কিন্তু সার্ভারে চলে না। সার্ভারের Platform লিখে দিন: `--platform linux/amd64`।
