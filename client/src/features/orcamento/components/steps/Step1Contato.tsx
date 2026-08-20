import { TextField, Typography } from "@mui/material";
import { Stack } from "../../../../components/Stack";
import type { OrcamentoWizard } from "../../state/useOrcamentoWizard";

function formatarWhatsapp(valor: string) {
  let v = valor.replace(/\D/g, "").slice(0, 11);
  if (v.length > 6) v = `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
  else if (v.length > 2) v = `(${v.slice(0, 2)}) ${v.slice(2)}`;
  else if (v.length) v = `(${v}`;
  return v;
}

export function Step1Contato({ state, patch }: OrcamentoWizard) {
  return (
    <Stack spacing={2.25}>
      <Typography variant="h2">Vamos nos conhecer</Typography>
      <Typography variant="subtitle1">
        Preciso desses dados para te enviar o orçamento depois de analisar seu pedido.
      </Typography>

      <Stack spacing={2} sx={{ mt: 1 }}>
        <TextField
          label="Nome completo"
          required
          placeholder="Como devo te chamar?"
          value={state.nome}
          onChange={(e) => patch({ nome: e.target.value })}
          fullWidth
        />
        <TextField
          label="E-mail"
          required
          type="email"
          placeholder="seuemail@exemplo.com"
          value={state.email}
          onChange={(e) => patch({ email: e.target.value })}
          fullWidth
        />
        <TextField
          label="WhatsApp"
          required
          placeholder="(00) 00000-0000"
          value={state.whatsapp}
          onChange={(e) => patch({ whatsapp: formatarWhatsapp(e.target.value) })}
          slotProps={{ htmlInput: { inputMode: "numeric", maxLength: 15 } }}
          fullWidth
        />
        <TextField
          label="Instagram"
          placeholder="@seuperfil"
          value={state.instagram}
          onChange={(e) => patch({ instagram: e.target.value })}
          fullWidth
        />
      </Stack>
    </Stack>
  );
}
