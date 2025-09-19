const express = require('express');
const router = express.Router();
console.log('applications.js file loaded');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const upload = require('../middleware/upload'); // Import upload middleware
const { createApplication, confirmPayment, getApplications, getApplicationById, createSelectedCandidate, getMyApplications, deleteApplication } = require('../controllers/applications'); // Import all application controllers

// @desc    Create a new application
// @route   POST /api/applications
// @access  Private (Jobseeker)
router.post('/', protect, upload, createApplication);

// @desc    Get all applications
// @route   GET /api/applications
// @access  Private (Admin only)
router.get('/', protect, authorizeRoles('admin'), getApplications);

// @desc    Get applications for the authenticated user
// @route   GET /api/applications/my
// @access  Private (Jobseeker)
router.get('/my', protect, getMyApplications);

// @desc    Get a single application by ID
// @route   GET /api/applications/:id
// @access  Private (Admin only)
router.get('/:id', protect, getApplicationById);

// @desc    Create a selected candidate from an application
// @route   POST /api/applications/:id/select
// @access  Private (Admin only)
router.post('/:id/select', protect, authorizeRoles('admin'), createSelectedCandidate);

// @desc    Confirm payment for an application
// @route   POST /api/applications/:id/confirm-payment
// @access  Private
router.post('/:id/confirm-payment', protect, confirmPayment);

// @desc    Delete an application
// @route   DELETE /api/applications/:id
// @access  Private
router.delete('/:id', protect, deleteApplication);

module.exports = router;
