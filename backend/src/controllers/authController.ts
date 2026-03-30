import { Request, Response } from 'express';
import { z } from 'zod';
import {
  registerUser,
  loginUser,
  getUserById,
  updateUserProfile,
  changePassword,
  verifyEmail,
  verifyPhone,
} from '../services/authService';
import { verifyRefreshToken, generateAccessToken } from '../utils/auth';

// ============================================================================
// VALIDATION SCHEMAS
// ============================================================================

const registerSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  phone: z.string().optional(),
  role: z.enum(['MOTHER', 'HEALTH_WORKER']).optional(),
});

const loginSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(1, 'Password is required'),
});

const updateProfileSchema = z.object({
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  phone: z.string().optional(),
  photoUrl: z.string().optional(),
});

const changePasswordSchema = z.object({
  oldPassword: z.string().min(1, 'Old password is required'),
  newPassword: z.string().min(6, 'New password must be at least 6 characters'),
});

// ============================================================================
// REGISTER
// ============================================================================

export async function register(req: Request, res: Response) {
  try {
    // Validate request body
    const validatedData = registerSchema.parse(req.body);

    // Register user
    const user = await registerUser(validatedData);

    res.status(201).json({
      success: true,
      data: user,
      message: 'User registered successfully',
    });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Validation failed',
          details: error.errors,
        },
      });
    }

    const statusCode = error.statusCode || 500;
    res.status(statusCode).json({
      success: false,
      error: {
        code: error.code || 'REGISTRATION_ERROR',
        message: error.message || 'Registration failed',
      },
    });
  }
}

// ============================================================================
// LOGIN
// ============================================================================

export async function login(req: Request, res: Response) {
  try {
    // Validate request body
    const validatedData = loginSchema.parse(req.body);

    // Login user
    const result = await loginUser(validatedData.email, validatedData.password);

    res.json({
      success: true,
      data: result,
      message: 'Login successful',
    });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Validation failed',
          details: error.errors,
        },
      });
    }

    const statusCode = error.statusCode || 500;
    res.status(statusCode).json({
      success: false,
      error: {
        code: error.code || 'LOGIN_ERROR',
        message: error.message || 'Login failed',
      },
    });
  }
}

// ============================================================================
// LOGOUT
// ============================================================================

export async function logout(req: Request, res: Response) {
  try {
    // In a real app, you might invalidate the token in a blacklist
    // For now, just return success
    res.json({
      success: true,
      message: 'Logout successful',
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: {
        code: 'LOGOUT_ERROR',
        message: 'Logout failed',
      },
    });
  }
}

// ============================================================================
// REFRESH TOKEN
// ============================================================================

export async function refreshToken(req: Request, res: Response) {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'MISSING_TOKEN',
          message: 'Refresh token is required',
        },
      });
    }

    // Verify refresh token
    const payload = verifyRefreshToken(refreshToken);

    if (!payload) {
      return res.status(401).json({
        success: false,
        error: {
          code: 'INVALID_TOKEN',
          message: 'Invalid or expired refresh token',
        },
      });
    }

    // Generate new access token
    const newAccessToken = generateAccessToken(payload);

    res.json({
      success: true,
      data: {
        accessToken: newAccessToken,
      },
      message: 'Token refreshed successfully',
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: {
        code: 'TOKEN_ERROR',
        message: 'Token refresh failed',
      },
    });
  }
}

// ============================================================================
// GET PROFILE
// ============================================================================

export async function getProfile(req: Request, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: {
          code: 'UNAUTHORIZED',
          message: 'User not authenticated',
        },
      });
    }

    const user = await getUserById(req.user.id);

    res.json({
      success: true,
      data: user,
      message: 'Profile retrieved successfully',
    });
  } catch (error: any) {
    const statusCode = error.statusCode || 500;
    res.status(statusCode).json({
      success: false,
      error: {
        code: error.code || 'PROFILE_ERROR',
        message: error.message || 'Failed to retrieve profile',
      },
    });
  }
}

// ============================================================================
// UPDATE PROFILE
// ============================================================================

export async function updateProfile(req: Request, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: {
          code: 'UNAUTHORIZED',
          message: 'User not authenticated',
        },
      });
    }

    // Validate request body
    const validatedData = updateProfileSchema.parse(req.body);

    // Update profile
    const user = await updateUserProfile(req.user.id, validatedData);

    res.json({
      success: true,
      data: user,
      message: 'Profile updated successfully',
    });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Validation failed',
          details: error.errors,
        },
      });
    }

    const statusCode = error.statusCode || 500;
    res.status(statusCode).json({
      success: false,
      error: {
        code: error.code || 'UPDATE_ERROR',
        message: error.message || 'Failed to update profile',
      },
    });
  }
}

// ============================================================================
// CHANGE PASSWORD
// ============================================================================

export async function changePasswordHandler(req: Request, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: {
          code: 'UNAUTHORIZED',
          message: 'User not authenticated',
        },
      });
    }

    // Validate request body
    const validatedData = changePasswordSchema.parse(req.body);

    // Change password
    const result = await changePassword(req.user.id, validatedData.oldPassword, validatedData.newPassword);

    res.json({
      success: true,
      data: result,
      message: 'Password changed successfully',
    });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Validation failed',
          details: error.errors,
        },
      });
    }

    const statusCode = error.statusCode || 500;
    res.status(statusCode).json({
      success: false,
      error: {
        code: error.code || 'PASSWORD_ERROR',
        message: error.message || 'Failed to change password',
      },
    });
  }
}

// ============================================================================
// VERIFY EMAIL
// ============================================================================

export async function verifyEmailHandler(req: Request, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: {
          code: 'UNAUTHORIZED',
          message: 'User not authenticated',
        },
      });
    }

    const result = await verifyEmail(req.user.id);

    res.json({
      success: true,
      data: result,
      message: 'Email verified successfully',
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: {
        code: 'VERIFICATION_ERROR',
        message: 'Email verification failed',
      },
    });
  }
}

// ============================================================================
// VERIFY PHONE
// ============================================================================

export async function verifyPhoneHandler(req: Request, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: {
          code: 'UNAUTHORIZED',
          message: 'User not authenticated',
        },
      });
    }

    const result = await verifyPhone(req.user.id);

    res.json({
      success: true,
      data: result,
      message: 'Phone verified successfully',
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: {
        code: 'VERIFICATION_ERROR',
        message: 'Phone verification failed',
      },
    });
  }
}
