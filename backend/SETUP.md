# VaxApp Uganda Backend - Setup Guide

## 🚀 Quick Start

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env.local
```

Edit `.env.local` with your XAMPP MySQL credentials:
```env
PORT=3000
NODE_ENV=development

# Database (XAMPP MySQL)
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=vaxapp_uganda

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRY=7d
JWT_REFRESH_SECRET=your_super_secret_refresh_key_change_this_in_production
JWT_REFRESH_EXPIRY=30d

# Frontend URL
FRONTEND_URL=http://localhost:5173

# API URL
API_URL=http://localhost:3000
```

### 3. Start Development Server
```bash
npm run dev
```

Expected output:
```
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║         🎉 VaxApp Uganda Backend Server Started 🎉        ║
║                                                            ║
║  Server: http://localhost:3000                             ║
║  Environment: development                                  ║
║  Database: vaxapp_uganda                                   ║
║                                                            ║
║  Available Routes:                                         ║
║  - GET  /health                                            ║
║  - POST /api/auth/register                                 ║
║  - POST /api/auth/login                                    ║
║  - POST /api/auth/logout                                   ║
║  - POST /api/auth/refresh-token                            ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
```

---

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.ts          # MySQL connection & queries
│   ├── controllers/
│   │   └── authController.ts    # Auth request handlers
│   ├── middleware/
│   │   └── auth.ts              # Auth, CORS, error handling
│   ├── routes/
│   │   └── auth.ts              # Auth endpoints
│   ├── services/
│   │   └── authService.ts       # Auth business logic
│   ├── utils/
│   │   └── auth.ts              # JWT, password hashing
│   └── index.ts                 # Express server
├── .env.example                 # Environment template
├── package.json
├── tsconfig.json
└── SETUP.md                     # This file
```

---

## 🔐 Authentication Endpoints

### 1. Register User
**POST** `/api/auth/register`

Request:
```json
{
  "email": "grace@example.com",
  "password": "password123",
  "firstName": "Grace",
  "lastName": "Nakiyingi",
  "phone": "+256700123456",
  "role": "MOTHER"
}
```

Response:
```json
{
  "success": true,
  "data": {
    "id": "user_abc123",
    "email": "grace@example.com",
    "firstName": "Grace",
    "lastName": "Nakiyingi",
    "phone": "+256700123456",
    "role": "MOTHER"
  },
  "message": "User registered successfully"
}
```

### 2. Login User
**POST** `/api/auth/login`

Request:
```json
{
  "email": "grace@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_abc123",
      "email": "grace@example.com",
      "firstName": "Grace",
      "lastName": "Nakiyingi",
      "role": "MOTHER"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "message": "Login successful"
}
```

### 3. Get Profile
**GET** `/api/auth/profile`

Headers:
```
Authorization: Bearer <accessToken>
```

Response:
```json
{
  "success": true,
  "data": {
    "id": "user_abc123",
    "email": "grace@example.com",
    "firstName": "Grace",
    "lastName": "Nakiyingi",
    "phone": "+256700123456",
    "role": "MOTHER",
    "isEmailVerified": true,
    "isPhoneVerified": true,
    "lastLogin": "2024-03-04T10:30:00Z"
  },
  "message": "Profile retrieved successfully"
}
```

### 4. Update Profile
**PUT** `/api/auth/profile`

Headers:
```
Authorization: Bearer <accessToken>
```

Request:
```json
{
  "firstName": "Grace",
  "lastName": "Nakiyingi",
  "phone": "+256700123456",
  "photoUrl": "https://..."
}
```

### 5. Change Password
**POST** `/api/auth/change-password`

Headers:
```
Authorization: Bearer <accessToken>
```

Request:
```json
{
  "oldPassword": "password123",
  "newPassword": "newpassword456"
}
```

### 6. Refresh Token
**POST** `/api/auth/refresh-token`

Request:
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

Response:
```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "message": "Token refreshed successfully"
}
```

### 7. Logout
**POST** `/api/auth/logout`

Headers:
```
Authorization: Bearer <accessToken>
```

### 8. Verify Email
**POST** `/api/auth/verify-email`

Headers:
```
Authorization: Bearer <accessToken>
```

### 9. Verify Phone
**POST** `/api/auth/verify-phone`

Headers:
```
Authorization: Bearer <accessToken>
```

---

## 🧪 Testing with Postman

### 1. Create Collection
- Name: VaxApp Uganda API
- Base URL: `http://localhost:3000`

### 2. Add Requests

**Register**
- Method: POST
- URL: `{{base_url}}/api/auth/register`
- Body (JSON):
```json
{
  "email": "test@example.com",
  "password": "password123",
  "firstName": "Test",
  "lastName": "User",
  "phone": "+256700000000",
  "role": "MOTHER"
}
```

**Login**
- Method: POST
- URL: `{{base_url}}/api/auth/login`
- Body (JSON):
```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

**Get Profile**
- Method: GET
- URL: `{{base_url}}/api/auth/profile`
- Headers:
  - Key: `Authorization`
  - Value: `Bearer {{accessToken}}`

---

## 🛠️ Available Commands

```bash
# Development (with auto-reload)
npm run dev

# Build for production
npm build

# Start production server
npm start

# Lint code
npm run lint

# Format code
npm run format
```

---

## 📊 Database Connection

The backend connects to MySQL using `mysql2/promise`:

```typescript
// Connection pool configuration
- Host: localhost
- Port: 3306
- User: root
- Password: (empty by default in XAMPP)
- Database: vaxapp_uganda
- Connection limit: 10
```

---

## 🔒 Security Features

✅ **Implemented:**
- Password hashing with bcryptjs
- JWT token authentication
- CORS protection
- Helmet security headers
- Rate limiting (100 requests per 15 minutes)
- Input validation with Zod
- Error handling middleware

⏳ **To Implement:**
- Token blacklist for logout
- Email verification
- Phone verification
- Two-factor authentication
- API key authentication

---

## 🐛 Troubleshooting

### Database Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:3306
```

**Solution:**
1. Start XAMPP MySQL service
2. Verify DB credentials in `.env.local`
3. Check database `vaxapp_uganda` exists

### Port Already in Use
```
Error: listen EADDRINUSE :::3000
```

**Solution:**
```bash
# Change PORT in .env.local
PORT=3001
```

### JWT Secret Not Set
```
Error: JWT_SECRET is not defined
```

**Solution:**
```bash
# Add to .env.local
JWT_SECRET=your_secret_key_here
```

---

## 📝 Next Steps

### Phase 2: Core APIs
1. Create Mother/Child management endpoints
2. Create Vaccination record endpoints
3. Create Hospital locator endpoints
4. Create Community forum endpoints

### Phase 3: Advanced Features
1. Add file upload for photos
2. Add email notifications
3. Add SMS notifications
4. Add real-time updates with WebSocket

### Phase 4: Integration
1. Connect React frontend to API
2. Replace mock data with API calls
3. Test end-to-end workflows

---

## 📚 Resources

- Express.js: https://expressjs.com/
- TypeScript: https://www.typescriptlang.org/
- JWT: https://jwt.io/
- MySQL: https://www.mysql.com/
- Zod: https://zod.dev/

---

## 🎉 You're All Set!

Your backend is ready for development. Start with:
```bash
npm run dev
```

Then test the endpoints using Postman or curl.

Happy coding! 🚀
