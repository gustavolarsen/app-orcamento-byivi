import { Box, Typography } from "@mui/material";
import { Stack } from "../../../../components/Stack";
import type { OrcamentoWizard } from "../../state/useOrcamentoWizard";
import { ImageDropzone } from "../shared/ImageDropzone";

type Props = OrcamentoWizard & { onError: (msg: string) => void };

export function Step4Referencias({ state, patch, onError }: Props) {
  return (
    <Stack spacing={2.25}>
      <Typography variant="h2">Referências</Typography>
      <Typography variant="subtitle1">Imagens que ajudam a explicar o que você imaginou.</Typography>

      <ImageDropzone
        titulo="Anexar imagens de referência"
        legenda="Até 5 imagens · JPG, PNG ou WEBP · até 5 MB cada"
        max={5}
        value={state.referencias}
        onChange={(v) => patch({ referencias: v })}
        onError={onError}
      />

      <Box
        sx={{
          bgcolor: "#FFFBF3",
          border: "1px solid #F0E4CC",
          borderLeft: "3px solid #E3B23C",
          borderRadius: "10px",
          p: "13px 15px",
          fontSize: 13.5,
          color: "#6B5A3C",
        }}
      >
        As fotos de referência devem ser <b>do meu trabalho</b>. Elas servem como inspiração — eu
        não faço cópias de peças de outros artistas.
      </Box>
    </Stack>
  );
}
