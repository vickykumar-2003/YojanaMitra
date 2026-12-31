import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { signAccessToken } from '../utils/jwt.js';

const SALT_ROUNDS = 10;

function sanitizeUser(userDoc) {
  const obj = typeof userDoc.toJSON === 'function' ? userDoc.toJSON() : { ...userDoc };
  delete obj.passwordHash;
  delete obj.__v;
  return obj;
}

export async function registerUser({ name, email, password, preferredLanguage = 'en' }) {
  const existing = await User.findOne({ email });
  if (existing) {
    throw new ApiError(409, 'An account with this email already exists');
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await User.create({
    name,
    email,
    passwordHash,
    role: 'user',
    preferredLanguage,
  });

  const token = signAccessToken({ sub: String(user._id), role: user.role });
  return { user: sanitizeUser(user), token };
}

export async function loginUser({ email, password }) {
  const user = await User.findOne({ email }).select('+passwordHash');
  if (!user) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const token = signAccessToken({ sub: String(user._id), role: user.role });
  return { user: sanitizeUser(user), token };
}
