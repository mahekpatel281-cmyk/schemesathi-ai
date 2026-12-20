import express from 'express';
import { prisma } from '../db/prisma.js';
import { requireAuth } from '../middleware/auth.js';
import { serializeScheme } from '../utils/schemeSerializer.js';

const router = express.Router();

// Saved schemes
router.get('/saved-schemes', requireAuth, async (req, res, next) => {
  try {
    const entries = await prisma.savedScheme.findMany({
      where: { userId: req.user.id },
      include: {
        scheme: { include: { eligibilityCriteria: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return res.json({
      savedSchemes: entries.map((e) => ({
        id: e.id,
        schemeId: e.schemeId,
        savedAt: e.createdAt,
        scheme: serializeScheme(e.scheme),
      })),
    });
  } catch (err) {
    return next(err);
  }
});

router.post('/saved-schemes/:schemeId', requireAuth, async (req, res, next) => {
  try {
    const { schemeId } = req.params;
    const scheme = await prisma.scheme.findUnique({ where: { id: schemeId } });
    if (!scheme) return res.status(404).json({ error: 'Scheme not found.' });

    const saved = await prisma.savedScheme.upsert({
      where: { userId_schemeId: { userId: req.user.id, schemeId } },
      create: { userId: req.user.id, schemeId },
      update: {},
    });

    return res.status(201).json({ saved });
  } catch (err) {
    return next(err);
  }
});

router.delete('/saved-schemes/:schemeId', requireAuth, async (req, res, next) => {
  try {
    const { schemeId } = req.params;
    await prisma.savedScheme.deleteMany({
      where: { userId: req.user.id, schemeId },
    });
    return res.json({ ok: true });
  } catch (err) {
    return next(err);
  }
});

// Recently viewed schemes
router.get('/recently-viewed', requireAuth, async (req, res, next) => {
  try {
    const entries = await prisma.recentlyViewed.findMany({
      where: { userId: req.user.id },
      include: {
        scheme: { include: { eligibilityCriteria: true } },
      },
      orderBy: { viewedAt: 'desc' },
      take: 10,
    });

    return res.json({
      recentlyViewed: entries.map((e) => ({
        schemeId: e.schemeId,
        viewedAt: e.viewedAt,
        scheme: serializeScheme(e.scheme),
      })),
    });
  } catch (err) {
    return next(err);
  }
});

// Document checklists
router.get('/checklists', requireAuth, async (req, res, next) => {
  try {
    const items = await prisma.documentChecklist.findMany({
      where: { userId: req.user.id },
      orderBy: { updatedAt: 'desc' },
    });

    const map = {};
    for (const item of items) {
      map[`${item.schemeId}::${item.documentId}`] = {
        schemeId: item.schemeId,
        documentId: item.documentId,
        checked: item.checked,
        updatedAt: item.updatedAt,
      };
    }

    return res.json({ items, map });
  } catch (err) {
    return next(err);
  }
});

router.put('/checklists/:schemeId/:documentId', requireAuth, async (req, res, next) => {
  try {
    const { schemeId, documentId } = req.params;
    const checked = Boolean(req.body?.checked);

    const scheme = await prisma.scheme.findUnique({ where: { id: schemeId } });
    if (!scheme) return res.status(404).json({ error: 'Scheme not found.' });

    const entry = await prisma.documentChecklist.upsert({
      where: {
        userId_schemeId_documentId: {
          userId: req.user.id,
          schemeId,
          documentId,
        },
      },
      create: {
        userId: req.user.id,
        schemeId,
        documentId,
        checked,
      },
      update: { checked },
    });

    return res.json({ item: entry });
  } catch (err) {
    return next(err);
  }
});

export default router;
