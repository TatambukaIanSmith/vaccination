# VaxApp Uganda - Backend Setup Guide

## ✅ Phase 1: Express Server Setup - COMPLETE

You now have a fully functional Express.js backend with authentication!

---

## 📦 What's Been Created

### 1. **Express Server** (`backend/src/index.ts`)
- ✅ Express.js application
- ✅ Security middleware (Helmet, CORS)
- ✅ Rate limiting
- ✅ Error handling
- ✅ Health check endpoint

### 2. **Database Connection** (`backend/src/config/database.ts`)
- ✅ MySQL connection pool
- ✅ Query execution functions
- ✅ Connection testing

### 3. **Authentication System**
- ✅ User registration
- ✅ User login with JWT
- ✅ Password hashing (bcryptjs)
- ✅ Token generation & verification
- ✅ Profile management
- ✅ Password change
- ✅ Account deletion

### 4. **Middleware** (`backend/src/middleware/auth.ts`)
- ✅ JWT authentication
- ✅ Role-based authorization
- ✅ CORS handling
- ✅ Error handling

### 5. **API Routes** (`backend/src/routes/authRoutes.ts`)
- ✅ POST `/api/v1/auth/register` - Register new user
- ✅ POST `/api/v1/auth/login` - Login user
- ✅ GET `/api/v1/auth/profile` - Get user profile
- ✅ PUT `/api/v1/auth/profile` - Update profile
- ✅ POST `/api/v1/auth/change-password` - Change password
- ✅ DELETE `/api/v1/auth/account` - Delete account

---

## 🚀 Getting Started

### Step 1: Install Dependencies
```bash
cd backend
npm install
```

### Step 2: Configure Environment
```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
PORT=3000
NODE_ENV=development

# MySQL (XAMPP)
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=vaxapp_uganda

# JWT (Change these in production!)
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRY=7d
JWT_REFRESH_SECRET=your_super_secret_refresh_key_change_this_in_production
JWT_REFRESH_EXPIRY=30d

# Frontend
FRONTEND_URL=http://localhost:5173
API_URL=http://localhost:3000
```

### Step 3: Start Server
```bash
npm run dev
```

You should see:
```
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║         🎉 VaxApp Uganda Backend Server Started 🎉        ║
║                                                            ║
║  Server: http://localhost:3000                            ║
║  Environment: development                                 ║
║  Database: vaxapp_uganda                                  ║
║                                                            ║
║  Health Check: http://localhost:3000/health              ║
║  API Docs: http://localhost:3000/api/v1                  ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
```

---

## 🧪 Test the API

### 1. Health Check
```bash
curl http://localhost:3000/health
```

### 2. Register New User
```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "firstName": "Test",
    "lastName": "User",
    "phone": "+256700000000",
    "role": "MOTHER"
  }'
```

### 3. Login
```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "grace@example.com",
    "password": "password123"
  }'
```

Copy the `accessToken` from response.

### 4. Get Profile (with token)
```bash
curl http://localhost:3000/api/v1/auth/profile \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN_HERE"
```

---

## 📁 File Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.ts              # MySQL connection
│   ├── controllers/
│   │   └── authController.ts        # Request handlers
│   ├── middleware/
│   │   └── auth.ts                  # Auth & CORS
│   ├── routes/
│   │   └── authRoutes.ts            # Auth endpoints
│   ├── services/
│   │   └── authService.ts           # Business logic
│   ├── utils/
│   │   └── auth.ts                  # JWT & password
│   └── index.ts                     # Express server
├── .env.example                     # Environment template
├── .env.local                       # Local config (git-ignored)
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🔐 Test Credentials

Pre-seeded in database:

**Mother Account:**
- Email: `grace@example.com`
- Password: `password123`

**Health Worker Account:**
- Email: `nurse@example.com`
- Password: `password123`

---

## 📝 Available Commands

```bash
# Development (auto-reload)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Format code
npm run format
```

---

## ✨ Features Implemented

### Authentication
- ✅ User registration with validation
- ✅ Secure login with JWT tokens
- ✅ Password hashing with bcryptjs
- ✅ Token refresh mechanism
- ✅ Profile management
- ✅ Password change
- ✅ Account deletion (soft delete)

### Security
- ✅ CORS protection
- ✅ Helmet security headers
- ✅ Rate limiting (100 requests per 15 min)
- ✅ Input validation with Zod
- ✅ SQL injection prevention
- ✅ Password hashing

### API
- ✅ RESTful endpoints
- ✅ Consistent response format
- ✅ Error handling
- ✅ Request validation
- ✅ Authentication middleware

---

## 🔄 Next Steps: Phase 2

Ready to build more endpoints? Here's what's next:

### Phase 2: Core APIs
1. **Mother/Child Management**
   - Create child profile
   - Update child info
   - Get child details
   - List children

2. **Vaccination Records**
   - Record vaccination
   - Get vaccination history
   - Update dose status
   - Track overdue doses

3. **Notifications**
   - Create notification
   - Get notifications
   - Mark as read
   - Delete notification

4. **Hospitals**
   - List hospitals
   - Get hospital details
   - Find nearby hospitals
   - Add hospital review

---

## 🐛 Troubleshooting

### Server won't start
```
Error: connect ECONNREFUSED 127.0.0.1:3306
```
**Solution:** Ensure MySQL is running in XAMPP

### Port already in use
```
Error: listen EADDRINUSE :::3000
```
**Solution:** Change PORT in `.env.local` or kill process using port 3000

### Database connection error
```
Error: Access denied for user 'root'@'localhost'
```
**Solution:** Check DB credentials in `.env.local`

### JWT errors
```
Invalid or expired token
```
**Solution:** 
- Ensure JWT_SECRET is set
- Check token format: `Bearer <token>`
- Verify token hasn't expired

---

## 📚 Documentation

- **Backend README:** `backend/README.md`
- **Database Schema:** `DATABASE_SCHEMA.md`
- **API Analysis:** `BACKEND_ANALYSIS.md`
- **Database Setup:** `DATABASE_SETUP.md`

---

## 🎯 Summary

✅ **Phase 1 Complete!**

You now have:
- Express.js server running
- MySQL database connected
- Authentication system working
- 6 auth endpoints ready
- Security middleware in place
- Error handling configured

**Ready for Phase 2?** Let's build the remaining endpoints! 🚀

---

## 💡 Tips

1. **Always use `.env.local`** - Never commit secrets to git
2. **Test with Postman/Insomnia** - Easier than curl
3. **Check console logs** - Helpful for debugging
4. **Use Bearer tokens** - Format: `Authorization: Bearer <token>`
5. **Keep JWT_SECRET safe** - Change in production!

---

**Happy coding! 🎉**
