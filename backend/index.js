const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3001;

// Database setup
const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to the SQLite database.');
    db.serialize(() => {
      // Create Vocabulary table
      db.run(`CREATE TABLE IF NOT EXISTS Vocabulary (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        target_word TEXT NOT NULL,
        meaning TEXT NOT NULL,
        language TEXT NOT NULL,
        pareto_rank INTEGER CHECK(pareto_rank BETWEEN 1 AND 1000)
      )`);

      // Create UserProgress table
      db.run(`CREATE TABLE IF NOT EXISTS UserProgress (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        word_id INTEGER,
        srs_interval INTEGER,
        is_mastered BOOLEAN DEFAULT 0,
        FOREIGN KEY(word_id) REFERENCES Vocabulary(id)
      )`);

      // Create ChatLogs table
      db.run(`CREATE TABLE IF NOT EXISTS ChatLogs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        roleplay_history TEXT
      )`);
      console.log('Tables created successfully.');
    });
  }
});

app.use(cors());
app.use(express.json());

const dbPath = path.resolve(__dirname, 'paretobabbel.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error connecting to SQLite:', err.message);
  } else {
    console.log('Connected to the SQLite database at', dbPath);
  }
});

app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend is connected!' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
