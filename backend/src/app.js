
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const reviewRoutes = require("./routes/reviewRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: "1mb" }));

// Health check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "DevSage AI backend is running!",
        status: "Healthy"
    });
});

// Code review API
app.use("/api/review", reviewRoutes);

// Default route
app.get("/", (req, res) => {
    res.send("Welcome to DevSage AI Backend");
});

module.exports = app;
