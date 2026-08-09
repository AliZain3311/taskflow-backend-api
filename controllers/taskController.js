const tasks = require("../data/tasks");

// GET all tasks
const getAllTasks = (req, res) => {
  res.status(200).json({
    success: true,
    count: tasks.length,
    tasks: tasks
  });
};

// GET single task
const getTaskById = (req, res) => {
  const taskId = parseInt(req.params.id);

  const task = tasks.find((task) => task.id === taskId);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  res.status(200).json({
    success: true,
    task: task
  });
};

// POST create task
const createTask = (req, res) => {
  const { title, priority, category } = req.body;

  const newTask = {
    id: tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1,
    title: title.trim(),
    status: "active",
    priority: priority || "medium",
    category: category || "General"
  };

  tasks.push(newTask);

  res.status(201).json({
    success: true,
    message: "Task created successfully",
    task: newTask
  });
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask
};