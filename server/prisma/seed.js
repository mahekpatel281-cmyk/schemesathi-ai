import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
import { SEED_SCHEMES } from './seedData.js';

dotenv.config();

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding SchemeSathi AI database...');

  for (const s of SEED_SCHEMES) {
    const scheme = await prisma.scheme.upsert({
      where: { code: s.code },
      create: {
        code: s.code,
        slug: s.slug,
        category: s.category,
        level: s.level,
        stateName: s.stateName,
        beneficiaryTypesJson: JSON.stringify(s.beneficiaryTypes || []),
        titleJson: JSON.stringify(s.title),
        shortDescriptionJson: JSON.stringify(s.shortDescription),
        detailedDescriptionJson: JSON.stringify(s.detailedDescription),
        benefitSummaryJson: JSON.stringify(s.benefitSummary),
        administeringAuthorityJson: JSON.stringify(s.administeringAuthority),
        ruleSummaryJson: JSON.stringify(s.ruleSummary),
        requiredDocumentsJson: JSON.stringify(s.requiredDocuments || []),
        applicationProcedureJson: JSON.stringify(s.applicationProcedure || { en: [], hi: [], mr: [] }),
        importantConditionsJson: JSON.stringify(s.importantConditions || { en: [], hi: [], mr: [] }),
        officialSourceName: s.officialSourceName,
        officialSourceUrl: s.officialSourceUrl,
        officialApplyUrl: s.officialApplyUrl,
        contactInfoJson: JSON.stringify(s.contactInfo || {}),
        lastVerifiedAt: s.lastVerifiedAt,
        verificationStatus: s.verificationStatus,
        isPublished: s.isPublished,
        eligibilityCriteria: {
          create: {
            minAge: s.rules.minAge ?? null,
            maxAge: s.rules.maxAge ?? null,
            maxAnnualIncome: s.rules.maxAnnualIncome ?? null,
            allowedOccupationsJson: JSON.stringify(s.rules.allowedOccupations || []),
            preferredGenderJson: JSON.stringify(s.rules.preferredGender || []),
            requiresDisability: Boolean(s.rules.requiresDisability),
            minDisabilityPercentage: s.rules.minDisabilityPercentage ?? null,
            eligibleStatesJson: JSON.stringify(s.rules.eligibleStates || ['ALL']),
            requiredSocialCategoriesJson: JSON.stringify(s.rules.requiredSocialCategories || []),
            allowedMaritalStatusesJson: JSON.stringify(s.rules.allowedMaritalStatuses || []),
            additionalConditionsJson: JSON.stringify(
              s.rules.additionalConditions || { en: [], hi: [], mr: [] }
            ),
          },
        },
      },
      update: {
        category: s.category,
        level: s.level,
        stateName: s.stateName,
        beneficiaryTypesJson: JSON.stringify(s.beneficiaryTypes || []),
        titleJson: JSON.stringify(s.title),
        shortDescriptionJson: JSON.stringify(s.shortDescription),
        detailedDescriptionJson: JSON.stringify(s.detailedDescription),
        benefitSummaryJson: JSON.stringify(s.benefitSummary),
        administeringAuthorityJson: JSON.stringify(s.administeringAuthority),
        ruleSummaryJson: JSON.stringify(s.ruleSummary),
        requiredDocumentsJson: JSON.stringify(s.requiredDocuments || []),
        applicationProcedureJson: JSON.stringify(s.applicationProcedure || { en: [], hi: [], mr: [] }),
        importantConditionsJson: JSON.stringify(s.importantConditions || { en: [], hi: [], mr: [] }),
        officialSourceName: s.officialSourceName,
        officialSourceUrl: s.officialSourceUrl,
        officialApplyUrl: s.officialApplyUrl,
        contactInfoJson: JSON.stringify(s.contactInfo || {}),
        lastVerifiedAt: s.lastVerifiedAt,
        verificationStatus: s.verificationStatus,
        isPublished: s.isPublished,
      },
    });

    await prisma.eligibilityCriteria.upsert({
      where: { schemeId: scheme.id },
      create: {
        schemeId: scheme.id,
        minAge: s.rules.minAge ?? null,
        maxAge: s.rules.maxAge ?? null,
        maxAnnualIncome: s.rules.maxAnnualIncome ?? null,
        allowedOccupationsJson: JSON.stringify(s.rules.allowedOccupations || []),
        preferredGenderJson: JSON.stringify(s.rules.preferredGender || []),
        requiresDisability: Boolean(s.rules.requiresDisability),
        minDisabilityPercentage: s.rules.minDisabilityPercentage ?? null,
        eligibleStatesJson: JSON.stringify(s.rules.eligibleStates || ['ALL']),
        requiredSocialCategoriesJson: JSON.stringify(s.rules.requiredSocialCategories || []),
        allowedMaritalStatusesJson: JSON.stringify(s.rules.allowedMaritalStatuses || []),
        additionalConditionsJson: JSON.stringify(
          s.rules.additionalConditions || { en: [], hi: [], mr: [] }
        ),
      },
      update: {
        minAge: s.rules.minAge ?? null,
        maxAge: s.rules.maxAge ?? null,
        maxAnnualIncome: s.rules.maxAnnualIncome ?? null,
        allowedOccupationsJson: JSON.stringify(s.rules.allowedOccupations || []),
        preferredGenderJson: JSON.stringify(s.rules.preferredGender || []),
        requiresDisability: Boolean(s.rules.requiresDisability),
        minDisabilityPercentage: s.rules.minDisabilityPercentage ?? null,
        eligibleStatesJson: JSON.stringify(s.rules.eligibleStates || ['ALL']),
        requiredSocialCategoriesJson: JSON.stringify(s.rules.requiredSocialCategories || []),
        allowedMaritalStatusesJson: JSON.stringify(s.rules.allowedMaritalStatuses || []),
        additionalConditionsJson: JSON.stringify(
          s.rules.additionalConditions || { en: [], hi: [], mr: [] }
        ),
      },
    });
  }

  console.log(`Seeded ${SEED_SCHEMES.length} schemes (${SEED_SCHEMES.filter((x) => x.verificationStatus === 'verified_source').length} verified, ${SEED_SCHEMES.filter((x) => x.verificationStatus !== 'verified_source').length} sample).`);

  // Seed Demo Admin
  const adminEmail = process.env.DEMO_ADMIN_EMAIL || 'admin@schemesathi.local';
  const adminPassword = process.env.DEMO_ADMIN_PASSWORD || 'Admin@12345';
  const adminHash = await bcrypt.hash(adminPassword, 12);

  await prisma.user.upsert({
    where: { email: adminEmail },
    create: {
      email: adminEmail,
      name: 'SchemeSathi Admin',
      passwordHash: adminHash,
      role: 'ADMIN',
      preferredLanguage: 'en',
      profile: {
        create: {
          fullName: 'SchemeSathi Admin',
          state: 'Maharashtra',
          district: 'Pune',
          occupation: 'salaried',
          disabilityStatus: 'none',
        },
      },
    },
    update: { role: 'ADMIN' },
  });

  // Seed Demo Citizen
  const userEmail = process.env.DEMO_USER_EMAIL || 'citizen@schemesathi.local';
  const userPassword = process.env.DEMO_USER_PASSWORD || 'Citizen@12345';
  const userHash = await bcrypt.hash(userPassword, 12);

  const demoUser = await prisma.user.upsert({
    where: { email: userEmail },
    create: {
      email: userEmail,
      name: 'Aarav Deshmukh',
      passwordHash: userHash,
      role: 'USER',
      preferredLanguage: 'en',
      profile: {
        create: {
          fullName: 'Aarav Deshmukh',
          dateOfBirth: '2004-05-14',
          age: 22,
          gender: 'male',
          state: 'Maharashtra',
          district: 'Pune',
          annualIncome: 240000,
          occupation: 'student',
          educationLevel: 'graduate',
          socialCategory: 'obc',
          disabilityStatus: 'none',
          maritalStatus: 'single',
        },
      },
    },
    update: {},
  });

  // Give demo citizen one saved scheme for dashboard richness
  const scholarship = await prisma.scheme.findUnique({ where: { code: 'PM-USP-CSSS' } });
  if (scholarship) {
    await prisma.savedScheme.upsert({
      where: { userId_schemeId: { userId: demoUser.id, schemeId: scholarship.id } },
      create: { userId: demoUser.id, schemeId: scholarship.id },
      update: {},
    });
  }

  console.log(`Seeded demo admin (${adminEmail}) and demo citizen (${userEmail}).`);
}

main()
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
