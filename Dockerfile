# syntax=docker/dockerfile:1
#
# Usamos node:24-slim (Debian/glibc) em vez de node:24-alpine (musl): o bundler
# do Vite (Rolldown) distribui binários nativos por plataforma como optional
# dependency, e a cobertura para musl/Alpine é instável (bug conhecido do npm
# com optional deps — https://github.com/npm/cli/issues/4828).

# ---------- deps: instala tudo (client + server) uma única vez ----------
FROM node:24-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
COPY client/package.json client/package.json
COPY server/package.json server/package.json
RUN npm ci

# ---------- build do client (Vite -> arquivos estáticos) ----------
FROM deps AS client-build
COPY client client
RUN npm run build -w client

# ---------- build do server (TypeScript -> JS) ----------
FROM deps AS server-build
COPY server server
RUN npm run build -w server

# ---------- runtime: só o necessário pra rodar em produção ----------
FROM node:24-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production

COPY package.json package-lock.json ./
COPY server/package.json server/package.json
RUN npm ci --omit=dev --workspace=server

COPY --from=server-build /app/server/dist server/dist
COPY --from=client-build /app/client/dist client/dist

EXPOSE 3333
CMD ["node", "server/dist/index.js"]
