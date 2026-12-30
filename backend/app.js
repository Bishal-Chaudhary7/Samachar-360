require("dotenv").config();

const express = require("express");
const cors = require("cors");
const pool = require("./src/config/db");
const { Result } = require("pg");

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Samachar-360 API",
  });
});

app.get("/api/health", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json({
      success: true,
      message: "Backend and PostgresSQL are connected",
      datebaseTime: result.rows,
    });
  } catch (error) {
    console.error("Database Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT,() => {
  console.log(`Samachar-360 is running on port ${PORT}`);
});
