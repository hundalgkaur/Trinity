const qrcode = require('qrcode');

// @desc    Generate QR code for UPI link
// @route   GET /api/payment/qr-code
// @access  Public
exports.generateQrCode = async (req, res) => {
  const { upiLink } = req.query;

  if (!upiLink) {
    return res.status(400).json({ message: 'UPI link is required' });
  }

  try {
    const qrCodeDataUrl = await qrcode.toDataURL(upiLink);
    res.json({ qrCodeDataUrl });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};