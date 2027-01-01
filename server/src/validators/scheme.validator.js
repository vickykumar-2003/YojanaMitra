import { z } from 'zod';

const httpUrlSchema = z
  .string()
  .trim()
  .url('Must be a valid URL')
  .refine((val) => val.startsWith('http://') || val.startsWith('https://'), {
    message: 'URL must start with http:// or https://',
  });

const optionalHttpUrl = z.union([httpUrlSchema, z.literal('')]).optional();

export const createSchemeSchema = z.object({
  schemeCode: z.string().trim().min(2).max(60).toUpperCase(),
  name: z.string().trim().min(3).max(200),
  shortDescription: z.string().trim().min(10).max(1000),
  ministry: z.string().trim().min(2).max(150),
  level: z.enum(['central', 'state']),
  applicableStates: z.array(z.string().trim().min(1)).min(1).default(['ALL']),
  categories: z.array(z.string().trim().min(1)).default([]),
  benefitsSummary: z.string().trim().min(5).max(2000),
  officialWebsiteUrl: optionalHttpUrl,
  applicationUrl: optionalHttpUrl,
  sourceStatus: z.enum(['demo', 'pending_verification', 'verified']).optional().default('pending_verification'),
  effectiveFrom: z.coerce.date().nullable().optional(),
  effectiveTo: z.coerce.date().nullable().optional(),
  lastVerifiedAt: z.coerce.date().nullable().optional(),
  status: z.enum(['draft', 'review', 'published', 'archived']).optional().default('draft'),
});

export const updateSchemeSchema = createSchemeSchema.partial();

export const updateSchemeStatusSchema = z.object({
  status: z.enum(['draft', 'review', 'published', 'archived']),
});

export const listSchemesQuerySchema = z.object({
  q: z.string().trim().max(100).optional(),
  state: z.string().trim().max(80).optional(),
  category: z.string().trim().max(80).optional(),
  level: z.enum(['central', 'state']).optional(),
  ministry: z.string().trim().max(120).optional(),
  status: z.enum(['draft', 'review', 'published', 'archived']).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12),
});
