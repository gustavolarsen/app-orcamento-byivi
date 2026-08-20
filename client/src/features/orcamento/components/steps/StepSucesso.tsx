import { Box, Typography } from "@mui/material";
import { Stack } from "../../../../components/Stack";
import { brand } from "../../../../theme/theme";

export function StepSucesso() {
  return (
    <Stack spacing={2.5} alignItems="center" textAlign="center" sx={{ py: 8, px: 1.25 }}>
      <Box
        sx={{
          width: 74,
          height: 74,
          borderRadius: "50%",
          bgcolor: brand.accent2,
          display: "grid",
          placeItems: "center",
          fontSize: 32,
        }}
      >
        🌸
      </Box>
      <Typography variant="h2" sx={{ fontSize: 28 }}>
        Recebi seu pedido!
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 360 }}>
        Obrigada pela confiança. Vou analisar cada detalhe com carinho e te enviar o orçamento com
        valores, prazo e condições pelo WhatsApp ou e-mail.
      </Typography>
    </Stack>
  );
}
