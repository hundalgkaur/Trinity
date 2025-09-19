// Added a comment to force re-evaluation
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protect routes - requires a valid JWT token
const protect = async (req, res, next) => {
  console.log('Protect middleware: Request received.');
  let token;

  console.log('Protect middleware: Authorization header:', req.headers.authorization);

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];
      console.log('Protect middleware: Token extracted:', token);

      // Verify the token
      console.log('Protect middleware: Verifying token with JWT_SECRET length:', process.env.JWT_SECRET ? process.env.JWT_SECRET.length : 'undefined');
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      console.log('Protect middleware: Token decoded:', decoded);

      // Attach user to request (without password)
      req.user = await User.findById(decoded.id).select('-password');
      console.log('Protect middleware: User found:', req.user ? req.user.id : 'none', 'Role:', req.user ? req.user.role : 'none');

      if (!req.user) {
        console.log('Protect middleware: User not found after decoding token.');
        return res.status(401).json({ message: 'Not authorized, user not found' });
      }

      console.log('Protect middleware: User authenticated. User ID:', req.user.id, 'User Role:', req.user.role, 'Proceeding to next middleware.');
      return next();
    } catch (error) {
      console.error('Protect middleware: Token verification error:', error.message);
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  console.log('Protect middleware: No token or invalid format in Authorization header.');
  return res.status(401).json({ message: 'Not authorized, no token' });
};

// Authorize roles - restrict route to specific roles
const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `User role ${req.user ? req.user.role : 'unknown'} is not authorized to access this route`,
      });
    }
    next();
  };
};

module.exports = { protect, authorizeRoles };