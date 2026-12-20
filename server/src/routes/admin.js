import express from 'express';
import { z } from 'zod';
import { prisma } from '../db/prisma.js';
import { requireAdmin, requireAuth } from '../middleware/auth.js';
import {
  ensureLocalizedList,
  ensureLocalizedText,
  sanitizeUser,
  serializeScheme,
} from '../utils/schemeSerializer.js';

const router = express.Router();

// Protect all admin endpoints strictly with role-based auth
router.use(requireAuth, requireAdmin);

const schemeInputSchema = z.object({
  code: z.string().trim().min(2).max(40),
  slug: z.string().trim().min(2).max(120).optional(),
  category: z.string().trim().min(2).max(60),
  level: z.enum(['CENTRAL', 'STATE']).default('CENTRAL'),
  stateName: z.string().trim().max(80).optional().nullable(),
  beneficiaryTypes: z.array(z.string()).optional().default([]),
  title: z.union([z.string(), z.object({ en: z.string(), hi: z.string().optional(), mr: z.string().optional() })]),
  shortDescription: z.union([z.string(), z.object({ en: z.string(), hi: z.string().optional(), mr: z.string().optional() })]),
  detailedDescription: z.union([z.string(), z.object({ en: z.string(), hi: z.string().optional(), mr: z.string().optional() })]).optional(),
  benefitSummary: z.union([z.string(), z.object({ en: z.string(), hi: z.string().optional(), mr: z.string().optional() })]),
  administeringAuthority: z.union([z.string(), z.object({ en: z.string(), hi: z.string().optional(), mr: z.string().optional() })]).optional(),
  ruleSummary: z.union([z.string(), z.object({ en: z.string(), hi: z.string().optional(), mr: z.string().optional() })]).optional(),
  requiredDocuments: z.array(z.any()).optional().default([]),
  applicationProcedure: z.union([z.array(z.string()), z.object({ en: z.array(z.string()), hi: z.array(z.string()).optional(), mr: z.array(z.string()).optional() })]).optional(),
  importantConditions: z.union([z.array(z.string()), z.object({ en: z.array(z.string()), hi: z.array(z.string()).optional(), mr: z.array(z.string()).optional() })]).optional(),
  officialSourceName: z.string().trim().min(2).max(200),
  officialSourceUrl: z.string().trim().url(),
  officialApplyUrl: z.string().trim().url(),
  contactInfo: z.record(z.any()).optional().default({}),
  lastVerifiedAt: z.string().trim().optional(),
  verificationStatus: z.enum(['verified_source', 'admin_draft', 'sample_unverified']).default('admin_draft'),
  isPublished: z.boolean().default(true),
  rules: z
    .object({
      minAge: z.number().int().min(0).max(120).optional().nullable(),
      maxAge: z.number().int().min(0).max(120).optional().nullable(),
      maxAnnualIncome: z.number().int().min(0).optional().nullable(),
      allowedOccupations: z.array(z.string()).optional().default([]),
      preferredGender: z.array(z.string()).optional().default([]),
      requiresDisability: z.boolean().optional().default(false),
      minDisabilityPercentage: z.number().int().min(0).max(100).optional().nullable(),
      eligibleStates: z.array(z.string()).optional().default(['ALL']),
      requiredSocialCategories: z.array(z.string()).optional().default([]),
      allowedMaritalStatuses: z.array(z.string()).optional().default([]),
      additionalConditions: z.any().optional(),
    })
    .optional()
    .default({}),
});

function makeSlug(code, titleEn) {
  return (titleEn || code)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

router.get('/stats', async (_req, res, next) => {
  try {
    const [totalSchemes, publishedSchemes, verifiedSchemes, totalUsers, savedCount, chatCount] =
      await Promise.all([
        prisma.scheme.count(),
        prisma.scheme.count({ where: { isPublished: true } }),
        prisma.scheme.count({ where: { verificationStatus: 'verified_source' } }),
        prisma.user.count(),
        prisma.savedScheme.count(),
        prisma.chatHistory.count(),
      ]);

    return res.json({
      stats: {
        totalSchemes,
        publishedSchemes,
        verifiedSchemes,
        totalUsers,
        savedCount,
        chatCount,
      },
    });
  } catch (err) {
    return next(err);
  }
});

router.get('/users', async (_req, res, next) => {
  try {
    const users = await prisma.user.findMany({
      include: {
        profile: true,
        _count: {
          select: {
            savedSchemes: true,
            documentChecklist: true,
            chatHistory: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return res.json({
      users: users.map((u) => ({
        ...sanitizeUser(u),
        state: u.profile?.state || null,
        occupation: u.profile?.occupation || null,
        savedCount: u._count.savedSchemes,
        checklistCount: u._count.documentChecklist,
        chatCount: u._count.chatHistory,
      })),
    });
  } catch (err) {
    return next(err);
  }
});

router.get('/schemes', async (_req, res, next) => {
  try {
    const rows = await prisma.scheme.findMany({
      include: { eligibilityCriteria: true },
      orderBy: { updatedAt: 'desc' },
    });
    return res.json({ schemes: rows.map(serializeScheme) });
  } catch (err) {
    return next(err);
  }
});

router.post('/schemes', async (req, res, next) => {
  try {
    const parsed = schemeInputSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid scheme data.',
        details: parsed.error.issues,
      });
    }

    const d = parsed.data;
    const title = ensureLocalizedText(d.title);
    const shortDescription = ensureLocalizedText(d.shortDescription);
    const detailedDescription = ensureLocalizedText(d.detailedDescription || shortDescription);
    const benefitSummary = ensureLocalizedText(d.benefitSummary);
    const administeringAuthority = ensureLocalizedText(
      d.administeringAuthority || 'Government Authority'
    );
    const ruleSummary = ensureLocalizedText(d.ruleSummary || shortDescription);
    const slug = d.slug || `${makeSlug(d.code, title.en)}-${Date.now().toString(36)}`;
    const today = new Date().toISOString().slice(0, 10);

    const created = await prisma.scheme.create({
      data: {
        code: d.code.toUpperCase(),
        slug,
        category: d.category,
        level: d.level,
        stateName: d.level === 'STATE' ? d.stateName || null : null,
        beneficiaryTypesJson: JSON.stringify(d.beneficiaryTypes || []),
        titleJson: JSON.stringify(title),
        shortDescriptionJson: JSON.stringify(shortDescription),
        detailedDescriptionJson: JSON.stringify(detailedDescription),
        benefitSummaryJson: JSON.stringify(benefitSummary),
        administeringAuthorityJson: JSON.stringify(administeringAuthority),
        ruleSummaryJson: JSON.stringify(ruleSummary),
        requiredDocumentsJson: JSON.stringify(d.requiredDocuments || []),
        applicationProcedureJson: JSON.stringify(ensureLocalizedList(d.applicationProcedure || [])),
        importantConditionsJson: JSON.stringify(ensureLocalizedList(d.importantConditions || [])),
        officialSourceName: d.officialSourceName,
        officialSourceUrl: d.officialSourceUrl,
        officialApplyUrl: d.officialApplyUrl,
        contactInfoJson: JSON.stringify(d.contactInfo || {}),
        lastVerifiedAt: d.lastVerifiedAt || today,
        verificationStatus: d.verificationStatus,
        isPublished: d.isPublished,
        eligibilityCriteria: {
          create: {
            minAge: d.rules.minAge ?? null,
            maxAge: d.rules.maxAge ?? null,
            maxAnnualIncome: d.rules.maxAnnualIncome ?? null,
            allowedOccupationsJson: JSON.stringify(d.rules.allowedOccupations || []),
            preferredGenderJson: JSON.stringify(d.rules.preferredGender || []),
            requiresDisability: Boolean(d.rules.requiresDisability),
            minDisabilityPercentage: d.rules.minDisabilityPercentage ?? null,
            eligibleStatesJson: JSON.stringify(
              d.level === 'STATE' && d.stateName
                ? [d.stateName]
                : d.rules.eligibleStates?.length
                  ? d.rules.eligibleStates
                  : ['ALL']
            ),
            requiredSocialCategoriesJson: JSON.stringify(d.rules.requiredSocialCategories || []),
            allowedMaritalStatusesJson: JSON.stringify(d.rules.allowedMaritalStatuses || []),
            additionalConditionsJson: JSON.stringify(
              ensureLocalizedList(d.rules.additionalConditions || [])
            ),
          },
        },
      },
      include: { eligibilityCriteria: true },
    });

    return res.status(201).json({ scheme: serializeScheme(created) });
  } catch (err) {
    if (err.code === 'P2002') {
      return res.status(409).json({ error: 'A scheme with that code or slug already exists.' });
    }
    return next(err);
  }
});

router.put('/schemes/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await prisma.scheme.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ error: 'Scheme not found.' });

    const parsed = schemeInputSchema.partial().safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid scheme update data.',
        details: parsed.error.issues,
      });
    }

    const d = parsed.data;
    const updateData = {};
    if (d.code !== undefined) updateData.code = d.code.toUpperCase();
    if (d.category !== undefined) updateData.category = d.category;
    if (d.level !== undefined) updateData.level = d.level;
    if (d.stateName !== undefined) updateData.stateName = d.stateName || null;
    if (d.beneficiaryTypes !== undefined)
      updateData.beneficiaryTypesJson = JSON.stringify(d.beneficiaryTypes);
    if (d.title !== undefined) updateData.titleJson = JSON.stringify(ensureLocalizedText(d.title));
    if (d.shortDescription !== undefined)
      updateData.shortDescriptionJson = JSON.stringify(ensureLocalizedText(d.shortDescription));
    if (d.detailedDescription !== undefined)
      updateData.detailedDescriptionJson = JSON.stringify(
        ensureLocalizedText(d.detailedDescription)
      );
    if (d.benefitSummary !== undefined)
      updateData.benefitSummaryJson = JSON.stringify(ensureLocalizedText(d.benefitSummary));
    if (d.administeringAuthority !== undefined)
      updateData.administeringAuthorityJson = JSON.stringify(
        ensureLocalizedText(d.administeringAuthority)
      );
    if (d.ruleSummary !== undefined)
      updateData.ruleSummaryJson = JSON.stringify(ensureLocalizedText(d.ruleSummary));
    if (d.requiredDocuments !== undefined)
      updateData.requiredDocumentsJson = JSON.stringify(d.requiredDocuments);
    if (d.applicationProcedure !== undefined)
      updateData.applicationProcedureJson = JSON.stringify(
        ensureLocalizedList(d.applicationProcedure)
      );
    if (d.importantConditions !== undefined)
      updateData.importantConditionsJson = JSON.stringify(
        ensureLocalizedList(d.importantConditions)
      );
    if (d.officialSourceName !== undefined) updateData.officialSourceName = d.officialSourceName;
    if (d.officialSourceUrl !== undefined) updateData.officialSourceUrl = d.officialSourceUrl;
    if (d.officialApplyUrl !== undefined) updateData.officialApplyUrl = d.officialApplyUrl;
    if (d.contactInfo !== undefined) updateData.contactInfoJson = JSON.stringify(d.contactInfo);
    if (d.lastVerifiedAt !== undefined) updateData.lastVerifiedAt = d.lastVerifiedAt;
    if (d.verificationStatus !== undefined) updateData.verificationStatus = d.verificationStatus;
    if (d.isPublished !== undefined) updateData.isPublished = d.isPublished;

    const updated = await prisma.scheme.update({
      where: { id },
      data: updateData,
      include: { eligibilityCriteria: true },
    });

    if (d.rules) {
      const r = d.rules;
      await prisma.eligibilityCriteria.upsert({
        where: { schemeId: id },
        create: {
          schemeId: id,
          minAge: r.minAge ?? null,
          maxAge: r.maxAge ?? null,
          maxAnnualIncome: r.maxAnnualIncome ?? null,
          allowedOccupationsJson: JSON.stringify(r.allowedOccupations || []),
          preferredGenderJson: JSON.stringify(r.preferredGender || []),
          requiresDisability: Boolean(r.requiresDisability),
          minDisabilityPercentage: r.minDisabilityPercentage ?? null,
          eligibleStatesJson: JSON.stringify(r.eligibleStates || ['ALL']),
          requiredSocialCategoriesJson: JSON.stringify(r.requiredSocialCategories || []),
          allowedMaritalStatusesJson: JSON.stringify(r.allowedMaritalStatuses || []),
          additionalConditionsJson: JSON.stringify(
            ensureLocalizedList(r.additionalConditions || [])
          ),
        },
        update: {
          minAge: r.minAge !== undefined ? r.minAge : undefined,
          maxAge: r.maxAge !== undefined ? r.maxAge : undefined,
          maxAnnualIncome: r.maxAnnualIncome !== undefined ? r.maxAnnualIncome : undefined,
          allowedOccupationsJson:
            r.allowedOccupations !== undefined
              ? JSON.stringify(r.allowedOccupations)
              : undefined,
          preferredGenderJson:
            r.preferredGender !== undefined ? JSON.stringify(r.preferredGender) : undefined,
          requiresDisability:
            r.requiresDisability !== undefined ? Boolean(r.requiresDisability) : undefined,
          minDisabilityPercentage:
            r.minDisabilityPercentage !== undefined ? r.minDisabilityPercentage : undefined,
          eligibleStatesJson:
            r.eligibleStates !== undefined ? JSON.stringify(r.eligibleStates) : undefined,
          requiredSocialCategoriesJson:
            r.requiredSocialCategories !== undefined
              ? JSON.stringify(r.requiredSocialCategories)
              : undefined,
          allowedMaritalStatusesJson:
            r.allowedMaritalStatuses !== undefined
              ? JSON.stringify(r.allowedMaritalStatuses)
              : undefined,
          additionalConditionsJson:
            r.additionalConditions !== undefined
              ? JSON.stringify(ensureLocalizedList(r.additionalConditions))
              : undefined,
        },
      });
    }

    const refreshed = await prisma.scheme.findUnique({
      where: { id },
      include: { eligibilityCriteria: true },
    });

    return res.json({ scheme: serializeScheme(refreshed || updated) });
  } catch (err) {
    return next(err);
  }
});

router.delete('/schemes/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    await prisma.scheme.delete({ where: { id } });
    return res.json({ ok: true });
  } catch (err) {
    if (err.code === 'P2025') {
      return res.status(404).json({ error: 'Scheme not found.' });
    }
    return next(err);
  }
});

export default router;
