import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import cors from "cors";
import "./db/client.js"; // garante que a conexão/migração do banco já rodou
import { orcamentosRouter } from "./routes/orcamentos.js";
import { uploadsDir } from "./upload.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT) || 3333;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static(uploadsDir));

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/orcamentos", orcamentosRouter);

if (process.env.NODE_ENV === "production") {
  // Serve o build do client (React/Vite) a partir do mesmo processo/porta.
  const clientDist = process.env.CLIENT_DIST ?? path.resolve(__dirname, "../../client/dist");
  app.use(express.static(clientDist));
  // Qualquer rota que não seja /api ou /uploads cai no index.html (SPA).
  app.get(/^\/(?!api|uploads).*/, (_req, res) => {
    res.sendFile(path.join(clientDist, "index.html"));
  });
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  if (err.message?.includes("Tipo de arquivo")) {
    res.status(400).json({ erro: "validacao", detalhes: { arquivo: err.message } });
    return;
  }
  res.status(500).json({ erro: "interno" });
});

app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});
