const express = require('express');
const {
  registerUser,
  loginUser,
  getCurrentUser,
  updateUserLocation,
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/me', protect, getCurrentUser);
router.put('/location', protect, updateUserLocation);

module.exports = router;
