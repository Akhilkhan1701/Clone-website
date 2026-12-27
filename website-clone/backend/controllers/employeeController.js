const Employee = require("../models/Employee");

const escapeRegex = (value = "") =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const createEmployee = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      mobile = "",
      dob = "",
      gender = "Male",
      address = "",
      country = "",
      city = "",
      otherCity = false,
      skills = []
    } = req.body;

    if (!firstName?.trim() || !lastName?.trim() || !email?.trim()) {
      return res.status(400).json({
        message: "First name, last name, and email are required"
      });
    }

    const employee = await Employee.create({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim().toLowerCase(),
      mobile: String(mobile).trim(),
      dob,
      gender,
      address,
      country,
      city: String(city).trim(),
      otherCity: Boolean(otherCity),
      skills: Array.isArray(skills) ? skills : []
    });

    return res.status(201).json(employee);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "Employee with this email already exists" });
    }
    return res.status(400).json({ message: error.message });
  }
};

const searchEmployees = async (req, res) => {
  try {
    const term = String(req.query.name || "").trim();

    if (!term) {
      const employees = await Employee.find().sort({ createdAt: -1 });
      return res.json(employees);
    }

    const safe = escapeRegex(term);
    const parts = term.split(/\s+/).filter(Boolean);
    const orConditions = [
      { firstName: { $regex: safe, $options: "i" } },
      { lastName: { $regex: safe, $options: "i" } },
      { email: { $regex: safe, $options: "i" } },
      { mobile: { $regex: safe, $options: "i" } },
      { city: { $regex: safe, $options: "i" } }
    ];

    if (parts.length >= 2) {
      const first = escapeRegex(parts[0]);
      const last = escapeRegex(parts.slice(1).join(" "));
      orConditions.push({
        $and: [
          { firstName: { $regex: first, $options: "i" } },
          { lastName: { $regex: last, $options: "i" } }
        ]
      });
    }

    const employees = await Employee.find({ $or: orConditions }).sort({
      createdAt: -1
    });

    return res.json(employees);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getEmployees = async (_req, res) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });
    return res.json(employees);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    return res.json({ message: "Employee deleted" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createEmployee,
  searchEmployees,
  getEmployees,
  deleteEmployee
};
