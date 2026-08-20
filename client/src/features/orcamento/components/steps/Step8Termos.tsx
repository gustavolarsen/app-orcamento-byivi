import { Box, Checkbox, Typography } from "@mui/material";
import { Stack } from "../../../../components/Stack";
import type { OrcamentoWizard } from "../../state/useOrcamentoWizard";
import { brand } from "../../../../theme/theme";

const TERMOS: (string | { forte: string; resto: string })[] = [
  { forte: "Não faço cópias.", resto: " As fotos enviadas são usadas apenas como referência e inspiração." },
  "As fotos de referência devem ser do meu trabalho — por favor, não envie fotos de outros artistas.",
  { forte: "A customização é manual:", resto: " nenhuma boneca fica igual à outra." },
  "Elas têm \"imperfeições\", assim como nós. Os dois lados não são idênticos e a pele não é extremamente lisa.",
  { forte: "Os envios são feitos sempre com seguro.", resto: " Em caso de extravio dos Correios, o valor é usado para ressarcir o cliente." },
  { forte: "O pagamento deve ser feito antes do início do trabalho.", resto: " As opções e regras de pagamento vão junto com o orçamento." },
  { forte: "O serviço é agendado", resto: " mediante um pagamento inicial para a compra dos materiais, que é descontado do valor final." },
  { forte: "Em caso de desistência, esse valor não será reembolsado.", resto: "" },
  { forte: "Se você optou por enviar a sua boneca, envie-a com 2 meses de antecedência.", resto: "" },
];

export function Step8Termos({ state, patch }: OrcamentoWizard) {
  return (
    <Stack spacing={2.25}>
      <Typography variant="h2">Antes de finalizar</Typography>
      <Typography variant="subtitle1">Alguns pontos importantes sobre como eu trabalho.</Typography>

      <Box
        sx={{
          bgcolor: brand.surface,
          border: "1px solid",
          borderColor: brand.line,
          borderRadius: "14px",
          px: 2,
          maxHeight: 320,
          overflowY: "auto",
          boxShadow: "0 2px 12px rgba(43,36,32,.06)",
        }}
      >
        {TERMOS.map((t, i) => (
          <Box
            key={i}
            sx={{
              py: 1.6,
              borderBottom: i < TERMOS.length - 1 ? "1px dotted" : "none",
              borderColor: brand.line,
              fontSize: 14,
              lineHeight: 1.6,
            }}
          >
            {typeof t === "string" ? (
              t
            ) : (
              <>
                <Box component="b" sx={{ color: brand.accentDeep }}>
                  {t.forte}
                </Box>
                {t.resto}
              </>
            )}
          </Box>
        ))}
      </Box>

      <Stack
        direction="row"
        spacing={1.5}
        alignItems="flex-start"
        component="label"
        sx={{
          bgcolor: brand.accent2,
          borderRadius: "14px",
          p: "15px",
          cursor: "pointer",
        }}
      >
        <Checkbox
          checked={state.termosAceitos}
          onChange={(e) => patch({ termosAceitos: e.target.checked })}
          sx={{ p: 0, mt: "1px", color: brand.ink, "&.Mui-checked": { color: brand.ink } }}
        />
        <Typography variant="body2">Li e concordo com os termos acima.</Typography>
      </Stack>
    </Stack>
  );
}
