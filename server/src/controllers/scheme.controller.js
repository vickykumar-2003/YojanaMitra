import * as schemeService from '../services/scheme.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const listPublicSchemes = asyncHandler(async (req, res) => {
  const result = await schemeService.listSchemes(req.query, { includeAllStatuses: false });
  res.status(200).json({
    success: true,
    data: result,
  });
});

export const getPublicScheme = asyncHandler(async (req, res) => {
  const scheme = await schemeService.getSchemeById(req.params.id, { includeAllStatuses: false });
  res.status(200).json({
    success: true,
    data: { scheme },
  });
});

export const listAdminSchemes = asyncHandler(async (req, res) => {
  const result = await schemeService.listSchemes(req.query, { includeAllStatuses: true });
  res.status(200).json({
    success: true,
    data: result,
  });
});

export const createScheme = asyncHandler(async (req, res) => {
  const scheme = await schemeService.createScheme(req.body, req.user._id);
  res.status(201).json({
    success: true,
    message: 'Scheme created successfully',
    data: { scheme },
  });
});

export const updateScheme = asyncHandler(async (req, res) => {
  const scheme = await schemeService.updateScheme(req.params.id, req.body);
  res.status(200).json({
    success: true,
    message: 'Scheme updated successfully',
    data: { scheme },
  });
});

export const updateSchemeStatus = asyncHandler(async (req, res) => {
  const scheme = await schemeService.updateSchemeStatus(req.params.id, req.body.status);
  res.status(200).json({
    success: true,
    message: `Scheme status updated to ${req.body.status}`,
    data: { scheme },
  });
});
