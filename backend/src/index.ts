import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ success: true, message: 'Server is running' });
});

// Register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, firstName, lastName } = req.body;

    // Validation
    if (!email || !password || !firstName || !lastName) {
      return res.status(400).json({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'All fields required' }
      });
    }

    // For now, just return success (we'll connect to DB next)
    res.status(201).json({
      success: true,
      data: { id: 'user_123', email, firstName, lastName, role: 'MOTHER' },
      message: 'User registered successfully'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: { code: 'ERROR', message: error.message }
    });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Email and password required' }
      });
    }

    // For now, just return success
    res.json({
      success: true,
      data: {
        user: { id: 'user_123', email, firstName: 'Test', lastName: 'User', role: 'MOTHER' },
        accessToken: 'fake_token_123',
        refreshToken: 'fake_refresh_123'
      },
      message: 'Login successful'
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: { code: 'ERROR', message: error.message }
    });
  }
});

// 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: { code: 'NOT_FOUND', message: 'Route not found' }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
✅ Backend Server Started
Server: http://localhost:${PORT}
Routes:
- GET  /health
- POST /api/auth/register
- POST /api/auth/login
  `);
});
