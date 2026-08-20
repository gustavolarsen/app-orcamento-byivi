import { createTheme } from "@mui/material/styles";

/**
 * Paleta extraída do protótipo (prototype.html) para manter a identidade
 * visual da marca "Ivi Dias Weber" no app oficial.
 */
export const brand = {
  bg: "#FDF8EE",
  surface: "#FFFFFF",
  accent: "#E8A0C2",
  accent2: "#FBE6F0",
  accentDeep: "#C85D8F",
  ink: "#2B2420",
  inkMute: "#948577",
  gold: "#E3B23C",
  line: "#F0E6D6",
  pink: "#E0266E",
  pinkDark: "#C41D5C",
};

const serif = '"Cormorant Garamond","Iowan Old Style","Palatino Linotype",Georgia,serif';
const sans =
  '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif';

export const theme = createTheme({
  palette: {
    mode: "light",
    background: { default: brand.bg, paper: brand.surface },
    primary: { main: brand.pink, dark: brand.pinkDark, contrastText: "#fff" },
    secondary: { main: brand.accentDeep, contrastText: "#fff" },
    text: { primary: brand.ink, secondary: brand.inkMute },
    divider: brand.line,
    error: { main: "#C97B7B" },
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: sans,
    h1: { fontFamily: serif, fontWeight: 600 },
    h2: { fontFamily: serif, fontWeight: 600, fontSize: "1.65rem", letterSpacing: "0.01em" },
    h3: { fontFamily: serif, fontWeight: 600, fontSize: "1.15rem" },
    subtitle1: { color: brand.inkMute, fontSize: "0.9rem" },
    button: { textTransform: "none", fontWeight: 500 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: ({ ownerState }) => ({
          borderRadius: 999,
          padding: "13px 22px",
          ...(ownerState.variant === "contained" &&
            ownerState.color === "primary" && {
              boxShadow: "0 4px 14px rgba(196,29,92,.32)",
              "&:hover": { boxShadow: "0 4px 14px rgba(196,29,92,.32)" },
            }),
        }),
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: "none" },
      },
    },
    MuiTextField: {
      defaultProps: { variant: "outlined" },
    },
    MuiChip: {
      styleOverrides: { root: { borderRadius: 999 } },
    },
  },
});
