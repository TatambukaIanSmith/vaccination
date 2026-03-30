# VaxApp Uganda - Database Setup Checklist

## Pre-Setup Requirements

- [ ] Node.js 18+ installed
- [ ] PostgreSQL 12+ installed
- [ ] npm or yarn installed
- [ ] Git configured
- [ ] Text editor/IDE ready

---

## Installation Steps

### Step 1: Install PostgreSQL

**macOS:**
```bash
[ ] brew install postgresql@15
[ ] brew services start postgresql@15
```

**Linux (Ubuntu/Debian):**
```bash
[ ] sudo apt-get update
[ ] sudo apt-get install postgresql postgresql-contrib
[ ] sudo systemctl start postgresql
```

**Windows:**
```bash
[ ] Download from https://www.postgresql.org/download/windows/
[ ] Run installer
[ ] Remember the password for 'postgres' user
```

### Step 2: Create Database

```bash
[ ] psql -U postgres
[ ] CREATE DATABASE vaxapp_uganda;
[ ] \q
```

### Step 3: Clone/Setup Project

```bash
[ ] Clone repository (if not already done)
[ ] cd vaxapp-uganda
[ ] npm install
```

### Step 4: Configure Environment

```bash
[ ] cp .env.example .env.local
[ ] Edit .env.local with your database credentials:
    DATABASE_URL="postgresql://postgres@localhost:5432/vaxapp_uganda"
```

### Step 5: Initialize Prisma

```bash
[ ] npx prisma generate
[ ] npx prisma migrate dev --name init
```

This will:
- Create all database tables
- Generate Prisma Client
- Run seed script
- Populate test data

### Step 6: Verify Setup

```bash
[ ] npx prisma studio
[ ] Open http://localhost:5555
[ ] Check all tables are created
[ ] Verify test data is present
```

---

## Verification Checklist

### Database Connection
```bash
[ ] psql -U postgres -d vaxapp_uganda -c "SELECT 1"
```
Expected: `?column?` = 1

### Prisma Client
```bash
[ ] npx prisma generate
```
Expected: No errors

### Tables Created
```bash
[ ] npx prisma studio
```
Expected: All 18 tables visible

### Test Data
In Prisma Studio, verify:
- [ ] 2 users (grace@example.com, nurse@example.com)
- [ ] 1 mother profile
- [ ] 12 vaccines
- [ ] 10 hospitals
- [ ] 5 achievements

### Test Credentials
- [ ] Mother: grace@example.com / password123
- [ ] Health Worker: nurse@example.com / password123

---

## Common Issues & Solutions

### PostgreSQL Not Running
```bash
[ ] Check status: brew services list
[ ] Start service: brew services start postgresql@15
[ ] Verify: psql -U postgres
```

### Connection Refused
```bash
[ ] Verify DATABASE_URL in .env.local
[ ] Check PostgreSQL is running
[ ] Verify port 5432 is not blocked
```

### Migration Failed
```bash
[ ] Check error message
[ ] Run: npx prisma migrate reset
[ ] Try again: npx prisma migrate dev --name init
```

### Can't See Test Data
```bash
[ ] Run: npx prisma db seed
[ ] Verify in Prisma Studio
```

---

## Post-Setup Tasks

### Development Setup
```bash
[ ] Install backend dependencies: npm install
[ ] Create src/ directory for API code
[ ] Setup Express.js server
[ ] Create API routes
```

### Environment Configuration
```bash
[ ] Set JWT_SECRET in .env.local
[ ] Set API_PORT (default: 3000)
[ ] Set FRONTEND_URL for CORS
[ ] Configure email service (optional)
[ ] Configure SMS service (optional)
```

### Database Optimization
```bash
[ ] Review indexes in schema.prisma
[ ] Test query performance
[ ] Setup connection pooling
[ ] Configure backups
```

### Security Setup
```bash
[ ] Change default PostgreSQL password
[ ] Setup SSL for connections
[ ] Configure CORS properly
[ ] Enable audit logging
[ ] Setup rate limiting
```

---

## Useful Commands Reference

### Database Management
```bash
# View database in UI
npx prisma studio

# Create new migration
npx prisma migrate dev --name migration_name

# Reset database (⚠️ deletes all data)
npx prisma migrate reset

# Seed database
npx prisma db seed

# Check migration status
npx prisma migrate status

# View database schema
npx prisma db pull

# Format schema
npx prisma format
```

### PostgreSQL Commands
```bash
# Connect to database
psql -U postgres -d vaxapp_uganda

# List databases
\l

# List tables
\dt

# Describe table
\d table_name

# Exit
\q

# Backup database
pg_dump -U postgres vaxapp_uganda > backup.sql

# Restore database
psql -U postgres vaxapp_uganda < backup.sql
```

---

## File Checklist

### Created Files
- [ ] `prisma/schema.prisma` - Database schema
- [ ] `prisma/seed.ts` - Seed data script
- [ ] `.env.example` - Environment template
- [ ] `.env.local` - Local environment (git-ignored)
- [ ] `DATABASE_SETUP.md` - Setup guide
- [ ] `DATABASE_SCHEMA.md` - Schema documentation
- [ ] `DATABASE_RELATIONSHIPS.md` - ERD
- [ ] `DATABASE_QUICK_START.md` - Quick start
- [ ] `DATABASE_SUMMARY.md` - Summary
- [ ] `BACKEND_ANALYSIS.md` - Feature requirements
- [ ] `package-backend.json` - Backend dependencies
- [ ] `tsconfig.backend.json` - TypeScript config
- [ ] `SETUP_CHECKLIST.md` - This file

### To Create (Next Phase)
- [ ] `src/index.ts` - Express server
- [ ] `src/config/database.ts` - Database config
- [ ] `src/middleware/auth.ts` - Authentication
- [ ] `src/routes/` - API routes
- [ ] `src/controllers/` - Route handlers
- [ ] `src/services/` - Business logic
- [ ] `src/utils/` - Utilities

---

## Testing Checklist

### Unit Tests
- [ ] Database connection test
- [ ] Seed data verification
- [ ] Schema validation

### Integration Tests
- [ ] User creation
- [ ] Child record creation
- [ ] Vaccination record creation
- [ ] Notification generation

### E2E Tests
- [ ] Complete user flow
- [ ] Vaccination tracking flow
- [ ] Community interaction flow

---

## Deployment Checklist

### Pre-Deployment
- [ ] All tests passing
- [ ] Environment variables configured
- [ ] Database backups working
- [ ] Security audit completed
- [ ] Performance tested

### Deployment
- [ ] Database migrated to production
- [ ] API deployed
- [ ] Frontend updated with API URL
- [ ] SSL certificates installed
- [ ] Monitoring configured

### Post-Deployment
- [ ] Verify all features working
- [ ] Monitor error logs
- [ ] Check performance metrics
- [ ] Backup verification
- [ ] User testing

---

## Documentation Checklist

- [ ] README.md updated
- [ ] API documentation created
- [ ] Database schema documented
- [ ] Setup guide completed
- [ ] Troubleshooting guide created
- [ ] Deployment guide created

---

## Support Resources

### Documentation Files
- `DATABASE_SETUP.md` - Detailed setup instructions
- `DATABASE_SCHEMA.md` - Table and field documentation
- `DATABASE_RELATIONSHIPS.md` - Entity relationships
- `BACKEND_ANALYSIS.md` - Feature requirements
- `DATABASE_QUICK_START.md` - 5-minute setup

### External Resources
- Prisma Docs: https://www.prisma.io/docs/
- PostgreSQL Docs: https://www.postgresql.org/docs/
- Express.js: https://expressjs.com/
- TypeScript: https://www.typescriptlang.org/

### Tools
- Prisma Studio: `npx prisma studio`
- pgAdmin: https://www.pgadmin.org/
- DBeaver: https://dbeaver.io/
- Postman: https://www.postman.com/

---

## Notes

```
Date Started: _______________
Database Created: _______________
First Migration: _______________
Seed Data Loaded: _______________
API Server Started: _______________
Frontend Connected: _______________
Deployed to Production: _______________
```

---

## Sign-Off

- [ ] Database setup complete
- [ ] All tests passing
- [ ] Documentation reviewed
- [ ] Ready for API development

**Setup Completed By:** _______________
**Date:** _______________
**Notes:** _______________

---

## Next Steps

1. ✅ Database setup complete
2. 📝 Start building API endpoints (see BACKEND_ANALYSIS.md)
3. 🔐 Implement authentication
4. 🚀 Connect frontend to API
5. 📊 Add monitoring and logging
6. 🌍 Deploy to production

**Congratulations! Your database is ready for development!** 🎉
