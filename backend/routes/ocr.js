
import express from "express";
import multer from "multer";
import Tesseract from "tesseract.js";
import Task from "../models/Task.js";
import { parseTaskFromText } from "../utils/ai.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });
    const { data: { text } } = await Tesseract.recognize(req.file.buffer, "eng");
    const cleaned = text.replace(/\s+/g, " ").trim();
    const parsed = await parseTaskFromText(cleaned);
    const doc = await Task.create({ text: parsed.task, date: parsed.date ? new Date(parsed.date) : null, priority: parsed.priority, raw: cleaned });
    res.json({ success: true, task: doc, ocrText: cleaned });
  } catch (err) {
    console.error("POST /api/ocr/upload error:", err);
    res.status(500).json({ error: "OCR failed" });
  }
});

export default router;
