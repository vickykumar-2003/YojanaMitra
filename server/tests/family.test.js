import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import app from '../src/app.js';
import { FamilyMember } from '../src/models/FamilyMember.js';
import { User } from '../src/models/User.js';
import { signAccessToken } from '../src/utils/jwt.js';

const OWNER_ID = '507f1f77bcf86cd799439011';
const OTHER_USER_ID = '507f1f77bcf86cd799439099';
const MEMBER_ID = '507f1f77bcf86cd799439055';

describe('Family profiles ownership & validation', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('rejects unauthenticated access to /api/v1/family-members', async () => {
    const res = await request(app).get('/api/v1/family-members');
    expect(res.status).toBe(401);
  });

  it('lists only family members belonging to the authenticated user', async () => {
    const token = signAccessToken({ sub: OWNER_ID, role: 'user' });
    vi.spyOn(User, 'findById').mockResolvedValue({ _id: OWNER_ID, role: 'user' });

    const sortMock = vi.fn().mockResolvedValue([
      { _id: MEMBER_ID, userId: OWNER_ID, relationship: 'grandparent', age: 70 },
    ]);
    const findSpy = vi.spyOn(FamilyMember, 'find').mockReturnValue({ sort: sortMock });

    const res = await request(app)
      .get('/api/v1/family-members')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(findSpy).toHaveBeenCalledWith({ userId: OWNER_ID });
    expect(res.body.data.members).toHaveLength(1);
  });

  it('enforces ownership when viewing or deleting a family member', async () => {
    const otherToken = signAccessToken({ sub: OTHER_USER_ID, role: 'user' });
    vi.spyOn(User, 'findById').mockResolvedValue({ _id: OTHER_USER_ID, role: 'user' });
    const findOneSpy = vi.spyOn(FamilyMember, 'findOne').mockResolvedValue(null);

    const getRes = await request(app)
      .get(`/api/v1/family-members/${MEMBER_ID}`)
      .set('Authorization', `Bearer ${otherToken}`);

    expect(getRes.status).toBe(404);
    expect(findOneSpy).toHaveBeenCalledWith({ _id: MEMBER_ID, userId: OTHER_USER_ID });

    const deleteSpy = vi.spyOn(FamilyMember, 'findOneAndDelete').mockResolvedValue(null);
    const delRes = await request(app)
      .delete(`/api/v1/family-members/${MEMBER_ID}`)
      .set('Authorization', `Bearer ${otherToken}`);

    expect(delRes.status).toBe(404);
    expect(deleteSpy).toHaveBeenCalledWith({ _id: MEMBER_ID, userId: OTHER_USER_ID });
  });

  it('validates input and creates a family member for req.user._id', async () => {
    const token = signAccessToken({ sub: OWNER_ID, role: 'user' });
    vi.spyOn(User, 'findById').mockResolvedValue({ _id: OWNER_ID, role: 'user' });

    const invalidRes = await request(app)
      .post('/api/v1/family-members')
      .set('Authorization', `Bearer ${token}`)
      .send({
        relationship: 'grandparent',
        age: -5,
        state: 'Uttar Pradesh',
        annualFamilyIncome: -100,
        occupation: 'Retired',
      });

    expect(invalidRes.status).toBe(400);

    const createSpy = vi.spyOn(FamilyMember, 'create').mockResolvedValue({
      _id: MEMBER_ID,
      userId: OWNER_ID,
      relationship: 'grandparent',
      age: 68,
      state: 'Uttar Pradesh',
      annualFamilyIncome: 120000,
      occupation: 'Retired',
    });

    const validRes = await request(app)
      .post('/api/v1/family-members')
      .set('Authorization', `Bearer ${token}`)
      .send({
        relationship: 'grandparent',
        label: 'Dadaji',
        age: 68,
        state: 'Uttar Pradesh',
        annualFamilyIncome: 120000,
        occupation: 'Retired',
      });

    expect(validRes.status).toBe(201);
    expect(createSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        userId: OWNER_ID,
        relationship: 'grandparent',
        age: 68,
      })
    );
  });
});
