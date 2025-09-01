const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  console.log('Type of JWT_SECRET:', typeof process.env.JWT_SECRET);
  console.log('Length of JWT_SECRET:', process.env.JWT_SECRET ? process.env.JWT_SECRET.length : 'undefined');
  console.log('Protect middleware: JWT_SECRET:', process.env.JWT_SECRET); // Added
  console.log('Protect middleware: Checking for authorization header...'); // Added
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1];
      console.log('Protect middleware: Token found:', token);

      // Verify token
      console.log('Verifying token with secret:', process.env.JWT_SECRET);
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      console.log('Protect middleware: Token decoded:', decoded);

      // Get user from the token
      req.user = await User.findById(decoded.id).select('-password');
      console.log('Protect middleware: User found:', req.user);

      next();
    } catch (error) {
      console.error('Protect middleware: Auth error:', error);
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  } else { // Added else block
    console.log('Protect middleware: No token provided or invalid format.');
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: `User role ${req.user.role} is not authorized to access this route` });
    }
    next();
  };
};


module.exports = { protect, authorize };