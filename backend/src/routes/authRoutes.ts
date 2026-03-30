import { Router } from 'express';
import * as authController from '../controllers/authController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

// ============================================================================
// PUBLIC ROUTES
// ============================================================================

// Register new user
router.post('/register', authController.register);

// Login user
router.post('/login', authController.login);

// ============================================================================
// PROTECTED ROUTES (Require Authentication)
// ============================================================================

// Get user profile
router.get('/profile', authMiddleware, authController.getProfile);

// Update user profile
router.put('/profile', authMiddleware, authController.updateProfile);

// Change password
router.post('/change-password', authMiddleware, authController.changePassword);

// Delete account
router.delete('/account', authMiddleware, authController.deleteAccount);

export default router;
