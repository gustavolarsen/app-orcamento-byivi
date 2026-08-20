import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Em produção (Fly.io) DATA_DIR aponta para o volume persistente montado.
const dataDir = process.env.DATA_DIR ?? path.resolve(__dirname, "../../data");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const dbPath = path.join(dataDir, "app.db");
export const db = new DatabaseSync(dbPath);
db.exec("PRAGMA journal_mode = WAL");
db.exec("PRAGMA foreign_keys = ON");

// Roda a migração aqui, de forma síncrona, assim que a conexão é aberta —
// e não em outro módulo chamado separadamente. Como imports ES module são
// avaliados antes do corpo do módulo que os importou, um `migrate()` chamado
// só em index.ts rodaria tarde demais: outros módulos (ex.: repositórios)
// já teriam preparado statements contra tabelas que ainda não existem.
db.exec(`
  CREATE TABLE IF NOT EXISTS orcamentos (
    id                    INTEGER PRIMARY KEY AUTOINCREMENT,
    nome                  TEXT NOT NULL,
    email                 TEXT NOT NULL,
    whatsapp              TEXT NOT NULL,
    instagram             TEXT,
    origem_boneca         TEXT NOT NULL CHECK (origem_boneca IN ('enviar','adquirir')),
    boneca_customizada    INTEGER,
    tipo_boneca           TEXT NOT NULL,
    itens_customizacao    TEXT NOT NULL DEFAULT '{}',
    roupas_acessorios     TEXT NOT NULL CHECK (roupas_acessorios IN ('sim','nao')),
    links_roupas          TEXT NOT NULL DEFAULT '[]',
    ideia                 TEXT,
    termos_aceitos        INTEGER NOT NULL DEFAULT 0,
    status                TEXT NOT NULL DEFAULT 'analisar'
                           CHECK (status IN ('analisar','aguardando_aprovacao','aprovado','recusado')),
    criado_em             TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS orcamento_imagens (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    orcamento_id  INTEGER NOT NULL REFERENCES orcamentos(id) ON DELETE CASCADE,
    categoria     TEXT NOT NULL CHECK (categoria IN ('boneca','referencia','palpebras','backplate')),
    arquivo       TEXT NOT NULL,
    nome_original TEXT NOT NULL,
    criado_em     TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE INDEX IF NOT EXISTS idx_orcamento_imagens_orcamento_id
    ON orcamento_imagens(orcamento_id);

  CREATE INDEX IF NOT EXISTS idx_orcamentos_status
    ON orcamentos(status);
`);

/** Executa `fn` dentro de uma transação, com rollback automático em caso de erro. */
export function withTransaction<T>(fn: () => T): T {
  db.exec("BEGIN");
  try {
    const result = fn();
    db.exec("COMMIT");
    return result;
  } catch (erro) {
    db.exec("ROLLBACK");
    throw erro;
  }
}
