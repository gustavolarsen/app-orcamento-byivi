export type ItemId =
  | "makeup"
  | "carving"
  | "dente"
  | "cilios"
  | "pullring"
  | "eyechips"
  | "sardas"
  | "pintinhas"
  | "orelhas"
  | "pescoco"
  | "palpebras"
  | "backplate";

export type TipoExtra = "enviar" | "eyechips" | "palpebras" | "backplate" | null;

export type ItemCatalogo = {
  id: ItemId;
  nome: string;
  desc: string;
  extra: TipoExtra;
  extraLabel?: string;
};

export const CATALOGO: ItemCatalogo[] = [
  { id: "makeup", nome: "Makeup", desc: "Maquiagem completa do rostinho", extra: null },
  { id: "carving", nome: "Carving", desc: "Escultura e modelagem do rosto", extra: null },
  { id: "dente", nome: "Boca com dentinho", desc: "Abertura da boca com dente", extra: null },
  {
    id: "cilios",
    nome: "Cílios",
    desc: "",
    extra: "enviar",
    extraLabel: "Vou enviar os meus cílios",
  },
  {
    id: "pullring",
    nome: "Pullring",
    desc: "",
    extra: "enviar",
    extraLabel: "Vou enviar os meus pullrings",
  },
  { id: "eyechips", nome: "Eyechips", desc: "Olhinhos", extra: "eyechips" },
  { id: "sardas", nome: "Sardas", desc: "", extra: null },
  { id: "pintinhas", nome: "Pintinhas", desc: "", extra: null },
  { id: "orelhas", nome: "Orelhas", desc: "", extra: null },
  { id: "pescoco", nome: "Pescoço articulado", desc: "", extra: null },
  { id: "palpebras", nome: "Pálpebras", desc: "", extra: "palpebras" },
  { id: "backplate", nome: "Backplate", desc: "Placa das costas", extra: "backplate" },
];

export const TIPOS_BONECA_ENVIAR = [
  "Blythe Original",
  "Middie Blythe",
  "Pop Mart Blythe",
  "Petit Blythe",
  "TBL — Blythe réplica",
  "BJD",
] as const;

export const TIPOS_BONECA_ADQUIRIR = ["TBL — Blythe réplica", "Ivizinha"] as const;

export const PALPEBRA_TIPOS = ["Lisa", "Realista", "Com imagem"] as const;
