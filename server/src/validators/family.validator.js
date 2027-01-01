import { z } from 'zod';

const optionalAttributesSchema = z
  .object({
    gender: z.enum(['male', 'female', 'other', 'prefer_not_to_say']).optional(),
    socialCategory: z.enum(['General', 'OBC', 'SC', 'ST', 'EWS']).optional(),
    isBpl: z.boolean().optional(),
    isDisabilityCertified: z.boolean().optional(),
    isFarmer: z.boolean().optional(),
  })
  .optional();

export const createFamilyMemberSchema = z.object({
  relationship: z.enum(['self', 'mother', 'father', 'grandparent', 'spouse', 'child', 'other']),
  label: z.string().trim().max(80).optional(),
  age: z.coerce.number().int().min(0, 'Age cannot be negative').max(120, 'Age must be 120 or less'),
  state: z.string().trim().min(2, 'State is required').max(80),
  annualFamilyIncome: z.coerce.number().min(0, 'Annual income cannot be negative'),
  occupation: z.string().trim().min(2, 'Occupation is required').max(100),
  optionalAttributes: optionalAttributesSchema,
});

export const updateFamilyMemberSchema = createFamilyMemberSchema.partial();
