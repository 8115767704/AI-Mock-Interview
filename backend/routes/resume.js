const express = require("express");
const multer = require("multer");
const { PDFParse } = require("pdf-parse");

const router = express.Router();

// Store uploaded file in memory
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed"));
    }
  },
});

// Upload Resume
router.post("/upload", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a PDF resume",
      });
    }

    const parser = new PDFParse({
  data: req.file.buffer,
});

const pdfData = await parser.getText();

const resumeText = pdfData.text;

await parser.destroy();

    res.status(200).json({
      success: true,
      message: "Resume uploaded successfully",
      fileName: req.file.originalname,
      textLength: resumeText.length,
      resumeText: resumeText,
    });
  } catch (error) {
    console.error("Resume Upload Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to process resume",
    });
  }
});

module.exports = router;