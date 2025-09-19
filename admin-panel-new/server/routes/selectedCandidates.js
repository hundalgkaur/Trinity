const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth'); // Import protect and authorize
const { getSelectedCandidateByApplicationId, getAllSelectedCandidates, getSelectedCandidateById, updateSelectedCandidate, deleteSelectedCandidate, createSelectedCandidateFromForm } = require('../controllers/selectedCandidateController');

// @desc    Get a selected candidate by application ID
// @route   GET /api/selected-candidates/application/:appId
// @access  Private (Admin only)
router.get('/application/:appId', protect, authorize('admin'), getSelectedCandidateByApplicationId);

// @desc    Get all selected candidates
// @route   GET /api/selected-candidates
// @access  Private (Admin only)
router.get('/', protect, authorize('admin'), getAllSelectedCandidates);

// @desc    Get a single selected candidate by ID
// @route   GET /api/selected-candidates/:id
// @access  Private (Admin only)
router.get('/:id', protect, authorize('admin'), getSelectedCandidateById);

// @desc    Update selected candidate details (salary, joining date, status)
// @route   PATCH /api/selected-candidates/:id
// @access  Private (Admin only)
router.patch('/:id', protect, authorize('admin'), updateSelectedCandidate);

// @desc    Delete a selected candidate
// @route   DELETE /api/selected-candidates/:id
// @access  Private (Admin only)
router.delete('/:id', protect, authorize('admin'), deleteSelectedCandidate);

// @desc    Create a new selected candidate from form data
// @route   POST /api/selected-candidates
// @access  Private/Admin
router.post('/', protect, authorize('admin'), createSelectedCandidateFromForm);

module.exports = router;
