const express = require('express');
const cors = require('cors');
const mysql = require('mysql');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// ── MySQL Connection (no DB first) ──
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'kabelo'
});

// Connect to MySQL
db.connect(err => {
  if (err) {
    console.log("MySQL connection error:", err);
    return;
  }
  console.log("Connected to MySQL");
    // Use database
    db.changeUser({ database: 'kabelo' }, (err) => {
      if (err) {
        console.log("DB switch error:", err);
        return;
      }

      // Create tables
      createTables();
    });
  });

// ── Create Tables ──
function createTables() {

  const ordersTable = `
    CREATE TABLE IF NOT EXISTS orders (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100),
      phone VARCHAR(15),
      address TEXT,
      total INT
    )
  `;

  const reservationsTable = `
    CREATE TABLE IF NOT EXISTS reservations (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100),
      email VARCHAR(100),
      phone VARCHAR(15),
      date DATE,
      time VARCHAR(20),
      guests INT
    )
  `;

  const reviewsTable = `
    CREATE TABLE IF NOT EXISTS reviews (
      id INT AUTO_INCREMENT PRIMARY KEY,
      author VARCHAR(100),
      title VARCHAR(100),
      body TEXT,
      rating INT
    )
  `;

  db.query(ordersTable, err => {
    if (err) console.log(err);
    else console.log(" Orders table ready");
  });

  db.query(reservationsTable, err => {
    if (err) console.log(err);
    else console.log(" Reservations table ready");
  });

  db.query(reviewsTable, err => {
    if (err) console.log(err);
    else console.log("Reviews table ready");
  });
}

// ── ROUTES ──

// Orders
app.post('/api/orders', (req, res) => {

  console.log(req.body);  

  const { name, phone, address, total } = req.body;

  const sql = "INSERT INTO orders (name, phone, address, total) VALUES (?, ?, ?, ?)";
  db.query(sql, [name, phone, address, total], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ success: true });
  });
});

app.get('/api/orders', (req, res) => {
  db.query("SELECT * FROM orders", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// Reservations
app.post('/api/reservations', (req, res) => {
  const { name, email, phone, date, time, guests } = req.body;

  const sql = "INSERT INTO reservations (name, email, phone, date, time, guests) VALUES (?, ?, ?, ?, ?, ?)";
  db.query(sql, [name, email, phone, date, time, guests], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ success: true });
  });
});

app.get('/api/reservations', (req, res) => {
  db.query("SELECT * FROM reservations", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// Reviews
app.post('/api/reviews', (req, res) => {
  const { author, title, body, rating } = req.body;

  const sql = "INSERT INTO reviews (author, title, body, rating) VALUES (?, ?, ?, ?)";
  db.query(sql, [author, title, body, rating], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ success: true });
  });
});

app.get('/api/reviews', (req, res) => {
  db.query("SELECT * FROM reviews", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// ── START SERVER ──
app.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
});