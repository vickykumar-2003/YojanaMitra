import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Load server/.env first, fallback to root .env if present
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });

const nodeEnv = process.env.NODE_ENV || 'development';
const isTest = nodeEnv === 'test';

const parseOrigins = (raw) =>
  (raw || 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

export const env = {
  nodeEnv,
  isProduction: nodeEnv === 'production',
  isTest,
  port: Number(process.env.PORT) || 5000,
  mongodbUri: process.env.MONGODB_URI || '',
  jwtAccessSecret:
    process.env.JWT_ACCESS_SECRET || (isTest ? 'test-only-jwt-secret-key-do-not-use-in-prod' : ''),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  clientOrigins: parseOrigins(process.env.CLIENT_URL),
};

export function validateEnv() {
  if (!env.jwtAccessSecret) {
    throw new Error('Missing required environment variable: JWT_ACCESS_SECRET');
  }
  if (!env.isTest && !env.mongodbUri) {
    throw new Error('Missing required environment variable: MONGODB_URI');
  }
}
