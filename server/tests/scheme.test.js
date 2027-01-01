import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import app from '../src/app.js';
import { Scheme } from '../src/models/Scheme.js';
import { User } from '../src/models/User.js';
import { signAccessToken } from '../src/utils/jwt.js';

const USER_ID = '507f1f77bcf86cd799439011';
const ADMIN_ID = '507f1f77bcf86cd799439022';
const SCHEME_ID = '507f1f77bcf86cd799439033';

describe('Scheme catalogue & admin authorization', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  describe('GET /api/v1/schemes (public)', () => {
    it('forces status=published even if caller passes status=draft and supports pagination/filtering', async () => {
      const limitMock = vi.fn().mockResolvedValue([
        {
          _id: SCHEME_ID,
          schemeCode: 'DEMO-PENSION',
          name: '[DEMO] Old Age Pension',
          status: 'published',
        },
      ]);
      const skipMock = vi.fn().mockReturnValue({ limit: limitMock });
      const sortMock = vi.fn().mockReturnValue({ skip: skipMock });
      const findSpy = vi.spyOn(Scheme, 'find').mockReturnValue({ sort: sortMock });
      const countSpy = vi.spyOn(Scheme, 'countDocuments').mockResolvedValue(1);

      const res = await request(app).get(
        '/api/v1/schemes?status=draft&level=central&state=Uttar%20Pradesh&page=2&limit=5'
      );

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.items).toHaveLength(1);
      expect(res.body.data.pagination).toEqual({
        page: 2,
        limit: 5,
        total: 1,
        totalPages: 1,
      });

      const appliedFilter = findSpy.mock.calls[0][0];
      expect(appliedFilter.status).toBe('published');
      expect(appliedFilter.level).toBe('central');
      expect(appliedFilter.applicableStates).toEqual({ $in: ['Uttar Pradesh', 'ALL'] });
      expect(countSpy).toHaveBeenCalledWith(appliedFilter);
      expect(skipMock).toHaveBeenCalledWith(5);
      expect(limitMock).toHaveBeenCalledWith(5);
    });

    it('hides non-published scheme on GET /api/v1/schemes/:id', async () => {
      vi.spyOn(Scheme, 'findById').mockResolvedValue({
        _id: SCHEME_ID,
        name: '[DEMO] Draft Scheme',
        status: 'draft',
      });

      const res = await request(app).get(`/api/v1/schemes/${SCHEME_ID}`);
      expect(res.status).toBe(404);
      expect(res.body.success).toBe(false);
    });
  });

  describe('Admin-only mutations', () => {
    it('rejects unauthenticated scheme creation with 401', async () => {
      const res = await request(app).post('/api/v1/schemes').send({});
      expect(res.status).toBe(401);
    });

    it('rejects non-admin user role with 403', async () => {
      const userToken = signAccessToken({ sub: USER_ID, role: 'user' });
      vi.spyOn(User, 'findById').mockResolvedValue({
        _id: USER_ID,
        email: 'user@example.com',
        role: 'user',
      });

      const res = await request(app)
        .post('/api/v1/schemes')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          schemeCode: 'DEMO-TEST',
          name: '[DEMO] Test Scheme',
          shortDescription: 'A test scheme description for validation.',
          ministry: 'Test Ministry',
          level: 'central',
          benefitsSummary: 'Test benefits summary.',
        });

      expect(res.status).toBe(403);
    });

    it('allows admin role to create a scheme and update status', async () => {
      const adminToken = signAccessToken({ sub: ADMIN_ID, role: 'admin' });
      vi.spyOn(User, 'findById').mockResolvedValue({
        _id: ADMIN_ID,
        email: 'admin@example.com',
        role: 'admin',
      });
      vi.spyOn(Scheme, 'findOne').mockResolvedValue(null);
      vi.spyOn(Scheme, 'create').mockResolvedValue({
        _id: SCHEME_ID,
        schemeCode: 'DEMO-NEW',
        name: '[DEMO] New Scheme',
        status: 'draft',
        createdBy: ADMIN_ID,
      });

      const createRes = await request(app)
        .post('/api/v1/schemes')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          schemeCode: 'DEMO-NEW',
          name: '[DEMO] New Scheme',
          shortDescription: 'A clearly marked demo scheme for testing.',
          ministry: 'Ministry of Testing',
          level: 'central',
          applicableStates: ['ALL'],
          categories: ['Education & Learning'],
          benefitsSummary: 'Demo benefits summary text.',
          sourceStatus: 'demo',
        });

      expect(createRes.status).toBe(201);
      expect(createRes.body.data.scheme.schemeCode).toBe('DEMO-NEW');

      vi.spyOn(Scheme, 'findByIdAndUpdate').mockResolvedValue({
        _id: SCHEME_ID,
        schemeCode: 'DEMO-NEW',
        status: 'published',
      });

      const statusRes = await request(app)
        .patch(`/api/v1/schemes/${SCHEME_ID}/status`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ status: 'published' });

      expect(statusRes.status).toBe(200);
      expect(statusRes.body.data.scheme.status).toBe('published');
    });
  });
});
