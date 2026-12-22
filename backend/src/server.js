const express = require("express");
const cors = require("cors");
const session = require("express-session");
require("dotenv").config();

const pool = require("./config/db");
const authRoutes = require("./routes/auth.routes");
const deviceRoutes = require("./routes/device.routes");
const logRoutes = require("./routes/log.routes");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:3000"],
    credentials: true,
}));
app.use(express.json());
app.use(session({
    secret: process.env.SESSION_SECRET || "soiot-session-secret",
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: "lax" },
}));

// Authentication Routes
app.use("/api/auth", authRoutes);
app.use("/api/devices", deviceRoutes);
app.use("/api/logs", logRoutes);

// Kiểm tra Backend
app.get("/", (req, res) => {
    res.json({
        message: "SOIOT Backend is running!"
    });
});

// Kiểm tra PostgreSQL
app.get("/api/health/db", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");

        res.json({
            status: "success",
            message: "PostgreSQL connected successfully!",
            time: result.rows[0].now
        });
    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            status: "error",
            message: "Database connection failed!"
        });
    }
});

// Khởi chạy Server
app.listen(PORT, () => {
    console.log(`SOIOT Backend running at http://localhost:${PORT}`);
});