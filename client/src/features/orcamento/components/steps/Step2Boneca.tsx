import { Typography } from "@mui/material";
import { Stack } from "../../../../components/Stack";
import { TIPOS_BONECA_ADQUIRIR, TIPOS_BONECA_ENVIAR } from "../../catalogo";
import type { OrcamentoWizard } from "../../state/useOrcamentoWizard";
import { ChoiceCard } from "../shared/ChoiceCard";
import { PillGroup } from "../shared/PillGroup";
import { ImageDropzone } from "../shared/ImageDropzone";

type Props = OrcamentoWizard & { onError: (msg: string) => void };

export function Step2Boneca({ state, patch, onError }: Props) {
  return (
    <Stack spacing={2.25}>
      <Typography variant="h2">Sobre a boneca</Typography>
      <Typography variant="subtitle1">
        Você já tem a boneca ou prefere que eu providencie uma para você?
      </Typography>

      <Stack spacing={1.5}>
        <ChoiceCard
          wide
          emoji="📦"
          titulo="Sim, enviarei minha boneca"
          descricao="Você envia a sua boneca para a customização"
          selecionado={state.origemBoneca === "enviar"}
          onClick={() => patch({ origemBoneca: "enviar", tipoBoneca: null })}
        />
        <ChoiceCard
          wide
          emoji="🎀"
          titulo="Não, vou adquirir com a artista"
          descricao="Eu providencio a boneca junto com a customização"
          selecionado={state.origemBoneca === "adquirir"}
          onClick={() => patch({ origemBoneca: "adquirir", tipoBoneca: null })}
        />
      </Stack>

      {state.origemBoneca === "enviar" && (
        <Stack spacing={3} sx={{ mt: 1 }}>
          <Stack spacing={1}>
            <Typography variant="overline" color="text.secondary">
              A boneca já é customizada?
            </Typography>
            <PillGroup
              opcoes={["Sim", "Não"] as const}
              valor={
                state.bonecaCustomizada === null
                  ? undefined
                  : state.bonecaCustomizada
                    ? "Sim"
                    : "Não"
              }
              onChange={(v) => patch({ bonecaCustomizada: v === "Sim" })}
            />
          </Stack>

          <Stack spacing={1}>
            <Typography variant="overline" color="text.secondary">
              Qual o tipo da boneca? *
            </Typography>
            <PillGroup
              opcoes={TIPOS_BONECA_ENVIAR}
              valor={state.tipoBoneca as (typeof TIPOS_BONECA_ENVIAR)[number] | null}
              onChange={(v) => patch({ tipoBoneca: v })}
            />
          </Stack>

          <Stack spacing={1}>
            <Typography variant="overline" color="text.secondary">
              Foto da sua boneca *
            </Typography>
            <ImageDropzone
              titulo="Anexar foto da boneca"
              legenda="JPG, PNG ou WEBP · até 5 MB"
              max={1}
              value={state.fotoBoneca ? [state.fotoBoneca] : []}
              onChange={(v) => patch({ fotoBoneca: v[0] ?? null })}
              onError={onError}
            />
          </Stack>
        </Stack>
      )}

      {state.origemBoneca === "adquirir" && (
        <Stack spacing={1} sx={{ mt: 1 }}>
          <Typography variant="overline" color="text.secondary">
            Qual boneca você quer? *
          </Typography>
          <PillGroup
            opcoes={TIPOS_BONECA_ADQUIRIR}
            valor={state.tipoBoneca as (typeof TIPOS_BONECA_ADQUIRIR)[number] | null}
            onChange={(v) => patch({ tipoBoneca: v })}
          />
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            A disponibilidade e o valor da boneca entram no orçamento que eu te envio depois.
          </Typography>
        </Stack>
      )}
    </Stack>
  );
}
