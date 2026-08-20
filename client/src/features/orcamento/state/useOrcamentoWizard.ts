import { useCallback, useMemo, useState } from "react";
import {
  CATALOGO,
  TIPOS_BONECA_ADQUIRIR,
  TIPOS_BONECA_ENVIAR,
  type ItemId,
} from "../catalogo";
import { estadoInicial, TOTAL_PASSOS, type ItemDetalhe, type OrcamentoState } from "../types";

export const STEP_LABELS: Record<number, string> = {
  1: "Seus dados",
  2: "A boneca",
  3: "Customização",
  4: "Referências",
  5: "Roupas e acessórios",
  6: "Sua ideia",
  7: "Revisão",
  8: "Termos",
};

function isValidEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

function isValidWhatsapp(v: string) {
  return v.replace(/\D/g, "").length >= 10;
}

export function useOrcamentoWizard() {
  const [state, setState] = useState<OrcamentoState>(estadoInicial);
  const [erro, setErro] = useState<string | null>(null);

  const patch = useCallback((partial: Partial<OrcamentoState>) => {
    setState((s) => ({ ...s, ...partial }));
  }, []);

  const setItemAtivo = useCallback((id: ItemId, ativo: boolean) => {
    setState((s) => {
      const itens = { ...s.itens };
      if (ativo) itens[id] = itens[id] ?? {};
      else delete itens[id];
      return { ...s, itens };
    });
  }, []);

  const setItemDetalhe = useCallback((id: ItemId, detalhe: Partial<ItemDetalhe>) => {
    setState((s) => ({
      ...s,
      itens: { ...s.itens, [id]: { ...(s.itens[id] ?? {}), ...detalhe } },
    }));
  }, []);

  const setLink = useCallback((index: number, valor: string) => {
    setState((s) => {
      const links = [...s.linksRoupas];
      links[index] = valor;
      return { ...s, linksRoupas: links };
    });
  }, []);

  const addLink = useCallback(() => {
    setState((s) =>
      s.linksRoupas.length >= 10 ? s : { ...s, linksRoupas: [...s.linksRoupas, ""] },
    );
  }, []);

  const removeLink = useCallback((index: number) => {
    setState((s) => ({ ...s, linksRoupas: s.linksRoupas.filter((_, i) => i !== index) }));
  }, []);

  const validar = useCallback((step: number): boolean => {
    setErro(null);
    if (step === 1) {
      if (!state.nome.trim()) return falha("Informe seu nome completo.");
      if (!isValidEmail(state.email)) return falha("Informe um e-mail válido.");
      if (!isValidWhatsapp(state.whatsapp)) return falha("Informe um WhatsApp válido com DDD.");
      return true;
    }
    if (step === 2) {
      if (!state.origemBoneca) return falha("Escolha se você vai enviar a boneca.");
      if (state.origemBoneca === "enviar") {
        if (!state.tipoBoneca || !TIPOS_BONECA_ENVIAR.includes(state.tipoBoneca as never))
          return falha("Selecione o tipo da sua boneca.");
        if (!state.fotoBoneca) return falha("A foto da boneca é obrigatória.");
      } else {
        if (!state.tipoBoneca || !TIPOS_BONECA_ADQUIRIR.includes(state.tipoBoneca as never))
          return falha("Escolha qual boneca você quer.");
      }
      return true;
    }
    if (step === 3) {
      if (Object.keys(state.itens).length === 0)
        return falha("Selecione ao menos um item para customizar.");
      return true;
    }
    if (step === 5) {
      if (!state.roupasAcessorios) return falha("Escolha se você quer roupas ou acessórios.");
      if (
        state.roupasAcessorios === "sim" &&
        state.linksRoupas.every((l) => !l.trim())
      )
        return falha("Adicione ao menos um link ou marque 'Não'.");
      return true;
    }
    if (step === TOTAL_PASSOS) {
      if (!state.termosAceitos) return falha("É necessário aceitar os termos.");
      return true;
    }
    return true;

    function falha(msg: string) {
      setErro(msg);
      return false;
    }
  }, [state]);

  const irPara = useCallback((step: number) => {
    setState((s) => ({ ...s, step }));
  }, []);

  const avancar = useCallback(() => {
    if (!validar(state.step)) return false;
    setState((s) => ({ ...s, step: Math.min(s.step + 1, TOTAL_PASSOS + 1) }));
    return true;
  }, [state.step, validar]);

  const voltar = useCallback(() => {
    setState((s) => ({ ...s, step: Math.max(1, s.step - 1) }));
  }, []);

  const resumoItens = useMemo(
    () =>
      Object.keys(state.itens).map((id) => CATALOGO.find((c) => c.id === id)?.nome ?? id),
    [state.itens],
  );

  return {
    state,
    erro,
    patch,
    setItemAtivo,
    setItemDetalhe,
    setLink,
    addLink,
    removeLink,
    validar,
    avancar,
    voltar,
    irPara,
    resumoItens,
  };
}

export type OrcamentoWizard = ReturnType<typeof useOrcamentoWizard>;
