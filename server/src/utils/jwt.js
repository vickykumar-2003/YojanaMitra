import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

/**
 * Sign a short-lived JWT access token for an authenticated user.
 * @param {{ sub: string, role: string }} payload
 */
export function signAccessToken(payload) {
  return jwt.sign(payload, env.jwtAccessSecret, {
    expiresIn: env.jwtExpiresIn,
  });
}

/**
 * Verify and decode a JWT access token.
 * @param {string} token
 */
export function verifyAccessToken(token) {
  return jwt.verify(token, env.jwtAccessSecret);
}
