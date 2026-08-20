import { Chip } from "@mui/material";
import { Stack } from "../../../../components/Stack";
import { brand } from "../../../../theme/theme";

type PillGroupProps<T extends string> = {
  opcoes: readonly T[];
  valor: T | null | undefined;
  onChange: (valor: T) => void;
};

export function PillGroup<T extends string>({ opcoes, valor, onChange }: PillGroupProps<T>) {
  return (
    <Stack direction="row" flexWrap="wrap" gap={1}>
      {opcoes.map((opcao) => {
        const ativo = opcao === valor;
        return (
          <Chip
            key={opcao}
            label={opcao}
            onClick={() => onChange(opcao)}
            variant={ativo ? "filled" : "outlined"}
            sx={{
              px: 1,
              py: 2.4,
              fontSize: 14,
              borderColor: ativo ? brand.accentDeep : brand.line,
              bgcolor: ativo ? brand.accent2 : brand.surface,
              color: ativo ? "#6B463D" : brand.ink,
              fontWeight: ativo ? 500 : 400,
              "&:hover": { borderColor: brand.accent },
            }}
          />
        );
      })}
    </Stack>
  );
}
