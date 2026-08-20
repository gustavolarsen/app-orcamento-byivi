import { TextField, Typography } from "@mui/material";
import { Stack } from "../../../../components/Stack";
import type { OrcamentoWizard } from "../../state/useOrcamentoWizard";

const LIMITE = 800;

export function Step6Ideia({ state, patch }: OrcamentoWizard) {
  return (
    <Stack spacing={2.25}>
      <Typography variant="h2">Me conta sua ideia</Typography>
      <Typography variant="subtitle1">
        Em poucas palavras: o tema, o clima e os detalhes que não podem faltar.
      </Typography>

      <TextField
        label="Como você imagina a boneca"
        multiline
        minRows={6}
        fullWidth
        placeholder="Ex.: uma boneca de tons pastel, inspirada em jardim de inverno, com cabelo lavanda, olhar doce e um vestido de renda..."
        value={state.ideia}
        slotProps={{ htmlInput: { maxLength: LIMITE } }}
        onChange={(e) => patch({ ideia: e.target.value })}
        helperText={`${state.ideia.length}/${LIMITE}`}
      />
    </Stack>
  );
}
