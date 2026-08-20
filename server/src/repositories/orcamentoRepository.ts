import { db, withTransaction } from "../db/client.js";
import type { OrcamentoInput } from "../validation/orcamento.js";

export type ImagemParaSalvar = {
  categoria: "boneca" | "referencia" | "palpebras" | "backplate";
  arquivo: string;
  nomeOriginal: string;
};

export type OrcamentoResumo = {
  id: number;
  nome: string;
  email: string;
  whatsapp: string;
  instagram: string | null;
  origem_boneca: string;
  boneca_customizada: number | null;
  tipo_boneca: string;
  itens_customizacao: string;
  roupas_acessorios: string;
  links_roupas: string;
  ideia: string | null;
  termos_aceitos: number;
  status: string;
  criado_em: string;
};

const insertOrcamentoStmt = db.prepare(`
  INSERT INTO orcamentos (
    nome, email, whatsapp, instagram,
    origem_boneca, boneca_customizada, tipo_boneca,
    itens_customizacao, roupas_acessorios, links_roupas,
    ideia, termos_aceitos, status
  ) VALUES (
    @nome, @email, @whatsapp, @instagram,
    @origemBoneca, @bonecaCustomizada, @tipoBoneca,
    @itensCustomizacao, @roupasAcessorios, @linksRoupas,
    @ideia, @termosAceitos, 'analisar'
  )
`);

const insertImagemStmt = db.prepare(`
  INSERT INTO orcamento_imagens (orcamento_id, categoria, arquivo, nome_original)
  VALUES (@orcamentoId, @categoria, @arquivo, @nomeOriginal)
`);

export function criarOrcamento(input: OrcamentoInput, imagens: ImagemParaSalvar[]) {
  return withTransaction(() => {
    const resultado = insertOrcamentoStmt.run({
      nome: input.nome,
      email: input.email,
      whatsapp: input.whatsapp,
      instagram: input.instagram || null,
      origemBoneca: input.origemBoneca,
      bonecaCustomizada:
        input.bonecaCustomizada === undefined ? null : Number(input.bonecaCustomizada),
      tipoBoneca: input.tipoBoneca,
      itensCustomizacao: JSON.stringify(input.itens),
      roupasAcessorios: input.roupasAcessorios,
      linksRoupas: JSON.stringify(input.linksRoupas ?? []),
      ideia: input.ideia || null,
      termosAceitos: Number(input.termosAceitos),
    });

    const orcamentoId = Number(resultado.lastInsertRowid);
    for (const imagem of imagens) {
      insertImagemStmt.run({
        orcamentoId,
        categoria: imagem.categoria,
        arquivo: imagem.arquivo,
        nomeOriginal: imagem.nomeOriginal,
      });
    }

    return orcamentoId;
  });
}

export function listarOrcamentos(): OrcamentoResumo[] {
  return db
    .prepare(`SELECT * FROM orcamentos ORDER BY criado_em DESC`)
    .all() as OrcamentoResumo[];
}
