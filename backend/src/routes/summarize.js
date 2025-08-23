import express from "express";
import multer from "multer";
import { extractTextFromPDF } from "../utils/pdfParser.js";
import { summarizeText } from "../utils/aiApi.js";
import { textToSpeech } from "../utils/murfApi.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded. Please upload a PDF file." });
    }

    const text = await extractTextFromPDF(req.file.path);
    const summary = await summarizeText(text);
    const audioUrl = await textToSpeech(summary);

    res.json({ summary, audioUrl });
  } catch (err) {
    console.error("Error processing request:", err.message);
    res.status(500).json({ error: "Processing failed" });
  }
});

export default router;
