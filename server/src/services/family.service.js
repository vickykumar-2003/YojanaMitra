import mongoose from 'mongoose';
import { FamilyMember } from '../models/FamilyMember.js';
import { ApiError } from '../utils/ApiError.js';

export async function listFamilyMembers(userId) {
  return FamilyMember.find({ userId }).sort({ createdAt: 1 });
}

export async function createFamilyMember(userId, data) {
  return FamilyMember.create({
    ...data,
    userId,
  });
}

export async function getFamilyMemberById(userId, memberId) {
  if (!mongoose.isValidObjectId(memberId)) {
    throw new ApiError(400, 'Invalid family member ID');
  }

  const member = await FamilyMember.findOne({ _id: memberId, userId });
  if (!member) {
    throw new ApiError(404, 'Family member not found');
  }
  return member;
}

export async function updateFamilyMember(userId, memberId, data) {
  if (!mongoose.isValidObjectId(memberId)) {
    throw new ApiError(400, 'Invalid family member ID');
  }

  const member = await FamilyMember.findOneAndUpdate(
    { _id: memberId, userId },
    data,
    { new: true, runValidators: true }
  );

  if (!member) {
    throw new ApiError(404, 'Family member not found');
  }
  return member;
}

export async function deleteFamilyMember(userId, memberId) {
  if (!mongoose.isValidObjectId(memberId)) {
    throw new ApiError(400, 'Invalid family member ID');
  }

  const member = await FamilyMember.findOneAndDelete({ _id: memberId, userId });
  if (!member) {
    throw new ApiError(404, 'Family member not found');
  }
  return member;
}
