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

// PUT update task
const updateTask = (req, res) => {
    const taskId = parseInt(req.params.id);

    const task = tasks.find((task) => task.id === taskId);

    if (!task) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        });
    }

    const { title, status, priority, category } = req.body;

    if (title !== undefined) {
        task.title = title.trim();
    }

    if (status !== undefined) {
        task.status = status;
    }

    if (priority !== undefined) {
        task.priority = priority;
    }

    if (category !== undefined) {
        task.category = category;
    }

    res.status(200).json({
        success: true,
        message: "Task updated successfully",
        task: task
    });
};

// DELETE task
const deleteTask = (req, res) => {
    const taskId = parseInt(req.params.id);

    const taskIndex = tasks.findIndex((task) => task.id === taskId);

    if (taskIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        });
    }

    const deletedTask = tasks.splice(taskIndex, 1)[0];

    res.status(200).json({
        success: true,
        message: "Task deleted successfully",
        task: deletedTask
    });
};

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};