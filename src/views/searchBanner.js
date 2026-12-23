function renderSearchBanner(req, res) {
  const query = req.query.q || '';
  // Reflected XSS: raw unsanitized query parameter interpolated into HTML
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(`<html><body><div class="banner">Results for: ${query}</div></body></html>`);
}

module.exports = { renderSearchBanner };
