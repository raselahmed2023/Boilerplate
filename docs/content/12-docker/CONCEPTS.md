# Docker concepts

[English](CONCEPTS.md) | [বাংলা](CONCEPTS.bn.md)

Docker packs a program together with everything it needs, so it runs the same way on every computer. These concepts come from a small shop API and its PostgreSQL database, which start together with one command.

<!-- contents -->
**Beginner:** [Images vs Containers](#images-vs-containers) · [Dockerfile Anatomy](#dockerfile-anatomy) · [.dockerignore](#dockerignore) · [Port Mapping](#port-mapping) · [Environment Variables](#environment-variables) · [Logs](#logs)

**Intermediate:** [Layer Caching](#layer-caching) · [Multi-Stage Builds](#multi-stage-builds) · [Volumes](#volumes) · [Docker Networks](#docker-networks) · [Docker Compose](#docker-compose) · [Healthchecks](#healthchecks)
<!-- /contents -->

## Images vs Containers
<!-- id: images-vs-containers; level: beginner -->

An **image** is a package that can't change: your program, Node.js and the files of a small Linux system. A **container** is a running copy of an image. One image can run as many containers at once.

| Image | Container |
|---|---|
| Like a recipe | Like a dish made from it |
| Made with `docker build` | Started with `docker run` |
| Doesn't change | Has its own files while it exists |
| Shared through a registry, such as Docker Hub | Lives on one computer |

A container isn't a full virtual computer. It uses the system kernel that is already running, so it starts quickly and stays small.

<!-- example -->
### Real-world example: one image, two containers

```bash Terminal
docker run --detach --name shop-db-1 --env POSTGRES_PASSWORD=practice postgres:17-alpine
docker run --detach --name shop-db-2 --env POSTGRES_PASSWORD=practice postgres:17-alpine
docker ps
docker rm --force shop-db-1 shop-db-2
```

The image is downloaded once. The two databases know nothing about each other.

<!-- mistake -->
### Common mistake: changing files inside a running container

The change is lost when the container is replaced, and nobody else gets it. Change the `Dockerfile` or your code, and build a new image.

## Dockerfile Anatomy
<!-- id: dockerfile-anatomy; level: beginner -->

A `Dockerfile` is a list of steps that builds an image.

| Step | What it does |
|---|---|
| `FROM` | Chooses the image to start from |
| `WORKDIR` | Sets the folder for the next steps |
| `COPY` | Copies files from your project |
| `RUN` | Runs a command while the image is built |
| `USER` | Chooses who runs the next steps and the program |
| `CMD` | Says what to run when a container starts |

`RUN` happens once, during the build. `CMD` happens every time a container starts.

<!-- example -->
### Real-world example: the last steps of the API's image

```dockerfile api/Dockerfile
# Don't run as root.
USER node
EXPOSE 4000
HEALTHCHECK --interval=10s --timeout=3s --start-period=10s --retries=3 \
  CMD ["wget", "-q", "-O", "/dev/null", "http://127.0.0.1:4000/health"]

CMD ["node", "dist/server.js"]
```

`EXPOSE` only notes which port the program uses. It doesn't open the port.

<!-- mistake -->
### Common mistake: writing `CMD npm start`

Then a shell and npm stand between Docker and your program. The signal to stop may not reach it, so Docker waits ten seconds and then kills it. Use the form with square brackets and start `node` directly.

## .dockerignore
<!-- id: dockerignore; level: beginner -->

When you build an image, Docker reads the files in your project folder. `.dockerignore` lists the ones to leave out. It works much like `.gitignore`.

This gives you faster builds, smaller images and, above all, no secrets inside the image.

<!-- example -->
### Real-world example: what the API leaves out

```bash api/.dockerignore
# These files never reach the image.
node_modules
dist
tests

# Secrets
.env
.env.*
```

`node_modules` is left out because the image installs its own packages, made for Linux.

<!-- mistake -->
### Common mistake: deleting a secret in a later step

If one step copies `.env` and a later one deletes it, the file is still in the earlier layer, and anyone with the image can read it. Never copy it at all.

## Port Mapping
<!-- id: port-mapping; level: beginner -->

A container has its own network, so its ports aren't open to your computer. **Port mapping** connects a port of your computer to a port of the container. The left number is yours, and the right one belongs to the container.

`"8080:4000"` means: open `http://localhost:8080`, and the container answers on its port 4000.

<!-- example -->
### Real-world example: a port only for this computer

```yaml docker-compose.yml
    ports:
      # Your computer : container. 127.0.0.1 keeps it private to this computer.
      - "127.0.0.1:${API_PORT:-8080}:4000"
```

Without `127.0.0.1`, other computers in your network may reach the port too. The database has no `ports` at all, because only the API needs it.

<!-- mistake -->
### Common mistake: listening on `localhost` inside the container

There, `localhost` means the container itself, so requests from outside never arrive. Let the program listen on `0.0.0.0`.

## Environment Variables
<!-- id: environment-variables; level: beginner -->

The same image should run on your computer and on a server. Only the settings differ, so they come from outside as **environment variables**.

Compose reads the `.env` file next to `docker-compose.yml` and puts its values where you write `${NAME}`.

| Form | Meaning |
|---|---|
| `${API_PORT:-8080}` | Use 8080 if there is no value |
| `${DB_PASSWORD:?message}` | Stop with this message if there is no value |

<!-- example -->
### Real-world example: the API's settings

```yaml docker-compose.yml
    environment:
      PORT: 4000
      PGHOST: db
      PGUSER: shop
      PGPASSWORD: ${DB_PASSWORD:?Copy .env.example to .env first}
      PGDATABASE: shop
```

The PostgreSQL library for Node.js knows the names that start with `PG`, so the code needs no address.

<!-- mistake -->
### Common mistake: putting a password in the Dockerfile

`ENV DB_PASSWORD=…` becomes part of the image, and everyone who has the image can read it. Give secrets to the container when it starts.

## Logs
<!-- id: logs; level: beginner -->

A program in a container should simply print its messages, for example with `console.log`. Docker collects them, and you don't need a log file.

| Command | What it shows |
|---|---|
| `docker compose logs` | The messages of all services |
| `docker compose logs --follow api` | The API's messages so far, then new ones as they arrive |
| `docker compose logs --tail 20 db` | The last 20 lines of the database |

<!-- example -->
### Real-world example: finding out why a service stopped

```bash Terminal
docker compose ps --all
docker compose logs --tail 20 api
```

The first command shows which service has stopped. The second usually shows the reason in its last lines.

<!-- mistake -->
### Common mistake: letting logs fill the disk

By default, Docker keeps logs in files without a size limit. On a server, set `max-size` and `max-file` under `logging` in the Compose file. Also, never print passwords.

## Layer Caching
<!-- id: layer-caching; level: intermediate -->

Steps such as `COPY` and `RUN` create a **layer**. When you build again, Docker reuses the layers whose files haven't changed. After the first changed step, it runs all the later ones again.

So put what rarely changes at the top and what often changes at the bottom.

<!-- example -->
### Real-world example: packages before code

```dockerfile api/Dockerfile
# The packages change rarely, so they get their own layers before the code.
COPY package.json package-lock.json ./
RUN npm ci

COPY tsconfig.json tsconfig.build.json ./
COPY src ./src
RUN npm run build
```

When you change only the code, `npm ci` doesn't run again, and that saves the most time.

<!-- mistake -->
### Common mistake: starting with `COPY . .`

Then every small change in any file also installs all the packages again. Copy the package files first.

## Multi-Stage Builds
<!-- id: multi-stage-builds; level: intermediate -->

You need more tools to build a program than to run it. A **multi-stage build** has several `FROM` lines: the first stage builds, and the last one takes only the result.

The final image is smaller. It also has fewer programs that an attacker could use.

<!-- example -->
### Real-world example: the image that runs

```dockerfile api/Dockerfile
# Stage 2: the image that really runs. It has no compiler and no source code.
FROM node:24-alpine
ENV NODE_ENV=production
WORKDIR /app

COPY --from=build /app/package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
```

`--from=build` copies from the first stage, which has the name `build`. Everything else in that stage is left behind.

<!-- mistake -->
### Common mistake: forgetting the development packages

If you copy `node_modules` without `npm prune --omit=dev`, TypeScript and the test tools end up in the final image too.

## Volumes
<!-- id: volumes; level: intermediate -->

Files in a container disappear when the container is deleted. A **volume** is storage that Docker keeps outside the container, so the data survives.

| Kind | Example | Use it for |
|---|---|---|
| Named volume | `db-data:/var/lib/postgresql/data` | The data of a database |
| Bind mount | `./db/init.sql:/docker-entrypoint-initdb.d/init.sql` | A file from your project |

<!-- example -->
### Real-world example: the database's files

```yaml docker-compose.yml
    volumes:
      # The volume keeps the data when the container is replaced.
      - db-data:/var/lib/postgresql/data
      - ./db/init.sql:/docker-entrypoint-initdb.d/init.sql:ro
```

`:ro` means "read only", so the container can't change your file. `docker compose down` keeps the volume, but `docker compose down --volumes` deletes it, along with all the data.

<!-- mistake -->
### Common mistake: changing `init.sql` and seeing no difference

PostgreSQL runs that file only when the volume is empty. While you practice, you can delete the volume and start again. For real data, use migrations, as in the Prisma and Drizzle stacks.

## Docker Networks
<!-- id: networks; level: intermediate -->

Containers in the same **network** find each other by name. The API reaches the database at the address `db`, because that is the name of the service.

Compose creates one network for you. With your own networks, you decide who can talk to whom.

<!-- example -->
### Real-world example: a private network for the database

```yaml docker-compose.yml
networks:
  public:
  # Containers here can talk to each other, but not to the internet.
  private:
    internal: true
```

The API is in both networks. The database is only in `private`.

<!-- mistake -->
### Common mistake: using `localhost` to reach another container

Inside the API's container, `localhost` is the API itself. Use the name of the service, and the port inside its container: `db:5432`.

## Docker Compose
<!-- id: docker-compose; level: intermediate -->

Most programs need more than one container. **Compose** describes all of them in one file, and starts them with one command.

| Command | What it does |
|---|---|
| `docker compose up --build --detach` | Builds and starts everything in the background |
| `docker compose ps` | Shows what is running |
| `docker compose exec db psql -U shop shop` | Opens a command line in the database |
| `docker compose down` | Stops and removes the containers |

<!-- example -->
### Real-world example: starting in the right order

```yaml docker-compose.yml
    depends_on:
      db:
        condition: service_healthy
```

The API waits until the database is ready to answer, not just until it has started.

<!-- mistake -->
### Common mistake: using `depends_on` without a condition

`depends_on: [db]` waits only for the container to start. PostgreSQL needs a few more seconds, so the API's first queries fail.

## Healthchecks
<!-- id: healthchecks; level: intermediate -->

A program can be running and still not work, for example when it has lost its database. A **healthcheck** is a small command that Docker runs again and again. If it fails several times in a row, the container becomes `unhealthy`.

You can see the state with `docker compose ps`.

<!-- example -->
### Real-world example: is PostgreSQL ready?

```yaml docker-compose.yml
    healthcheck:
      test: ["CMD", "pg_isready", "-h", "127.0.0.1", "-U", "shop", "-d", "shop"]
      interval: 5s
      timeout: 3s
      retries: 10
```

On the first start, PostgreSQL prepares its data and isn't open to the network yet. `-h 127.0.0.1` makes the check wait until it is.

<!-- mistake -->
### Common mistake: expecting Docker to restart an unhealthy container

`restart: unless-stopped` helps when the program ends. It does nothing for a container that is running but unhealthy. Watch the state yourself, or use a system that acts on it, such as Docker Swarm. Kubernetes ignores this check and has its own ones, called probes.
