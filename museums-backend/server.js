const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors()); // Щоб фронтенд міг робити запити до бекенду
app.use(express.json());

// Налаштування підключення до phpMyAdmin (MySQL)
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',     
  password: '3edc_4rfv',     
  database: 'kursovaweb'
});

db.connect((err) => {
  if (err) {
    console.error('Помилка підключення до БД:', err);
    return;
  }
  console.log('Успішно підключено до MySQL (phpMyAdmin)');
});

// REST-API: Отримати 10 головних новин для Головної сторінки
app.get('/api/news', (req, res) => {
  const sql = "SELECT * FROM news ORDER BY created_at DESC LIMIT 10";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// REST-API: Отримати список музеїв для галереї та карти
app.get('/api/museums', (req, res) => {
  const sql = "SELECT * FROM museums";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Сервер запущено на порту ${PORT}`);
});