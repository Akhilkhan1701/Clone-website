const express = require("express");
const multer = require("multer");
const upload = require("../middleware/upload");
const {
  getImages,
  uploadImage,
  deleteImage
} = require("../controllers/imageController");

const router = express.Router();

const handleUpload = (req, res, next) => {
  upload.single("image")(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({ message: "Image must be 5MB or smaller" });
      }
      return res.status(400).json({ message: err.message });
    }

    if (err) {
      return res.status(400).json({ message: err.message });
    }

    return next();
  });
};

router.get("/images", getImages);
router.post("/upload", handleUpload, uploadImage);
router.delete("/images/:id", deleteImage);

module.exports = router;
