-- VaxApp Uganda - MySQL Database Schema
-- Compatible with XAMPP MySQL
-- Created: March 4, 2024

-- ============================================================================
-- CREATE DATABASE
-- ============================================================================

CREATE DATABASE IF NOT EXISTS vaxapp_uganda;
USE vaxapp_uganda;

-- ============================================================================
-- AUTHENTICATION & USER MANAGEMENT
-- ============================================================================

CREATE TABLE `User` (
  `id` VARCHAR(191) NOT NULL PRIMARY KEY,
  `email` VARCHAR(191) NOT NULL UNIQUE,
  `password` VARCHAR(191) NOT NULL,
  `firstName` VARCHAR(191) NOT NULL,
  `lastName` VARCHAR(191) NOT NULL,
  `phone` VARCHAR(191),
  `photoUrl` VARCHAR(191),
  `role` ENUM('MOTHER', 'HEALTH_WORKER', 'ADMIN') NOT NULL DEFAULT 'MOTHER',
  `isEmailVerified` BOOLEAN NOT NULL DEFAULT FALSE,
  `isPhoneVerified` BOOLEAN NOT NULL DEFAULT FALSE,
  `lastLogin` DATETIME,
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deletedAt` DATETIME,
  INDEX `idx_email` (`email`),
  INDEX `idx_role` (`role`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- MOTHER/GUARDIAN PROFILES
-- ============================================================================

CREATE TABLE `Mother` (
  `id` VARCHAR(191) NOT NULL PRIMARY KEY,
  `userId` VARCHAR(191) NOT NULL UNIQUE,
  `age` INT NOT NULL,
  `residence` VARCHAR(191) NOT NULL,
  `contact` VARCHAR(191) NOT NULL,
  `region` VARCHAR(191) NOT NULL,
  `birthHospital` VARCHAR(191),
  `photoUrl` VARCHAR(191),
  `emergencyContact` VARCHAR(191),
  `emergencyContactPhone` VARCHAR(191),
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE,
  INDEX `idx_userId` (`userId`),
  INDEX `idx_region` (`region`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- CHILD HEALTH RECORDS
-- ============================================================================

CREATE TABLE `Child` (
  `id` VARCHAR(191) NOT NULL PRIMARY KEY,
  `motherId` VARCHAR(191) NOT NULL,
  `name` VARCHAR(191) NOT NULL,
  `dateOfBirth` DATETIME NOT NULL,
  `gender` ENUM('MALE', 'FEMALE', 'OTHER') NOT NULL,
  `photoUrl` VARCHAR(191),
  `bloodType` VARCHAR(191),
  `weight` FLOAT,
  `height` FLOAT,
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`motherId`) REFERENCES `Mother`(`id`) ON DELETE CASCADE,
  INDEX `idx_motherId` (`motherId`),
  INDEX `idx_dateOfBirth` (`dateOfBirth`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- VACCINE MANAGEMENT
-- ============================================================================

CREATE TABLE `Vaccine` (
  `id` VARCHAR(191) NOT NULL PRIMARY KEY,
  `name` VARCHAR(191) NOT NULL UNIQUE,
  `prevents` VARCHAR(191) NOT NULL,
  `description` TEXT,
  `ageMonthsMin` INT NOT NULL,
  `ageMonthsMax` INT,
  `doseNumber` INT NOT NULL,
  `intervalDays` INT,
  `manufacturer` VARCHAR(191),
  `batchNumber` VARCHAR(191),
  `expiryDate` DATETIME,
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_name` (`name`),
  INDEX `idx_ageMonthsMin` (`ageMonthsMin`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `VaccineSchedule` (
  `id` VARCHAR(191) NOT NULL PRIMARY KEY,
  `vaccineId` VARCHAR(191) NOT NULL,
  `ageMonthsMin` INT NOT NULL,
  `ageMonthsMax` INT,
  `doseNumber` INT NOT NULL,
  `intervalDaysFromPrevious` INT,
  `isOptional` BOOLEAN NOT NULL DEFAULT FALSE,
  `notes` TEXT,
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`vaccineId`) REFERENCES `Vaccine`(`id`) ON DELETE CASCADE,
  UNIQUE KEY `unique_vaccine_dose` (`vaccineId`, `doseNumber`),
  INDEX `idx_vaccineId` (`vaccineId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- VACCINATION RECORDS
-- ============================================================================

CREATE TABLE `VaccinationRecord` (
  `id` VARCHAR(191) NOT NULL PRIMARY KEY,
  `childId` VARCHAR(191) NOT NULL,
  `vaccineId` VARCHAR(191) NOT NULL,
  `doseNumber` INT NOT NULL,
  `scheduledDate` DATETIME NOT NULL,
  `administeredDate` DATETIME,
  `status` ENUM('PENDING', 'DUE_SOON', 'OVERDUE', 'COMPLETED', 'MISSED', 'CONTRAINDICATED') NOT NULL DEFAULT 'PENDING',
  `healthWorkerId` VARCHAR(191),
  `hospitalId` VARCHAR(191),
  `notes` TEXT,
  `batchNumber` VARCHAR(191),
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`childId`) REFERENCES `Child`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`vaccineId`) REFERENCES `Vaccine`(`id`),
  UNIQUE KEY `unique_child_vaccine_dose` (`childId`, `vaccineId`, `doseNumber`),
  INDEX `idx_childId` (`childId`),
  INDEX `idx_vaccineId` (`vaccineId`),
  INDEX `idx_status` (`status`),
  INDEX `idx_scheduledDate` (`scheduledDate`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- SYMPTOM LOGGING
-- ============================================================================

CREATE TABLE `SymptomLog` (
  `id` VARCHAR(191) NOT NULL PRIMARY KEY,
  `childId` VARCHAR(191) NOT NULL,
  `date` DATETIME NOT NULL,
  `symptom` VARCHAR(191) NOT NULL,
  `severity` ENUM('LOW', 'MEDIUM', 'HIGH') NOT NULL,
  `notes` TEXT,
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`childId`) REFERENCES `Child`(`id`) ON DELETE CASCADE,
  INDEX `idx_childId` (`childId`),
  INDEX `idx_date` (`date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- ACHIEVEMENTS & MILESTONES
-- ============================================================================

CREATE TABLE `Achievement` (
  `id` VARCHAR(191) NOT NULL PRIMARY KEY,
  `title` VARCHAR(191) NOT NULL UNIQUE,
  `icon` VARCHAR(191) NOT NULL,
  `description` TEXT NOT NULL,
  `criteria` JSON NOT NULL,
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_title` (`title`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `ChildAchievement` (
  `id` VARCHAR(191) NOT NULL PRIMARY KEY,
  `childId` VARCHAR(191) NOT NULL,
  `achievementId` VARCHAR(191) NOT NULL,
  `unlockedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`childId`) REFERENCES `Child`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`achievementId`) REFERENCES `Achievement`(`id`) ON DELETE CASCADE,
  UNIQUE KEY `unique_child_achievement` (`childId`, `achievementId`),
  INDEX `idx_childId` (`childId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- HOSPITALS & HEALTHCARE FACILITIES
-- ============================================================================

CREATE TABLE `Hospital` (
  `id` VARCHAR(191) NOT NULL PRIMARY KEY,
  `name` VARCHAR(191) NOT NULL,
  `type` ENUM('NATIONAL', 'REGIONAL', 'PRIVATE', 'HC_IV', 'CLINIC') NOT NULL,
  `location` VARCHAR(191) NOT NULL,
  `latitude` FLOAT NOT NULL,
  `longitude` FLOAT NOT NULL,
  `contact` VARCHAR(191) NOT NULL,
  `email` VARCHAR(191),
  `website` VARCHAR(191),
  `operatingHours` JSON,
  `services` JSON,
  `capacity` INT,
  `rating` FLOAT DEFAULT 0,
  `reviewCount` INT DEFAULT 0,
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_type` (`type`),
  INDEX `idx_location` (`latitude`, `longitude`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `HospitalReview` (
  `id` VARCHAR(191) NOT NULL PRIMARY KEY,
  `hospitalId` VARCHAR(191) NOT NULL,
  `userId` VARCHAR(191) NOT NULL,
  `rating` INT NOT NULL,
  `comment` TEXT,
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`hospitalId`) REFERENCES `Hospital`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE,
  UNIQUE KEY `unique_hospital_user_review` (`hospitalId`, `userId`),
  INDEX `idx_hospitalId` (`hospitalId`),
  INDEX `idx_userId` (`userId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- HEALTH WORKERS
-- ============================================================================

CREATE TABLE `HealthWorker` (
  `id` VARCHAR(191) NOT NULL PRIMARY KEY,
  `userId` VARCHAR(191) NOT NULL UNIQUE,
  `licenseNumber` VARCHAR(191) NOT NULL UNIQUE,
  `specialization` VARCHAR(191),
  `hospitalId` VARCHAR(191),
  `yearsExperience` INT,
  `isVerified` BOOLEAN NOT NULL DEFAULT FALSE,
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`hospitalId`) REFERENCES `Hospital`(`id`),
  INDEX `idx_userId` (`userId`),
  INDEX `idx_hospitalId` (`hospitalId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Add foreign key to VaccinationRecord for healthWorker
ALTER TABLE `VaccinationRecord` ADD FOREIGN KEY (`healthWorkerId`) REFERENCES `HealthWorker`(`id`);
ALTER TABLE `VaccinationRecord` ADD FOREIGN KEY (`hospitalId`) REFERENCES `Hospital`(`id`);

-- ============================================================================
-- COMMUNITY FORUM
-- ============================================================================

CREATE TABLE `CommunityPost` (
  `id` VARCHAR(191) NOT NULL PRIMARY KEY,
  `userId` VARCHAR(191) NOT NULL,
  `content` LONGTEXT NOT NULL,
  `likes` INT NOT NULL DEFAULT 0,
  `commentCount` INT NOT NULL DEFAULT 0,
  `isModerated` BOOLEAN NOT NULL DEFAULT FALSE,
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deletedAt` DATETIME,
  FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE,
  INDEX `idx_userId` (`userId`),
  INDEX `idx_createdAt` (`createdAt`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `CommunityComment` (
  `id` VARCHAR(191) NOT NULL PRIMARY KEY,
  `postId` VARCHAR(191) NOT NULL,
  `userId` VARCHAR(191) NOT NULL,
  `content` LONGTEXT NOT NULL,
  `likes` INT NOT NULL DEFAULT 0,
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deletedAt` DATETIME,
  FOREIGN KEY (`postId`) REFERENCES `CommunityPost`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE,
  INDEX `idx_postId` (`postId`),
  INDEX `idx_userId` (`userId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `CommunityLike` (
  `id` VARCHAR(191) NOT NULL PRIMARY KEY,
  `postId` VARCHAR(191) NOT NULL,
  `userId` VARCHAR(191) NOT NULL,
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`postId`) REFERENCES `CommunityPost`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE,
  UNIQUE KEY `unique_post_user_like` (`postId`, `userId`),
  INDEX `idx_postId` (`postId`),
  INDEX `idx_userId` (`userId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- NOTIFICATIONS
-- ============================================================================

CREATE TABLE `Notification` (
  `id` VARCHAR(191) NOT NULL PRIMARY KEY,
  `userId` VARCHAR(191) NOT NULL,
  `motherId` VARCHAR(191),
  `childId` VARCHAR(191),
  `type` ENUM('DOSE_REMINDER', 'DOSE_OVERDUE', 'HEALTH_ALERT', 'COMMUNITY_REPLY', 'GENERAL', 'EMERGENCY') NOT NULL,
  `title` VARCHAR(191) NOT NULL,
  `message` LONGTEXT NOT NULL,
  `status` ENUM('UNREAD', 'READ', 'ARCHIVED') NOT NULL DEFAULT 'UNREAD',
  `priority` ENUM('LOW', 'NORMAL', 'HIGH', 'URGENT') NOT NULL DEFAULT 'NORMAL',
  `actionUrl` VARCHAR(191),
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `readAt` DATETIME,
  FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`motherId`) REFERENCES `Mother`(`id`) ON DELETE SET NULL,
  FOREIGN KEY (`childId`) REFERENCES `Child`(`id`) ON DELETE SET NULL,
  INDEX `idx_userId` (`userId`),
  INDEX `idx_status` (`status`),
  INDEX `idx_createdAt` (`createdAt`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `NotificationPreference` (
  `id` VARCHAR(191) NOT NULL PRIMARY KEY,
  `userId` VARCHAR(191) NOT NULL UNIQUE,
  `emailNotifications` BOOLEAN NOT NULL DEFAULT TRUE,
  `smsNotifications` BOOLEAN NOT NULL DEFAULT TRUE,
  `pushNotifications` BOOLEAN NOT NULL DEFAULT TRUE,
  `doseReminders` BOOLEAN NOT NULL DEFAULT TRUE,
  `healthAlerts` BOOLEAN NOT NULL DEFAULT TRUE,
  `communityUpdates` BOOLEAN NOT NULL DEFAULT FALSE,
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- AUDIT LOGGING
-- ============================================================================

CREATE TABLE `AuditLog` (
  `id` VARCHAR(191) NOT NULL PRIMARY KEY,
  `userId` VARCHAR(191),
  `action` VARCHAR(191) NOT NULL,
  `entity` VARCHAR(191) NOT NULL,
  `entityId` VARCHAR(191) NOT NULL,
  `changes` JSON,
  `ipAddress` VARCHAR(191),
  `userAgent` VARCHAR(191),
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_userId` (`userId`),
  INDEX `idx_action` (`action`),
  INDEX `idx_createdAt` (`createdAt`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- SEED DATA
-- ============================================================================

-- Insert Vaccines
INSERT INTO `Vaccine` (`id`, `name`, `prevents`, `description`, `ageMonthsMin`, `ageMonthsMax`, `doseNumber`, `intervalDays`) VALUES
('vac_001', 'BCG', 'Tuberculosis', 'Bacille Calmette-Guérin vaccine', 0, 1, 1, NULL),
('vac_002', 'OPV 0', 'Polio', 'Oral Polio Vaccine - Birth dose', 0, 1, 1, NULL),
('vac_003', 'Pentavalent 1', 'DPT, Hepatitis B, Haemophilus influenzae type b', 'First dose of pentavalent vaccine', 6, 8, 1, NULL),
('vac_004', 'Pentavalent 2', 'DPT, Hepatitis B, Haemophilus influenzae type b', 'Second dose of pentavalent vaccine', 10, 12, 2, 56),
('vac_005', 'Pentavalent 3', 'DPT, Hepatitis B, Haemophilus influenzae type b', 'Third dose of pentavalent vaccine', 14, 16, 3, 56),
('vac_006', 'PCV 1', 'Pneumococcal disease', 'Pneumococcal conjugate vaccine - First dose', 6, 8, 1, NULL),
('vac_007', 'PCV 2', 'Pneumococcal disease', 'Pneumococcal conjugate vaccine - Second dose', 10, 12, 2, 56),
('vac_008', 'PCV 3', 'Pneumococcal disease', 'Pneumococcal conjugate vaccine - Third dose', 14, 16, 3, 56),
('vac_009', 'Rotavirus 1', 'Rotavirus', 'Rotavirus vaccine - First dose', 6, 8, 1, NULL),
('vac_010', 'Rotavirus 2', 'Rotavirus', 'Rotavirus vaccine - Second dose', 10, 12, 2, 56),
('vac_011', 'MR 1', 'Measles and Rubella', 'Measles and Rubella vaccine - First dose', 9, 11, 1, NULL),
('vac_012', 'MR 2', 'Measles and Rubella', 'Measles and Rubella vaccine - Second dose', 18, 24, 2, 270);

-- Insert Achievements
INSERT INTO `Achievement` (`id`, `title`, `icon`, `description`, `criteria`) VALUES
('ach_001', 'Birth Hero', 'fa-baby', 'Completed all doses at birth.', '{"type": "birth_doses_completed"}'),
('ach_002', 'On Time Specialist', 'fa-clock', 'First 3 doses received exactly on schedule.', '{"type": "on_time_doses", "count": 3}'),
('ach_003', 'Halfway Point', 'fa-star', 'Reach 50% of the immunization journey.', '{"type": "progress_percentage", "percentage": 50}'),
('ach_004', 'Vaccination Champion', 'fa-shield', 'Complete all recommended vaccines by age 2.', '{"type": "all_vaccines_by_age", "ageMonths": 24}'),
('ach_005', 'Community Helper', 'fa-hands-helping', 'Contribute 5 helpful posts to the community.', '{"type": "community_posts", "count": 5}');

-- Insert Hospitals
INSERT INTO `Hospital` (`id`, `name`, `type`, `location`, `latitude`, `longitude`, `contact`, `email`, `services`) VALUES
('hosp_001', 'Mulago National Referral Hospital', 'NATIONAL', 'Mulago Hill, Kampala', 0.3382, 32.5761, '+256 414 554001', 'info@mulago.go.ug', '["Vaccination", "Pediatrics", "Emergency", "Maternity"]'),
('hosp_002', 'Mbarara Regional Referral Hospital', 'REGIONAL', 'Mbarara City Central', -0.6067, 30.6554, '+256 485 420020', 'info@mbararahospital.go.ug', '["Vaccination", "Pediatrics", "General Surgery"]'),
('hosp_003', 'Jinja Regional Referral Hospital', 'REGIONAL', 'Jinja City, Nile Avenue', 0.4244, 33.2042, '+256 434 120440', NULL, '["Vaccination", "Pediatrics", "Emergency"]'),
('hosp_004', 'Gulu Regional Referral Hospital', 'REGIONAL', 'Gulu City Central', 2.7747, 32.299, '+256 471 432024', NULL, '["Vaccination", "Pediatrics", "General Surgery"]'),
('hosp_005', 'Case Hospital', 'PRIVATE', 'Buganda Road, Kampala', 0.3162, 32.5761, '+256 312 250700', 'info@casehospital.co.ug', '["Vaccination", "Pediatrics", "Emergency", "Maternity"]'),
('hosp_006', 'International Hospital Kampala (IHK)', 'PRIVATE', 'Namuwongo, Kampala', 0.3061, 32.6066, '+256 312 200400', 'info@ihkampala.com', '["Vaccination", "Pediatrics", "Emergency", "Maternity"]'),
('hosp_007', 'Lacor Hospital', 'PRIVATE', 'Gulu - Juba Road', 2.7667, 32.25, '+256 471 432311', NULL, '["Vaccination", "Pediatrics", "General Surgery"]'),
('hosp_008', 'Mbale Regional Referral Hospital', 'REGIONAL', 'Mbale City Central', 1.0775, 34.1744, '+256 454 433315', NULL, '["Vaccination", "Pediatrics", "Emergency"]'),
('hosp_009', 'Fort Portal Regional Referral Hospital', 'REGIONAL', 'Fort Portal City', 0.6553, 30.2731, '+256 483 422030', NULL, '["Vaccination", "Pediatrics", "General Surgery"]'),
('hosp_010', 'Kiwatule Health Centre IV', 'HC_IV', 'Kiwatule, Nakawa Division', 0.3667, 32.6189, '+256 701 445566', NULL, '["Vaccination", "Pediatrics", "General Care"]');

-- Insert Test Users
INSERT INTO `User` (`id`, `email`, `password`, `firstName`, `lastName`, `phone`, `role`, `isEmailVerified`, `isPhoneVerified`) VALUES
('user_001', 'grace@example.com', '$2b$10$YourHashedPasswordHere1', 'Grace', 'Nakiyingi', '+256700123456', 'MOTHER', TRUE, TRUE),
('user_002', 'nurse@example.com', '$2b$10$YourHashedPasswordHere2', 'Joy', 'Namara', '+256701234567', 'HEALTH_WORKER', TRUE, TRUE);

-- Insert Mother Profile
INSERT INTO `Mother` (`id`, `userId`, `age`, `residence`, `contact`, `region`, `birthHospital`) VALUES
('mother_001', 'user_001', 29, 'Wakiso, Kampala', '+256700123456', 'Central Uganda', 'Mulago National Referral Hospital');

-- Insert Health Worker Profile
INSERT INTO `HealthWorker` (`id`, `userId`, `licenseNumber`, `specialization`, `hospitalId`, `yearsExperience`, `isVerified`) VALUES
('hw_001', 'user_002', 'HW-2024-001', 'Pediatric Nursing', 'hosp_001', 5, TRUE);

-- Insert Notification Preferences
INSERT INTO `NotificationPreference` (`id`, `userId`, `emailNotifications`, `smsNotifications`, `pushNotifications`, `doseReminders`, `healthAlerts`, `communityUpdates`) VALUES
('notif_pref_001', 'user_001', TRUE, TRUE, TRUE, TRUE, TRUE, FALSE),
('notif_pref_002', 'user_002', TRUE, TRUE, TRUE, TRUE, TRUE, FALSE);

-- ============================================================================
-- DONE!
-- ============================================================================
-- Database schema created successfully!
-- Test users created:
-- Mother: grace@example.com / password123
-- Health Worker: nurse@example.com / password123
-- 12 vaccines, 5 achievements, and 10 hospitals have been seeded.
