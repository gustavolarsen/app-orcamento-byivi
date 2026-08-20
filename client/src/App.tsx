import { CssBaseline, ThemeProvider } from "@mui/material";
import { theme } from "./theme/theme";
import { OrcamentoWizardPage } from "./features/orcamento/OrcamentoWizardPage";

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <OrcamentoWizardPage />
    </ThemeProvider>
  );
}
