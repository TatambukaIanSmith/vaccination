import { Router } from 'express';
import { authMiddleware } from '../middleware/auth';
import {
  register,
  login,
  logout,
  refreshToken,
  getProfile,
  updateProfile,
  changePasswordHandler,
  verifyEmailHandler,
  verifyPhoneHandler,
} from '../controllers/authController';

const router = Router();

// ============================================================================
// PUBLIC ROUTES
// ============================================================================

// Register new user
router.post('/register', register);

// Login user
router.post('/login', login);

// Refresh access token
router.post('/refresh-token', refreshToken);

// ============================================================================
// PROTECTED ROUTES (Require authentication)
// ============================================================================

// Logout user
router.post('/logout', authMiddleware, logout);

// Get user profile
router.get('/profile', authMiddleware, getProfile);

// Update user profile
router.put('/profile', authMiddleware, updateProfile);

// Change password
router.post('/change-password', authMiddleware, changePasswordHandler);

// Verify email
router.post('/verify-email', authMiddleware, verifyEmailHandler);

// Verify phone
router.post('/verify-phone', authMiddleware, verifyPhoneHandler);

export default router;
