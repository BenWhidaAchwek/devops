
const express = require("express");
const router = express.Router();
const pool = require("../config/db");

// Vérifier les données d'une tâche
const validateTask = (req, res, next) => {
    const { title, status, priority, due_date } = req.body;

    if (!title || typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
            message: "Task title is required."
        });
    }

    if (title.trim().length > 150) {
        return res.status(400).json({
            message: "Task title must not exceed 150 characters."
        });
    }

    const validStatuses = ["TODO", "IN_PROGRESS", "DONE"];
    const validPriorities = ["LOW", "MEDIUM", "HIGH"];

    if (status && !validStatuses.includes(status)) {
        return res.status(400).json({
            message: "Invalid task status."
        });
    }

    if (priority && !validPriorities.includes(priority)) {
        return res.status(400).json({
            message: "Invalid task priority."
        });
    }

    if (
        due_date !== undefined &&
        due_date !== null &&
        due_date !== "" &&
        (
            typeof due_date !== "string" ||
            !/^\d{4}-\d{2}-\d{2}$/.test(due_date) ||
            !Number.isFinite(Date.parse(due_date)) ||
            new Date(`${due_date}T00:00:00.000Z`).toISOString().slice(0, 10) !== due_date
        )
    ) {
        return res.status(400).json({
            message: "Invalid due date. Expected format: YYYY-MM-DD."
        });
    }

    next();
};

// GET : récupérer toutes les tâches
router.get("/", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM tasks ORDER BY id DESC"
        );

        res.json(result.rows);

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Server error while retrieving tasks."
        });
    }
});

// GET : récupérer une tâche par ID
router.get("/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid task ID."
            });
        }

        const result = await pool.query(
            "SELECT * FROM tasks WHERE id = $1",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Task not found."
            });
        }

        res.json(result.rows[0]);

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Server error."
        });
    }
});

// POST : ajouter une tâche
router.post("/", validateTask, async (req, res) => {
    try {
        const {
            title,
            description,
            status,
            priority,
            due_date
        } = req.body;

        const result = await pool.query(
            `INSERT INTO tasks
            (title, description, status, priority, due_date)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *`,
            [
                title.trim(),
                description || null,
                status || "TODO",
                priority || "MEDIUM",
                due_date || null
            ]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Server error while creating task."
        });
    }
});

// PUT : modifier une tâche
router.put("/:id", validateTask, async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid task ID."
            });
        }

        const {
            title,
            description,
            status,
            priority,
            due_date
        } = req.body;

        const result = await pool.query(
            `UPDATE tasks
            SET title = $1,
                description = $2,
                status = $3,
                priority = $4,
                due_date = $5
            WHERE id = $6
            RETURNING *`,
            [
                title.trim(),
                description || null,
                status || "TODO",
                priority || "MEDIUM",
                due_date || null,
                id
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Task not found."
            });
        }

        res.json(result.rows[0]);

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Server error while updating task."
        });
    }
});

// DELETE : supprimer une tâche
router.delete("/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid task ID."
            });
        }

        const result = await pool.query(
            "DELETE FROM tasks WHERE id = $1 RETURNING *",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Task not found."
            });
        }

        res.json({
            message: "Task deleted successfully.",
            task: result.rows[0]
        });

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Server error while deleting task."
        });
    }
});

module.exports = router;
