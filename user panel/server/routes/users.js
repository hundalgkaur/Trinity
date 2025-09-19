const express = require('express');
const router = express.Router();
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const { createUser, getUsers, getUserById, deleteUser, updateUser, getMe, updateMe } = require('../controllers/userController');

// Routes for authenticated users to manage their own profile
router.get('/profile', protect, getMe);
router.put('/profile', protect, updateMe);

// Create a new user (Admin only)
router.post('/', protect, authorizeRoles('admin'), createUser);

// Get all users (Admin only)
router.get('/', protect, authorizeRoles('admin'), getUsers);

// Get a single user by ID (Admin only)
router.get('/:id', protect, authorizeRoles('admin'), getUserById);

// Delete a user (Admin only)
router.delete('/:id', protect, authorizeRoles('admin'), deleteUser);

// Update a user (Admin only)
router.patch('/:id', protect, authorizeRoles('admin'), updateUser);

module.exports = router;
