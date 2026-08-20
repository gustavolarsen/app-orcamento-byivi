import type { ReactNode } from "react";
import { Box, Button, Chip, Typography } from "@mui/material";
import { Stack } from "../../../../components/Stack";
import { CATALOGO, type ItemId } from "../../catalogo";
import type { OrcamentoWizard } from "../../state/useOrcamentoWizard";
import { brand } from "../../../../theme/theme";

function labelItem(id: ItemId) {
  return CATALOGO.find((c) => c.id === id)?.nome ?? id;
}

function detalhesItem(id: ItemId, cfg: OrcamentoWizard["state"]["itens"][ItemId]) {
  const d: string[] = [];
  if (!cfg) return "";
  if (cfg.enviarMeus) d.push("cliente envia os seus");
  if (id === "eyechips") {
    if (cfg.pares) d.push(`${cfg.pares} ${cfg.pares > 1 ? "pares" : "par"}`);
    if (cfg.cores) d.push(`cores: ${cfg.cores}`);
  }
  if (id === "palpebras") {
    if (cfg.tipo) d.push(cfg.tipo.toLowerCase());
    if (cfg.cor) d.push(`cor: ${cfg.cor}`);
  }
  if (id === "backplate") {
    if (cfg.tattoo) d.push(`tatuagem: ${cfg.tattoo.toLowerCase()}`);
    if (cfg.tema) d.push(`tema: ${cfg.tema}`);
  }
  return d.join(" · ");
}

function Bloco({
  titulo,
  step,
  onEditar,
  children,
}: {
  titulo: string;
  step: number;
  onEditar: (step: number) => void;
  children: ReactNode;
}) {
  return (
    <Box
      sx={{
        bgcolor: brand.surface,
        border: "1px solid",
        borderColor: brand.line,
        borderRadius: "14px",
        p: 2,
        boxShadow: "0 2px 12px rgba(43,36,32,.06)",
      }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.25 }}>
        <Typography variant="h3">{titulo}</Typography>
        <Button
          size="small"
          onClick={() => onEditar(step)}
          sx={{ color: brand.accentDeep, textDecoration: "underline", p: 0, minWidth: 0 }}
        >
          editar
        </Button>
      </Stack>
      {children}
    </Box>
  );
}

function Kv({ k, v }: { k: string; v?: string | null }) {
  return (
    <Stack
      direction="row"
      spacing={1.25}
      sx={{ py: 0.75, borderBottom: "1px dotted", borderColor: brand.line, fontSize: 14 }}
    >
      <Typography variant="body2" color="text.secondary" sx={{ flex: "0 0 42%", fontSize: 13 }}>
        {k}
      </Typography>
      <Typography variant="body2" sx={{ flex: 1, fontWeight: 500 }}>
        {v || "—"}
      </Typography>
    </Stack>
  );
}

export function Step7Revisao({ state, resumoItens, irPara }: OrcamentoWizard) {
  const itensIds = Object.keys(state.itens) as ItemId[];

  return (
    <Stack spacing={2.25}>
      <Typography variant="h2">Revise seu pedido</Typography>
      <Typography variant="subtitle1">
        Confira tudo antes de enviar. Você pode editar qualquer parte.
      </Typography>

      <Stack spacing={1.5}>
        <Bloco titulo="Seus dados" step={1} onEditar={irPara}>
          <Kv k="Nome" v={state.nome} />
          <Kv k="E-mail" v={state.email} />
          <Kv k="WhatsApp" v={state.whatsapp} />
          <Kv k="Instagram" v={state.instagram} />
        </Bloco>

        <Bloco titulo="A boneca" step={2} onEditar={irPara}>
          <Kv
            k="Origem"
            v={state.origemBoneca === "enviar" ? "Vai enviar a boneca" : "Vai adquirir com a artista"}
          />
          {state.origemBoneca === "enviar" && (
            <Kv k="Já customizada" v={state.bonecaCustomizada ? "Sim" : "Não"} />
          )}
          <Kv k="Tipo" v={state.tipoBoneca} />
          {state.fotoBoneca && <Kv k="Foto" v={state.fotoBoneca.file.name} />}
        </Bloco>

        <Bloco titulo="Customização" step={3} onEditar={irPara}>
          {itensIds.length === 0 ? (
            <Typography variant="body2" color="text.secondary">
              Nenhum item selecionado.
            </Typography>
          ) : (
            <Stack spacing={0.75}>
              {itensIds.map((id) => {
                const det = detalhesItem(id, state.itens[id]);
                return (
                  <Box key={id}>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {labelItem(id)}
                    </Typography>
                    {det && (
                      <Typography variant="body2" color="text.secondary" sx={{ fontSize: 12.5 }}>
                        {det}
                      </Typography>
                    )}
                  </Box>
                );
              })}
            </Stack>
          )}
          <Stack direction="row" flexWrap="wrap" gap={0.75} sx={{ mt: 1.25 }}>
            {resumoItens.map((nome) => (
              <Chip
                key={nome}
                label={nome}
                size="small"
                sx={{ bgcolor: brand.accent2, color: "#6B463D" }}
              />
            ))}
          </Stack>
        </Bloco>

        <Bloco titulo="Referências" step={4} onEditar={irPara}>
          <Kv k="Imagens anexadas" v={String(state.referencias.length)} />
        </Bloco>

        <Bloco titulo="Roupas e acessórios" step={5} onEditar={irPara}>
          <Kv k="Deseja peças" v={state.roupasAcessorios === "sim" ? "Sim" : "Não"} />
          {state.roupasAcessorios === "sim" && (
            <Kv
              k="Links"
              v={state.linksRoupas.filter((l) => l.trim()).join(", ") || undefined}
            />
          )}
        </Bloco>

        <Bloco titulo="Sua ideia" step={6} onEditar={irPara}>
          <Typography variant="body2">{state.ideia || "—"}</Typography>
        </Bloco>
      </Stack>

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
        Este é um pedido de <b>orçamento</b>, não uma compra. Depois de analisar tudo com calma,
        eu te envio os valores, o prazo e as condições de pagamento.
      </Box>
    </Stack>
  );
}
