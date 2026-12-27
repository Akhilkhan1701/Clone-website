const fs = require("fs");
const path = require("path");
const Image = require("../models/Image");

const getImages = async (_req, res) => {
  try {
    const images = await Image.find().sort({ createdAt: -1 });
    return res.json(images);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Image file is required" });
    }

    const fileName = String(req.body.fileName || req.file.originalname || "").trim();

    if (!fileName) {
      fs.unlinkSync(req.file.path);
      return res.status(400).json({ message: "File name is required" });
    }

    const image = await Image.create({
      fileName,
      imagePath: `uploads/${req.file.filename}`
    });

    return res.status(201).json(image);
  } catch (error) {
    if (req.file?.path && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    return res.status(500).json({ message: error.message });
  }
};

const deleteImage = async (req, res) => {
  try {
    const image = await Image.findById(req.params.id);

    if (!image) {
      return res.status(404).json({ message: "Image not found" });
    }

    const absolutePath = path.join(__dirname, "..", image.imagePath);

    if (fs.existsSync(absolutePath)) {
      fs.unlinkSync(absolutePath);
    }

    await image.deleteOne();
    return res.json({ message: "Image deleted" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = { getImages, uploadImage, deleteImage };
