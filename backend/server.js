// Import packages
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/database.js";

// Load environment variables
dotenv.config();

// Create express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Port
const PORT = process.env.PORT || 5000;

await connectDB();

// Home route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend server running successfully 🚀"
    });
});

// API route
app.get("/api/data", (req, res) => {
    res.status(200).json({
        success: true,
        data: {
            name: "Express Backend",
            version: "1.0.0"
        }
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
});