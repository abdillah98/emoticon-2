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
    CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT UNIQUE,
        price INTEGER,
        image_url TEXT
    )
`);

// GET all products
router.get("/products", (req, res) => {
  db.all("SELECT * FROM products", [], (err, rows) => {
    if (err) res.status(500).json({ error: err.message });
    else res.json(rows);
  });
});

// POST new products
router.post("/products", (req, res) => {
  const { name, price, image_url } = req.body;
  db.run(
    "INSERT INTO products (name, price, image_url) VALUES (?, ?, ?)",
    [name, price, image_url],
    function (err) {
      if (err) res.status(500).json({ error: err.message });
      else res.json({ id: this.lastID, ...req.body });
    }
  );
});

// PUT update products
router.put("/products/:id", (req, res) => {
  const { name, price, image_url } = req.body;
  db.run(
    "UPDATE products SET name = ?, price = ?, image_url = ? WHERE id = ?",
    [name, price, image_url, req.params.id],
    function (err) {
      if (err) res.status(500).json({ error: err.message });
      else res.json({ message: "Products updated", data: req.body});
    }
  );
});

// DELETE products
router.delete("/products/:id", (req, res) => {
  db.run("DELETE FROM products WHERE id = ?", [req.params.id], function (err) {
    if (err) res.status(500).json({ error: err.message });
    else res.json({ message: "Product deleted" });
  });
});

// Run server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
