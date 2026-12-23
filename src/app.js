const express = require('express');
const usersRouter = require('./routes/users');

const app = express();
app.use(express.json());
app.use('/api', usersRouter);

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

module.exports = app;
