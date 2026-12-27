const mongoose = require("mongoose");

const imageSchema = new mongoose.Schema(
  {
    fileName: { type: String, required: true, trim: true },
    imagePath: { type: String, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Image", imageSchema);
