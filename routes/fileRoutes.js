const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { protect } = require('../middleware/authMiddleware');


// simple endpoint to upload file and return path
router.post('/upload', protect, upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file' });
  }

  res.json({
    path: `/uploads/${req.file.filename}`,
    originalName: req.file.originalname
  });
});

module.exports = router;