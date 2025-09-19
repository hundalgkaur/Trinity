const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { generateQrCode } = require('../controllers/paymentController');

router.route('/qr-code').get(generateQrCode);

module.exports = router;