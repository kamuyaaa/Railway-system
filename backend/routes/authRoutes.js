const express = require('express');
const router = express.Router();
const {
  register,
  login,
  getProfile,
  updateProfile,
  getAllUsers
} = require('../controllers/authController');
const { authenticate, authorize } = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.get('/me', authenticate, getProfile);
router.put('/me', authenticate, updateProfile);
router.get('/all', authenticate, authorize(['admin']), getAllUsers);

module.exports = router;