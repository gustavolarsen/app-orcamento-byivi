# Vanilla by Ivi — Solicitação de orçamento

Sistema de solicitação de orçamento para customização de bonecas, para a artista Ivi Dias Weber.
Este é o projeto oficial, construído a partir do protótipo (`prototype.html`) e das especificações
(`specs.md`).

> Nesta etapa apenas a **área do cliente** (wizard de solicitação de orçamento) foi implementada.
> A área da artista (login + listagem/gestão de orçamentos) ainda não existe.

## Stack

- **Client**: React + Vite + TypeScript + MUI, mobile-first, organizado por feature
  (`client/src/features/orcamento`).
- **Server**: Express + TypeScript, validação com Zod, upload de imagens com Multer.
- **Banco**: SQLite via `node:sqlite` (nativo do Node, sem dependências de compilação).

## Estrutura

```
client/   App React (o formulário/wizard do cliente)
server/   API REST + banco SQLite + uploads de imagem
```

## Como rodar

Instale as dependências uma vez, na raiz (workspaces do npm cuidam de client/server):

```bash
npm install
```

Popule o banco com orçamentos fictícios para teste:

```bash
npm run seed
```

Suba client + server em modo desenvolvimento:

```bash
npm run dev
```

- API: http://localhost:3333 (health check em `/api/health`)
- App: http://localhost:5173 (a API é acessada via proxy do Vite em `/api`)

## Notas

- As imagens enviadas no orçamento **não são salvas no banco**: ficam em `server/uploads/` e o
  banco guarda apenas a referência (nome do arquivo) na tabela `orcamento_imagens`.
- O banco (`server/data/app.db`) e os uploads são gerados em runtime e ficam fora do controle de
  versão (`.gitignore`).

## Deploy

Ver [`DEPLOY.md`](./DEPLOY.md) — publicação em produção no Fly.io (Dockerfile + volume
persistente já prontos na raiz do projeto).
