const express = require('express');
const router = express.Router();
const { register, login, forgotPassword, resetPassword } = require('../controllers/authController');

// Register User
router.post('/register', register);

// Login User
router.post('/login', login);

// Forgot Password
router.post('/forgot-password', forgotPassword);

// Reset Password
router.put('/reset-password/:resettoken', resetPassword);

module.exports = router;