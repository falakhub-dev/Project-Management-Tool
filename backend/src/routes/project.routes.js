import { Router } from 'express';
import { protect, authorize } from '../middleware/auth.js';
import { createProject, getProjects, getProject, updateProject, addMember } from '../controllers/project.controller.js';

const router = Router();
router.use(protect);

router.post('/', createProject);
router.get('/', getProjects);
router.get('/:id', getProject);
router.put('/:id', updateProject);
router.post('/:id/members', authorize('admin'), addMember);

export default router;
