const express = require("express");
const {
  createEmployee,
  searchEmployees,
  getEmployees,
  deleteEmployee
} = require("../controllers/employeeController");

const router = express.Router();

router.post("/", createEmployee);
router.get("/", getEmployees);
router.get("/search", searchEmployees);
router.delete("/:id", deleteEmployee);

module.exports = router;
