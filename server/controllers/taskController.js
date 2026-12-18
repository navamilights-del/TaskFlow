
const Task = require("../models/Task");
const mongoose = require("mongoose");

const isValidDueDate = (value) =>
    typeof value === "string" &&
    value.trim() !== "" &&
    !Number.isNaN(Date.parse(value));

// CREATE a new task
const createTask = async (req, res) => {
    try {
        const { title, description, dueDate, priority, status } = req.body || {};

        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                message: "Task title is required"
            });
        }

        if (!isValidDueDate(dueDate)) {
            return res.status(400).json({
                message: "A valid due date is required"
            });
        }

        const task = await Task.create({
            title,
            description,
            dueDate,
            priority,
            status
        });

        res.status(201).json({
            message: "Task created successfully",
            task
        });

    } catch (error) {
        console.error("Create task failed:", error);
        const isValidationError =
            error.name === "ValidationError" || error.name === "CastError";
        res.status(isValidationError ? 400 : 500).json({
            message: isValidationError
                ? "Invalid task data"
                : "Unable to create task"
        });
    }
};

// READ all tasks
const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find().sort({ createdAt: -1 });

        res.status(200).json(tasks);

    } catch (error) {
        console.error("Get tasks failed:", error);
        res.status(500).json({
            message: "Unable to retrieve tasks"
        });
    }
};

// READ a single task
const getTaskById = async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
            message: "Invalid task ID"
        });
    }

    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json(task);

    } catch (error) {
        console.error("Get task failed:", error);
        res.status(500).json({
            message: "Unable to retrieve task"
        });
    }
};

// UPDATE a task
const updateTask = async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
            message: "Invalid task ID"
        });
    }

    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
        return res.status(400).json({
            message: "Task data must be an object"
        });
    }

    const allowedFields = ["title", "description", "dueDate", "priority", "status"];
    const updates = {};

    for (const field of allowedFields) {
        if (Object.prototype.hasOwnProperty.call(req.body, field)) {
            updates[field] = req.body[field];
        }
    }

    if (Object.keys(updates).length === 0) {
        return res.status(400).json({
            message: "No valid task fields to update"
        });
    }

    if (Object.prototype.hasOwnProperty.call(updates, "dueDate") &&
        !isValidDueDate(updates.dueDate)) {
        return res.status(400).json({
            message: "A valid due date is required"
        });
    }

    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task updated successfully",
            task
        });

    } catch (error) {
        console.error("Update task failed:", error);
        const isValidationError =
            error.name === "ValidationError" || error.name === "CastError";
        res.status(isValidationError ? 400 : 500).json({
            message: isValidationError
                ? "Invalid task data"
                : "Unable to update task"
        });
    }
};

// DELETE a task
const deleteTask = async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
            message: "Invalid task ID"
        });
    }

    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        console.error("Delete task failed:", error);
        res.status(500).json({
            message: "Unable to delete task"
        });
    }
};

module.exports = {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
};
