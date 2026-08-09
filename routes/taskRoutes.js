const express = require("express");

const router = express.Router();

const {
  getAllTasks,
  getTaskById,
  createTask
} = require("../controllers/taskController");

const validateTask = require("../middleware/validation");

// GET all tasks
router.get("/", getAllTasks);

// GET single task
router.get("/:id", getTaskById);

// POST create task
router.post("/", validateTask, createTask);

module.exports = router;