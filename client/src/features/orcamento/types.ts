import type { ItemId } from "./catalogo";

export type OrigemBoneca = "enviar" | "adquirir";
export type RoupasAcessorios = "sim" | "nao";
export type PalpebraTipo = "Lisa" | "Realista" | "Com imagem";
export type BackplateTattoo = "Sim" | "Não";

export type ItemDetalhe = {
  enviarMeus?: boolean;
  pares?: number;
  cores?: string;
  tipo?: PalpebraTipo;
  cor?: string;
  tattoo?: BackplateTattoo;
  tema?: string;
};

export type ItensSelecionados = Partial<Record<ItemId, ItemDetalhe>>;

export type ArquivoLocal = {
  /** chave local para renderizar/remover antes do envio */
  id: string;
  file: File;
  previewUrl: string;
};

export type OrcamentoState = {
  step: number;

  // passo 1
  nome: string;
  email: string;
  whatsapp: string;
  instagram: string;

  // passo 2
  origemBoneca: OrigemBoneca | null;
  bonecaCustomizada: boolean | null;
  tipoBoneca: string | null;
  fotoBoneca: ArquivoLocal | null;

  // passo 3
  itens: ItensSelecionados;
  palpebrasImagem: ArquivoLocal | null;
  backplateImagem: ArquivoLocal | null;

  // passo 4
  referencias: ArquivoLocal[];

  // passo 5
  roupasAcessorios: RoupasAcessorios | null;
  linksRoupas: string[];

  // passo 6
  ideia: string;

  // passo 8
  termosAceitos: boolean;
};

export const TOTAL_PASSOS = 8;

export const estadoInicial: OrcamentoState = {
  step: 1,
  nome: "",
  email: "",
  whatsapp: "",
  instagram: "",
  origemBoneca: null,
  bonecaCustomizada: null,
  tipoBoneca: null,
  fotoBoneca: null,
  itens: {},
  palpebrasImagem: null,
  backplateImagem: null,
  referencias: [],
  roupasAcessorios: null,
  linksRoupas: [""],
  ideia: "",
  termosAceitos: false,
};
