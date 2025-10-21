// db.js
const sqlite3 = require("sqlite3").verbose();
// Create or open a database file named database.sqlite
const db = new sqlite3.Database("./database.sqlite");

// Create an emoticon table (if one does not already exist)
db.run(`
  CREATE TABLE IF NOT EXISTS emoticon (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    emoji TEXT UNIQUE,
    name TEXT,
    bio TEXT
  )
`);

// Add new data
db.run(`
    INSERT INTO emoticon (emoji, name, bio) VALUES (?, ?, ?)`, 
    [
        "😍", 
        "Sunny", 
        "I'm a very passionate and cheerful person."
    ], (err) => {
  if (err) console.log("⚠️ Error:", err.message);
});

// Update emoticon data
db.run(`
    UPDATE emoticon SET name = ? WHERE id = ?`, ["Sunny S", 1], (err) => {
  if (err) console.log("⚠️ Error:", err.message);
});

// Delete data by id
db.run(`DELETE FROM emoticon WHERE id = ?`, [1], (err) => {
  if (err) console.log("⚠️ Error:", err.message);
});

// Show all data
db.all(`SELECT * FROM emoticon`, (err, rows) => {
  if (err) throw err;
  console.log("\n📋 Emoticon List:");
  console.table(rows);
});

db.run(`DROP TABLE users`, (err) => {
  if (err) console.log("⚠️ Error:", err.message);
});


// Close the database connection
db.close((err) => {
  if (err) console.error("Failed to close database:", err.message);
  else console.log("\n✅ The database is closed");
});