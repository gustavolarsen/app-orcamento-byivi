import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import crypto from "node:crypto";
import multer from "multer";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Em produção (Fly.io) UPLOADS_DIR aponta para o volume persistente montado.
export const uploadsDir = process.env.UPLOADS_DIR ?? path.resolve(__dirname, "../uploads");
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

const ALLOWED_MIME = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${Date.now()}-${crypto.randomUUID()}${ext}`);
  },
});

export const upload = multer({
  storage,
  limits: { fileSize: MAX_FILE_SIZE, files: 8 },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_MIME.has(file.mimetype)) {
      cb(new Error("Tipo de arquivo não permitido. Use JPG, PNG ou WEBP."));
      return;
    }
    cb(null, true);
  },
});

export const uploadFields = upload.fields([
  { name: "fotoBoneca", maxCount: 1 },
  { name: "referencias", maxCount: 5 },
  { name: "palpebrasImagem", maxCount: 1 },
  { name: "backplateImagem", maxCount: 1 },
]);
