const validateTask = (req, res, next) => {
  const { title } = req.body;

  if (!title || typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Task title is required"
    });
  }

  if (title.trim().length < 3) {
    return res.status(400).json({
      success: false,
      message: "Task title must be at least 3 characters long"
    });
  }

  next();
};

module.exports = validateTask;