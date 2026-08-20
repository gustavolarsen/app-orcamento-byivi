import { db } from "./client.js";

/**
 * Único status inicial possível a partir da área do cliente é "analisar".
 * Os demais (aguardando_aprovacao, aprovado, recusado) são usados pela área
 * da artista, que ainda não foi implementada.
 */
export const STATUS_ORCAMENTO = [
  "analisar",
  "aguardando_aprovacao",
  "aprovado",
  "recusado",
] as const;

export function migrate() {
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
}
