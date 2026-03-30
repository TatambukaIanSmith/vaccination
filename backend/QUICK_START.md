# Backend Quick Start

## 🚀 Get Running in 2 Minutes

### Step 1: Install & Setup
```bash
cd backend
npm install
cp .env.example .env.local
```

### Step 2: Start Server
```bash
npm run dev
```

### Step 3: Test It
```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "firstName": "Test",
    "lastName": "User"
  }'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

---

## 📋 Available Endpoints

### Auth (Public)
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `POST /api/auth/refresh-token` - Get new token

### Auth (Protected)
- `GET /api/auth/profile` - Get profile
- `PUT /api/auth/profile` - Update profile
- `POST /api/auth/change-password` - Change password
- `POST /api/auth/logout` - Logout

### Health
- `GET /health` - Server status

---

## 🔑 Using Tokens

After login, you get:
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

Use accessToken in headers:
```bash
curl -H "Authorization: Bearer <accessToken>" \
  http://localhost:3000/api/auth/profile
```

---

## 📁 Key Files

- `src/index.ts` - Express server
- `src/routes/auth.ts` - Auth routes
- `src/controllers/authController.ts` - Request handlers
- `src/services/authService.ts` - Business logic
- `src/config/database.ts` - MySQL connection

---

## 🛠️ Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Run production build
npm run lint     # Check code
npm run format   # Format code
```

---

## ⚙️ Configuration

Edit `.env.local`:
```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=vaxapp_uganda
JWT_SECRET=your_secret_key
```

---

## 🐛 Troubleshooting

**Can't connect to database?**
- Start XAMPP MySQL
- Check `.env.local` credentials
- Verify `vaxapp_uganda` database exists

**Port 3000 in use?**
- Change `PORT` in `.env.local`
- Or kill process: `lsof -ti:3000 | xargs kill -9`

**Modules not found?**
- Run `npm install`
- Delete `node_modules` and reinstall

---

## 📚 Full Documentation

See `SETUP.md` for detailed guide with Postman examples.

---

## ✅ What's Working

- ✅ User registration
- ✅ User login
- ✅ JWT authentication
- ✅ Profile management
- ✅ Password change
- ✅ Input validation
- ✅ Error handling
- ✅ CORS protection

---

## 🎯 Next Phase

Ready to build:
- Mother/Child management
- Vaccination records
- Hospital locator
- Community forum
- Notifications

See `BACKEND_IMPLEMENTATION_STATUS.md` for roadmap.

---

**Server running?** Test it: `curl http://localhost:3000/health`

Happy coding! 🚀
