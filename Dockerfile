# ── Stage 1: Install dependencies ─────────────────────
FROM node:22-alpine AS deps
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@9.15.9 --activate
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

# ── Stage 2: Build frontend ──────────────────────────
FROM deps AS build
COPY . .
RUN pnpm build

# ── Stage 3: Production runtime ──────────────────────
FROM node:22-alpine AS runtime
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@9.15.9 --activate

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile --prod && pnpm add tsx

COPY --from=build /app/dist ./dist
COPY server ./server

ENV PORT=3001
EXPOSE 3001
VOLUME ["/app/server/data"]

CMD ["npx", "tsx", "server/index.ts"]
