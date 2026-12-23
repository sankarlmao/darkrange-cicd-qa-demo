function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderProfileHeading(displayName) {
  return `<h1>${escapeHtml(displayName)}</h1>`;
}

module.exports = { escapeHtml, renderProfileHeading };
