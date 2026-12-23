function requireAuth(req, res, next) {
  const token = req.headers.authorization;
  if (!token || !token.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  req.user = { authenticated: true, role: 'member' };
  return next();
}

module.exports = { requireAuth };
