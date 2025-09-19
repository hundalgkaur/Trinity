const express = require('express');
const router = express.Router();
const {
  login,
  forgotPassword,
  resetPassword,
  verifyOtp,
  register
} = require('../controllers/authController');

router.post('/login', login);
router.post('/forgot-password', forgotPassword);
router.post('/verify-otp', verifyOtp);
router.post('/reset-password', resetPassword);
router.post('/register', register);

module.exports = router;
