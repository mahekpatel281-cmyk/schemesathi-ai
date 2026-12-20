import express from 'express';
import { prisma } from '../db/prisma.js';
import { optionalAuth } from '../middleware/auth.js';
import { serializeScheme } from '../utils/schemeSerializer.js';
import { evaluateSchemesForProfile } from '../services/eligibilityEngine.js';

const router = express.Router();

router.post('/check', optionalAuth, async (req, res, next) => {
  try {
    let profile = req.body?.profile || null;
    const beneficiaryGroups = Array.isArray(req.body?.beneficiaryGroups)
      ? req.body.beneficiaryGroups
      : [];

    if (!profile && req.user) {
      profile = await prisma.userProfile.findUnique({ where: { userId: req.user.id } });
    }

    const rows = await prisma.scheme.findMany({
      where: { isPublished: true },
      include: { eligibilityCriteria: true },
    });

    const schemes = rows.map(serializeScheme);
    const evaluated = evaluateSchemesForProfile(schemes, profile || {}, beneficiaryGroups);

    const summary = {
      total: evaluated.length,
      likelyEligible: evaluated.filter((e) => e.status === 'likely_eligible').length,
      additionalVerification: evaluated.filter(
        (e) => e.status === 'additional_verification_required'
      ).length,
      likelyNotEligible: evaluated.filter((e) => e.status === 'likely_not_eligible').length,
    };

    return res.json({
      results: evaluated,
      summary,
      disclaimer:
        'Preliminary rule-based match only. SchemeSathi AI does not guarantee government approval. Final eligibility is determined solely by the relevant government authority.',
    });
  } catch (err) {
    return next(err);
  }
});

export default router;
