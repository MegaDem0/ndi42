FROM oven/bun:1-alpine AS base

WORKDIR /app


FROM base AS build

COPY package.json bun.lock ./

RUN bun install --frozen-lockfile

COPY . .

RUN bun run --if-present build && rm -rf node_modules


FROM base AS prod-deps

ENV NODE_ENV=production

COPY package.json bun.lock ./

RUN bun install --frozen-lockfile --production && rm -rf ~/.bun/install/cache


FROM base AS app

ENV NODE_ENV=production

COPY --from=prod-deps --chown=bun:bun /app/node_modules ./node_modules
# Replace optionnaly by each required folders in prod
COPY --from=build --chown=bun:bun /app ./

USER bun

EXPOSE 3000

CMD ["bun", "run", "start"]
