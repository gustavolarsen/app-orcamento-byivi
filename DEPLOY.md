# Deploy no Fly.io

Um único app Fly roda o server (Express) e ele mesmo entrega os arquivos do client
(React/Vite já buildado). O banco SQLite e as imagens enviadas ficam num **volume
persistente** montado em `/data`, então sobrevivem a redeploys e restarts.

## Pré-requisitos

- Conta no [Fly.io](https://fly.io)
- `flyctl` instalado ([instruções](https://fly.io/docs/flyctl/install/))

## Passo a passo

```bash
# 1. login (abre o navegador)
fly auth login

# 2. na raiz do projeto — cria o app no Fly a partir do fly.toml já existente
#    (ele vai perguntar se quer usar o fly.toml atual: diga sim; e se quer criar
#    um Postgres/Redis: diga não, não usamos)
fly launch --no-deploy

# 3. cria o volume persistente (uma vez só; região precisa bater com fly.toml -> gru)
fly volumes create ivi_orcamento_data --region gru --size 1

# 4. deploy
fly deploy
```

Depois disso o app fica em `https://<nome-do-app>.fly.dev`.

## Redeploys seguintes

Só `fly deploy` de novo — o volume (banco + fotos) não é afetado.

## Popular com dados fictícios em produção (opcional)

```bash
fly ssh console -C "node server/dist/db/seed.js"
```

(o `seed.ts` compila para `server/dist/db/seed.js` no build; ele **apaga e recria** os
orçamentos existentes, então só rode isso antes de ter dados reais no ar)

## Notas importantes

- **Uma única máquina**: o `fly.toml` está configurado com `min_machines_running = 1` e
  processos únicos. Isso é proposital — o banco é um arquivo SQLite local ao volume, então
  rodar múltiplas máquinas simultâneas acessando o mesmo arquivo causaria corrupção/lock.
  Se um dia crescer a ponto de precisar escalar horizontalmente, o banco precisa migrar
  para algo como Postgres/Turso antes.
- **Nome do app**: `ivi-orcamento` no `fly.toml` é só um placeholder — troque para algo
  único antes do `fly launch`, ou deixe o próprio `fly launch` sugerir um nome livre.
- **Domínio próprio**: dá pra apontar um domínio da artista pro app depois, via
  `fly certs add seudominio.com.br`.
