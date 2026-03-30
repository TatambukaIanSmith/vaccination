import { queryOne, queryAll } from '../config/database';
import { hashPassword, comparePassword, generateAccessToken, generateRefreshToken, generateId, TokenPayload } from '../utils/auth';

// ============================================================================
// USER REGISTRATION
// ============================================================================

export async function registerUser(data: {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role?: string;
}) {
  try {
    // Check if user already exists
    const existingUser = await queryOne(
      'SELECT id FROM `User` WHERE email = ?',
      [data.email]
    );

    if (existingUser) {
      throw {
        statusCode: 400,
        code: 'USER_EXISTS',
        message: 'User with this email already exists',
      };
    }

    // Hash password
    const hashedPassword = await hashPassword(data.password);

    // Generate user ID
    const userId = generateId('user');

    // Create user
    await queryOne(
      `INSERT INTO \`User\` (id, email, password, firstName, lastName, phone, role, isEmailVerified, isPhoneVerified, createdAt, updatedAt)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
      [
        userId,
        data.email,
        hashedPassword,
        data.firstName,
        data.lastName,
        data.phone || null,
        data.role || 'MOTHER',
        false,
        false,
      ]
    );

    // Return user data (without password)
    return {
      id: userId,
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      phone: data.phone || null,
      role: data.role || 'MOTHER',
    };
  } catch (error: any) {
    throw error;
  }
}

// ============================================================================
// USER LOGIN
// ============================================================================

export async function loginUser(email: string, password: string) {
  try {
    // Find user by email
    const user = await queryOne(
      'SELECT id, email, password, firstName, lastName, role FROM `User` WHERE email = ? AND deletedAt IS NULL',
      [email]
    );

    if (!user) {
      throw {
        statusCode: 401,
        code: 'INVALID_CREDENTIALS',
        message: 'Invalid email or password',
      };
    }

    // Compare passwords
    const isPasswordValid = await comparePassword(password, user.password);

    if (!isPasswordValid) {
      throw {
        statusCode: 401,
        code: 'INVALID_CREDENTIALS',
        message: 'Invalid email or password',
      };
    }

    // Update last login
    await queryOne(
      'UPDATE `User` SET lastLogin = NOW() WHERE id = ?',
      [user.id]
    );

    // Generate tokens
    const tokenPayload: TokenPayload = {
      id: user.id,
      email: user.email,
      role: user.role,
    };

    const accessToken = generateAccessToken(tokenPayload);
    const refreshToken = generateRefreshToken(tokenPayload);

    return {
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
      },
      accessToken,
      refreshToken,
    };
  } catch (error: any) {
    throw error;
  }
}

// ============================================================================
// GET USER BY ID
// ============================================================================

export async function getUserById(userId: string) {
  try {
    const user = await queryOne(
      'SELECT id, email, firstName, lastName, phone, photoUrl, role, isEmailVerified, isPhoneVerified, lastLogin, createdAt FROM `User` WHERE id = ? AND deletedAt IS NULL',
      [userId]
    );

    if (!user) {
      throw {
        statusCode: 404,
        code: 'USER_NOT_FOUND',
        message: 'User not found',
      };
    }

    return user;
  } catch (error: any) {
    throw error;
  }
}

// ============================================================================
// UPDATE USER PROFILE
// ============================================================================

export async function updateUserProfile(userId: string, data: {
  firstName?: string;
  lastName?: string;
  phone?: string;
  photoUrl?: string;
}) {
  try {
    const updates: string[] = [];
    const values: any[] = [];

    if (data.firstName) {
      updates.push('firstName = ?');
      values.push(data.firstName);
    }
    if (data.lastName) {
      updates.push('lastName = ?');
      values.push(data.lastName);
    }
    if (data.phone) {
      updates.push('phone = ?');
      values.push(data.phone);
    }
    if (data.photoUrl) {
      updates.push('photoUrl = ?');
      values.push(data.photoUrl);
    }

    if (updates.length === 0) {
      throw {
        statusCode: 400,
        code: 'NO_UPDATES',
        message: 'No fields to update',
      };
    }

    updates.push('updatedAt = NOW()');
    values.push(userId);

    await queryOne(
      `UPDATE \`User\` SET ${updates.join(', ')} WHERE id = ?`,
      values
    );

    return await getUserById(userId);
  } catch (error: any) {
    throw error;
  }
}

// ============================================================================
// CHANGE PASSWORD
// ============================================================================

export async function changePassword(userId: string, oldPassword: string, newPassword: string) {
  try {
    // Get user
    const user = await queryOne(
      'SELECT password FROM `User` WHERE id = ?',
      [userId]
    );

    if (!user) {
      throw {
        statusCode: 404,
        code: 'USER_NOT_FOUND',
        message: 'User not found',
      };
    }

    // Verify old password
    const isPasswordValid = await comparePassword(oldPassword, user.password);

    if (!isPasswordValid) {
      throw {
        statusCode: 401,
        code: 'INVALID_PASSWORD',
        message: 'Current password is incorrect',
      };
    }

    // Hash new password
    const hashedPassword = await hashPassword(newPassword);

    // Update password
    await queryOne(
      'UPDATE `User` SET password = ?, updatedAt = NOW() WHERE id = ?',
      [hashedPassword, userId]
    );

    return {
      success: true,
      message: 'Password changed successfully',
    };
  } catch (error: any) {
    throw error;
  }
}

// ============================================================================
// VERIFY EMAIL
// ============================================================================

export async function verifyEmail(userId: string) {
  try {
    await queryOne(
      'UPDATE `User` SET isEmailVerified = TRUE, updatedAt = NOW() WHERE id = ?',
      [userId]
    );

    return {
      success: true,
      message: 'Email verified successfully',
    };
  } catch (error: any) {
    throw error;
  }
}

// ============================================================================
// VERIFY PHONE
// ============================================================================

export async function verifyPhone(userId: string) {
  try {
    await queryOne(
      'UPDATE `User` SET isPhoneVerified = TRUE, updatedAt = NOW() WHERE id = ?',
      [userId]
    );

    return {
      success: true,
      message: 'Phone verified successfully',
    };
  } catch (error: any) {
    throw error;
  }
}
