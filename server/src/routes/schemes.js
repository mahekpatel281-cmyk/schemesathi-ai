import express from 'express';
import { prisma } from '../db/prisma.js';
import { optionalAuth } from '../middleware/auth.js';
import { serializeScheme } from '../utils/schemeSerializer.js';

const router = express.Router();

router.get('/', optionalAuth, async (req, res, next) => {
  try {
    const {
      q = '',
      state = '',
      category = '',
      beneficiary = '',
      level = '',
      verification = '',
    } = req.query;

    const where = { isPublished: true };
    if (category && category !== 'all') where.category = String(category);
    if (level && level !== 'all') where.level = String(level).toUpperCase();
    if (verification && verification !== 'all') where.verificationStatus = String(verification);

    const rows = await prisma.scheme.findMany({
      where,
      include: { eligibilityCriteria: true },
      orderBy: [{ verificationStatus: 'asc' }, { updatedAt: 'desc' }],
    });

    let schemes = rows.map(serializeScheme);

    const queryText = String(q).trim().toLowerCase();
    if (queryText) {
      schemes = schemes.filter((s) => {
        const hay = [
          s.code,
          s.slug,
          s.category,
          s.officialSourceName,
          s.title.en,
          s.title.hi,
          s.title.mr,
          s.shortDescription.en,
          s.shortDescription.hi,
          s.shortDescription.mr,
          s.benefitSummary.en,
          s.administeringAuthority.en,
          ...(s.beneficiaryTypes || []),
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return hay.includes(queryText);
      });
    }

    const stateFilter = String(state).trim();
    if (stateFilter && stateFilter !== 'all') {
      schemes = schemes.filter((s) => {
        const eligible = s.rules?.eligibleStates || ['ALL'];
        return (
          eligible.includes('ALL') ||
          eligible.some((st) => st.toLowerCase() === stateFilter.toLowerCase()) ||
          (s.stateName && s.stateName.toLowerCase() === stateFilter.toLowerCase())
        );
      });
    }

    const benFilter = String(beneficiary).trim().toLowerCase();
    if (benFilter && benFilter !== 'all') {
      schemes = schemes.filter((s) =>
        (s.beneficiaryTypes || []).some((b) => b.toLowerCase() === benFilter)
      );
    }

    // Sort verified first
    schemes.sort((a, b) => {
      const rank = { verified_source: 3, admin_draft: 2, sample_unverified: 1 };
      return (rank[b.verificationStatus] || 0) - (rank[a.verificationStatus] || 0);
    });

    return res.json({
      schemes,
      total: schemes.length,
    });
  } catch (err) {
    return next(err);
  }
});

router.get('/:idOrSlug', optionalAuth, async (req, res, next) => {
  try {
    const key = String(req.params.idOrSlug).trim();
    const row = await prisma.scheme.findFirst({
      where: {
        OR: [{ id: key }, { slug: key }, { code: key }],
      },
      include: { eligibilityCriteria: true },
    });

    if (!row || (!row.isPublished && req.user?.role !== 'ADMIN')) {
      return res.status(404).json({ error: 'Scheme not found.' });
    }

    if (req.user) {
      await prisma.recentlyViewed.upsert({
        where: { userId_schemeId: { userId: req.user.id, schemeId: row.id } },
        create: { userId: req.user.id, schemeId: row.id, viewedAt: new Date() },
        update: { viewedAt: new Date() },
      });
    }

    return res.json({ scheme: serializeScheme(row) });
  } catch (err) {
    return next(err);
  }
});

export default router;
