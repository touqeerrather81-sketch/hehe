const express = require("express");
const path = require("path");
const Database = require("better-sqlite3");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

// Database
const db = new Database(path.join(__dirname, "responses.db"));

db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS responses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    response TEXT NOT NULL,
    selected_date TEXT,
    no_attempts INTEGER DEFAULT 0,
    timestamp TEXT NOT NULL,
    session_id TEXT
  )
`);

// Save response
app.post("/api/response", (req, res) => {
  try {
    const {
      response,
      selected_date,
      no_attempts = 0,
      session_id
    } = req.body;

    if (!response) {
      return res.status(400).json({
        success: false,
        message: "Response is required."
      });
    }

    const timestamp = new Date().toISOString();

    const stmt = db.prepare(`
      INSERT INTO responses
      (response, selected_date, no_attempts, timestamp, session_id)
      VALUES (?, ?, ?, ?, ?)
    `);

    stmt.run(
      response,
      selected_date || null,
      no_attempts,
      timestamp,
      session_id || null
    );

    res.json({
      success: true,
      message: "Response saved successfully."
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Something went wrong."
    });
  }
});

// Get all responses
app.get("/api/responses", (req, res) => {
  try {
    const responses = db.prepare(`
      SELECT
        id,
        response,
        selected_date,
        no_attempts,
        timestamp,
        session_id
      FROM responses
      ORDER BY id DESC
    `).all();

    res.json({
      success: true,
      responses
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Could not load responses."
    });
  }
});
// Get all responses
app.get("/api/responses", (req, res) => {
  try {
    const responses = db.prepare(`
      SELECT *
      FROM responses
      ORDER BY id DESC
    `).all();

    res.json({
      success: true,
      responses
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Could not load responses."
    });
  }
});
// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Server is running."
  });
});

// Main website
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

// Admin page
app.get("/admin", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/admin.html"));
});

// Start server
app.listen(PORT, () => {
  console.log(
    `❤️ Date Invitation server running at http://localhost:${PORT}`
  );
});