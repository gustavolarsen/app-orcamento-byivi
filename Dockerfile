# syntax=docker/dockerfile:1
#
# O bundler do Vite (Rolldown) distribui um binário nativo por plataforma como
# optional dependency. O package-lock.json do repo foi gerado no Windows e,
# mesmo com `npm install`, o npm continua sem baixar a variante Linux (bug
# conhecido: https://github.com/npm/cli/issues/4828) — porque o lockfile
# nem chega a listar essa variante como candidata. Por isso, nesta etapa,
# NÃO copiamos o package-lock.json: sem ele o npm resolve tudo do zero
# direto do registro, o que inclui corretamente o binário da plataforma
# onde o build está rodando.

# ---------- deps: instala tudo (client + server) uma única vez ----------
FROM node:24-slim AS deps
WORKDIR /app
COPY package.json ./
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
