const express = require('express');
const router = express.Router();
const {
  login,
  forgotPassword,
  resetPassword,
  register // New Import
} = require('../controllers/authController');

router.post('/login', login);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password/:token', resetPassword);
router.post('/register', register); // New Route

module.exports = router;
