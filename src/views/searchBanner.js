const { escapeHtml } = require('./profile');

function renderSearchBanner(req, res) {
  const query = req.query.q || '';
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(`<html><body><div class="banner">Results for: ${escapeHtml(query)}</div></body></html>`);
}

module.exports = { renderSearchBanner };
