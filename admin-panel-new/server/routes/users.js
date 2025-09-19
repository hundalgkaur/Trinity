const express = require('express');
const router = express.Router();
const { getUsers, createUser, getUserById, updateUser, deleteUser } = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth'); // Import protect and authorize

router.route('/')
  .get(protect, authorize('admin'), getUsers) // Protect and authorize getUsers
  .post(protect, authorize('admin'), createUser); // Protect and authorize createUser

router.route('/:id')
  .get(protect, authorize('admin'), getUserById) // Protect and authorize getUserById
  .patch(protect, authorize('admin'), updateUser)
  .delete(protect, authorize('admin'), deleteUser); // New Delete Route

module.exports = router;
