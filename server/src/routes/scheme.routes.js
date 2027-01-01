import { Router } from 'express';
import {
  createScheme,
  getPublicScheme,
  listAdminSchemes,
  listPublicSchemes,
  updateScheme,
  updateSchemeStatus,
} from '../controllers/scheme.controller.js';
import { authenticate, authorize } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import {
  createSchemeSchema,
  listSchemesQuerySchema,
  updateSchemeSchema,
  updateSchemeStatusSchema,
} from '../validators/scheme.validator.js';

const router = Router();

// Admin routes (must be declared before /:id)
router.get(
  '/admin/all',
  authenticate,
  authorize('admin', 'superadmin'),
  validate(listSchemesQuerySchema, 'query'),
  listAdminSchemes
);

router.post(
  '/',
  authenticate,
  authorize('admin', 'superadmin'),
  validate(createSchemeSchema),
  createScheme
);

router.patch(
  '/:id',
  authenticate,
  authorize('admin', 'superadmin'),
  validate(updateSchemeSchema),
  updateScheme
);

router.patch(
  '/:id/status',
  authenticate,
  authorize('admin', 'superadmin'),
  validate(updateSchemeStatusSchema),
  updateSchemeStatus
);

// Public routes (only published schemes visible)
router.get('/', validate(listSchemesQuerySchema, 'query'), listPublicSchemes);
router.get('/:id', getPublicScheme);

export default router;
