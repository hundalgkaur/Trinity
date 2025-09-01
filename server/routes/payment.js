const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth'); // Import protect
const { generateQrCode } = require('../controllers/paymentController');

router.route('/qr-code').get(protect, generateQrCode);

module.exports = router;