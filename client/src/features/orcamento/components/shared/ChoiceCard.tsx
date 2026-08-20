import { ButtonBase, Typography } from "@mui/material";
import { Stack } from "../../../../components/Stack";
import CheckIcon from "@mui/icons-material/Check";
import { brand } from "../../../../theme/theme";

type ChoiceCardProps = {
  titulo: string;
  descricao?: string;
  emoji?: string;
  selecionado: boolean;
  onClick: () => void;
  wide?: boolean;
};

export function ChoiceCard({
  titulo,
  descricao,
  emoji,
  selecionado,
  onClick,
  wide = false,
}: ChoiceCardProps) {
  return (
    <ButtonBase
      onClick={onClick}
      sx={{
        position: "relative",
        display: "flex",
        alignItems: wide ? "flex-start" : "stretch",
        flexDirection: wide ? "row" : "column",
        gap: wide ? 1.75 : 0,
        textAlign: "left",
        width: "100%",
        p: wide ? "18px 40px 18px 18px" : "16px",
        borderRadius: "14px",
        border: "1px solid",
        borderColor: selecionado ? brand.accentDeep : brand.line,
        bgcolor: selecionado ? "#FFFDFC" : brand.surface,
        boxShadow: selecionado
          ? `0 0 0 2px rgba(217,167,160,.28), 0 2px 12px rgba(43,36,32,.06)`
          : "0 2px 12px rgba(43,36,32,.06)",
        transition: "all .2s",
        "&:hover": { borderColor: brand.accent },
      }}
    >
      {emoji && (
        <Typography component="span" sx={{ fontSize: 24, lineHeight: 1 }}>
          {emoji}
        </Typography>
      )}
      <Stack spacing={0.5} sx={{ minWidth: 0 }}>
        <Typography variant="h3">{titulo}</Typography>
        {descricao && (
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: 12.5 }}>
            {descricao}
          </Typography>
        )}
      </Stack>
      {selecionado && (
        <Stack
          alignItems="center"
          justifyContent="center"
          sx={{
            position: "absolute",
            top: 12,
            right: 12,
            width: 18,
            height: 18,
            borderRadius: "50%",
            bgcolor: brand.accentDeep,
          }}
        >
          <CheckIcon sx={{ fontSize: 12, color: "#fff" }} />
        </Stack>
      )}
    </ButtonBase>
  );
}
