# VaxApp Uganda - Database Setup Guide

## Overview
This guide walks you through setting up the PostgreSQL database for VaxApp Uganda using Prisma ORM.

---

## Prerequisites

- **Node.js** 18+ installed
- **PostgreSQL** 12+ installed and running
- **npm** or **yarn** package manager

### Install PostgreSQL

**Windows:**
```bash
# Using Chocolatey
choco install postgresql

# Or download from: https://www.postgresql.org/download/windows/
```

**macOS:**
```bash
# Using Homebrew
brew install postgresql@15
brew services start postgresql@15
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get update
sudo apt-get install postgresql postgresql-contrib
sudo systemctl start postgresql
```

---

## Step 1: Install Dependencies

```bash
npm install
# or
yarn install
```

This will install Prisma and all required dependencies.

---

## Step 2: Create PostgreSQL Database

### Option A: Using psql (Command Line)

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE vaxapp_uganda;

# Create user (optional, for security)
CREATE USER vaxapp_user WITH PASSWORD 'secure_password_here';

# Grant privileges
GRANT ALL PRIVILEGES ON DATABASE vaxapp_uganda TO vaxapp_user;

# Exit psql
\q
```

### Option B: Using pgAdmin (GUI)

1. Open pgAdmin
2. Right-click on "Databases" → "Create" → "Database"
3. Name: `vaxapp_uganda`
4. Click "Save"

---

## Step 3: Configure Environment Variables

1. Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

2. Update `.env.local` with your database credentials:
```env
DATABASE_URL="postgresql://vaxapp_user:secure_password_here@localhost:5432/vaxapp_uganda"
```

**Format:** `postgresql://[user]:[password]@[host]:[port]/[database]`

---

## Step 4: Run Prisma Migrations

Initialize Prisma and create database schema:

```bash
# Generate Prisma Client
npx prisma generate

# Create migration
npx prisma migrate dev --name init

# This will:
# 1. Create all tables based on schema.prisma
# 2. Generate Prisma Client
# 3. Run seed.ts to populate initial data
```

---

## Step 5: Seed the Database

The seed script automatically runs during migration, but you can run it manually:

```bash
npx prisma db seed
```

This populates:
- ✅ 12 vaccines with Uganda MOH schedule
- ✅ 5 achievements/milestones
- ✅ 10 hospitals across Uganda
- ✅ 2 test users (mother + health worker)

---

## Step 6: Verify Setup

### Check Database Connection

```bash
npx prisma db execute --stdin < /dev/null
```

### View Database in Prisma Studio

```bash
npx prisma studio
```

This opens a web UI at `http://localhost:5555` where you can:
- View all tables
- Browse records
- Create/edit/delete data
- Run queries

---

## Database Schema Overview

### Core Tables

| Table | Purpose |
|-------|---------|
| `User` | Authentication & user profiles |
| `Mother` | Guardian/mother information |
| `Child` | Child health records |
| `Vaccine` | Vaccine catalog |
| `VaccineSchedule` | Age-based vaccination schedule |
| `VaccinationRecord` | Dose administration history |
| `SymptomLog` | Post-vaccination symptoms |
| `Achievement` | Milestone definitions |
| `ChildAchievement` | Unlocked milestones per child |
| `Hospital` | Healthcare facilities |
| `HospitalReview` | User ratings/reviews |
| `HealthWorker` | Healthcare provider profiles |
| `CommunityPost` | Forum posts |
| `CommunityComment` | Post comments |
| `CommunityLike` | Post likes |
| `Notification` | User notifications |
| `NotificationPreference` | User notification settings |
| `AuditLog` | Activity logging |

---

## Test Data

### Test Users Created

**Mother Account:**
- Email: `grace@example.com`
- Password: `password123`
- Name: Grace Nakiyingi
- Region: Central Uganda

**Health Worker Account:**
- Email: `nurse@example.com`
- Password: `password123`
- Name: Joy Namara
- Hospital: Mulago National Referral Hospital

---

## Common Commands

### View Database Schema
```bash
npx prisma db pull
```

### Create New Migration
```bash
npx prisma migrate dev --name add_new_field
```

### Reset Database (⚠️ Deletes all data)
```bash
npx prisma migrate reset
```

### Generate Prisma Client
```bash
npx prisma generate
```

### Format Schema
```bash
npx prisma format
```

---

## Troubleshooting

### Connection Refused
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```
**Solution:** Ensure PostgreSQL is running
```bash
# macOS
brew services start postgresql@15

# Linux
sudo systemctl start postgresql

# Windows
# Start PostgreSQL service from Services app
```

### Database Already Exists
```
Error: database "vaxapp_uganda" already exists
```
**Solution:** Drop and recreate
```bash
npx prisma migrate reset
```

### Wrong Credentials
```
Error: role "vaxapp_user" does not exist
```
**Solution:** Check DATABASE_URL in .env.local matches your PostgreSQL setup

### Port Already in Use
```
Error: listen EADDRINUSE :::5432
```
**Solution:** Change PostgreSQL port or stop other services using port 5432

---

## Backup & Restore

### Backup Database
```bash
pg_dump -U vaxapp_user vaxapp_uganda > backup.sql
```

### Restore Database
```bash
psql -U vaxapp_user vaxapp_uganda < backup.sql
```

---

## Performance Optimization

### Create Indexes
Indexes are already defined in schema.prisma. They're created automatically during migration.

### Monitor Queries
```bash
# Enable query logging in PostgreSQL
ALTER SYSTEM SET log_statement = 'all';
SELECT pg_reload_conf();
```

---

## Security Best Practices

1. **Change Default Password**
   ```bash
   ALTER USER vaxapp_user WITH PASSWORD 'new_secure_password';
   ```

2. **Restrict Connections**
   - Only allow localhost in development
   - Use SSL in production

3. **Environment Variables**
   - Never commit `.env.local` to git
   - Use `.env.example` as template

4. **Database Backups**
   - Schedule regular backups
   - Test restore procedures

---

## Next Steps

1. ✅ Database is ready
2. 📝 Create API endpoints (see BACKEND_ANALYSIS.md)
3. 🔐 Implement authentication
4. 🚀 Deploy to production

---

## Support

For issues or questions:
- Check Prisma docs: https://www.prisma.io/docs/
- PostgreSQL docs: https://www.postgresql.org/docs/
- Create an issue in the repository
