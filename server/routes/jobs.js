const express = require('express');
const router = express.Router();
const { getJobs, createJob, getJobById, updateJob, deleteJob } = require('../controllers/jobController');
const { protect, authorize } = require('../middleware/auth'); // Import protect and authorize

router.route('/')
  .get(getJobs) // Removed protect, authorize('admin')
  .post(protect, authorize('admin'), createJob); // Protect and authorize createJob

router.route('/:id')
  .get(protect, authorize('admin'), getJobById) // Protect and authorize getJobById
  .patch(protect, authorize('admin'), updateJob)
  .delete(protect, authorize('admin'), deleteJob); // New Delete Route

module.exports = router;
