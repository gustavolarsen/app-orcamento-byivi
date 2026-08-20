import { Box, Button, IconButton, TextField, Typography } from "@mui/material";
import { Stack } from "../../../../components/Stack";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import type { OrcamentoWizard } from "../../state/useOrcamentoWizard";
import { ChoiceCard } from "../shared/ChoiceCard";
import { brand } from "../../../../theme/theme";

export function Step5Roupas({ state, patch, setLink, addLink, removeLink }: OrcamentoWizard) {
  return (
    <Stack spacing={2.25}>
      <Typography variant="h2">Roupas e acessórios</Typography>
      <Typography variant="subtitle1">Quer levar junto alguma peça feita por mim?</Typography>

      <Stack direction="row" spacing={1.5}>
        <Box sx={{ flex: 1 }}>
          <ChoiceCard
            titulo="Sim"
            descricao="Vou indicar as peças"
            selecionado={state.roupasAcessorios === "sim"}
            onClick={() => patch({ roupasAcessorios: "sim" })}
          />
        </Box>
        <Box sx={{ flex: 1 }}>
          <ChoiceCard
            titulo="Não"
            descricao="Só a customização"
            selecionado={state.roupasAcessorios === "nao"}
            onClick={() => patch({ roupasAcessorios: "nao", linksRoupas: [""] })}
          />
        </Box>
      </Stack>

      {state.roupasAcessorios === "sim" && (
        <Stack spacing={1.25} sx={{ mt: 1 }}>
          <Typography variant="overline" color="text.secondary">
            Links dos posts no Instagram
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Veja as peças disponíveis em <b>@ivi.dias.weber</b>, copie o link do post e cole
            abaixo.
          </Typography>

          <Stack spacing={1.1}>
            {state.linksRoupas.map((link, i) => (
              <Stack direction="row" spacing={1} key={i}>
                <TextField
                  fullWidth
                  placeholder="https://www.instagram.com/p/..."
                  value={link}
                  onChange={(e) => setLink(i, e.target.value)}
                />
                {state.linksRoupas.length > 1 && (
                  <IconButton
                    onClick={() => removeLink(i)}
                    sx={{ border: "1px solid", borderColor: brand.line, borderRadius: "11px" }}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                )}
              </Stack>
            ))}
          </Stack>

          <Button
            onClick={addLink}
            startIcon={<AddIcon />}
            sx={{
              alignSelf: "flex-start",
              border: "1px dashed #DFD0C7",
              borderRadius: 999,
              color: brand.accentDeep,
              px: 2,
            }}
          >
            adicionar outro link
          </Button>
        </Stack>
      )}
    </Stack>
  );
}
