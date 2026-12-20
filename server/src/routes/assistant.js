import express from 'express';
import { z } from 'zod';
import { prisma } from '../db/prisma.js';
import { optionalAuth, requireAuth } from '../middleware/auth.js';
import { serializeScheme } from '../utils/schemeSerializer.js';
import {
  generateAssistantResponse,
  getActiveProviderMode,
} from '../services/aiAssistant.js';

const router = express.Router();

const chatSchema = z.object({
  message: z.string().trim().min(1, 'Please enter a message').max(1500),
  language: z.enum(['en', 'hi', 'mr']).optional().default('en'),
  sessionId: z.string().trim().max(64).optional().default('default'),
});

router.get('/status', (_req, res) => {
  const mode = getActiveProviderMode();
  return res.json({
    providerMode: mode,
    isExternalAiConnected: mode !== 'rule_based',
  });
});

router.get('/history', requireAuth, async (req, res, next) => {
  try {
    const messages = await prisma.chatHistory.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'asc' },
      take: 100,
    });

    return res.json({
      providerMode: getActiveProviderMode(),
      messages: messages.map((m) => {
        let meta = {};
        try {
          meta = JSON.parse(m.metadataJson || '{}');
        } catch {
          meta = {};
        }
        return {
          id: m.id,
          role: m.role,
          text: m.text,
          language: m.language,
          providerMode: m.providerMode,
          suggestedSchemes: meta.suggestedSchemes || [],
          createdAt: m.createdAt,
        };
      }),
    });
  } catch (err) {
    return next(err);
  }
});

router.delete('/history', requireAuth, async (req, res, next) => {
  try {
    await prisma.chatHistory.deleteMany({ where: { userId: req.user.id } });
    return res.json({ ok: true });
  } catch (err) {
    return next(err);
  }
});

router.post('/chat', optionalAuth, async (req, res, next) => {
  try {
    const parsed = chatSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid chat request.',
      });
    }

    const { message, language, sessionId } = parsed.data;
    const rows = await prisma.scheme.findMany({
      where: { isPublished: true },
      include: { eligibilityCriteria: true },
    });
    const schemes = rows.map(serializeScheme);

    const profile = req.user
      ? await prisma.userProfile.findUnique({ where: { userId: req.user.id } })
      : null;

    const assistantReply = await generateAssistantResponse({
      message,
      schemes,
      profile,
      language,
    });

    let userMsgRecord = null;
    let assistantMsgRecord = null;

    if (req.user) {
      userMsgRecord = await prisma.chatHistory.create({
        data: {
          userId: req.user.id,
          sessionId,
          role: 'user',
          text: message,
          language,
          providerMode: assistantReply.providerMode,
          metadataJson: '{}',
        },
      });

      assistantMsgRecord = await prisma.chatHistory.create({
        data: {
          userId: req.user.id,
          sessionId,
          role: 'assistant',
          text: assistantReply.text,
          language,
          providerMode: assistantReply.providerMode,
          metadataJson: JSON.stringify({
            suggestedSchemes: assistantReply.suggestedSchemes,
          }),
        },
      });
    }

    return res.json({
      providerMode: assistantReply.providerMode,
      isExternalAiConnected: assistantReply.providerMode !== 'rule_based',
      userMessage: userMsgRecord
        ? {
            id: userMsgRecord.id,
            role: 'user',
            text: message,
            language,
            createdAt: userMsgRecord.createdAt,
          }
        : null,
      reply: {
        id: assistantMsgRecord?.id || `local-${Date.now()}`,
        role: 'assistant',
        text: assistantReply.text,
        language,
        providerMode: assistantReply.providerMode,
        suggestedSchemes: assistantReply.suggestedSchemes,
        createdAt: assistantMsgRecord?.createdAt || new Date().toISOString(),
      },
    });
  } catch (err) {
    return next(err);
  }
});

export default router;
