const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middlewares
app.use(cors({
    origin: [
        "http://localhost:5173",
        /^http:\/\/127\.0\.0\.1:\d+$/
    ]
}));
app.use(express.json());

// Route de test
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to TaskFlow API!"
    });
});

// Import des routes Tasks
const taskRoutes = require("./routes/taskRoute");
app.use("/api/tasks", taskRoutes);

// Démarrage du serveur
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`TaskFlow server running on http://localhost:${PORT}`);
});