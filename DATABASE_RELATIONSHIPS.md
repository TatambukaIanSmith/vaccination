# VaxApp Uganda - Database Relationships & ERD

## Entity Relationship Diagram (Text Format)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         AUTHENTICATION & USERS                              │
├─────────────────────────────────────────────────────────────────────────────┤
│
│  ┌──────────────┐
│  │    User      │
│  ├──────────────┤
│  │ id (PK)      │
│  │ email        │
│  │ password     │
│  │ firstName    │
│  │ lastName     │
│  │ phone        │
│  │ role         │◄─────┐
│  │ createdAt    │      │
│  └──────────────┘      │
│         │              │
│         │ 1:1          │
│         ├─────────────────────────────────────────────────────────────┐
│         │              │                                              │
│         ▼              │                                              │
│  ┌──────────────┐      │                                              │
│  │   Mother     │      │                                              │
│  ├──────────────┤      │                                              │
│  │ id (PK)      │      │                                              │
│  │ userId (FK)  │      │                                              │
│  │ age          │      │                                              │
│  │ residence    │      │                                              │
│  │ region       │      │                                              │
│  └──────────────┘      │                                              │
│         │              │                                              │
│         │ 1:N          │                                              │
│         ▼              │                                              │
│  ┌──────────────┐      │                                              │
│  │    Child     │      │                                              │
│  ├──────────────┤      │                                              │
│  │ id (PK)      │      │                                              │
│  │ motherId(FK) │      │                                              │
│  │ name         │      │                                              │
│  │ dateOfBirth  │      │                                              │
│  │ gender       │      │                                              │
│  └──────────────┘      │                                              │
│         │              │                                              │
│         │ 1:N          │                                              │
│         ├──────────────┼──────────────────────────────────────────────┤
│         │              │                                              │
│         ▼              ▼                                              ▼
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│  │ Vaccination  │  │ SymptomLog   │  │ChildAchieve │  │ Notification │
│  │   Record     │  ├──────────────┤  │   ment      │  ├──────────────┤
│  ├──────────────┤  │ id (PK)      │  ├──────────────┤  │ id (PK)      │
│  │ id (PK)      │  │ childId (FK) │  │ id (PK)      │  │ userId (FK)  │
│  │ childId (FK) │  │ date         │  │ childId (FK) │  │ childId (FK) │
│  │ vaccineId(FK)│  │ symptom      │  │ achievement  │  │ type         │
│  │ doseNumber   │  │ severity     │  │ Id (FK)      │  │ message      │
│  │ status       │  │ notes        │  │ unlockedAt   │  │ status       │
│  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘
│         │
│         │ N:1
│         ▼
│  ┌──────────────┐
│  │   Vaccine    │
│  ├──────────────┤
│  │ id (PK)      │
│  │ name         │
│  │ prevents     │
│  │ ageMonthsMin │
│  │ doseNumber   │
│  └──────────────┘
│         │
│         │ 1:N
│         ▼
│  ┌──────────────┐
│  │ VaccineSchd  │
│  ├──────────────┤
│  │ id (PK)      │
│  │ vaccineId(FK)│
│  │ ageMonthsMin │
│  │ doseNumber   │
│  └──────────────┘
│
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│                    HEALTHCARE & FACILITIES                                  │
├─────────────────────────────────────────────────────────────────────────────┤
│
│  ┌──────────────┐
│  │  Hospital    │
│  ├──────────────┤
│  │ id (PK)      │
│  │ name         │
│  │ type         │
│  │ location     │
│  │ latitude     │
│  │ longitude    │
│  │ contact      │
│  │ services     │
│  │ rating       │
│  └──────────────┘
│         │
│         │ 1:N
│         ├──────────────────────────────────────────────────────────────┐
│         │                                                              │
│         ▼                                                              ▼
│  ┌──────────────┐                                              ┌──────────────┐
│  │ Hospital     │                                              │HealthWorker  │
│  │  Review      │                                              ├──────────────┤
│  ├──────────────┤                                              │ id (PK)      │
│  │ id (PK)      │                                              │ userId (FK)  │
│  │ hospitalId(FK)                                              │ licenseNum   │
│  │ userId (FK)  │                                              │ hospitalId(FK)
│  │ rating       │                                              │ isVerified   │
│  │ comment      │                                              └──────────────┘
│  └──────────────┘                                                     │
│         │                                                              │
│         │ N:1                                                          │ 1:N
│         ▼                                                              ▼
│  ┌──────────────┐                                              ┌──────────────┐
│  │    User      │                                              │ Vaccination  │
│  │  (reviews)   │                                              │   Record     │
│  └──────────────┘                                              │ (recorded by)│
│                                                                └──────────────┘
│
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│                      COMMUNITY & SOCIAL                                     │
├─────────────────────────────────────────────────────────────────────────────┤
│
│  ┌──────────────┐
│  │    User      │
│  │  (author)    │
│  └──────────────┘
│         │
│         │ 1:N
│         ▼
│  ┌──────────────┐
│  │ CommunityPost│
│  ├──────────────┤
│  │ id (PK)      │
│  │ userId (FK)  │
│  │ content      │
│  │ likes        │
│  │ commentCount │
│  │ createdAt    │
│  └──────────────┘
│         │
│         │ 1:N
│         ├──────────────────────────────────────────────────────────────┐
│         │                                                              │
│         ▼                                                              ▼
│  ┌──────────────┐                                              ┌──────────────┐
│  │ CommunityLike│                                              │CommunityComm │
│  ├──────────────┤                                              │   ent        │
│  │ id (PK)      │                                              ├──────────────┤
│  │ postId (FK)  │                                              │ id (PK)      │
│  │ userId (FK)  │                                              │ postId (FK)  │
│  │ createdAt    │                                              │ userId (FK)  │
│  └──────────────┘                                              │ content      │
│         │                                                      │ likes        │
│         │ N:1                                                  └──────────────┘
│         ▼                                                              │
│  ┌──────────────┐                                                     │ N:1
│  │    User      │                                                     ▼
│  │  (liker)     │                                              ┌──────────────┐
│  └──────────────┘                                              │    User      │
│                                                                │ (commenter)  │
│                                                                └──────────────┘
│
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│                    NOTIFICATIONS & PREFERENCES                              │
├─────────────────────────────────────────────────────────────────────────────┤
│
│  ┌──────────────┐
│  │    User      │
│  └──────────────┘
│         │
│         │ 1:1
│         ▼
│  ┌──────────────────────┐
│  │ NotificationPref     │
│  ├──────────────────────┤
│  │ id (PK)              │
│  │ userId (FK, UNIQUE)  │
│  │ emailNotifications   │
│  │ smsNotifications     │
│  │ pushNotifications    │
│  │ doseReminders        │
│  │ healthAlerts         │
│  └──────────────────────┘
│
│  ┌──────────────┐
│  │    User      │
│  └──────────────┘
│         │
│         │ 1:N
│         ▼
│  ┌──────────────┐
│  │ Notification │
│  ├──────────────┤
│  │ id (PK)      │
│  │ userId (FK)  │
│  │ motherId (FK)│
│  │ childId (FK) │
│  │ type         │
│  │ message      │
│  │ status       │
│  │ priority     │
│  │ createdAt    │
│  │ readAt       │
│  └──────────────┘
│
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│                      AUDIT & COMPLIANCE                                     │
├─────────────────────────────────────────────────────────────────────────────┤
│
│  ┌──────────────┐
│  │  AuditLog    │
│  ├──────────────┤
│  │ id (PK)      │
│  │ userId (FK)  │
│  │ action       │
│  │ entity       │
│  │ entityId     │
│  │ changes      │
│  │ ipAddress    │
│  │ userAgent    │
│  │ createdAt    │
│  └──────────────┘
│
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Relationship Summary

### One-to-One (1:1)
- User ↔ Mother
- User ↔ HealthWorker
- User ↔ NotificationPreference

### One-to-Many (1:N)
- Mother → Child (one mother, many children)
- Child → VaccinationRecord (one child, many doses)
- Child → SymptomLog (one child, many symptoms)
- Child → ChildAchievement (one child, many achievements)
- Vaccine → VaccinationRecord (one vaccine, many records)
- Vaccine → VaccineSchedule (one vaccine, many schedules)
- Hospital → VaccinationRecord (one hospital, many records)
- Hospital → HospitalReview (one hospital, many reviews)
- Hospital → HealthWorker (one hospital, many workers)
- HealthWorker → VaccinationRecord (one worker, many records)
- User → CommunityPost (one user, many posts)
- User → CommunityComment (one user, many comments)
- User → CommunityLike (one user, many likes)
- User → HospitalReview (one user, many reviews)
- User → Notification (one user, many notifications)
- CommunityPost → CommunityComment (one post, many comments)
- CommunityPost → CommunityLike (one post, many likes)

### Many-to-Many (N:N) - Implicit
- Child ↔ Achievement (through ChildAchievement)
- User ↔ CommunityPost (through CommunityLike)
- User ↔ Hospital (through HospitalReview)

---

## Data Flow Examples

### Vaccination Recording Flow
```
HealthWorker (User)
    ↓
    └─→ VaccinationRecord
        ├─→ Child
        ├─→ Vaccine
        ├─→ Hospital
        └─→ Notification (to Mother)
```

### Achievement Unlock Flow
```
VaccinationRecord (status = COMPLETED)
    ↓
    └─→ Check Achievement Criteria
        ↓
        └─→ ChildAchievement (unlock)
            ├─→ Notification (to Mother)
            └─→ AuditLog (record event)
```

### Community Interaction Flow
```
User (Mother)
    ↓
    ├─→ CommunityPost (create)
    │   ├─→ CommunityComment (reply)
    │   │   └─→ Notification (to post author)
    │   └─→ CommunityLike (react)
    │       └─→ Notification (to post author)
    └─→ AuditLog (record activity)
```

### Notification Generation Flow
```
Scheduled Job / Event Trigger
    ↓
    ├─→ Check Overdue Vaccinations
    │   └─→ Create Notification (DOSE_OVERDUE)
    ├─→ Check Health Alerts
    │   └─→ Create Notification (HEALTH_ALERT)
    └─→ Check Community Replies
        └─→ Create Notification (COMMUNITY_REPLY)
```

---

## Cascade Rules

### Delete Cascade
- User → Mother (delete user, delete mother)
- User → HealthWorker (delete user, delete worker)
- Mother → Child (delete mother, delete children)
- Child → VaccinationRecord (delete child, delete records)
- Child → SymptomLog (delete child, delete logs)
- Child → ChildAchievement (delete child, delete achievements)
- Vaccine → VaccinationRecord (delete vaccine, delete records)
- Hospital → VaccinationRecord (delete hospital, delete records)
- Hospital → HospitalReview (delete hospital, delete reviews)
- CommunityPost → CommunityComment (delete post, delete comments)
- CommunityPost → CommunityLike (delete post, delete likes)

### Set Null
- Mother (deleted) → Notification (motherId becomes NULL)
- Child (deleted) → Notification (childId becomes NULL)

---

## Indexing Strategy

### Primary Indexes (for lookups)
- User.email (UNIQUE)
- Mother.userId (UNIQUE)
- HealthWorker.userId (UNIQUE)
- HealthWorker.licenseNumber (UNIQUE)
- Vaccine.name (UNIQUE)
- VaccineSchedule (vaccineId, doseNumber) - UNIQUE
- VaccinationRecord (childId, vaccineId, doseNumber) - UNIQUE
- CommunityLike (postId, userId) - UNIQUE
- HospitalReview (hospitalId, userId) - UNIQUE

### Secondary Indexes (for filtering)
- User.role
- Mother.region
- Child.motherId
- Child.dateOfBirth
- VaccinationRecord.childId
- VaccinationRecord.vaccineId
- VaccinationRecord.status
- VaccinationRecord.scheduledDate
- SymptomLog.childId
- SymptomLog.date
- Hospital.type
- Hospital (latitude, longitude) - for geospatial queries
- CommunityPost.userId
- CommunityPost.createdAt
- CommunityComment.postId
- CommunityComment.userId
- Notification.userId
- Notification.status
- Notification.createdAt
- AuditLog.userId
- AuditLog.action
- AuditLog.createdAt

---

## Query Optimization Tips

1. **Always use indexes** for WHERE, JOIN, and ORDER BY clauses
2. **Paginate results** to avoid loading large datasets
3. **Use SELECT specific columns** instead of SELECT *
4. **Cache vaccine schedules** (rarely changes)
5. **Cache hospital lists** (updated infrequently)
6. **Archive old notifications** (improves query performance)
7. **Use connection pooling** for database connections
8. **Monitor slow queries** with PostgreSQL logs

---

## Backup Strategy

1. **Daily backups** of production database
2. **Weekly full backups** to cold storage
3. **Point-in-time recovery** enabled
4. **Test restore procedures** monthly
5. **Encrypt backups** at rest
6. **Replicate to secondary** region for disaster recovery
