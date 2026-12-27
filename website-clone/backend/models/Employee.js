const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    mobile: { type: String, default: "" },
    dob: { type: String, default: "" },
    gender: { type: String, enum: ["Male", "Female"], default: "Male" },
    address: { type: String, default: "" },
    country: { type: String, default: "" },
    city: { type: String, default: "" },
    otherCity: { type: Boolean, default: false },
    skills: [{ type: String }]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Employee", employeeSchema);
