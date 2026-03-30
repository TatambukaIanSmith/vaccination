# VaxApp Uganda - Backend API

Express.js backend for VaxApp Uganda vaccination tracking system.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MySQL (XAMPP)
- npm or yarn

### Installation

1. **Install dependencies:**
```bash
cd backend
npm install
```

2. **Setup environment:**
```bash
cp .env.example .env.local
```

3. **Configure `.env.local`:**
```env
PORT=3000
NODE_ENV=development

# MySQL (XAMPP)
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

4. **Start development server:**
```bash
npm run dev
```

Server will start at `http://localhost:3000`

---

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.ts          # MySQL connection pool
│   ├── controllers/
│   │   └── authController.ts    # Auth request handlers
│   ├── middleware/
│   │   └── auth.ts              # Authentication & CORS
│   ├── routes/
│   │   └── authRoutes.ts        # Auth endpoints
│   ├── services/
│   │   └── authService.ts       # Business logic
│   ├── utils/
│   │   └── auth.ts              # JWT & password utilities
│   └── index.ts                 # Express server
├── .env.example                 # Environment template
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🔐 Authentication Endpoints

### Register User
```bash
POST /api/v1/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+256700123456",
  "role": "MOTHER"  # or "HEALTH_WORKER"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "user_abc123",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "MOTHER"
  },
  "message": "User registered successfully"
}
```

---

### Login User
```bash
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "grace@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_001",
      "email": "grace@example.com",
      "firstName": "Grace",
      "lastName": "Nakiyingi",
      "role": "MOTHER"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
  },
  "message": "Login successful"
}
```

---

### Get Profile
```bash
GET /api/v1/auth/profile
Authorization: Bearer <accessToken>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "user_001",
    "email": "grace@example.com",
    "firstName": "Grace",
    "lastName": "Nakiyingi",
    "phone": "+256700123456",
    "role": "MOTHER",
    "isEmailVerified": true,
    "isPhoneVerified": true,
    "lastLogin": "2024-03-04T10:30:00Z",
    "createdAt": "2024-03-04T09:00:00Z"
  },
  "message": "Profile retrieved successfully"
}
```

---

### Update Profile
```bash
PUT /api/v1/auth/profile
Authorization: Bearer <accessToken>
Content-Type: application/json

{
  "firstName": "Grace",
  "lastName": "Nakiyingi",
  "phone": "+256700123456",
  "photoUrl": "https://..."
}
```

---

### Change Password
```bash
POST /api/v1/auth/change-password
Authorization: Bearer <accessToken>
Content-Type: application/json

{
  "oldPassword": "password123",
  "newPassword": "newpassword456"
}
```

---

### Delete Account
```bash
DELETE /api/v1/auth/account
Authorization: Bearer <accessToken>
```

---

## 🧪 Testing

### Test Credentials (Pre-seeded)
- **Mother:** grace@example.com / password123
- **Health Worker:** nurse@example.com / password123

### Using Postman/Insomnia

1. **Register:**
   - POST `http://localhost:3000/api/v1/auth/register`
   - Body: JSON with email, password, firstName, lastName

2. **Login:**
   - POST `http://localhost:3000/api/v1/auth/login`
   - Body: JSON with email, password
   - Copy `accessToken` from response

3. **Get Profile:**
   - GET `http://localhost:3000/api/v1/auth/profile`
   - Header: `Authorization: Bearer <accessToken>`

---

## 📝 Available Scripts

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

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 3000 |
| NODE_ENV | Environment | development |
| DB_HOST | MySQL host | localhost |
| DB_PORT | MySQL port | 3306 |
| DB_USER | MySQL user | root |
| DB_PASSWORD | MySQL password | (empty) |
| DB_NAME | Database name | vaxapp_uganda |
| JWT_SECRET | JWT signing key | (required) |
| JWT_EXPIRY | Token expiry | 7d |
| FRONTEND_URL | Frontend URL | http://localhost:5173 |

---

## 🛡️ Security Features

- ✅ Password hashing with bcryptjs
- ✅ JWT authentication
- ✅ CORS protection
- ✅ Helmet security headers
- ✅ Rate limiting
- ✅ Input validation with Zod
- ✅ SQL injection prevention (parameterized queries)

---

## 📚 API Response Format

### Success Response
```json
{
  "success": true,
  "data": { /* response data */ },
  "message": "Operation successful"
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Error description",
    "details": []  // Optional validation details
  }
}
```

---

## 🐛 Troubleshooting

### Database Connection Error
```
❌ Database connection failed
```

**Solution:**
1. Ensure MySQL is running in XAMPP
2. Check DB credentials in `.env.local`
3. Verify database `vaxapp_uganda` exists

### Port Already in Use
```
Error: listen EADDRINUSE :::3000
```

**Solution:**
```bash
# Change PORT in .env.local
PORT=3001
```

### JWT Token Errors
```
Invalid or expired token
```

**Solution:**
1. Ensure JWT_SECRET is set in `.env.local`
2. Check token hasn't expired
3. Verify Authorization header format: `Bearer <token>`

---

## 📖 Next Steps

1. ✅ **Phase 1 Complete:** Express server, authentication, middleware
2. 📝 **Phase 2:** Build remaining API endpoints
   - Child health records
   - Vaccination tracking
   - Hospital locator
   - Community forum
   - Notifications

3. 🔗 **Phase 3:** Connect frontend to API

4. 🚀 **Phase 4:** Deploy to production

---

## 📞 Support

For issues or questions:
- Check `.env.local` configuration
- Review error messages in console
- Check database connection
- Verify MySQL is running

---

## 📄 License

MIT License - See LICENSE file for details

---

**Happy coding! 🚀**
