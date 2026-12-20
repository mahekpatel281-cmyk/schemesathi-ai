import express from 'express';
import { z } from 'zod';
import { prisma } from '../db/prisma.js';
import { requireAuth } from '../middleware/auth.js';
import { computeAgeFromDob, sanitizeUser } from '../utils/schemeSerializer.js';

const router = express.Router();

const nullableInt = (min, max) =>
  z.preprocess(
    (v) => (v === '' || v === null || v === undefined ? null : Number(v)),
    z.number().int().min(min).max(max).nullable()
  );

const profileSchema = z.object({
  fullName: z.string().trim().max(120).optional().nullable(),
  dateOfBirth: z.string().trim().max(20).optional().nullable(),
  age: nullableInt(0, 125).optional(),
  gender: z.string().trim().max(32).optional().nullable(),
  state: z.string().trim().max(80).optional().nullable(),
  district: z.string().trim().max(80).optional().nullable(),
  annualIncome: nullableInt(0, 100000000).optional(),
  occupation: z.string().trim().max(50).optional().nullable(),
  educationLevel: z.string().trim().max(50).optional().nullable(),
  socialCategory: z.string().trim().max(50).optional().nullable(),
  disabilityStatus: z.string().trim().max(40).optional().default('none'),
  disabilityPercentage: nullableInt(0, 100).optional(),
  maritalStatus: z.string().trim().max(40).optional().nullable(),
});

const preferencesSchema = z.object({
  preferredLanguage: z.enum(['en', 'hi', 'mr']),
});

router.get('/', requireAuth, async (req, res, next) => {
  try {
    let profile = await prisma.userProfile.findUnique({
      where: { userId: req.user.id },
    });
    if (!profile) {
      profile = await prisma.userProfile.create({
        data: { userId: req.user.id, fullName: req.user.name, disabilityStatus: 'none' },
      });
    }
    return res.json({ profile });
  } catch (err) {
    return next(err);
  }
});

router.put('/', requireAuth, async (req, res, next) => {
  try {
    const parsed = profileSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid profile data.',
        details: parsed.error.issues,
      });
    }

    const data = parsed.data;
    const derivedAge = data.dateOfBirth ? computeAgeFromDob(data.dateOfBirth) : null;
    const finalAge = derivedAge !== null ? derivedAge : data.age ?? null;

    const cleanDisability = data.disabilityStatus || 'none';
    const finalDisabilityPct =
      cleanDisability === 'none' ? null : data.disabilityPercentage ?? null;

    const profile = await prisma.userProfile.upsert({
      where: { userId: req.user.id },
      create: {
        userId: req.user.id,
        fullName: data.fullName || req.user.name,
        dateOfBirth: data.dateOfBirth || null,
        age: finalAge,
        gender: data.gender || null,
        state: data.state || null,
        district: data.district || null,
        annualIncome: data.annualIncome ?? null,
        occupation: data.occupation || null,
        educationLevel: data.educationLevel || null,
        socialCategory: data.socialCategory || null,
        disabilityStatus: cleanDisability,
        disabilityPercentage: finalDisabilityPct,
        maritalStatus: data.maritalStatus || null,
      },
      update: {
        fullName: data.fullName || req.user.name,
        dateOfBirth: data.dateOfBirth || null,
        age: finalAge,
        gender: data.gender || null,
        state: data.state || null,
        district: data.district || null,
        annualIncome: data.annualIncome ?? null,
        occupation: data.occupation || null,
        educationLevel: data.educationLevel || null,
        socialCategory: data.socialCategory || null,
        disabilityStatus: cleanDisability,
        disabilityPercentage: finalDisabilityPct,
        maritalStatus: data.maritalStatus || null,
      },
    });

    if (data.fullName && data.fullName.trim().length >= 2) {
      await prisma.user.update({
        where: { id: req.user.id },
        data: { name: data.fullName.trim() },
      });
    }

    return res.json({ profile });
  } catch (err) {
    return next(err);
  }
});

router.patch('/preferences', requireAuth, async (req, res, next) => {
  try {
    const parsed = preferencesSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: 'Invalid language preference.' });
    }
    const updated = await prisma.user.update({
      where: { id: req.user.id },
      data: { preferredLanguage: parsed.data.preferredLanguage },
    });
    return res.json({ user: sanitizeUser(updated) });
  } catch (err) {
    return next(err);
  }
});

export default router;
