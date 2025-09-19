const express = require('express'); // Added comment to force re-evaluation
const router = express.Router();
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const { getSelectedCandidateByApplicationId, getAllSelectedCandidates, getSelectedCandidateById, updateSelectedCandidate } = require('../controllers/selectedCandidateController');

// @desc    Get a selected candidate by application ID
// @route   GET /api/selected-candidates/application/:appId
// @access  Private (Admin only)
router.get('/application/:appId', protect, authorizeRoles('admin'), getSelectedCandidateByApplicationId);

// @desc    Get all selected candidates
// @route   GET /api/selected-candidates
// @access  Private (Admin only)
router.get('/', protect, authorizeRoles('admin'), getAllSelectedCandidates);

// @desc    Get a single selected candidate by ID
// @route   GET /api/selected-candidates/:id
// @access  Private (Admin only)
router.get('/:id', protect, authorizeRoles('admin'), getSelectedCandidateById);

// @desc    Update selected candidate details (salary, joining date, status)
// @route   PATCH /api/selected-candidates/:id
// @access  Private (Admin only)
router.patch('/:id', protect, authorizeRoles('admin'), updateSelectedCandidate);

module.exports = router;
