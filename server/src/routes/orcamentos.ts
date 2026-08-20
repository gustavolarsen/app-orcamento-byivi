import { Router } from "express";
import fs from "node:fs";
import { z } from "zod";
import { uploadFields } from "../upload.js";
import { orcamentoSchema } from "../validation/orcamento.js";
import { criarOrcamento, type ImagemParaSalvar } from "../repositories/orcamentoRepository.js";

export const orcamentosRouter = Router();

const boolFromForm = (v: unknown) => v === "true" || v === true;
const jsonField = <T>(v: unknown, fallback: T): T => {
  if (typeof v !== "string" || v.trim() === "") return fallback;
  try {
    return JSON.parse(v) as T;
  } catch {
    return fallback;
  }
};

orcamentosRouter.post("/", uploadFields, (req, res) => {
  const files = req.files as Record<string, Express.Multer.File[]> | undefined;
  const arquivosParaLimpar = Object.values(files ?? {}).flat();

  try {
    const body = req.body as Record<string, unknown>;

    const candidato = {
      nome: body.nome,
      email: body.email,
      whatsapp: body.whatsapp,
      instagram: body.instagram,
      origemBoneca: body.origemBoneca,
      bonecaCustomizada:
        body.bonecaCustomizada === undefined ? undefined : boolFromForm(body.bonecaCustomizada),
      tipoBoneca: body.tipoBoneca,
      itens: jsonField(body.itens, {}),
      roupasAcessorios: body.roupasAcessorios,
      linksRoupas: jsonField(body.linksRoupas, []),
      ideia: body.ideia,
      termosAceitos: boolFromForm(body.termosAceitos),
    };

    const parsed = orcamentoSchema.safeParse(candidato);
    if (!parsed.success) {
      limparArquivos(arquivosParaLimpar);
      res.status(400).json({ erro: "validacao", detalhes: parsed.error.flatten() });
      return;
    }

    const data = parsed.data;

    if (data.origemBoneca === "enviar" && !files?.fotoBoneca?.[0]) {
      limparArquivos(arquivosParaLimpar);
      res.status(400).json({ erro: "validacao", detalhes: { fotoBoneca: "A foto da boneca é obrigatória." } });
      return;
    }

    const imagens: ImagemParaSalvar[] = [];
    if (files?.fotoBoneca?.[0]) {
      imagens.push({
        categoria: "boneca",
        arquivo: files.fotoBoneca[0].filename,
        nomeOriginal: files.fotoBoneca[0].originalname,
      });
    }
    for (const f of files?.referencias ?? []) {
      imagens.push({ categoria: "referencia", arquivo: f.filename, nomeOriginal: f.originalname });
    }
    if (files?.palpebrasImagem?.[0]) {
      imagens.push({
        categoria: "palpebras",
        arquivo: files.palpebrasImagem[0].filename,
        nomeOriginal: files.palpebrasImagem[0].originalname,
      });
    }
    if (files?.backplateImagem?.[0]) {
      imagens.push({
        categoria: "backplate",
        arquivo: files.backplateImagem[0].filename,
        nomeOriginal: files.backplateImagem[0].originalname,
      });
    }

    const id = criarOrcamento(data, imagens);
    res.status(201).json({ id });
  } catch (erro) {
    limparArquivos(arquivosParaLimpar);
    if (erro instanceof z.ZodError) {
      res.status(400).json({ erro: "validacao", detalhes: erro.flatten() });
      return;
    }
    console.error("Erro ao criar orçamento:", erro);
    res.status(500).json({ erro: "interno" });
  }
});

function limparArquivos(arquivos: Express.Multer.File[]) {
  for (const arquivo of arquivos) {
    fs.unlink(arquivo.path, () => {});
  }
}
