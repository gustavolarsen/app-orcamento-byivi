import { useEffect, useState } from "react";
import { Alert, Snackbar } from "@mui/material";
import { useOrcamentoWizard } from "./state/useOrcamentoWizard";
import { TOTAL_PASSOS } from "./types";
import { WizardShell } from "./components/WizardShell";
import { Step1Contato } from "./components/steps/Step1Contato";
import { Step2Boneca } from "./components/steps/Step2Boneca";
import { Step3Itens } from "./components/steps/Step3Itens";
import { Step4Referencias } from "./components/steps/Step4Referencias";
import { Step5Roupas } from "./components/steps/Step5Roupas";
import { Step6Ideia } from "./components/steps/Step6Ideia";
import { Step7Revisao } from "./components/steps/Step7Revisao";
import { Step8Termos } from "./components/steps/Step8Termos";
import { StepSucesso } from "./components/steps/StepSucesso";
import { enviarOrcamento, OrcamentoApiError } from "./api/orcamentoApi";

export function OrcamentoWizardPage() {
  const wizard = useOrcamentoWizard();
  const { state, erro, avancar, voltar } = wizard;

  const [toast, setToast] = useState<{ msg: string; tipo: "error" | "success" } | null>(null);
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    if (erro) setToast({ msg: erro, tipo: "error" });
  }, [erro]);

  async function handleAvancar() {
    if (state.step === TOTAL_PASSOS) {
      if (!avancar()) return;
      setEnviando(true);
      try {
        await enviarOrcamento(state);
        wizard.irPara(TOTAL_PASSOS + 1);
      } catch (e) {
        wizard.irPara(TOTAL_PASSOS);
        const mensagem =
          e instanceof OrcamentoApiError
            ? e.message
            : "Não foi possível enviar sua solicitação. Tente novamente.";
        setToast({ msg: mensagem, tipo: "error" });
      } finally {
        setEnviando(false);
      }
      return;
    }
    avancar();
  }

  return (
    <WizardShell
      step={state.step}
      onVoltar={voltar}
      onAvancar={handleAvancar}
      podeAvancar={state.termosAceitos}
      carregando={enviando}
    >
      {state.step === 1 && <Step1Contato {...wizard} />}
      {state.step === 2 && <Step2Boneca {...wizard} onError={(m) => setToast({ msg: m, tipo: "error" })} />}
      {state.step === 3 && <Step3Itens {...wizard} onError={(m) => setToast({ msg: m, tipo: "error" })} />}
      {state.step === 4 && <Step4Referencias {...wizard} onError={(m) => setToast({ msg: m, tipo: "error" })} />}
      {state.step === 5 && <Step5Roupas {...wizard} />}
      {state.step === 6 && <Step6Ideia {...wizard} />}
      {state.step === 7 && <Step7Revisao {...wizard} />}
      {state.step === 8 && <Step8Termos {...wizard} />}
      {state.step > TOTAL_PASSOS && <StepSucesso />}

      <Snackbar
        open={Boolean(toast)}
        autoHideDuration={3200}
        onClose={() => setToast(null)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity={toast?.tipo} variant="filled" onClose={() => setToast(null)}>
          {toast?.msg}
        </Alert>
      </Snackbar>
    </WizardShell>
  );
}
