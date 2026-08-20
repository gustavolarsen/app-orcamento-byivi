import type { OrcamentoState } from "../types";

export type ErroValidacaoApi = {
  erro: "validacao";
  detalhes: {
    fieldErrors?: Record<string, string[]>;
    formErrors?: string[];
  } & Record<string, string>;
};

export class OrcamentoApiError extends Error {
  detalhes?: ErroValidacaoApi["detalhes"];
  constructor(message: string, detalhes?: ErroValidacaoApi["detalhes"]) {
    super(message);
    this.name = "OrcamentoApiError";
    this.detalhes = detalhes;
  }
}

export async function enviarOrcamento(state: OrcamentoState): Promise<{ id: number }> {
  const form = new FormData();

  form.append("nome", state.nome.trim());
  form.append("email", state.email.trim());
  form.append("whatsapp", state.whatsapp.trim());
  if (state.instagram.trim()) form.append("instagram", state.instagram.trim());

  form.append("origemBoneca", state.origemBoneca ?? "");
  if (state.origemBoneca === "enviar" && state.bonecaCustomizada !== null) {
    form.append("bonecaCustomizada", String(state.bonecaCustomizada));
  }
  form.append("tipoBoneca", state.tipoBoneca ?? "");

  form.append("itens", JSON.stringify(state.itens));

  form.append("roupasAcessorios", state.roupasAcessorios ?? "");
  const links = state.linksRoupas.map((l) => l.trim()).filter(Boolean);
  form.append("linksRoupas", JSON.stringify(links));

  if (state.ideia.trim()) form.append("ideia", state.ideia.trim());
  form.append("termosAceitos", String(state.termosAceitos));

  if (state.fotoBoneca) form.append("fotoBoneca", state.fotoBoneca.file);
  for (const ref of state.referencias) form.append("referencias", ref.file);
  if (state.palpebrasImagem) form.append("palpebrasImagem", state.palpebrasImagem.file);
  if (state.backplateImagem) form.append("backplateImagem", state.backplateImagem.file);

  const resposta = await fetch("/api/orcamentos", { method: "POST", body: form });

  if (!resposta.ok) {
    const corpo = await resposta.json().catch(() => null);
    throw new OrcamentoApiError(
      "Não foi possível enviar sua solicitação. Verifique os dados e tente novamente.",
      corpo?.detalhes,
    );
  }

  return resposta.json();
}
