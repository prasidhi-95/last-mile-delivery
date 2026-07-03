const jwt = require('jwt-simple');
const { USER_ROLES } = require('../config/constants');

const SECRET_KEY = process.env.JWT_SECRET || 'your_jwt_secret_key_here';

const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const decoded = jwt.decode(token, SECRET_KEY);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Not authenticated' });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Insufficient permissions' });
    }

    next();
  };
};

const requireAdmin = requireRole(USER_ROLES.ADMIN);
const requireAgent = requireRole(USER_ROLES.AGENT);
const requireCustomer = requireRole(USER_ROLES.CUSTOMER);

module.exports = {
  authMiddleware,
  requireRole,
  requireAdmin,
  requireAgent,
  requireCustomer,
};
