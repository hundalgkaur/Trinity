const express = require('express');
const router = express.Router();
const { getApplications, createApplication, getMyApplications, confirmPayment, sendInterviewEmail, scheduleInterview, getApplicationById, selectApplication } = require('../controllers/applicationController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.route('/')
  .get(protect, getApplications)
  .post(protect, (req, res, next) => {
    upload(req, res, (err) => {
      if (err) {
        return res.status(400).json({ message: err });
      }
      next();
    });
  }, createApplication);

router.route('/:id')
  .get(protect, authorize('admin'), getApplicationById); // New route for single application

router.route('/my')
  .get(protect, getMyApplications);

router.route('/:id/confirm-payment')
  .post(protect, confirmPayment);

router.post('/:id/send-interview-email', protect, sendInterviewEmail);

router.patch('/:id/schedule-interview', protect, scheduleInterview);

router.patch('/:id/select', protect, authorize('admin'), selectApplication); // New route to select application

module.exports = router;
