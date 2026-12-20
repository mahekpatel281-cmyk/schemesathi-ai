function safeJsonParse(value, fallback) {
  if (typeof value !== 'string') return value ?? fallback;
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

export function serializeScheme(row) {
  if (!row) return null;
  const criteria = row.eligibilityCriteria || {};
  const additionalConditions = safeJsonParse(criteria.additionalConditionsJson, {
    en: [],
    hi: [],
    mr: [],
  });

  return {
    id: row.id,
    code: row.code,
    slug: row.slug,
    category: row.category,
    level: row.level || 'CENTRAL',
    stateName: row.stateName || null,
    beneficiaryTypes: safeJsonParse(row.beneficiaryTypesJson, []),
    title: safeJsonParse(row.titleJson, { en: '', hi: '', mr: '' }),
    shortDescription: safeJsonParse(row.shortDescriptionJson, { en: '', hi: '', mr: '' }),
    detailedDescription: safeJsonParse(row.detailedDescriptionJson, { en: '', hi: '', mr: '' }),
    benefitSummary: safeJsonParse(row.benefitSummaryJson, { en: '', hi: '', mr: '' }),
    administeringAuthority: safeJsonParse(row.administeringAuthorityJson, { en: '', hi: '', mr: '' }),
    ruleSummary: safeJsonParse(row.ruleSummaryJson, { en: '', hi: '', mr: '' }),
    requiredDocuments: safeJsonParse(row.requiredDocumentsJson, []),
    applicationProcedure: safeJsonParse(row.applicationProcedureJson, { en: [], hi: [], mr: [] }),
    importantConditions: safeJsonParse(row.importantConditionsJson, { en: [], hi: [], mr: [] }),
    officialSourceName: row.officialSourceName,
    officialSourceUrl: row.officialSourceUrl,
    officialApplyUrl: row.officialApplyUrl,
    contactInfo: safeJsonParse(row.contactInfoJson, {}),
    lastVerifiedAt: row.lastVerifiedAt,
    verificationStatus: row.verificationStatus,
    isPublished: row.isPublished,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
    rules: {
      minAge: criteria.minAge ?? undefined,
      maxAge: criteria.maxAge ?? undefined,
      maxAnnualIncome: criteria.maxAnnualIncome ?? undefined,
      allowedOccupations: safeJsonParse(criteria.allowedOccupationsJson, []),
      preferredGender: safeJsonParse(criteria.preferredGenderJson, []),
      requiresDisability: Boolean(criteria.requiresDisability),
      minDisabilityPercentage: criteria.minDisabilityPercentage ?? undefined,
      eligibleStates: safeJsonParse(criteria.eligibleStatesJson, ['ALL']),
      requiredSocialCategories: safeJsonParse(criteria.requiredSocialCategoriesJson, []),
      allowedMaritalStatuses: safeJsonParse(criteria.allowedMaritalStatusesJson, []),
      additionalConditions,
    },
  };
}

export function sanitizeUser(user) {
  if (!user) return null;
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    preferredLanguage: user.preferredLanguage,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

export function computeAgeFromDob(dob) {
  if (!dob || typeof dob !== 'string') return null;
  const parsed = new Date(dob);
  if (Number.isNaN(parsed.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - parsed.getFullYear();
  const monthDiff = today.getMonth() - parsed.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < parsed.getDate())) {
    age -= 1;
  }
  return age >= 0 && age <= 125 ? age : null;
}

export function ensureLocalizedText(input, fallback = '') {
  if (typeof input === 'string') {
    const clean = input.trim();
    return { en: clean, hi: clean, mr: clean };
  }
  const en = String(input?.en ?? fallback).trim();
  const hi = String(input?.hi ?? en).trim();
  const mr = String(input?.mr ?? en).trim();
  return { en, hi, mr };
}

export function ensureLocalizedList(input) {
  if (Array.isArray(input)) {
    const clean = input.map((v) => String(v).trim()).filter(Boolean);
    return { en: clean, hi: clean, mr: clean };
  }
  const en = Array.isArray(input?.en) ? input.en.map((v) => String(v).trim()).filter(Boolean) : [];
  const hi = Array.isArray(input?.hi) ? input.hi.map((v) => String(v).trim()).filter(Boolean) : en;
  const mr = Array.isArray(input?.mr) ? input.mr.map((v) => String(v).trim()).filter(Boolean) : en;
  return { en, hi, mr };
}
