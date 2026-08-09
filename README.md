# TaskFlow Backend API 🚀

A RESTful backend API for the TaskFlow task management application, developed as part of the DecodeLabs Full Stack Development Internship – Week 2 Project.

The API is built using Node.js and Express.js and provides task management endpoints with JSON responses, input validation, error handling, and RESTful API structure.

---

## 📌 Project Overview

TaskFlow Backend API provides the server-side functionality required for managing tasks.

The API currently supports:

- Retrieving all tasks
- Retrieving a single task by ID
- Creating new tasks
- Input validation
- 404 error handling
- JSON request and response handling
- RESTful API endpoints

---

## 🎯 Project Objective

The objective of this project is to build a basic backend REST API using Node.js and Express.js while demonstrating:

- Backend server development
- REST API design
- HTTP methods
- JSON data handling
- Input validation
- HTTP status codes
- Error handling
- Modular project structure

---

## 🛠️ Technologies Used

- Node.js
- Express.js
- JavaScript
- REST API
- JSON
- Postman
- Nodemon
- Git & GitHub

---

## 📂 Project Structure

```text
taskflow-backend-api/
│
├── controllers/
│   └── taskController.js
│
├── data/
│   └── tasks.js
│
├── middleware/
│   └── validation.js
│
├── routes/
│   └── taskRoutes.js
│
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js