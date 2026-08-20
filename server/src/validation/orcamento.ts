import { z } from "zod";

export const ITEM_IDS = [
  "makeup",
  "carving",
  "dente",
  "cilios",
  "pullring",
  "eyechips",
  "sardas",
  "pintinhas",
  "orelhas",
  "pescoco",
  "palpebras",
  "backplate",
] as const;

export const TIPOS_BONECA_ENVIAR = [
  "Blythe Original",
  "Middie Blythe",
  "Pop Mart Blythe",
  "Petit Blythe",
  "TBL — Blythe réplica",
  "BJD",
] as const;

export const TIPOS_BONECA_ADQUIRIR = ["TBL — Blythe réplica", "Ivizinha"] as const;

const itemDetalheSchema = z
  .object({
    enviarMeus: z.boolean().optional(),
    pares: z.coerce.number().int().min(1).max(4).optional(),
    cores: z.string().max(300).optional(),
    tipo: z.enum(["Lisa", "Realista", "Com imagem"]).optional(),
    cor: z.string().max(120).optional(),
    tattoo: z.enum(["Sim", "Não"]).optional(),
    tema: z.string().max(300).optional(),
  })
  .strict();

export const itensCustomizacaoSchema = z
  .record(z.enum(ITEM_IDS), itemDetalheSchema)
  .refine((itens) => Object.keys(itens).length > 0, {
    message: "Selecione ao menos um item para customizar.",
  });

export const linksRoupasSchema = z.array(z.string().trim().url()).max(10);

const baseSchema = z.object({
  nome: z.string().trim().min(2, "Informe seu nome completo."),
  email: z.string().trim().email("Informe um e-mail válido."),
  whatsapp: z
    .string()
    .trim()
    .refine((v) => {
      const digitos = v.replace(/\D/g, "");
      return digitos.length >= 10 && digitos.length <= 11;
    }, "Informe um WhatsApp válido com DDD."),
  instagram: z.string().trim().max(60).optional().or(z.literal("")),
  origemBoneca: z.enum(["enviar", "adquirir"]),
  bonecaCustomizada: z.boolean().optional(),
  tipoBoneca: z.string().trim().min(1, "Selecione o tipo da boneca."),
  itens: itensCustomizacaoSchema,
  roupasAcessorios: z.enum(["sim", "nao"]),
  linksRoupas: linksRoupasSchema.optional().default([]),
  ideia: z.string().trim().max(800).optional().or(z.literal("")),
  termosAceitos: z.literal(true, {
    errorMap: () => ({ message: "É necessário aceitar os termos." }),
  }),
});

export const orcamentoSchema = baseSchema.superRefine((data, ctx) => {
  if (data.origemBoneca === "enviar") {
    if (!TIPOS_BONECA_ENVIAR.includes(data.tipoBoneca as (typeof TIPOS_BONECA_ENVIAR)[number])) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["tipoBoneca"],
        message: "Selecione um tipo de boneca válido.",
      });
    }
  } else if (!TIPOS_BONECA_ADQUIRIR.includes(data.tipoBoneca as (typeof TIPOS_BONECA_ADQUIRIR)[number])) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["tipoBoneca"],
      message: "Selecione uma boneca válida.",
    });
  }

  if (data.roupasAcessorios === "sim" && (data.linksRoupas ?? []).length === 0) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["linksRoupas"],
      message: "Adicione ao menos um link ou marque 'Não'.",
    });
  }
});

export type OrcamentoInput = z.infer<typeof orcamentoSchema>;
