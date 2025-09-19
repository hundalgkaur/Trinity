const express = require('express');
const router = express.Router();
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const { getJobs, getJobById, createJob, updateJob, deleteJob, getMyJobs, getJobStats } = require('../controllers/jobController');

// Get job statistics (Employer/Admin only)
router.get('/stats', protect, authorizeRoles('employer', 'admin'), getJobStats);

// Get all jobs with search and filter
router.get('/', getJobs);

// Get a single job
router.get('/:id', getJobById);

// Create a new job (Employer only)
router.post('/', protect, authorizeRoles('employer', 'admin'), createJob);

// Update a job (Employer only, and only their own jobs)
router.patch('/:id', protect, authorizeRoles('employer', 'admin'), updateJob);

// Delete a job (Employer only, and only their own jobs)
router.delete('/:id', protect, authorizeRoles('employer', 'admin'), deleteJob);

// Get jobs posted by the authenticated employer
router.get('/employer/my-jobs', protect, authorizeRoles('employer', 'admin'), getMyJobs);

module.exports = router;
