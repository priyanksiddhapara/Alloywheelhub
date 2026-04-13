// backend/routes/auth.js

const express = require('express');

// ✅ Import controller functions (names must match exactly)
const {
  register,
  login,
  getMe,
  refreshToken,
  logout,
  verifyToken
} = require('../controllers/authController');

// ✅ Import middleware
const { protect } = require('../middleware/auth');

// ✅ Create router
const router = express.Router();

// ================= ROUTES ================= //

// 🔐 Register User
router.post('/register', register);

// 🔐 Login User
router.post('/login', login);

// 🔐 Refresh Token (protected)
router.post('/refresh-token', protect, refreshToken);

// 🔐 Verify Token (protected)
router.post('/verify-token', protect, verifyToken);

// 🔐 Logout (protected)
router.post('/logout', protect, logout);

// 👤 Get Current User (protected)
router.get('/me', protect, getMe);

// ========================================== //

// ✅ VERY IMPORTANT (fixes your error)
module.exports = router;