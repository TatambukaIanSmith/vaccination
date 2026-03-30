# VaxApp Uganda - Database Schema Documentation

## Table of Contents
1. [Authentication & Users](#authentication--users)
2. [Mother/Guardian Management](#motherguardian-management)
3. [Child Health Records](#child-health-records)
4. [Vaccination Management](#vaccination-management)
5. [Community & Social](#community--social)
6. [Notifications](#notifications)
7. [Healthcare Facilities](#healthcare-facilities)
8. [Audit & Logging](#audit--logging)

---

## Authentication & Users

### User Table
Stores all user accounts (mothers, health workers, admins).

```sql
CREATE TABLE "User" (
  id            String    PRIMARY KEY
  email         String    UNIQUE NOT NULL
  password      String    NOT NULL (hashed with bcrypt)
  firstName     String    NOT NULL
  lastName      String    NOT NULL
  phone         String?
  photoUrl      String?
  role          UserRole  DEFAULT 'MOTHER'
  isEmailVerified Boolean DEFAULT false
  isPhoneVerified Boolean DEFAULT false
  lastLogin     DateTime?
  createdAt     DateTime  DEFAULT now()
  updatedAt     DateTime  (auto-updated)
  deletedAt     DateTime? (soft delete)
)

Indexes:
- email (UNIQUE)
- role
```

**UserRole Enum:**
- `MOTHER` - Guardian/mother account
- `HEALTH_WORKER` - Healthcare provider
- `ADMIN` - System administrator

**Example:**
```json
{
  "id": "clp1a2b3c4d5e6f7g8h9i0j1k",
  "email": "grace@example.com",
  "firstName": "Grace",
  "lastName": "Nakiyingi",
  "phone": "+256700123456",
  "role": "MOTHER",
  "isEmailVerified": true,
  "isPhoneVerified": true,
  "lastLogin": "2024-03-04T10:30:00Z"
}
```

---

## Mother/Guardian Management

### Mother Table
Stores guardian/mother profile information.

```sql
CREATE TABLE "Mother" (
  id                      String    PRIMARY KEY
  userId                  String    UNIQUE NOT NULL (FK -> User)
  age                     Int       NOT NULL
  residence               String    NOT NULL
  contact                 String    NOT NULL
  region                  String    NOT NULL
  birthHospital           String?
  photoUrl                String?
  emergencyContact        String?
  emergencyContactPhone   String?
  createdAt               DateTime  DEFAULT now()
  updatedAt               DateTime  (auto-updated)
)

Indexes:
- userId (UNIQUE)
- region
```

**Relationships:**
- One-to-One with User
- One-to-Many with Child
- One-to-Many with Notification

**Example:**
```json
{
  "id": "mother_001",
  "userId": "user_001",
  "age": 29,
  "residence": "Wakiso, Kampala",
  "contact": "+256700123456",
  "region": "Central Uganda",
  "birthHospital": "Mulago National Referral Hospital",
  "emergencyContact": "John Nakiyingi",
  "emergencyContactPhone": "+256701234567"
}
```

---

## Child Health Records

### Child Table
Stores child/infant health records.

```sql
CREATE TABLE "Child" (
  id            String    PRIMARY KEY
  motherId      String    NOT NULL (FK -> Mother)
  name          String    NOT NULL
  dateOfBirth   DateTime  NOT NULL
  gender        Gender    NOT NULL
  photoUrl      String?
  bloodType     String?
  weight        Float?    (in kg)
  height        Float?    (in cm)
  createdAt     DateTime  DEFAULT now()
  updatedAt     DateTime  (auto-updated)
)

Indexes:
- motherId
- dateOfBirth
```

**Gender Enum:**
- `MALE`
- `FEMALE`
- `OTHER`

**Relationships:**
- Many-to-One with Mother
- One-to-Many with VaccinationRecord
- One-to-Many with SymptomLog
- One-to-Many with ChildAchievement
- One-to-Many with Notification

**Example:**
```json
{
  "id": "child_001",
  "motherId": "mother_001",
  "name": "Maria Auma",
  "dateOfBirth": "2024-08-15T00:00:00Z",
  "gender": "FEMALE",
  "photoUrl": "https://...",
  "bloodType": "O+",
  "weight": 6.5,
  "height": 65
}
```

---

## Vaccination Management

### Vaccine Table
Master vaccine catalog with WHO/Uganda MOH guidelines.

```sql
CREATE TABLE "Vaccine" (
  id              String    PRIMARY KEY
  name            String    UNIQUE NOT NULL
  prevents        String    NOT NULL
  description     String?
  ageMonthsMin    Int       NOT NULL
  ageMonthsMax    Int?
  doseNumber      Int       NOT NULL
  intervalDays    Int?      (days after previous dose)
  manufacturer    String?
  batchNumber     String?
  expiryDate      DateTime?
  createdAt       DateTime  DEFAULT now()
  updatedAt       DateTime  (auto-updated)
)

Indexes:
- name (UNIQUE)
- ageMonthsMin
```

**Example:**
```json
{
  "id": "vaccine_001",
  "name": "Pentavalent 1",
  "prevents": "DPT, Hepatitis B, Haemophilus influenzae type b",
  "description": "First dose of pentavalent vaccine",
  "ageMonthsMin": 6,
  "ageMonthsMax": 8,
  "doseNumber": 1,
  "intervalDays": null
}
```

### VaccineSchedule Table
Age-based vaccination schedule mapping.

```sql
CREATE TABLE "VaccineSchedule" (
  id                          String    PRIMARY KEY
  vaccineId                   String    NOT NULL (FK -> Vaccine)
  ageMonthsMin                Int       NOT NULL
  ageMonthsMax                Int?
  doseNumber                  Int       NOT NULL
  intervalDaysFromPrevious    Int?
  isOptional                  Boolean   DEFAULT false
  notes                       String?
  createdAt                   DateTime  DEFAULT now()
  updatedAt                   DateTime  (auto-updated)
)

Unique Constraint: (vaccineId, doseNumber)
Indexes:
- vaccineId
```

### VaccinationRecord Table
Tracks each dose administration.

```sql
CREATE TABLE "VaccinationRecord" (
  id              String      PRIMARY KEY
  childId         String      NOT NULL (FK -> Child)
  vaccineId       String      NOT NULL (FK -> Vaccine)
  doseNumber      Int         NOT NULL
  scheduledDate   DateTime    NOT NULL
  administeredDate DateTime?
  status          DoseStatus  DEFAULT 'PENDING'
  healthWorkerId  String?     (FK -> HealthWorker)
  hospitalId      String?     (FK -> Hospital)
  notes           String?
  batchNumber     String?
  createdAt       DateTime    DEFAULT now()
  updatedAt       DateTime    (auto-updated)
)

Unique Constraint: (childId, vaccineId, doseNumber)
Indexes:
- childId
- vaccineId
- status
- scheduledDate
```

**DoseStatus Enum:**
- `PENDING` - Not yet due
- `DUE_SOON` - Due within 2 weeks
- `OVERDUE` - Past scheduled date
- `COMPLETED` - Successfully administered
- `MISSED` - Scheduled but not given
- `CONTRAINDICATED` - Cannot be given (medical reason)

**Example:**
```json
{
  "id": "vax_record_001",
  "childId": "child_001",
  "vaccineId": "vaccine_001",
  "doseNumber": 1,
  "scheduledDate": "2024-09-26T00:00:00Z",
  "administeredDate": null,
  "status": "OVERDUE",
  "healthWorkerId": null,
  "hospitalId": null,
  "notes": "DPT, Hep B, Hib"
}
```

### SymptomLog Table
Post-vaccination symptom tracking.

```sql
CREATE TABLE "SymptomLog" (
  id        String    PRIMARY KEY
  childId   String    NOT NULL (FK -> Child)
  date      DateTime  NOT NULL
  symptom   String    NOT NULL
  severity  Severity  NOT NULL
  notes     String?
  createdAt DateTime  DEFAULT now()
  updatedAt DateTime  (auto-updated)
)

Indexes:
- childId
- date
```

**Severity Enum:**
- `LOW` - Minor symptoms
- `MEDIUM` - Moderate symptoms
- `HIGH` - Severe symptoms

---

## Community & Social

### CommunityPost Table
Forum posts from mothers/guardians.

```sql
CREATE TABLE "CommunityPost" (
  id            String    PRIMARY KEY
  userId        String    NOT NULL (FK -> User)
  content       String    NOT NULL
  likes         Int       DEFAULT 0
  commentCount  Int       DEFAULT 0
  isModerated   Boolean   DEFAULT false
  createdAt     DateTime  DEFAULT now()
  updatedAt     DateTime  (auto-updated)
  deletedAt     DateTime? (soft delete)
)

Indexes:
- userId
- createdAt
```

### CommunityComment Table
Comments on forum posts.

```sql
CREATE TABLE "CommunityComment" (
  id        String    PRIMARY KEY
  postId    String    NOT NULL (FK -> CommunityPost)
  userId    String    NOT NULL (FK -> User)
  content   String    NOT NULL
  likes     Int       DEFAULT 0
  createdAt DateTime  DEFAULT now()
  updatedAt DateTime  (auto-updated)
  deletedAt DateTime? (soft delete)
)

Indexes:
- postId
- userId
```

### CommunityLike Table
Tracks post likes (prevents duplicates).

```sql
CREATE TABLE "CommunityLike" (
  id        String    PRIMARY KEY
  postId    String    NOT NULL (FK -> CommunityPost)
  userId    String    NOT NULL (FK -> User)
  createdAt DateTime  DEFAULT now()
)

Unique Constraint: (postId, userId)
Indexes:
- postId
- userId
```

---

## Notifications

### Notification Table
User notifications (dose reminders, health alerts, etc.).

```sql
CREATE TABLE "Notification" (
  id          String                  PRIMARY KEY
  userId      String                  NOT NULL (FK -> User)
  motherId    String?                 (FK -> Mother)
  childId     String?                 (FK -> Child)
  type        NotificationType        NOT NULL
  title       String                  NOT NULL
  message     String                  NOT NULL
  status      NotificationStatus      DEFAULT 'UNREAD'
  priority    NotificationPriority    DEFAULT 'NORMAL'
  actionUrl   String?
  createdAt   DateTime                DEFAULT now()
  readAt      DateTime?
)

Indexes:
- userId
- status
- createdAt
```

**NotificationType Enum:**
- `DOSE_REMINDER` - Upcoming vaccination reminder
- `DOSE_OVERDUE` - Missed vaccination alert
- `HEALTH_ALERT` - Disease outbreak or health advisory
- `COMMUNITY_REPLY` - Reply to forum post
- `GENERAL` - General information
- `EMERGENCY` - Emergency health alert

**NotificationStatus Enum:**
- `UNREAD` - Not yet read
- `READ` - User has read
- `ARCHIVED` - Archived by user

**NotificationPriority Enum:**
- `LOW` - Can wait
- `NORMAL` - Standard priority
- `HIGH` - Important
- `URGENT` - Immediate attention needed

### NotificationPreference Table
User notification settings.

```sql
CREATE TABLE "NotificationPreference" (
  id                  String    PRIMARY KEY
  userId              String    UNIQUE NOT NULL
  emailNotifications  Boolean   DEFAULT true
  smsNotifications    Boolean   DEFAULT true
  pushNotifications   Boolean   DEFAULT true
  doseReminders       Boolean   DEFAULT true
  healthAlerts        Boolean   DEFAULT true
  communityUpdates    Boolean   DEFAULT false
  createdAt           DateTime  DEFAULT now()
  updatedAt           DateTime  (auto-updated)
)
```

---

## Healthcare Facilities

### Hospital Table
Healthcare facility information.

```sql
CREATE TABLE "Hospital" (
  id            String        PRIMARY KEY
  name          String        NOT NULL
  type          HospitalType  NOT NULL
  location      String        NOT NULL
  latitude      Float         NOT NULL
  longitude     Float         NOT NULL
  contact       String        NOT NULL
  email         String?
  website       String?
  operatingHours String?       (JSON format)
  services      String[]      (Array of services)
  capacity      Int?
  rating        Float?        DEFAULT 0
  reviewCount   Int?          DEFAULT 0
  createdAt     DateTime      DEFAULT now()
  updatedAt     DateTime      (auto-updated)
)

Indexes:
- type
- latitude, longitude (for geospatial queries)
```

**HospitalType Enum:**
- `NATIONAL` - National referral hospital
- `REGIONAL` - Regional referral hospital
- `PRIVATE` - Private hospital
- `HC_IV` - Health Centre IV
- `CLINIC` - Private clinic

**Example:**
```json
{
  "id": "hospital_001",
  "name": "Mulago National Referral Hospital",
  "type": "NATIONAL",
  "location": "Mulago Hill, Kampala",
  "latitude": 0.3382,
  "longitude": 32.5761,
  "contact": "+256 414 554001",
  "email": "info@mulago.go.ug",
  "services": ["Vaccination", "Pediatrics", "Emergency", "Maternity"],
  "rating": 4.5,
  "reviewCount": 128
}
```

### HospitalReview Table
User ratings and reviews for hospitals.

```sql
CREATE TABLE "HospitalReview" (
  id          String    PRIMARY KEY
  hospitalId  String    NOT NULL (FK -> Hospital)
  userId      String    NOT NULL (FK -> User)
  rating      Int       NOT NULL (1-5)
  comment     String?
  createdAt   DateTime  DEFAULT now()
  updatedAt   DateTime  (auto-updated)
)

Unique Constraint: (hospitalId, userId)
Indexes:
- hospitalId
- userId
```

---

## Achievements & Milestones

### Achievement Table
Milestone definitions.

```sql
CREATE TABLE "Achievement" (
  id          String    PRIMARY KEY
  title       String    UNIQUE NOT NULL
  icon        String    NOT NULL
  description String    NOT NULL
  criteria    String    NOT NULL (JSON describing unlock criteria)
  createdAt   DateTime  DEFAULT now()
  updatedAt   DateTime  (auto-updated)
)

Indexes:
- title
```

**Example:**
```json
{
  "id": "achievement_001",
  "title": "Birth Hero",
  "icon": "fa-baby",
  "description": "Completed all doses at birth.",
  "criteria": {
    "type": "birth_doses_completed"
  }
}
```

### ChildAchievement Table
Tracks unlocked achievements per child.

```sql
CREATE TABLE "ChildAchievement" (
  id            String    PRIMARY KEY
  childId       String    NOT NULL (FK -> Child)
  achievementId String    NOT NULL (FK -> Achievement)
  unlockedAt    DateTime  DEFAULT now()
  createdAt     DateTime  DEFAULT now()
)

Unique Constraint: (childId, achievementId)
Indexes:
- childId
```

---

## Healthcare Providers

### HealthWorker Table
Healthcare provider profiles.

```sql
CREATE TABLE "HealthWorker" (
  id              String    PRIMARY KEY
  userId          String    UNIQUE NOT NULL (FK -> User)
  licenseNumber   String    UNIQUE NOT NULL
  specialization  String?
  hospitalId      String?   (FK -> Hospital)
  yearsExperience Int?
  isVerified      Boolean   DEFAULT false
  createdAt       DateTime  DEFAULT now()
  updatedAt       DateTime  (auto-updated)
)

Indexes:
- userId
- hospitalId
```

---

## Audit & Logging

### AuditLog Table
Tracks all sensitive operations for compliance.

```sql
CREATE TABLE "AuditLog" (
  id        String    PRIMARY KEY
  userId    String?   (who performed action)
  action    String    NOT NULL (what action)
  entity    String    NOT NULL (what entity)
  entityId  String    NOT NULL (which record)
  changes   String?   (JSON of what changed)
  ipAddress String?
  userAgent String?
  createdAt DateTime  DEFAULT now()
)

Indexes:
- userId
- action
- createdAt
```

**Example:**
```json
{
  "id": "audit_001",
  "userId": "user_001",
  "action": "UPDATE",
  "entity": "VaccinationRecord",
  "entityId": "vax_record_001",
  "changes": {
    "status": { "from": "PENDING", "to": "COMPLETED" },
    "administeredDate": { "from": null, "to": "2024-03-04T10:30:00Z" }
  },
  "ipAddress": "192.168.1.1",
  "createdAt": "2024-03-04T10:30:00Z"
}
```

---

## Query Examples

### Get Child's Vaccination Timeline
```sql
SELECT vr.*, v.name, v.prevents
FROM "VaccinationRecord" vr
JOIN "Vaccine" v ON vr."vaccineId" = v.id
WHERE vr."childId" = 'child_001'
ORDER BY vr."scheduledDate" ASC;
```

### Find Overdue Vaccinations
```sql
SELECT c.name, v.name, vr."scheduledDate"
FROM "VaccinationRecord" vr
JOIN "Child" c ON vr."childId" = c.id
JOIN "Vaccine" v ON vr."vaccineId" = v.id
WHERE vr.status = 'OVERDUE'
AND c."motherId" = 'mother_001';
```

### Find Nearby Hospitals
```sql
SELECT *
FROM "Hospital"
WHERE (
  (latitude - 0.3382) * (latitude - 0.3382) +
  (longitude - 32.5761) * (longitude - 32.5761)
) < 0.01
ORDER BY (
  (latitude - 0.3382) * (latitude - 0.3382) +
  (longitude - 32.5761) * (longitude - 32.5761)
) ASC;
```

### Get Child's Progress
```sql
SELECT 
  c.id,
  c.name,
  COUNT(CASE WHEN vr.status = 'COMPLETED' THEN 1 END) as completed_doses,
  COUNT(*) as total_doses,
  ROUND(100.0 * COUNT(CASE WHEN vr.status = 'COMPLETED' THEN 1 END) / COUNT(*)) as progress_percentage
FROM "Child" c
LEFT JOIN "VaccinationRecord" vr ON c.id = vr."childId"
WHERE c."motherId" = 'mother_001'
GROUP BY c.id, c.name;
```

---

## Performance Considerations

1. **Indexes**: All frequently queried fields have indexes
2. **Soft Deletes**: Use `deletedAt` for data retention
3. **Pagination**: Always paginate large result sets
4. **Caching**: Cache vaccine schedules and hospital lists
5. **Archiving**: Archive old notifications and audit logs

---

## Data Retention Policy

- **User Data**: Retained indefinitely (with soft delete option)
- **Vaccination Records**: Retained indefinitely (legal requirement)
- **Notifications**: Archived after 90 days
- **Audit Logs**: Retained for 2 years
- **Deleted Records**: Soft deleted, can be restored within 30 days
