function requireAuth(req, res, next) {
  const token = req.headers.authorization;
  if (!token || !token.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  const role = req.headers['x-role'] || 'member';
  req.user = { authenticated: true, role };
  return next();
}

module.exports = { requireAuth };
