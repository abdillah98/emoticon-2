const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const path = require("path"); // 👈 add path
const app = express();
const router = express.Router(); // 👈 add router
const PORT = 3000;

// Middleware
app.use(express.json());

// === Serve static files from 'public' folder ===
app.use(express.static(path.join(__dirname, "public")));

// Send file index.html to public 
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// === Use prefix '/api' for all routes ===
app.use("/api", router);

// Connect to SQLite
const db = new sqlite3.Database("./database.sqlite", (err) => {
  if (err) console.error(err.message);
  else console.log("Connected to SQLite database");
});

// Create table if not exists
db.run(`
    CREATE TABLE IF NOT EXISTS emoticon (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        emoji TEXT UNIQUE,
        name TEXT,
        bio TEXT
    )
`);

// GET all emoticon
router.get("/emoticon", (req, res) => {
  db.all("SELECT * FROM emoticon", [], (err, rows) => {
    if (err) res.status(500).json({ error: err.message });
    else res.json(rows);
  });
});

// POST new emoticon
router.post("/emoticon", (req, res) => {
  const { emoji, name, bio } = req.body;
  db.run(
    "INSERT INTO emoticon (emoji, name, bio) VALUES (?, ?, ?)",
    [emoji, name, bio],
    function (err) {
      if (err) res.status(500).json({ error: err.message });
      else res.json({ id: this.lastID, ...req.body });
    }
  );
});

// PUT update emoticon
router.put("/emoticon/:id", (req, res) => {
  const { emoji, name, bio } = req.body;
  db.run(
    "UPDATE emoticon SET emoji = ?, name = ?, bio = ? WHERE id = ?",
    [emoji, name, bio, req.params.id],
    function (err) {
      if (err) res.status(500).json({ error: err.message });
      else res.json({ message: "Emoticon updated", data: req.body});
    }
  );
});

// DELETE emoticon
router.delete("/emoticon/:id", (req, res) => {
  db.run("DELETE FROM emoticon WHERE id = ?", [req.params.id], function (err) {
    if (err) res.status(500).json({ error: err.message });
    else res.json({ message: "User deleted" });
  });
});

// Run server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
