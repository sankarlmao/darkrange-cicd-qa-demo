const express = require('express');
const { Pool } = require('pg');
const { requireAuth } = require('../middleware/requireAuth');

const router = express.Router();
const pool = new Pool();

// SQL injection #1
router.get('/search/products', requireAuth, async (req, res) => {
  const term = req.query.q;
  const sql = "SELECT id, name, price FROM products WHERE name ILIKE '%" + term + "%'";
  const result = await pool.query(sql);
  res.json(result.rows);
});

// SQL injection #2 (same file)
router.get('/search/orders', requireAuth, async (req, res) => {
  const code = req.query.code;
  const sql = "SELECT id, order_code, total FROM orders WHERE order_code = '" + code + "'";
  const result = await pool.query(sql);
  res.json(result.rows);
});

module.exports = router;
