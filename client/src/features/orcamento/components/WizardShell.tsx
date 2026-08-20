import type { ReactNode } from "react";
import { Avatar, Box, Button, Container, LinearProgress, Typography } from "@mui/material";
import { Stack } from "../../../components/Stack";
import { brand } from "../../../theme/theme";
import { STEP_LABELS } from "../state/useOrcamentoWizard";
import { TOTAL_PASSOS } from "../types";
import markUrl from "../../../assets/mark.jpg";

type WizardShellProps = {
  step: number;
  onVoltar: () => void;
  onAvancar: () => void;
  podeAvancar: boolean;
  carregando?: boolean;
  children: ReactNode;
};

export function WizardShell({
  step,
  onVoltar,
  onAvancar,
  podeAvancar,
  carregando,
  children,
}: WizardShellProps) {
  const stepAtual = Math.min(step, TOTAL_PASSOS);
  const progresso = (stepAtual / TOTAL_PASSOS) * 100;
  const finalizado = step > TOTAL_PASSOS;

  return (
    <Box sx={{ minHeight: "100vh", pb: finalizado ? 4 : "104px" }}>
      <Box
        sx={{
          position: "sticky",
          top: 0,
          zIndex: 30,
          bgcolor: "rgba(251,247,242,.92)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid",
          borderColor: brand.line,
        }}
      >
        <Container maxWidth="sm" sx={{ pt: "14px", pb: "12px" }}>
          <Stack direction="row" spacing={1.5} alignItems="center" sx={{ py: 1 }}>
            <Avatar
              src={markUrl}
              alt="By Ivi"
              sx={{
                width: 40,
                height: 40,
                boxShadow: "0 0 0 2px rgba(255,255,255,.7), 0 2px 12px rgba(43,36,32,.06)",
              }}
            />
            <Box>
              <Typography variant="h1" sx={{ fontSize: 19, lineHeight: 1.1 }}>
                Ivi Dias Weber
              </Typography>
              <Typography
                sx={{
                  fontSize: 11.5,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: brand.inkMute,
                  mt: 0.4,
                }}
              >
                Solicitação de orçamento
              </Typography>
            </Box>
          </Stack>

          {!finalizado && (
            <Box sx={{ pt: 0.5 }}>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="baseline"
                sx={{
                  fontSize: 11.5,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: brand.inkMute,
                  mb: 0.9,
                }}
              >
                <span>{STEP_LABELS[stepAtual]}</span>
                <Box component="b" sx={{ color: brand.accentDeep, letterSpacing: "0.06em" }}>
                  {stepAtual} / {TOTAL_PASSOS}
                </Box>
              </Stack>
              <LinearProgress
                variant="determinate"
                value={progresso}
                sx={{
                  height: 3,
                  borderRadius: 999,
                  bgcolor: brand.line,
                  "& .MuiLinearProgress-bar": {
                    borderRadius: 999,
                    background: `linear-gradient(90deg, ${brand.accent}, ${brand.accentDeep})`,
                  },
                }}
              />
            </Box>
          )}
        </Container>
      </Box>

      <Container maxWidth="sm" component="main" sx={{ pt: finalizado ? 2 : "26px" }}>
        {children}
      </Container>

      {!finalizado && (
        <Box
          sx={{
            position: "fixed",
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 30,
            background: `linear-gradient(to top, ${brand.bg} 62%, rgba(251,247,242,0))`,
            pt: 2,
            pb: "calc(16px + env(safe-area-inset-bottom))",
            px: "18px",
          }}
        >
          <Container maxWidth="sm" disableGutters>
            <Stack direction="row" spacing={1.25}>
              {step > 1 && (
                <Button
                  onClick={onVoltar}
                  disabled={carregando}
                  sx={{ flex: "0 0 auto", color: brand.inkMute, border: "1px solid", borderColor: brand.line, px: 2.75 }}
                >
                  Voltar
                </Button>
              )}
              <Button
                variant="contained"
                color="primary"
                fullWidth
                onClick={onAvancar}
                disabled={(step === TOTAL_PASSOS && !podeAvancar) || carregando}
                sx={{
                  "&.Mui-disabled": { bgcolor: "#F0BBD1", color: "#fff" },
                }}
              >
                {carregando ? "Enviando…" : step === TOTAL_PASSOS ? "Enviar solicitação" : "Continuar"}
              </Button>
            </Stack>
          </Container>
        </Box>
      )}
    </Box>
  );
}
