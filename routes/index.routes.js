const express = require("express");
const router = express.Router();
const upload = require("../config/multer.config");
const fileModel = require("../models/files.model");
const authMiddleware = require("../middlewares/auth");
const path = require("path");
const fs = require("fs");

router.get("/home", authMiddleware, async (req, res) => {
  const files = await fileModel.find({ user: req.user.id });
  res.render("home", { files });
});

router.post(
  "/upload",
  authMiddleware,
  upload.single("file"),
  async (req, res) => {
    const newFile = await fileModel.create({
      path: req.file.filename,
      originalname: req.file.originalname,
      user: req.user.id,
    });
    res.json(newFile);
  }
);

router.get('/download/:filename', authMiddleware, async (req, res) => {
  const filename = req.params.filename;

  // Look for file in DB
  const file = await fileModel.findOne({ path: filename });
  if (!file) return res.status(404).json({ message: 'File not found in DB' });

  // Correct absolute path
  const filePathOnDisk = path.join(__dirname, '../public/images/uploads', filename);

  // Check if file exists
  if (!fs.existsSync(filePathOnDisk)) {
    return res.status(404).json({ message: 'File not found on server' });
  }

  res.download(filePathOnDisk, file.originalname);
});


module.exports = router;