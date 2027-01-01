import { Router } from 'express';
import {
  createMember,
  deleteMember,
  getMember,
  listMembers,
  updateMember,
} from '../controllers/family.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import {
  createFamilyMemberSchema,
  updateFamilyMemberSchema,
} from '../validators/family.validator.js';

const router = Router();

// All family profile routes are private and ownership-checked
router.use(authenticate);

router.get('/', listMembers);
router.post('/', validate(createFamilyMemberSchema), createMember);
router.get('/:id', getMember);
router.patch('/:id', validate(updateFamilyMemberSchema), updateMember);
router.delete('/:id', deleteMember);

export default router;
