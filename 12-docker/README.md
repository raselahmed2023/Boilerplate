# Docker

[English](README.md) | [বাংলা](README.bn.md)

A small shop API and its PostgreSQL database, each in its own container. One command builds and starts both. The API is written in TypeScript and gets a small image through a multi-stage build.

**Step 5 of the [learning path](../LEARNING-PATH.md#step-5-going-live).** Read first: [REST Basics](../06-node-express/CONCEPTS.md#rest-basics) and [Environment Variables](../06-node-express/CONCEPTS.md#environment-variables).

## How to run

You need [Docker Desktop](https://www.docker.com/products/docker-desktop/), or Docker Engine with the Compose plugin on Linux. You don't need Node.js or PostgreSQL.

```bash
cd 12-docker
cp .env.example .env
docker compose up --build --detach
docker compose ps
```

The first build downloads the images, so it takes a few minutes. When both services show `healthy`, open `http://localhost:8080/api/products`.

Place an order. On Windows, write `curl.exe` instead of `curl`.

```bash
curl -X POST http://localhost:8080/api/orders -H "Content-Type: application/json" -d "@sample-order.json"
```

Stop everything. The orders stay in the volume and are there next time.

```bash
docker compose down
```

## Commands

| Command | What it does |
|---|---|
| `docker compose up --build --detach` | Builds the image and starts both containers |
| `docker compose ps` | Shows the state of the containers |
| `docker compose logs --follow api` | Shows new messages of the API |
| `docker compose exec db psql -U shop shop` | Opens the database, and `\q` closes it |
| `docker compose down` | Stops and removes the containers, but keeps the data |
| `docker compose down --volumes` | Also deletes the data |

## Addresses

| Request | What it does |
|---|---|
| `GET /health` | Tells you that the API can reach the database |
| `GET /api/products` | Lists the products |
| `POST /api/orders` | Places an order and takes the stock |

## Read the code in this order

1. [`docker-compose.yml`](docker-compose.yml): the whole picture. Find the two services, then see what connects them.
2. [`api/Dockerfile`](api/Dockerfile): how the API becomes an image, step by step.
3. [`db/init.sql`](db/init.sql): the tables and products that a new database starts with.
4. [`api/src/server.ts`](api/src/server.ts): connects to the database, starts the API and stops it cleanly.
5. [`api/src/app.ts`](api/src/app.ts), [`api/src/shop.ts`](api/src/shop.ts): the addresses, and the SQL behind them.

## Files

| File | What it contains |
|---|---|
| `docker-compose.yml` | Both services, their networks, the volume and the healthchecks |
| `api/Dockerfile` | The steps that build the API's image |
| `api/.dockerignore` | Files that stay out of the image |
| `api/src/` | The API |
| `api/tests/` | 4 tests that run without Docker |
| `db/init.sql` | Creates the tables and adds the products |
| `.env.example` | The password and the port |
| `CONCEPTS.md` | Every Docker concept used here, explained |

To run the tests, you need [Node.js](https://nodejs.org/) 22.18 or newer:

```bash
cd 12-docker/api
npm install
npm test
```

## Try it

1. Change a message in `api/src/app.ts` and run `docker compose up --build --detach` again. The output shows `CACHED` next to `npm ci`.
2. Place an order, run `docker compose down` and start again. The stock is still lower. Then try it with `docker compose down --volumes`.
3. Run `docker compose stop db`, wait half a minute and look at `docker compose ps`. The API is now `unhealthy`. `docker compose start db` brings it back.

## If something goes wrong

- **The port is already in use:** choose another `API_PORT` in `.env`.
- **The password is wrong after you changed `.env`:** the volume still has the old one. If you don't need the data, run `docker compose down --volumes`.

## Use it in your project

Copy `Dockerfile` and `.dockerignore` next to your own `package.json`, and `docker-compose.yml` one folder above. Change the last `CMD` to your start file. On a real server, choose a long password and put a web server with HTTPS in front of the API.

---

**Next:** [Python](../05-python/README.md), or go back to the [learning path](../LEARNING-PATH.md).
