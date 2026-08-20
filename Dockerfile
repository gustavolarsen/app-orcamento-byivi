# syntax=docker/dockerfile:1
#
# O bundler do Vite (Rolldown) distribui um binário nativo por plataforma como
# optional dependency. Como o package-lock.json do repo foi gerado no Windows,
# ele não registra corretamente o binário das demais plataformas (bug conhecido
# do npm: https://github.com/npm/cli/issues/4828) — por isso usamos `npm install`
# (que recalcula a resolução de optional deps para a plataforma atual do build)
# em vez de `npm ci` (que segue o lockfile ao pé da letra) nesta etapa.

# ---------- deps: instala tudo (client + server) uma única vez ----------
FROM node:24-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
COPY client/package.json client/package.json
COPY server/package.json server/package.json
RUN npm install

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
