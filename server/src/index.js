import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import { env } from './config/env.js';
import { prisma } from './db/prisma.js';
import authRoutes from './routes/auth.js';
import profileRoutes from './routes/profile.js';
import schemeRoutes from './routes/schemes.js';
import eligibilityRoutes from './routes/eligibility.js';
import userDataRoutes from './routes/userData.js';
import assistantRoutes from './routes/assistant.js';
import scamRoutes from './routes/scam.js';
import adminRoutes from './routes/admin.js';
import { getActiveProviderMode } from './services/aiAssistant.js';

const app = express();

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || env.clientOrigins.includes(origin) || origin.endsWith('.vercel.app')) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '2mb' }));
app.use(cookieParser());

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many authentication attempts. Please try again shortly.' },
});

app.get('/api/health', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    const schemeCount = await prisma.scheme.count();
    res.json({
      status: 'ok',
      service: 'SchemeSathi AI API',
      database: 'connected',
      schemes: schemeCount,
      aiProviderMode: getActiveProviderMode(),
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(500).json({ status: 'error', database: 'disconnected', error: err.message });
  }
});

app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/schemes', schemeRoutes);
app.use('/api/eligibility', eligibilityRoutes);
app.use('/api', userDataRoutes);
app.use('/api/assistant', assistantRoutes);
app.use('/api/scam-check', scamRoutes);
app.use('/api/admin', adminRoutes);

app.use('/api/*', (_req, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

// Global error handler
app.use((err, _req, res, _next) => {
  console.error('[server error]', err);
  const status = err.status || 500;
  res.status(status).json({
    error: status === 500 ? 'An unexpected server error occurred.' : err.message,
  });
});

app.listen(env.port, () => {
  console.log(`SchemeSathi AI API listening on http://localhost:${env.port}`);
  console.log(`AI Assistant Mode: ${getActiveProviderMode()}`);
});
