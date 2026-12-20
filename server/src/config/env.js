import crypto from 'crypto';
import dotenv from 'dotenv';

dotenv.config();

const rawSecret = process.env.JWT_SECRET;
const isProduction = process.env.NODE_ENV === 'production';

if (!rawSecret && isProduction) {
  console.error('FATAL: JWT_SECRET environment variable must be set in production.');
  process.exit(1);
}

const jwtSecret =
  rawSecret && rawSecret !== 'change-me-to-a-long-random-secret-key-min-32-chars'
    ? rawSecret
    : crypto.randomBytes(32).toString('hex');

if (!rawSecret) {
  console.warn('[env] JWT_SECRET not set — using an ephemeral random secret for this session.');
}

export const env = {
  port: Number(process.env.PORT || 5000),
  nodeEnv: process.env.NODE_ENV || 'development',
  isProduction,
  clientOrigins: (process.env.CLIENT_ORIGIN || 'http://localhost:5173,http://127.0.0.1:5173')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
  jwtSecret,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  aiProvider: (process.env.AI_PROVIDER || 'auto').toLowerCase(),
  openaiApiKey: process.env.OPENAI_API_KEY || '',
  openaiModel: process.env.OPENAI_MODEL || 'gpt-4o-mini',
  geminiApiKey: process.env.GEMINI_API_KEY || '',
  geminiModel: process.env.GEMINI_MODEL || 'gemini-2.0-flash',
};
