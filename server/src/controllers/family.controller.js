import * as familyService from '../services/family.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const listMembers = asyncHandler(async (req, res) => {
  const members = await familyService.listFamilyMembers(req.user._id);
  res.status(200).json({
    success: true,
    data: { members },
  });
});

export const createMember = asyncHandler(async (req, res) => {
  const member = await familyService.createFamilyMember(req.user._id, req.body);
  res.status(201).json({
    success: true,
    message: 'Family member added successfully',
    data: { member },
  });
});

export const getMember = asyncHandler(async (req, res) => {
  const member = await familyService.getFamilyMemberById(req.user._id, req.params.id);
  res.status(200).json({
    success: true,
    data: { member },
  });
});

export const updateMember = asyncHandler(async (req, res) => {
  const member = await familyService.updateFamilyMember(req.user._id, req.params.id, req.body);
  res.status(200).json({
    success: true,
    message: 'Family member updated successfully',
    data: { member },
  });
});

export const deleteMember = asyncHandler(async (req, res) => {
  await familyService.deleteFamilyMember(req.user._id, req.params.id);
  res.status(200).json({
    success: true,
    message: 'Family member removed successfully',
  });
});
