import { Box, Checkbox, Paper, TextField, Typography } from "@mui/material";
import { Stack } from "../../../../components/Stack";
import CheckIcon from "@mui/icons-material/Check";
import { CATALOGO, PALPEBRA_TIPOS } from "../../catalogo";
import type { OrcamentoWizard } from "../../state/useOrcamentoWizard";
import { brand } from "../../../../theme/theme";
import { PillGroup } from "../shared/PillGroup";
import { ImageDropzone } from "../shared/ImageDropzone";

type Props = OrcamentoWizard & { onError: (msg: string) => void };

export function Step3Itens({ state, setItemAtivo, setItemDetalhe, patch, onError }: Props) {
  return (
    <Stack spacing={2.25}>
      <Typography variant="h2">O que você quer customizar?</Typography>
      <Typography variant="subtitle1">
        Marque tudo o que imaginou. Alguns itens abrem opções extras.
      </Typography>

      <Stack spacing={1.25}>
        {CATALOGO.map((item) => {
          const ativo = Boolean(state.itens[item.id]);
          const detalhe = state.itens[item.id] ?? {};

          return (
            <Paper
              key={item.id}
              variant="outlined"
              sx={{
                borderRadius: "14px",
                borderColor: ativo ? brand.accentDeep : brand.line,
                boxShadow: ativo
                  ? "0 0 0 2px rgba(217,167,160,.24), 0 2px 12px rgba(43,36,32,.06)"
                  : "0 2px 12px rgba(43,36,32,.06)",
                overflow: "hidden",
              }}
            >
              <Stack
                direction="row"
                spacing={1.5}
                alignItems="center"
                onClick={() => setItemAtivo(item.id, !ativo)}
                sx={{ p: "15px 16px", cursor: "pointer" }}
              >
                <Box
                  sx={{
                    width: 20,
                    height: 20,
                    flex: "0 0 20px",
                    borderRadius: "6px",
                    border: "1.5px solid",
                    borderColor: ativo ? brand.accentDeep : "#DCCFC7",
                    bgcolor: ativo ? brand.accentDeep : "transparent",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  {ativo && <CheckIcon sx={{ fontSize: 13, color: "#fff" }} />}
                </Box>
                <Box>
                  <Typography variant="h3">{item.nome}</Typography>
                  {item.desc && (
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: 12 }}>
                      {item.desc}
                    </Typography>
                  )}
                </Box>
              </Stack>

              {ativo && item.extra && (
                <Box
                  sx={{
                    px: 2,
                    pb: 2,
                    pt: 1.75,
                    borderTop: "1px dashed",
                    borderColor: brand.line,
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  {item.extra === "enviar" && (
                    <Stack
                      direction="row"
                      spacing={1.25}
                      alignItems="flex-start"
                      component="label"
                      sx={{ cursor: "pointer" }}
                    >
                      <Checkbox
                        checked={Boolean(detalhe.enviarMeus)}
                        onChange={(e) => setItemDetalhe(item.id, { enviarMeus: e.target.checked })}
                        sx={{ p: 0, mt: "2px", color: brand.accentDeep, "&.Mui-checked": { color: brand.accentDeep } }}
                      />
                      <Typography variant="body2">{item.extraLabel}</Typography>
                    </Stack>
                  )}

                  {item.extra === "eyechips" && (
                    <Stack spacing={1.75}>
                      <Stack spacing={1}>
                        <Typography variant="overline" color="text.secondary">
                          Quantos pares?
                        </Typography>
                        <PillGroup
                          opcoes={["1", "2", "3", "4"] as const}
                          valor={detalhe.pares ? String(detalhe.pares) : null}
                          onChange={(v) => setItemDetalhe(item.id, { pares: Number(v) })}
                        />
                      </Stack>
                      <TextField
                        label="Quais cores?"
                        placeholder="Ex.: verde musgo, lilás, mel, azul acinzentado"
                        value={detalhe.cores ?? ""}
                        onChange={(e) => setItemDetalhe(item.id, { cores: e.target.value })}
                        fullWidth
                      />
                    </Stack>
                  )}

                  {item.extra === "palpebras" && (
                    <Stack spacing={1.75}>
                      <Stack spacing={1}>
                        <Typography variant="overline" color="text.secondary">
                          Como você quer as pálpebras?
                        </Typography>
                        <PillGroup
                          opcoes={PALPEBRA_TIPOS}
                          valor={detalhe.tipo ?? null}
                          onChange={(v) => setItemDetalhe(item.id, { tipo: v })}
                        />
                      </Stack>

                      {detalhe.tipo === "Lisa" && (
                        <TextField
                          label="Qual cor?"
                          placeholder="Ex.: rosé nude"
                          value={detalhe.cor ?? ""}
                          onChange={(e) => setItemDetalhe(item.id, { cor: e.target.value })}
                          fullWidth
                        />
                      )}

                      {detalhe.tipo === "Com imagem" && (
                        <ImageDropzone
                          titulo="Anexar a imagem das pálpebras"
                          max={1}
                          compacto
                          value={state.palpebrasImagem ? [state.palpebrasImagem] : []}
                          onChange={(v) => patch({ palpebrasImagem: v[0] ?? null })}
                          onError={onError}
                        />
                      )}
                    </Stack>
                  )}

                  {item.extra === "backplate" && (
                    <Stack spacing={1.75}>
                      <Stack spacing={1}>
                        <Typography variant="overline" color="text.secondary">
                          Quer com aplicação de tatuagem?
                        </Typography>
                        <PillGroup
                          opcoes={["Sim", "Não"] as const}
                          valor={detalhe.tattoo ?? null}
                          onChange={(v) => setItemDetalhe(item.id, { tattoo: v })}
                        />
                      </Stack>

                      {detalhe.tattoo === "Sim" && (
                        <>
                          <TextField
                            label="Qual o tema do desenho?"
                            placeholder="Ex.: borboletas e florzinhas de campo"
                            value={detalhe.tema ?? ""}
                            onChange={(e) => setItemDetalhe(item.id, { tema: e.target.value })}
                            fullWidth
                          />
                          <ImageDropzone
                            titulo="Anexar a imagem que quer tatuar"
                            max={1}
                            compacto
                            value={state.backplateImagem ? [state.backplateImagem] : []}
                            onChange={(v) => patch({ backplateImagem: v[0] ?? null })}
                            onError={onError}
                          />
                        </>
                      )}
                    </Stack>
                  )}
                </Box>
              )}
            </Paper>
          );
        })}
      </Stack>
    </Stack>
  );
}
