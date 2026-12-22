# syntax=docker/dockerfile:1

# Stage 1: install everything and turn TypeScript into JavaScript.
FROM node:24-alpine AS build
WORKDIR /app

# The packages change rarely, so they get their own layers before the code.
COPY package.json package-lock.json ./
RUN npm ci

COPY tsconfig.json tsconfig.build.json ./
COPY src ./src
RUN npm run build

# Keep only the packages that the finished program needs.
RUN npm prune --omit=dev

# Stage 2: the image that really runs. It has no compiler and no source code.
FROM node:24-alpine
ENV NODE_ENV=production
WORKDIR /app

COPY --from=build /app/package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist

# Don't run as root.
USER node
EXPOSE 4000
HEALTHCHECK --interval=10s --timeout=3s --start-period=10s --retries=3 \
  CMD ["wget", "-q", "-O", "/dev/null", "http://127.0.0.1:4000/health"]

CMD ["node", "dist/server.js"]
