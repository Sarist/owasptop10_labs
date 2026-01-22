const express = require("express");
const cors = require("cors");
const simulateSQL = require("./labLogic/sqlInjection");

const app = express();

// CORS configuration
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:3000", "http://localhost:5174"],
  credentials: true
}));

app.use(express.json());

// SQL Login endpoint
app.post("/api/sql-login", (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (email === undefined || password === undefined) {
      return res.status(400).json({
        error: "Missing email or password",
        auth: "FAILED"
      });
    }

    const result = simulateSQL(email, password);
    res.json(result);
  } catch (error) {
    console.error("Error in /api/sql-login:", error);
    res.status(500).json({
      error: "Internal server error",
      auth: "FAILED"
    });
  }
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "OWASP Labs Backend is running" });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 OWASP Labs Backend running on http://localhost:${PORT}`);
  console.log(`📚 SQL Injection Lab endpoint: POST /api/sql-login`);
});
