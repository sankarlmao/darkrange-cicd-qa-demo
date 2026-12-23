const express = require('express');
const { Pool } = require('pg');
const { requireAuth } = require('../middleware/requireAuth');

const router = express.Router();
const pool = new Pool();

router.get('/users/:id', requireAuth, async (req, res) => {
  const { rows } = await pool.query('SELECT id, name FROM users WHERE id = $1', [req.params.id]);
  if (!rows.length) return res.status(404).json({ error: 'Not found' });
  return res.json(rows[0]);
});

module.exports = router;
