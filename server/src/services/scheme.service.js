import mongoose from 'mongoose';
import { Scheme } from '../models/Scheme.js';
import { ApiError } from '../utils/ApiError.js';

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildSchemeFilter(query, includeAllStatuses) {
  const filter = {};

  if (!includeAllStatuses) {
    filter.status = 'published';
  } else if (query.status) {
    filter.status = query.status;
  }

  if (query.level) {
    filter.level = query.level;
  }

  if (query.state) {
    filter.applicableStates = { $in: [query.state, 'ALL'] };
  }

  if (query.category) {
    filter.categories = query.category;
  }

  if (query.ministry) {
    filter.ministry = new RegExp(escapeRegex(query.ministry), 'i');
  }

  if (query.q) {
    const safePattern = new RegExp(escapeRegex(query.q), 'i');
    filter.$or = [
      { name: safePattern },
      { shortDescription: safePattern },
      { ministry: safePattern },
      { schemeCode: safePattern },
    ];
  }

  return filter;
}

export async function listSchemes(query = {}, { includeAllStatuses = false } = {}) {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(query.limit) || 12));
  const skip = (page - 1) * limit;

  const filter = buildSchemeFilter(query, includeAllStatuses);

  const [items, total] = await Promise.all([
    Scheme.find(filter).sort({ updatedAt: -1 }).skip(skip).limit(limit),
    Scheme.countDocuments(filter),
  ]);

  return {
    items,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    },
  };
}

export async function getSchemeById(id, { includeAllStatuses = false } = {}) {
  if (!mongoose.isValidObjectId(id)) {
    throw new ApiError(400, 'Invalid scheme ID');
  }

  const scheme = await Scheme.findById(id);
  if (!scheme || (!includeAllStatuses && scheme.status !== 'published')) {
    throw new ApiError(404, 'Scheme not found');
  }

  return scheme;
}

export async function createScheme(data, adminUserId) {
  const existing = await Scheme.findOne({ schemeCode: data.schemeCode });
  if (existing) {
    throw new ApiError(409, `Scheme with code ${data.schemeCode} already exists`);
  }

  return Scheme.create({
    ...data,
    createdBy: adminUserId,
  });
}

export async function updateScheme(id, data) {
  if (!mongoose.isValidObjectId(id)) {
    throw new ApiError(400, 'Invalid scheme ID');
  }

  const scheme = await Scheme.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });

  if (!scheme) {
    throw new ApiError(404, 'Scheme not found');
  }

  return scheme;
}

export async function updateSchemeStatus(id, status) {
  if (!mongoose.isValidObjectId(id)) {
    throw new ApiError(400, 'Invalid scheme ID');
  }

  const update = { status };
  if (status === 'published') {
    update.lastVerifiedAt = new Date();
  }

  const scheme = await Scheme.findByIdAndUpdate(id, update, {
    new: true,
    runValidators: true,
  });

  if (!scheme) {
    throw new ApiError(404, 'Scheme not found');
  }

  return scheme;
}
