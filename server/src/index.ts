import express from "express";
import cors from "cors";
import { migrate } from "./db/schema.js";
import { orcamentosRouter } from "./routes/orcamentos.js";
import { uploadsDir } from "./upload.js";

migrate();

const app = express();
const PORT = Number(process.env.PORT) || 3333;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static(uploadsDir));

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/orcamentos", orcamentosRouter);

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
