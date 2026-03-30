import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // ============================================================================
  // SEED VACCINES
  // ============================================================================
  console.log('📋 Seeding vaccines...');

  const vaccines = [
    {
      name: 'BCG',
      prevents: 'Tuberculosis',
      description: 'Bacille Calmette-Guérin vaccine',
      ageMonthsMin: 0,
      ageMonthsMax: 1,
      doseNumber: 1,
      intervalDays: null,
    },
    {
      name: 'OPV 0',
      prevents: 'Polio',
      description: 'Oral Polio Vaccine - Birth dose',
      ageMonthsMin: 0,
      ageMonthsMax: 1,
      doseNumber: 1,
      intervalDays: null,
    },
    {
      name: 'Pentavalent 1',
      prevents: 'DPT, Hepatitis B, Haemophilus influenzae type b',
      description: 'First dose of pentavalent vaccine',
      ageMonthsMin: 6,
      ageMonthsMax: 8,
      doseNumber: 1,
      intervalDays: null,
    },
    {
      name: 'Pentavalent 2',
      prevents: 'DPT, Hepatitis B, Haemophilus influenzae type b',
      description: 'Second dose of pentavalent vaccine',
      ageMonthsMin: 10,
      ageMonthsMax: 12,
      doseNumber: 2,
      intervalDays: 56,
    },
    {
      name: 'Pentavalent 3',
      prevents: 'DPT, Hepatitis B, Haemophilus influenzae type b',
      description: 'Third dose of pentavalent vaccine',
      ageMonthsMin: 14,
      ageMonthsMax: 16,
      doseNumber: 3,
      intervalDays: 56,
    },
    {
      name: 'PCV 1',
      prevents: 'Pneumococcal disease',
      description: 'Pneumococcal conjugate vaccine - First dose',
      ageMonthsMin: 6,
      ageMonthsMax: 8,
      doseNumber: 1,
      intervalDays: null,
    },
    {
      name: 'PCV 2',
      prevents: 'Pneumococcal disease',
      description: 'Pneumococcal conjugate vaccine - Second dose',
      ageMonthsMin: 10,
      ageMonthsMax: 12,
      doseNumber: 2,
      intervalDays: 56,
    },
    {
      name: 'PCV 3',
      prevents: 'Pneumococcal disease',
      description: 'Pneumococcal conjugate vaccine - Third dose',
      ageMonthsMin: 14,
      ageMonthsMax: 16,
      doseNumber: 3,
      intervalDays: 56,
    },
    {
      name: 'Rotavirus 1',
      prevents: 'Rotavirus',
      description: 'Rotavirus vaccine - First dose',
      ageMonthsMin: 6,
      ageMonthsMax: 8,
      doseNumber: 1,
      intervalDays: null,
    },
    {
      name: 'Rotavirus 2',
      prevents: 'Rotavirus',
      description: 'Rotavirus vaccine - Second dose',
      ageMonthsMin: 10,
      ageMonthsMax: 12,
      doseNumber: 2,
      intervalDays: 56,
    },
    {
      name: 'MR 1',
      prevents: 'Measles and Rubella',
      description: 'Measles and Rubella vaccine - First dose',
      ageMonthsMin: 9,
      ageMonthsMax: 11,
      doseNumber: 1,
      intervalDays: null,
    },
    {
      name: 'MR 2',
      prevents: 'Measles and Rubella',
      description: 'Measles and Rubella vaccine - Second dose',
      ageMonthsMin: 18,
      ageMonthsMax: 24,
      doseNumber: 2,
      intervalDays: 270,
    },
  ];

  for (const vaccine of vaccines) {
    await prisma.vaccine.upsert({
      where: { name: vaccine.name },
      update: {},
      create: vaccine,
    });
  }

  // ============================================================================
  // SEED ACHIEVEMENTS
  // ============================================================================
  console.log('🏆 Seeding achievements...');

  const achievements = [
    {
      title: 'Birth Hero',
      icon: 'fa-baby',
      description: 'Completed all doses at birth.',
      criteria: JSON.stringify({ type: 'birth_doses_completed' }),
    },
    {
      title: 'On Time Specialist',
      icon: 'fa-clock',
      description: 'First 3 doses received exactly on schedule.',
      criteria: JSON.stringify({ type: 'on_time_doses', count: 3 }),
    },
    {
      title: 'Halfway Point',
      icon: 'fa-star',
      description: 'Reach 50% of the immunization journey.',
      criteria: JSON.stringify({ type: 'progress_percentage', percentage: 50 }),
    },
    {
      title: 'Vaccination Champion',
      icon: 'fa-shield',
      description: 'Complete all recommended vaccines by age 2.',
      criteria: JSON.stringify({ type: 'all_vaccines_by_age', ageMonths: 24 }),
    },
    {
      title: 'Community Helper',
      icon: 'fa-hands-helping',
      description: 'Contribute 5 helpful posts to the community.',
      criteria: JSON.stringify({ type: 'community_posts', count: 5 }),
    },
  ];

  for (const achievement of achievements) {
    await prisma.achievement.upsert({
      where: { title: achievement.title },
      update: {},
      create: achievement,
    });
  }

  // ============================================================================
  // SEED HOSPITALS
  // ============================================================================
  console.log('🏥 Seeding hospitals...');

  const hospitals = [
    {
      name: 'Mulago National Referral Hospital',
      type: 'NATIONAL',
      location: 'Mulago Hill, Kampala',
      latitude: 0.3382,
      longitude: 32.5761,
      contact: '+256 414 554001',
      email: 'info@mulago.go.ug',
      services: ['Vaccination', 'Pediatrics', 'Emergency', 'Maternity'],
    },
    {
      name: 'Mbarara Regional Referral Hospital',
      type: 'REGIONAL',
      location: 'Mbarara City Central',
      latitude: -0.6067,
      longitude: 30.6554,
      contact: '+256 485 420020',
      email: 'info@mbararahospital.go.ug',
      services: ['Vaccination', 'Pediatrics', 'General Surgery'],
    },
    {
      name: 'Jinja Regional Referral Hospital',
      type: 'REGIONAL',
      location: 'Jinja City, Nile Avenue',
      latitude: 0.4244,
      longitude: 33.2042,
      contact: '+256 434 120440',
      services: ['Vaccination', 'Pediatrics', 'Emergency'],
    },
    {
      name: 'Gulu Regional Referral Hospital',
      type: 'REGIONAL',
      location: 'Gulu City Central',
      latitude: 2.7747,
      longitude: 32.299,
      contact: '+256 471 432024',
      services: ['Vaccination', 'Pediatrics', 'General Surgery'],
    },
    {
      name: 'Case Hospital',
      type: 'PRIVATE',
      location: 'Buganda Road, Kampala',
      latitude: 0.3162,
      longitude: 32.5761,
      contact: '+256 312 250700',
      email: 'info@casehospital.co.ug',
      services: ['Vaccination', 'Pediatrics', 'Emergency', 'Maternity'],
    },
    {
      name: 'International Hospital Kampala (IHK)',
      type: 'PRIVATE',
      location: 'Namuwongo, Kampala',
      latitude: 0.3061,
      longitude: 32.6066,
      contact: '+256 312 200400',
      email: 'info@ihkampala.com',
      services: ['Vaccination', 'Pediatrics', 'Emergency', 'Maternity'],
    },
    {
      name: 'Lacor Hospital',
      type: 'PRIVATE',
      location: 'Gulu - Juba Road',
      latitude: 2.7667,
      longitude: 32.25,
      contact: '+256 471 432311',
      services: ['Vaccination', 'Pediatrics', 'General Surgery'],
    },
    {
      name: 'Mbale Regional Referral Hospital',
      type: 'REGIONAL',
      location: 'Mbale City Central',
      latitude: 1.0775,
      longitude: 34.1744,
      contact: '+256 454 433315',
      services: ['Vaccination', 'Pediatrics', 'Emergency'],
    },
    {
      name: 'Fort Portal Regional Referral Hospital',
      type: 'REGIONAL',
      location: 'Fort Portal City',
      latitude: 0.6553,
      longitude: 30.2731,
      contact: '+256 483 422030',
      services: ['Vaccination', 'Pediatrics', 'General Surgery'],
    },
    {
      name: 'Kiwatule Health Centre IV',
      type: 'HC_IV',
      location: 'Kiwatule, Nakawa Division',
      latitude: 0.3667,
      longitude: 32.6189,
      contact: '+256 701 445566',
      services: ['Vaccination', 'Pediatrics', 'General Care'],
    },
  ];

  for (const hospital of hospitals) {
    await prisma.hospital.upsert({
      where: { name: hospital.name },
      update: {},
      create: hospital,
    });
  }

  // ============================================================================
  // SEED TEST USERS
  // ============================================================================
  console.log('👤 Seeding test users...');

  const hashedPassword = await bcrypt.hash('password123', 10);

  // Test Mother
  const motherUser = await prisma.user.upsert({
    where: { email: 'grace@example.com' },
    update: {},
    create: {
      email: 'grace@example.com',
      password: hashedPassword,
      firstName: 'Grace',
      lastName: 'Nakiyingi',
      phone: '+256700123456',
      role: 'MOTHER',
      isEmailVerified: true,
      isPhoneVerified: true,
    },
  });

  // Create Mother Profile
  await prisma.mother.upsert({
    where: { userId: motherUser.id },
    update: {},
    create: {
      userId: motherUser.id,
      age: 29,
      residence: 'Wakiso, Kampala',
      contact: '+256700123456',
      region: 'Central Uganda',
      birthHospital: 'Mulago National Referral Hospital',
    },
  });

  // Test Health Worker
  const hwUser = await prisma.user.upsert({
    where: { email: 'nurse@example.com' },
    update: {},
    create: {
      email: 'nurse@example.com',
      password: hashedPassword,
      firstName: 'Joy',
      lastName: 'Namara',
      phone: '+256701234567',
      role: 'HEALTH_WORKER',
      isEmailVerified: true,
      isPhoneVerified: true,
    },
  });

  // Create Health Worker Profile
  const mulago = await prisma.hospital.findFirst({
    where: { name: 'Mulago National Referral Hospital' },
  });

  await prisma.healthWorker.upsert({
    where: { userId: hwUser.id },
    update: {},
    create: {
      userId: hwUser.id,
      licenseNumber: 'HW-2024-001',
      specialization: 'Pediatric Nursing',
      hospitalId: mulago?.id,
      yearsExperience: 5,
      isVerified: true,
    },
  });

  console.log('✅ Database seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
