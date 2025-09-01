import express from "express";
import { singleUpload } from "../middlewares/multer.js";
import cloudinary from "../utils/cloudinary.js";

const router = express.Router();

router.post("/upload-resume", singleUpload, async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }

    // Convert buffer to base64
    const base64File = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;

    // Upload to cloudinary
    const uploadResponse = await cloudinary.uploader.upload(base64File, {
      folder: "resumes",
      resource_type: "raw", // allows pdf, docx etc.
    });

    res.json({
      success: true,
      url: uploadResponse.secure_url, 
      public_id: uploadResponse.public_id,
    });
  } catch (err) {
    console.error("Cloudinary upload error:", err);
    res.status(500).json({ success: false, message: "Upload failed" });
  }
});

export default router;
