const express = require("express");

const taskRoutes = require("./routes/taskRoutes");

const app = express();

const PORT = 3000;

// Parse JSON request bodies
app.use(express.json());

// Welcome route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to TaskFlow Backend API",
    version: "1.0.0"
  });
});

// Task API routes
app.use("/api/tasks", taskRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`TaskFlow API running at http://localhost:${PORT}`);
});