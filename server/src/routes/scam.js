import express from 'express';
import { z } from 'zod';
import { analyzeSuspiciousMessage } from '../services/scamAnalyzer.js';

const router = express.Router();

const scamSchema = z.object({
  message: z.string().trim().min(5, 'Please enter at least 5 characters to analyze.').max(4000),
  language: z.enum(['en', 'hi', 'mr']).optional().default('en'),
});

router.post('/', (req, res) => {
  const parsed = scamSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: parsed.error.issues[0]?.message || 'Invalid message input.',
    });
  }

  const result = analyzeSuspiciousMessage(parsed.data.message, parsed.data.language);
  return res.json(result);
});

export default router;
