import { useRef } from "react";
import { Box, IconButton, Typography } from "@mui/material";
import { Stack } from "../../../../components/Stack";
import CloseIcon from "@mui/icons-material/Close";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
import { brand } from "../../../../theme/theme";
import type { ArquivoLocal } from "../../types";

const TIPOS_ACEITOS = ["image/jpeg", "image/png", "image/webp"];
const TAMANHO_MAX = 5 * 1024 * 1024;

type ImageDropzoneProps = {
  titulo: string;
  legenda?: string;
  value: ArquivoLocal[];
  onChange: (valor: ArquivoLocal[]) => void;
  onError?: (mensagem: string) => void;
  max?: number;
  compacto?: boolean;
};

export function ImageDropzone({
  titulo,
  legenda,
  value,
  onChange,
  onError,
  max = 1,
  compacto = false,
}: ImageDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    const aceitos: ArquivoLocal[] = [];
    for (const file of Array.from(files)) {
      if (value.length + aceitos.length >= max) {
        onError?.(`Máximo de ${max} imagem${max > 1 ? "ns" : ""}.`);
        break;
      }
      if (!TIPOS_ACEITOS.includes(file.type)) {
        onError?.(`${file.name} não é um formato aceito (use JPG, PNG ou WEBP).`);
        continue;
      }
      if (file.size > TAMANHO_MAX) {
        onError?.(`${file.name} passa de 5 MB.`);
        continue;
      }
      aceitos.push({
        id: `${file.name}-${file.size}-${Date.now()}-${Math.random()}`,
        file,
        previewUrl: URL.createObjectURL(file),
      });
    }
    if (aceitos.length) onChange([...value, ...aceitos]);
  }

  function remover(id: string) {
    const alvo = value.find((v) => v.id === id);
    if (alvo) URL.revokeObjectURL(alvo.previewUrl);
    onChange(value.filter((v) => v.id !== id));
  }

  const cheio = value.length >= max;

  return (
    <Box>
      {!cheio && (
        <Box
          component="label"
          sx={{
            display: "block",
            textAlign: "center",
            cursor: "pointer",
            border: "1.5px dashed #E0D2C9",
            borderRadius: "14px",
            bgcolor: "#FFFDFB",
            p: compacto ? "16px 12px" : "26px 16px",
            transition: "all .2s",
            "&:hover": { borderColor: brand.accent, bgcolor: "#FFFAF7" },
          }}
        >
          <ImageOutlinedIcon sx={{ fontSize: compacto ? 22 : 28, color: brand.accentDeep }} />
          <Typography variant="h3" sx={{ fontSize: compacto ? 14 : 16, mt: 0.75 }}>
            {titulo}
          </Typography>
          {legenda && (
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: 12.5, mt: 0.25 }}>
              {legenda}
            </Typography>
          )}
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            multiple={max > 1}
            hidden
            onChange={(e) => {
              handleFiles(e.target.files);
              e.target.value = "";
            }}
          />
        </Box>
      )}

      {value.length > 0 && (
        <Stack
          direction="row"
          flexWrap="wrap"
          gap={1.1}
          sx={{ mt: value.length && !cheio ? 1.5 : 0 }}
        >
          {value.map((arq) => (
            <Box
              key={arq.id}
              sx={{
                position: "relative",
                width: compacto ? 72 : 96,
                height: compacto ? 72 : 96,
                borderRadius: "11px",
                overflow: "hidden",
                border: "1px solid",
                borderColor: brand.line,
                bgcolor: "#F4ECE6",
              }}
            >
              <Box
                component="img"
                src={arq.previewUrl}
                alt=""
                sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
              <IconButton
                size="small"
                onClick={() => remover(arq.id)}
                sx={{
                  position: "absolute",
                  top: 4,
                  right: 4,
                  width: 22,
                  height: 22,
                  bgcolor: "rgba(43,36,32,.72)",
                  color: "#fff",
                  "&:hover": { bgcolor: "rgba(43,36,32,.9)" },
                }}
              >
                <CloseIcon sx={{ fontSize: 13 }} />
              </IconButton>
            </Box>
          ))}
        </Stack>
      )}
    </Box>
  );
}
