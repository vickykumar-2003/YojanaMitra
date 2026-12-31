import bcrypt from 'bcryptjs';
import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import app from '../src/app.js';
import { User } from '../src/models/User.js';
import { signAccessToken } from '../src/utils/jwt.js';

describe('Auth endpoints & protected route behavior', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  describe('POST /api/v1/auth/register', () => {
    it('rejects invalid registration payload with 400', async () => {
      const res = await request(app).post('/api/v1/auth/register').send({
        name: 'A',
        email: 'not-an-email',
        password: '123',
      });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(Array.isArray(res.body.details)).toBe(true);
      expect(res.body.details.length).toBeGreaterThanOrEqual(3);
    });

    it('registers a new user, returns token, and never exposes passwordHash', async () => {
      vi.spyOn(User, 'findOne').mockResolvedValue(null);
      vi.spyOn(User, 'create').mockImplementation(async (doc) => ({
        _id: '507f1f77bcf86cd799439011',
        name: doc.name,
        email: doc.email,
        passwordHash: doc.passwordHash,
        role: doc.role,
        preferredLanguage: doc.preferredLanguage,
        toJSON() {
          return {
            _id: this._id,
            name: this.name,
            email: this.email,
            role: this.role,
            preferredLanguage: this.preferredLanguage,
          };
        },
      }));

      const res = await request(app).post('/api/v1/auth/register').send({
        name: 'Aarav Sharma',
        email: 'aarav@example.com',
        password: 'StrongPassword123',
        preferredLanguage: 'hi',
      });

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.token).toBeTruthy();
      expect(res.body.data.user.email).toBe('aarav@example.com');
      expect(res.body.data.user.role).toBe('user');
      expect(res.body.data.user.passwordHash).toBeUndefined();
    });
  });

  describe('POST /api/v1/auth/login', () => {
    it('logs in with valid credentials and returns JWT', async () => {
      const passwordHash = await bcrypt.hash('StrongPassword123', 10);
      const mockUser = {
        _id: '507f1f77bcf86cd799439011',
        name: 'Aarav Sharma',
        email: 'aarav@example.com',
        passwordHash,
        role: 'user',
        preferredLanguage: 'en',
        toJSON() {
          return {
            _id: this._id,
            name: this.name,
            email: this.email,
            role: this.role,
            preferredLanguage: this.preferredLanguage,
          };
        },
      };

      vi.spyOn(User, 'findOne').mockReturnValue({
        select: vi.fn().mockResolvedValue(mockUser),
      });

      const res = await request(app).post('/api/v1/auth/login').send({
        email: 'aarav@example.com',
        password: 'StrongPassword123',
      });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.token).toBeTruthy();
      expect(res.body.data.user.passwordHash).toBeUndefined();
    });

    it('rejects invalid password with 401', async () => {
      const passwordHash = await bcrypt.hash('StrongPassword123', 10);
      vi.spyOn(User, 'findOne').mockReturnValue({
        select: vi.fn().mockResolvedValue({
          _id: '507f1f77bcf86cd799439011',
          email: 'aarav@example.com',
          passwordHash,
          role: 'user',
        }),
      });

      const res = await request(app).post('/api/v1/auth/login').send({
        email: 'aarav@example.com',
        password: 'WrongPassword',
      });

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });
  });

  describe('GET /api/v1/auth/me', () => {
    it('rejects unauthenticated requests with 401', async () => {
      const res = await request(app).get('/api/v1/auth/me');

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });

    it('rejects invalid bearer token with 401', async () => {
      const res = await request(app)
        .get('/api/v1/auth/me')
        .set('Authorization', 'Bearer invalid.jwt.token');

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });

    it('returns authenticated user profile for valid token', async () => {
      const token = signAccessToken({ sub: '507f1f77bcf86cd799439011', role: 'user' });
      vi.spyOn(User, 'findById').mockResolvedValue({
        _id: '507f1f77bcf86cd799439011',
        name: 'Aarav Sharma',
        email: 'aarav@example.com',
        role: 'user',
        preferredLanguage: 'en',
      });

      const res = await request(app)
        .get('/api/v1/auth/me')
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.user.email).toBe('aarav@example.com');
      expect(res.body.data.user.passwordHash).toBeUndefined();
    });
  });
});
