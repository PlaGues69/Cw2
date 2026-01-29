
const crypto = require('crypto');

// Store CSRF tokens in memory (in production, use Redis)
const tokens = new Map();

/**
 * Generate CSRF token
 */
// middleware/csrf.js
exports.generateToken = (req, res, next) => {
  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = Date.now() + 15 * 60 * 1000;
  
  tokens.set(token, { expiresAt, createdAt: Date.now() });
  cleanExpiredTokens();

  res.cookie('csrf-token', token, {
    httpOnly: false, 
    secure: process.env.NODE_ENV === 'development', 
    sameSite: 'lax',
    maxAge: 15 * 60 * 1000
  });

  req.csrfToken = token;
  next();
};

/**
 * Verify CSRF token
 */
exports.verifyToken = (req, res, next) => {
  // Skip GET, HEAD, OPTIONS requests
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
    return next();
  }

  const token = req.body._csrf || req.headers['x-csrf-token'] || req.cookies['csrf-token'];
  
  if (!token) {
    return res.status(403).json({
      success: false,
      message: 'CSRF token missing'
    });
  }

  const tokenData = tokens.get(token);
  
  if (!tokenData) {
    return res.status(403).json({
      success: false,
      message: 'Invalid CSRF token'
    });
  }

  if (tokenData.expiresAt < Date.now()) {
    tokens.delete(token);
    return res.status(403).json({
      success: false,
      message: 'CSRF token expired'
    });
  }
  next();
};

/**
 * Clean expired tokens
 */
function cleanExpiredTokens() {
  const now = Date.now();
  for (const [token, data] of tokens.entries()) {
    if (data.expiresAt < now) {
      tokens.delete(token);
    }
  }
}

// Clean expired tokens every 5 minutes
setInterval(cleanExpiredTokens, 5 * 60 * 1000);

